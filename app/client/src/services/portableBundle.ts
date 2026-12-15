import { localDb, ensureDeviceIdentity } from '../db/localDb';
import { getAuthHeaders } from './syncService';
import type { LocalTracerRecord, LocalVacancyRecord, Province, StatusPrimary } from '../types';

const CSV_HEADERS = [
  'client_uuid',
  'cohort_id',
  'institution_id',
  'program_id',
  'grad_year',
  'wave_months',
  'status_primary',
  'competency_match',
  'months_to_first_job',
  'monthly_income_idr',
  'has_new_business',
  'business_survived_12m',
  'age_band',
  'respondent_alias',
  'notes',
  'updated_at_local',
] as const;

function escCsv(val: unknown): string {
  if (val === null || val === undefined) return '';
  const s = String(val);
  if (s.includes(',') || s.includes('"') || s.includes('\n') || s.includes('\r')) {
    return `"${s.replace(/"/g, '""')}"`;
  }
  return s;
}

function triggerDownload(filename: string, content: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Export offline records directly to Android Downloads folder (works 100% during Airplane Mode!)
 */
export async function exportOutboxAsCsv(onlyPending = false): Promise<number> {
  const records = onlyPending
    ? await localDb.tracerOutbox.where('sync_status').equals('pending').toArray()
    : await localDb.tracerOutbox.toArray();
  if (records.length === 0) return 0;

  const { deviceId } = await ensureDeviceIdentity();
  const header = CSV_HEADERS.join(',');
  const rows = records.map((r) =>
    CSV_HEADERS.map((col) => escCsv(r[col as keyof LocalTracerRecord])).join(',')
  );
  const csv = '\uFEFF' + [header, ...rows].join('\r\n');
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
  triggerDownload(`vokasilink_offline_${deviceId}_${stamp}.csv`, csv, 'text/csv;charset=utf-8');
  return records.length;
}

export async function exportOutboxAsJsonBundle(onlyPending = false): Promise<number> {
  const tracer = onlyPending
    ? await localDb.tracerOutbox.where('sync_status').equals('pending').toArray()
    : await localDb.tracerOutbox.toArray();
  const vacancies = onlyPending
    ? await localDb.vacancyOutbox.where('sync_status').equals('pending').toArray()
    : await localDb.vacancyOutbox.toArray();

  if (tracer.length + vacancies.length === 0) return 0;

  const { deviceId, province } = await ensureDeviceIdentity();
  const bundle = {
    schema: 'vokasilink-offline-bundle-v1',
    exported_at: new Date().toISOString(),
    device_id: deviceId,
    province,
    tracer_records: tracer,
    partner_vacancies: vacancies,
  };
  const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
  triggerDownload(
    `vokasilink_bundle_${deviceId}_${stamp}.vokasilink.json`,
    JSON.stringify(bundle, null, 2),
    'application/json;charset=utf-8'
  );
  return tracer.length + vacancies.length;
}

function parseCsvClient(text: string): Array<Record<string, string>> {
  const lines = text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];
  const splitRow = (line: string) => {
    const out: string[] = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') inQuotes = false;
        else cur += ch;
      } else if (ch === '"') inQuotes = true;
      else if (ch === ',') {
        out.push(cur.trim());
        cur = '';
      } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  const headers = splitRow(lines[0]);
  return lines.slice(1).map((line) => {
    const vals = splitRow(line);
    const obj: Record<string, string> = {};
    headers.forEach((h, i) => (obj[h] = vals[i] ?? ''));
    return obj;
  });
}

/**
 * Sneakernet Relay Import on a Coordinator Android Phone:
 * Imports .csv or .vokasilink.json from another offline phone into THIS phone's IndexedDB Outbox
 * (or directly pushes to server if mode === 'server_direct').
 */
export async function importPortableFile(
  file: File,
  mode: 'queue_local' | 'server_direct',
  simulatedOffline: boolean
): Promise<string> {
  const text = await file.text();
  const isJson = file.name.toLowerCase().endsWith('.json') || text.trim().startsWith('{');
  const { deviceId, province } = await ensureDeviceIdentity();

  if (mode === 'server_direct') {
    if (simulatedOffline || !navigator.onLine) {
      throw new Error('Tidak dapat unggah langsung ke server saat offline. Pilih "Simpan ke Antrean HP Relay" terlebih dahulu.');
    }
    const headers = await getAuthHeaders();
    if (isJson) {
      const parsed = JSON.parse(text);
      const res = await fetch('/api/transfer/import-json', {
        method: 'POST',
        headers,
        body: JSON.stringify(parsed),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || data.error || 'Gagal impor JSON');
      return `Impor JSON Relay ke Server berhasil: +${data.summary.inserted_count} masuk, ${data.summary.duplicate_skipped} duplikat dicegah, ${data.summary.rejected_count || 0} ditolak.`;
    } else {
      const res = await fetch('/api/transfer/import-csv', {
        method: 'POST',
        headers,
        body: JSON.stringify({ csv_text: text, device_id: `${deviceId}-CSV`, province }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || data.error || 'Gagal impor CSV');
      return `Impor CSV Relay ke Server berhasil: +${data.summary.inserted_count} masuk, ${data.summary.duplicate_skipped} duplikat dicegah, ${data.summary.rejected_count || 0} ditolak.`;
    }
  }

  // mode === 'queue_local': works 100% OFFLINE! Merge peer phone records into coordinator's IndexedDB
  let added = 0;
  const insts = await localDb.institutions.toArray();
  const instProvMap = new Map(insts.map((i) => [i.id, i.province]));

  if (isJson) {
    const bundle = JSON.parse(text);
    for (const r of (bundle.tracer_records || []) as LocalTracerRecord[]) {
      await localDb.tracerOutbox.put({
        ...r,
        sync_status: 'pending',
        sync_note: `Ditampung dari Relay JSON (${bundle.device_id || 'HP Rekan'})`,
      });
      added++;
    }
    for (const v of (bundle.partner_vacancies || []) as LocalVacancyRecord[]) {
      await localDb.vacancyOutbox.put({ ...v, sync_status: 'pending' });
      added++;
    }
    return `Berhasil menampung ${added} data dari paket JSON ke IndexedDB HP Koordinator (status: Pending Sync).`;
  }

  const rows = parseCsvClient(text);
  for (const r of rows) {
    if (!r.client_uuid || !r.program_id) continue;
    const prov = (instProvMap.get(r.institution_id) || province) as Province;
    await localDb.tracerOutbox.put({
      client_uuid: r.client_uuid,
      cohort_id: r.cohort_id || r.client_uuid,
      institution_id: r.institution_id,
      program_id: r.program_id,
      grad_year: Number(r.grad_year) || 2026,
      wave_months: ([3, 6, 12, 24].includes(Number(r.wave_months)) ? Number(r.wave_months) : 6) as 3 | 6 | 12 | 24,
      status_primary: (r.status_primary || 'S7_MENCARI_KERJA') as StatusPrimary,
      competency_match: Number(r.competency_match) ? 1 : 0,
      months_to_first_job: r.months_to_first_job ? Number(r.months_to_first_job) : null,
      monthly_income_idr: r.monthly_income_idr ? Number(r.monthly_income_idr) : null,
      has_new_business: Number(r.has_new_business) ? 1 : 0,
      business_survived_12m: r.business_survived_12m !== '' ? Number(r.business_survived_12m) : null,
      age_band: (r.age_band as 'under_18' | '18_21' | '22_plus') || '18_21',
      is_minor_masked: r.age_band === 'under_18' ? 1 : 0,
      respondent_alias: r.respondent_alias || 'Impor CSV Relay',
      province: prov,
      notes: r.notes || 'Impor dari CSV offline',
      base_version: 1,
      sync_status: 'pending',
      sync_note: 'Ditampung dari CSV HP Rekan (siap dibawa ke area sinyal)',
      updated_at_local: r.updated_at_local || new Date().toISOString(),
    });
    added++;
  }
  return `Berhasil menampung ${added} baris CSV ke IndexedDB HP Koordinator (status: Pending Sync).`;
}

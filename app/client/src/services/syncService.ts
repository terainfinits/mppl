import { localDb, ensureDeviceIdentity, getSavedAuthSession } from '../db/localDb';
import type { LocalTracerRecord, LocalVacancyRecord } from '../types';

export async function getAuthHeaders(): Promise<Record<string, string>> {
  const session = await getSavedAuthSession();
  const headers: Record<string, string> = { 'Content-Type': 'application/json' };
  if (session?.token) {
    headers.Authorization = `Bearer ${session.token}`;
  }
  return headers;
}

export interface StorageHealth {
  persisted: boolean;
  supported: boolean;
  usageMB: number;
  quotaMB: number;
  browserNote: string;
}

export async function checkStoragePersistence(): Promise<StorageHealth> {
  const isSafariOnly =
    /safari/i.test(navigator.userAgent) && !/chrome|crios|android|edg/i.test(navigator.userAgent);

  if (!navigator.storage || !navigator.storage.estimate) {
    return {
      persisted: false,
      supported: false,
      usageMB: 0,
      quotaMB: 0,
      browserNote: 'API Storage tidak tersedia di browser ini; gunakan Cadangan Ekspor CSV.',
    };
  }

  let persisted = false;
  try {
    persisted = await navigator.storage.persisted();
    if (!persisted && navigator.storage.persist) {
      persisted = await navigator.storage.persist();
    }
  } catch {
    persisted = false;
  }

  const est = await navigator.storage.estimate();
  const usageMB = Math.round(((est.usage || 0) / (1024 * 1024)) * 100) / 100;
  const quotaMB = Math.round((est.quota || 0) / (1024 * 1024));

  const browserNote = persisted
    ? 'Penyimpanan Permanen (Persistent Storage) AKTIF — IndexedDB dilindungi OS dan tidak terhapus otomatis setelah 7 hari.'
    : isSafariOnly
    ? 'Browser Safari terdeteksi: pasang ke Home Screen (PWA) agar tidak terkena batas 7 hari ITP Safari, atau ekspor cadangan CSV.'
    : 'Chrome/Android menyimpan IndexedDB secara permanen tanpa batas 7 hari (pasang ke Home Screen untuk kunci Persistent Storage).';

  return { persisted, supported: true, usageMB, quotaMB, browserNote };
}

export async function bootstrapOfflineCache(simulatedOffline: boolean): Promise<boolean> {
  if (simulatedOffline || !navigator.onLine) return false;
  try {
    const headers = await getAuthHeaders();
    const res = await fetch('/api/bootstrap', { cache: 'no-store', headers });
    if (!res.ok) return false;
    const data = await res.json();
    if (Array.isArray(data.institutions) && data.institutions.length > 0) {
      await localDb.institutions.bulkPut(data.institutions);
    }
    if (Array.isArray(data.programs) && data.programs.length > 0) {
      await localDb.programs.bulkPut(data.programs);
    }
    await localDb.deviceMeta.put({ key: 'last_catalog_cache', value: new Date().toISOString() });
    return true;
  } catch {
    return false;
  }
}

export interface SyncRunResult {
  ok: boolean;
  message: string;
  inserted: number;
  updated: number;
  duplicates: number;
  conflicts: number;
}

export async function pushAndPullSync(
  simulatedOffline: boolean,
  includeSyncedRetry = false
): Promise<SyncRunResult> {
  if (simulatedOffline || !navigator.onLine) {
    return {
      ok: false,
      message: 'Perangkat sedang OFFLINE. Data tetap aman di IndexedDB dan siap disinkronkan saat sinyal kembali.',
      inserted: 0,
      updated: 0,
      duplicates: 0,
      conflicts: 0,
    };
  }

  const { deviceId, province } = await ensureDeviceIdentity();

  const tracerToSend: LocalTracerRecord[] = includeSyncedRetry
    ? await localDb.tracerOutbox.toArray()
    : await localDb.tracerOutbox.where('sync_status').equals('pending').toArray();

  const vacanciesToSend: LocalVacancyRecord[] = includeSyncedRetry
    ? await localDb.vacancyOutbox.toArray()
    : await localDb.vacancyOutbox.where('sync_status').equals('pending').toArray();

  if (tracerToSend.length === 0 && vacanciesToSend.length === 0) {
    await bootstrapOfflineCache(false);
    return {
      ok: true,
      message: 'Tidak ada antrean pending. Katalog offline berhasil diperbarui dari server.',
      inserted: 0,
      updated: 0,
      duplicates: 0,
      conflicts: 0,
    };
  }

  const headers = await getAuthHeaders();
  const res = await fetch('/api/sync/push', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      device_id: deviceId,
      province,
      sync_source: 'api',
      tracer_records: tracerToSend,
      partner_vacancies: vacanciesToSend,
    }),
  });

  if (!res.ok) {
    const errBody = await res.json().catch(() => ({}));
    throw new Error(errBody.detail || errBody.error || `Server mengembalikan status ${res.status}`);
  }

  const data = await res.json();
  const now = new Date().toISOString();

  for (const item of data.results?.tracer || []) {
    if (item.status === 'inserted' || item.status === 'updated' || item.status === 'duplicate_ignored') {
      await localDb.tracerOutbox.update(item.client_uuid, {
        sync_status: 'synced',
        cohort_id: item.cohort_id,
        base_version: item.version || 1,
        server_conflict_json: null,
        sync_note:
          item.status === 'duplicate_ignored'
            ? 'Idempotent: sudah ada di server (0 duplikat)'
            : `Tersinkron v${item.version || 1} (terverifikasi Roster)`,
        synced_at: now,
      });
    } else if (item.status === 'conflict') {
      await localDb.tracerOutbox.update(item.client_uuid, {
        sync_status: 'conflict',
        server_conflict_json: JSON.stringify(item.server_record),
        sync_note: `Konflik versi (Server v${item.server_version} vs Lokal berbasis v${item.client_base_version})`,
      });
    } else if (String(item.status || '').startsWith('rejected')) {
      await localDb.tracerOutbox.update(item.client_uuid, {
        sync_status: 'rejected',
        sync_note: `DITOLAK SERVER: ${item.reason || item.status}`,
      });
    }
  }

  for (const vItem of data.results?.vacancies || []) {
    if (vItem.status === 'inserted' || vItem.status === 'duplicate_ignored') {
      await localDb.vacancyOutbox.update(vItem.client_uuid, {
        sync_status: 'synced',
        verification_status: vItem.verification_status || 'PENDING_VERIFICATION',
        synced_at: now,
      });
    }
  }

  await localDb.deviceMeta.put({ key: 'last_sync_at', value: now });
  await bootstrapOfflineCache(false);

  const s = data.summary || {};
  return {
    ok: true,
    message:
      s.rejected_count > 0
        ? `Sinkronisasi selesai dengan penolakan keamanan: ${s.inserted_count} masuk, ${s.rejected_count} DITOLAK (cek Roster / hak akses di daftar Outbox).`
        : s.conflict_count > 0
        ? `Sinkronisasi parsial: ${s.inserted_count} masuk, ${s.duplicate_skipped} duplikat dicegah, ${s.conflict_count} konflik perlu keputusan Anda.`
        : `Sinkronisasi BERHASIL: ${s.inserted_count} data baru masuk, ${s.updated_count} diperbarui, ${s.duplicate_skipped} duplikat dicegah (idempoten).`,
    inserted: s.inserted_count || 0,
    updated: s.updated_count || 0,
    duplicates: s.duplicate_skipped || 0,
    conflicts: s.conflict_count || 0,
  };
}

export async function resolveRecordConflict(
  clientUuid: string,
  choice: 'client_wins' | 'server_wins',
  simulatedOffline: boolean
): Promise<string> {
  const rec = await localDb.tracerOutbox.get(clientUuid);
  if (!rec) return 'Record lokal tidak ditemukan.';

  if (choice === 'server_wins' && rec.server_conflict_json) {
    const srv = JSON.parse(rec.server_conflict_json);
    await localDb.tracerOutbox.update(clientUuid, {
      status_primary: srv.status_primary,
      monthly_income_idr: srv.monthly_income_idr,
      months_to_first_job: srv.months_to_first_job,
      competency_match: srv.competency_match,
      notes: srv.notes,
      base_version: srv.version,
      sync_status: 'synced',
      server_conflict_json: null,
      sync_note: `Konflik diselesaikan: Mengikuti Versi Server (v${srv.version})`,
      synced_at: new Date().toISOString(),
    });
    return 'Konflik diselesaikan: Versi Server diterapkan ke penyimpanan lokal.';
  }

  if (simulatedOffline || !navigator.onLine) {
    return 'Aktifkan sinyal untuk mendorong pilihan Versi HP ke server.';
  }

  const { deviceId, province } = await ensureDeviceIdentity();
  const headers = await getAuthHeaders();
  const res = await fetch('/api/sync/push', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      device_id: deviceId,
      province,
      sync_source: 'api',
      tracer_records: [{ ...rec, force_resolution: 'client_wins' }],
    }),
  });
  const data = await res.json();
  const item = data.results?.tracer?.[0];
  await localDb.tracerOutbox.update(clientUuid, {
    base_version: item?.version || rec.base_version + 1,
    sync_status: 'synced',
    server_conflict_json: null,
    sync_note: `Konflik diselesaikan: Mempertahankan Versi HP (v${item?.version || '?'})`,
    synced_at: new Date().toISOString(),
  });
  return 'Konflik diselesaikan: Versi HP berhasil menimpa server dengan jejak audit versi baru.';
}

/**
 * Helper for live demo: asks server to edit a synced record so next offline edit triggers Conflict UI!
 */
export async function simulateConflictForDemo(clientUuid: string): Promise<string> {
  const rec = await localDb.tracerOutbox.get(clientUuid);
  if (!rec) return 'Record tidak ditemukan.';
  const headers = await getAuthHeaders();
  const res = await fetch('/api/sync/simulate-server-edit', {
    method: 'POST',
    headers,
    body: JSON.stringify({
      client_uuid: clientUuid,
      new_income_idr: (rec.monthly_income_idr || 3200000) + 600000,
      new_notes: 'Revisi oleh Operator Pusat di Server (+Rp600rb)',
    }),
  });
  if (!res.ok) throw new Error('Pastikan online & record sudah pernah tersinkron terlebih dahulu.');

  // Mark local record edited locally while keeping stale base_version -> triggers conflict on next Sync!
  await localDb.tracerOutbox.update(clientUuid, {
    monthly_income_idr: (rec.monthly_income_idr || 3200000) + 250000,
    notes: 'Revisi Lapangan Offline di HP (+Rp250rb)',
    sync_status: 'pending',
    sync_note: 'Diedit lokal sementara server juga berubah — tekan Sinkronkan untuk melihat Deteksi Konflik!',
    updated_at_local: new Date().toISOString(),
  });
  return 'Simulasi konflik siap! Sekarang tekan "Sinkronkan Sekarang" untuk melihat UI Resolusi Konflik.';
}

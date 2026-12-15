import express from 'express';
import { requireRoles } from '../auth.js';
import { ingestSyncBatch } from './sync.js';

const CSV_COLUMNS = [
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
];

function escapeCsvCell(val) {
  if (val === null || val === undefined) return '';
  const str = String(val);
  if (str.includes(',') || str.includes('"') || str.includes('\n') || str.includes('\r')) {
    return `"${str.replace(/"/g, '""')}"`;
  }
  return str;
}

export function recordsToCsv(records) {
  const header = CSV_COLUMNS.join(',');
  const rows = records.map((r) => CSV_COLUMNS.map((col) => escapeCsvCell(r[col])).join(','));
  return [header, ...rows].join('\r\n');
}

export function parseCsvText(csvText) {
  const lines = String(csvText || '')
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .filter((l) => l.trim().length > 0);
  if (lines.length < 2) return [];

  const splitRow = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (inQuotes) {
        if (ch === '"' && line[i + 1] === '"') {
          cur += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cur += ch;
        }
      } else if (ch === '"') {
        inQuotes = true;
      } else if (ch === ',') {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };

  const headers = splitRow(lines[0]);
  const records = [];
  for (let i = 1; i < lines.length; i++) {
    const vals = splitRow(lines[i]);
    const obj = {};
    headers.forEach((h, idx) => {
      const v = vals[idx] ?? '';
      obj[h] = v === '' ? null : v;
    });
    // Cast numeric fields cleanly
    if (obj.grad_year != null) obj.grad_year = Number(obj.grad_year);
    if (obj.wave_months != null) obj.wave_months = Number(obj.wave_months);
    if (obj.competency_match != null) obj.competency_match = Number(obj.competency_match);
    if (obj.months_to_first_job != null) obj.months_to_first_job = Number(obj.months_to_first_job);
    if (obj.monthly_income_idr != null) obj.monthly_income_idr = Number(obj.monthly_income_idr);
    if (obj.has_new_business != null) obj.has_new_business = Number(obj.has_new_business);
    if (obj.business_survived_12m != null) obj.business_survived_12m = Number(obj.business_survived_12m);
    records.push(obj);
  }
  return records;
}

export function createTransferRouter(db) {
  const router = express.Router();

  // Import CSV exported offline from an Android phone (Sneakernet Relay) or school Excel
  router.post(
    '/import-csv',
    requireRoles('ALUMNI', 'INSTITUTION_OPERATOR', 'PARTNER_UMKM', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      try {
        const { csv_text, device_id, province } = req.body || {};
        const parsed = parseCsvText(csv_text);
        if (parsed.length === 0) {
          return res.status(400).json({ error: 'CSV kosong atau format header tidak sesuai.' });
        }
        const outcome = ingestSyncBatch(
          db,
          {
            device_id: device_id || 'CSV-RELAY-UPLOAD',
            province: province || 'Nusa Tenggara Timur',
            sync_source: 'csv_relay',
            tracer_records: parsed,
            partner_vacancies: [],
          },
          req.user
        );
        res.json(outcome);
      } catch (err) {
        res.status(400).json({ error: 'Gagal mengimpor file CSV', detail: err.message });
      }
    }
  );

  // Import JSON portable bundle (.vokasilink.json) exported offline from Android PWA
  router.post(
    '/import-json',
    requireRoles('ALUMNI', 'INSTITUTION_OPERATOR', 'PARTNER_UMKM', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      try {
        const bundle = req.body || {};
        const outcome = ingestSyncBatch(
          db,
          {
            device_id: bundle.device_id || 'JSON-RELAY-UPLOAD',
            province: bundle.province || 'Nusa Tenggara Timur',
            sync_source: 'json_relay',
            tracer_records: bundle.tracer_records || [],
            partner_vacancies: bundle.partner_vacancies || [],
          },
          req.user
        );
        res.json(outcome);
      } catch (err) {
        res.status(400).json({ error: 'Gagal mengimpor paket JSON offline', detail: err.message });
      }
    }
  );

  // Open Data Portability Export (Soal 8e — Zero Vendor Lock-In)
  router.get('/export', (req, res) => {
    const format = String(req.query.format || 'csv').toLowerCase();
    const tracerRecords = db.prepare('SELECT * FROM tracer_records ORDER BY synced_at_server DESC').all();
    const partnerVacancies = db.prepare('SELECT * FROM partner_vacancies ORDER BY synced_at_server DESC').all();

    if (format === 'json') {
      res.setHeader('Content-Type', 'application/json; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="vokasilink_open_export.json"');
      return res.send(
        JSON.stringify(
          {
            schema_version: 'vokasilink-open-1.0',
            exported_at: new Date().toISOString(),
            privacy_compliance: 'UU PDP No. 27/2022 — Pseudonymized Cohort ID & Minor Masked',
            tracer_records: tracerRecords,
            partner_vacancies: partnerVacancies,
          },
          null,
          2
        )
      );
    }

    const csv = recordsToCsv(tracerRecords);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="vokasilink_tracer_export.csv"');
    return res.send('\uFEFF' + csv);
  });

  return router;
}

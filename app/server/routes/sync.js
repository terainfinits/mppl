import crypto from 'node:crypto';
import express from 'express';
import { requireRoles } from '../auth.js';
import { applyMinorPrivacyGuard, pseudonymizeCohortId, STATUS_DEFINITIONS } from '../privacy.js';

/**
 * Core idempotent + RBAC + Roster-verified ingestion engine shared by REST API Sync and CSV/JSON Relay.
 */
export function ingestSyncBatch(db, payload, authUser) {
  const now = new Date().toISOString();
  const actor = authUser || { username: 'anonymous', role: 'PUBLIC_CANDIDATE', institution_id: null };
  const deviceId = String(payload.device_id || 'unknown-device').slice(0, 64);
  const syncSource = ['api', 'csv_relay', 'json_relay'].includes(payload.sync_source)
    ? payload.sync_source
    : 'api';
  const tracerList = Array.isArray(payload.tracer_records) ? payload.tracer_records : [];
  const vacancyList = Array.isArray(payload.partner_vacancies) ? payload.partner_vacancies : [];

  const instMap = new Map(
    db.prepare('SELECT id, level, province FROM institutions').all().map((i) => [i.id, i])
  );
  const progMap = new Map(
    db.prepare('SELECT id, institution_id FROM programs').all().map((p) => [p.id, p])
  );

  let insertedCount = 0;
  let updatedCount = 0;
  let duplicateSkipped = 0;
  let conflictCount = 0;
  let rejectedCount = 0;
  let detectedProvince = payload.province || actor.province || 'Nusa Tenggara Timur';

  const results = {
    tracer: [],
    vacancies: [],
  };

  const getTracer = db.prepare('SELECT * FROM tracer_records WHERE client_uuid = ?');
  const findRosterByHash = db.prepare(
    'SELECT * FROM cohort_roster WHERE cohort_hash = ? AND institution_id = ?'
  );
  const findRosterByCode = db.prepare(
    'SELECT * FROM cohort_roster WHERE UPPER(nisn_demo_code) = UPPER(?) AND institution_id = ?'
  );

  const insertTracer = db.prepare(`
    INSERT INTO tracer_records (
      client_uuid, cohort_id, institution_id, program_id, grad_year, wave_months,
      status_primary, competency_match, months_to_first_job, monthly_income_idr,
      has_new_business, business_survived_12m, age_band, is_minor_masked,
      respondent_alias, province, notes, device_id, sync_source, submitted_by, version,
      updated_at_local, synced_at_server
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  const updateTracer = db.prepare(`
    UPDATE tracer_records SET
      wave_months = ?, status_primary = ?, competency_match = ?,
      months_to_first_job = ?, monthly_income_idr = ?, has_new_business = ?,
      business_survived_12m = ?, notes = ?, device_id = ?, sync_source = ?,
      submitted_by = ?, version = ?, updated_at_local = ?, synced_at_server = ?
    WHERE client_uuid = ?
  `);

  for (const raw of tracerList) {
    const clientUuid = String(raw.client_uuid || crypto.randomUUID()).trim();

    // RBAC check for tracer submission
    if (!['INSTITUTION_OPERATOR', 'GOV_CENTRAL', 'ALUMNI'].includes(actor.role)) {
      rejectedCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        status: 'rejected_unauthorized',
        reason: `Peran ${actor.role} tidak berwenang menginput data Tracer Study.`,
      });
      continue;
    }

    const prog = progMap.get(raw.program_id);
    if (!prog) {
      rejectedCount++;
      results.tracer.push({ client_uuid: clientUuid, status: 'rejected', reason: 'Program tidak valid' });
      continue;
    }
    const inst = instMap.get(raw.institution_id || prog.institution_id);
    if (!inst) {
      rejectedCount++;
      results.tracer.push({ client_uuid: clientUuid, status: 'rejected', reason: 'Institusi tidak valid' });
      continue;
    }

    // Institution scope lock: Operator SMK A or Alumni cannot submit tracer data claiming to be another institution!
    if (
      (actor.role === 'INSTITUTION_OPERATOR' || actor.role === 'ALUMNI') &&
      actor.institution_id &&
      actor.institution_id !== inst.id
    ) {
      rejectedCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        status: 'rejected_wrong_institution',
        reason: `${actor.role === 'ALUMNI' ? 'Alumni' : 'Operator'} ${actor.institution_id} dilarang menginput data atas nama institusi lain (${inst.id}).`,
      });
      continue;
    }

    detectedProvince = inst.province;
    const gradYear = Number(raw.grad_year) || 2026;

    // Roster Verification: prevent random / fake NISN impersonation!
    const rawCode = String(raw.nisn_or_nim || '').trim();
    const candidateHash = rawCode
      ? pseudonymizeCohortId(rawCode, gradYear, inst.id)
      : String(raw.cohort_id || '').trim();

    const rosterMatch =
      (rawCode ? findRosterByCode.get(rawCode, inst.id) : null) ||
      (candidateHash ? findRosterByHash.get(candidateHash, inst.id) : null);

    if (!rosterMatch) {
      rejectedCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        status: 'rejected_unverified_cohort',
        reason:
          'NISN/NIM tidak terdaftar pada Roster Kohort resmi institusi ini (input fiktif / atas nama orang lain ditolak sistem).',
      });
      continue;
    }

    // Alumni self-only lock: Alumni may only submit Tracer Study for their own NISN/NIM!
    if (
      actor.role === 'ALUMNI' &&
      actor.nisn_demo_code &&
      rosterMatch.nisn_demo_code.toUpperCase() !== String(actor.nisn_demo_code).toUpperCase()
    ) {
      rejectedCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        status: 'rejected_other_alumni',
        reason: `Akun Alumni hanya diperbolehkan mengisi Tracer Study untuk NISN/NIM miliknya sendiri (${actor.nisn_demo_code}).`,
      });
      continue;
    }

    const cohortId = rosterMatch.cohort_hash;
    const waveMonths = [3, 6, 12, 24].includes(Number(raw.wave_months)) ? Number(raw.wave_months) : 6;
    const statusPrimary = STATUS_DEFINITIONS[raw.status_primary]
      ? raw.status_primary
      : 'S7_MENCARI_KERJA';
    const statusDef = STATUS_DEFINITIONS[statusPrimary];

    const guarded = applyMinorPrivacyGuard(raw, inst.level);
    const competencyMatch = statusDef.employedOrEntrep ? (raw.competency_match ? 1 : 0) : 0;
    const monthsFirst =
      statusDef.employedOrEntrep && raw.months_to_first_job !== '' && raw.months_to_first_job != null
        ? Math.max(0, Math.min(24, Number(raw.months_to_first_job)))
        : null;
    const monthlyIncome =
      statusDef.employedOrEntrep && raw.monthly_income_idr !== '' && raw.monthly_income_idr != null
        ? Math.max(0, Math.round(Number(raw.monthly_income_idr)))
        : null;
    const hasBiz =
      statusDef.entrep || raw.has_new_business === 1 || raw.has_new_business === true ? 1 : 0;
    const bizSurvived =
      hasBiz && raw.business_survived_12m !== '' && raw.business_survived_12m != null
        ? Number(raw.business_survived_12m) ? 1 : 0
        : null;
    const updatedLocal = raw.updated_at_local || now;
    const incomingBaseVer = Number(raw.base_version ?? raw.version ?? 1);

    const existing = getTracer.get(clientUuid);
    if (!existing) {
      insertTracer.run(
        clientUuid,
        cohortId,
        inst.id,
        prog.id,
        gradYear,
        waveMonths,
        statusPrimary,
        competencyMatch,
        monthsFirst,
        monthlyIncome,
        hasBiz,
        bizSurvived,
        guarded.age_band,
        guarded.is_minor_masked,
        guarded.respondent_alias,
        inst.province,
        String(raw.notes || '').slice(0, 300),
        deviceId,
        syncSource,
        actor.username,
        1,
        updatedLocal,
        now
      );
      insertedCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        cohort_id: cohortId,
        is_minor_masked: guarded.is_minor_masked,
        status: 'inserted',
        version: 1,
      });
    } else if (
      existing.updated_at_local === updatedLocal &&
      existing.status_primary === statusPrimary &&
      existing.monthly_income_idr === monthlyIncome &&
      raw.force_resolution !== 'client_wins'
    ) {
      duplicateSkipped++;
      results.tracer.push({
        client_uuid: clientUuid,
        cohort_id: existing.cohort_id,
        status: 'duplicate_ignored',
        version: existing.version,
      });
    } else if (existing.version > incomingBaseVer && raw.force_resolution !== 'client_wins') {
      conflictCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        status: 'conflict',
        server_version: existing.version,
        client_base_version: incomingBaseVer,
        server_record: existing,
        client_record: {
          client_uuid: clientUuid,
          status_primary: statusPrimary,
          competency_match: competencyMatch,
          months_to_first_job: monthsFirst,
          monthly_income_idr: monthlyIncome,
          notes: String(raw.notes || '').slice(0, 300),
          updated_at_local: updatedLocal,
        },
      });
    } else {
      const nextVersion = existing.version + 1;
      updateTracer.run(
        waveMonths,
        statusPrimary,
        competencyMatch,
        monthsFirst,
        monthlyIncome,
        hasBiz,
        bizSurvived,
        String(raw.notes || '').slice(0, 300),
        deviceId,
        syncSource,
        actor.username,
        nextVersion,
        updatedLocal,
        now,
        clientUuid
      );
      updatedCount++;
      results.tracer.push({
        client_uuid: clientUuid,
        cohort_id: existing.cohort_id,
        status: 'updated',
        version: nextVersion,
      });
    }
  }

  // Partner / UMKM offline vacancies (Pending -> Verified workflow!)
  const getVac = db.prepare('SELECT * FROM partner_vacancies WHERE client_uuid = ?');
  const insertVac = db.prepare(`
    INSERT INTO partner_vacancies (
      client_uuid, partner_name, partner_type, province, sector, program_id,
      skkni_skill, role_title, opportunity_type, slots, verified_ref,
      is_anonymous_forecast, verification_status, verified_by, verified_at,
      submitted_by, contact_info, address, device_id, sync_source, version, updated_at_local, synced_at_server
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?)
  `);

  for (const v of vacancyList) {
    const clientUuid = String(v.client_uuid || crypto.randomUUID()).trim();
    if (!['PARTNER_UMKM', 'INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'].includes(actor.role)) {
      rejectedCount++;
      results.vacancies.push({
        client_uuid: clientUuid,
        status: 'rejected_unauthorized',
        reason: `Peran ${actor.role} tidak berwenang menginput data lowongan mitra.`,
      });
      continue;
    }
    const existing = getVac.get(clientUuid);
    if (existing) {
      duplicateSkipped++;
      results.vacancies.push({
        client_uuid: clientUuid,
        status: 'duplicate_ignored',
        verification_status: existing.verification_status,
        version: existing.version,
      });
      continue;
    }

    const partnerType = ['INDUSTRY', 'UMKM', 'INCUBATOR'].includes(v.partner_type) ? v.partner_type : 'UMKM';
    const oppType = ['KERJA', 'MAGANG', 'INKUBASI'].includes(v.opportunity_type) ? v.opportunity_type : 'KERJA';
    const prov = v.province || detectedProvince;
    detectedProvince = prov;

    // UMKM self-submissions MUST be endorsed by Operator SMK / Pejabat before going live!
    const autoVerified = ['INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'].includes(actor.role) && partnerType !== 'UMKM';
    const verStatus = autoVerified ? 'VERIFIED' : 'PENDING_VERIFICATION';
    const verBy = autoVerified ? actor.username : null;
    const verAt = autoVerified ? now : null;

    insertVac.run(
      clientUuid,
      String(v.partner_name || 'UMKM Mitra Lokal').slice(0, 100),
      partnerType,
      prov,
      String(v.sector || 'Pengolahan Pangan'),
      progMap.has(v.program_id) ? v.program_id : null,
      String(v.skkni_skill || 'SKKNI-UMKM-2026'),
      String(v.role_title || 'Tenaga Operasional').slice(0, 120),
      oppType,
      Math.max(1, Number(v.slots) || 1),
      String(v.verified_ref || actor.verified_ref || 'MENUNGGU-VERIFIKASI').slice(0, 60),
      v.is_anonymous_forecast ? 1 : 0,
      verStatus,
      verBy,
      verAt,
      actor.username,
      String(v.contact_info || '').slice(0, 120),
      String(v.address || '').slice(0, 220),
      deviceId,
      syncSource,
      v.updated_at_local || now,
      now
    );
    insertedCount++;
    results.vacancies.push({
      client_uuid: clientUuid,
      status: 'inserted',
      verification_status: verStatus,
      version: 1,
    });
  }

  const totalReceived = tracerList.length + vacancyList.length;
  const logStatus =
    conflictCount > 0 ? 'PARTIAL_CONFLICT' : rejectedCount > 0 ? 'PARTIAL_REJECTED' : 'SUCCESS';

  if (totalReceived > 0) {
    db.prepare(
      `INSERT INTO sync_logs (synced_at, device_id, province, sync_source, total_received, inserted_count, updated_count, duplicate_skipped, conflict_count, status)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      now,
      `${deviceId} (${actor.username})`,
      detectedProvince,
      syncSource,
      totalReceived,
      insertedCount,
      updatedCount,
      duplicateSkipped,
      conflictCount,
      logStatus
    );
  }

  return {
    synced_at: now,
    device_id: deviceId,
    submitted_by: actor.username,
    sync_source: syncSource,
    summary: {
      total_received: totalReceived,
      inserted_count: insertedCount,
      updated_count: updatedCount,
      duplicate_skipped: duplicateSkipped,
      conflict_count: conflictCount,
      rejected_count: rejectedCount,
      status: logStatus,
    },
    results,
  };
}

export function createSyncRouter(db) {
  const router = express.Router();

  router.get('/health', (_req, res) => {
    res.json({ ok: true, server_time: new Date().toISOString(), engine: 'node:sqlite' });
  });

  router.post(
    '/push',
    requireRoles('ALUMNI', 'INSTITUTION_OPERATOR', 'PARTNER_UMKM', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      try {
        const outcome = ingestSyncBatch(db, req.body || {}, req.user);
        res.json(outcome);
      } catch (err) {
        res.status(400).json({ error: 'Gagal memproses batch sinkronisasi', detail: err.message });
      }
    }
  );

  router.get('/pull', (req, res) => {
    const since = req.query.since;
    const recentTracer = since
      ? db
          .prepare('SELECT * FROM tracer_records WHERE synced_at_server > ? ORDER BY synced_at_server DESC LIMIT 100')
          .all(since)
      : db.prepare('SELECT * FROM tracer_records ORDER BY synced_at_server DESC LIMIT 50').all();
    const recentVacancies = db
      .prepare('SELECT * FROM partner_vacancies ORDER BY synced_at_server DESC LIMIT 50')
      .all();
    res.json({
      server_time: new Date().toISOString(),
      tracer_records: recentTracer,
      partner_vacancies: recentVacancies,
    });
  });

  router.post(
    '/simulate-server-edit',
    requireRoles('INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      const { client_uuid, new_income_idr, new_notes } = req.body || {};
      const existing = db.prepare('SELECT * FROM tracer_records WHERE client_uuid = ?').get(client_uuid);
      if (!existing) {
        return res.status(404).json({ error: 'Record tidak ditemukan di server' });
      }
      const nextVer = existing.version + 1;
      const now = new Date().toISOString();
      db.prepare(
        'UPDATE tracer_records SET version = ?, monthly_income_idr = ?, notes = ?, synced_at_server = ? WHERE client_uuid = ?'
      ).run(
        nextVer,
        new_income_idr ?? (existing.monthly_income_idr || 3000000) + 500000,
        new_notes || 'Diperbarui oleh Operator Pusat (Simulasi Konflik Versi)',
        now,
        client_uuid
      );
      const updated = db.prepare('SELECT * FROM tracer_records WHERE client_uuid = ?').get(client_uuid);
      res.json({ ok: true, record: updated });
    }
  );

  return router;
}

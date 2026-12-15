import test from 'node:test';
import assert from 'node:assert/strict';
import { createDatabase } from '../db.js';
import { createApp } from '../index.js';
import { recordsToCsv } from '../routes/transfer.js';
import { pseudonymizeCohortId } from '../privacy.js';

async function startTestServer() {
  const db = createDatabase(':memory:');
  const app = createApp(db, { port: 0 });
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  return { db, server, baseUrl };
}

async function loginAs(baseUrl, username, pin = '123456') {
  const res = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, pin }),
  });
  assert.equal(res.status, 200, `Login failed for ${username}`);
  return res.json();
}

test('1. Offline Sync Push is Idempotent (0 duplicates) with authenticated operator & valid roster', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const auth = await loginAs(baseUrl, 'op_smk_ntt');
    assert.ok(auth.token);
    assert.ok(auth.roster.length >= 4);

    const payload = {
      device_id: 'ANDR-TEST-NTT-01',
      province: 'Nusa Tenggara Timur',
      sync_source: 'api',
      tracer_records: [
        {
          client_uuid: 'uuid-test-001',
          nisn_or_nim: 'NISN-NTT-001',
          institution_id: 'SMK-NTT-02',
          program_id: 'PRG-08',
          grad_year: 2026,
          wave_months: 6,
          status_primary: 'S4_BEKERJA_DAN_WIRAUSAHA',
          competency_match: 1,
          months_to_first_job: 3.5,
          monthly_income_idr: 2800000,
          has_new_business: 1,
          business_survived_12m: 1,
          age_band: 'under_18',
          raw_name: 'Nama Siswa Rahasia',
          raw_nik: '5302010101090001',
          updated_at_local: '2026-12-13T10:00:00.000Z',
        },
      ],
      partner_vacancies: [
        {
          client_uuid: 'vac-test-001',
          partner_name: 'UMKM Tenun & Olahan Soe',
          partner_type: 'UMKM',
          province: 'Nusa Tenggara Timur',
          sector: 'Pengolahan Pangan',
          program_id: 'PRG-08',
          skkni_skill: 'SKKNI-PNG-2023-08',
          role_title: 'Operator Pengemasan Pangan',
          opportunity_type: 'KERJA',
          slots: 3,
          verified_ref: 'VERIF-SMK-NTT-02',
        },
      ],
    };

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${auth.token}`,
    };

    const r1 = await fetch(`${baseUrl}/api/sync/push`, { method: 'POST', headers, body: JSON.stringify(payload) });
    assert.equal(r1.status, 200);
    const body1 = await r1.json();
    assert.equal(body1.summary.inserted_count, 2);
    assert.equal(body1.summary.duplicate_skipped, 0);
    assert.equal(body1.results.tracer[0].is_minor_masked, 1);
    assert.ok(body1.results.tracer[0].cohort_id.startsWith('VLK-2026-'));

    // Second identical push -> 0 duplicates!
    const r2 = await fetch(`${baseUrl}/api/sync/push`, { method: 'POST', headers, body: JSON.stringify(payload) });
    const body2 = await r2.json();
    assert.equal(body2.summary.inserted_count, 0);
    assert.equal(body2.summary.duplicate_skipped, 2);
    assert.equal(body2.results.tracer[0].status, 'duplicate_ignored');
  } finally {
    server.close();
  }
});

test('2. Minor Privacy Masking (UU PDP) strips raw PII and masks SMK <18', async () => {
  const { db, server, baseUrl } = await startTestServer();
  try {
    const auth = await loginAs(baseUrl, 'op_smk_ntt');
    await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` },
      body: JSON.stringify({
        device_id: 'ANDR-PRIV-01',
        tracer_records: [
          {
            client_uuid: 'uuid-minor-001',
            nisn_or_nim: 'NISN-NTT-002',
            institution_id: 'SMK-NTT-02',
            program_id: 'PRG-08',
            grad_year: 2026,
            wave_months: 6,
            status_primary: 'S1_BEKERJA_FORMAL',
            age_band: 'under_18',
            raw_name: 'Budi Santoso',
            raw_nik: '1234567890123456',
            respondent_alias: 'budi@example.com',
          },
        ],
      }),
    });

    const row = db.prepare('SELECT * FROM tracer_records WHERE client_uuid = ?').get('uuid-minor-001');
    assert.equal(row.is_minor_masked, 1);
    assert.equal(row.submitted_by, 'op_smk_ntt');
    assert.ok(row.respondent_alias.includes('Disamarkan'));
    assert.ok(!JSON.stringify(row).includes('Budi Santoso'));
    assert.ok(!JSON.stringify(row).includes('1234567890123456'));
  } finally {
    server.close();
  }
});

test('3. Conflict Detection and Client-Wins Resolution work cleanly', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const auth = await loginAs(baseUrl, 'op_smk_jtm');
    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` };
    const baseRecord = {
      client_uuid: 'uuid-conflict-001',
      nisn_or_nim: 'NISN-JTM-001',
      institution_id: 'SMK-JTM-01',
      program_id: 'PRG-01',
      grad_year: 2026,
      wave_months: 6,
      status_primary: 'S1_BEKERJA_FORMAL',
      monthly_income_idr: 3500000,
      updated_at_local: '2026-12-13T08:00:00.000Z',
    };

    await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ device_id: 'ANDR-1', tracer_records: [baseRecord] }),
    });

    await fetch(`${baseUrl}/api/sync/simulate-server-edit`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ client_uuid: 'uuid-conflict-001', new_income_idr: 4100000 }),
    });

    const rConflict = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        device_id: 'ANDR-1',
        tracer_records: [
          {
            ...baseRecord,
            base_version: 1,
            monthly_income_idr: 3800000,
            updated_at_local: '2026-12-13T09:00:00.000Z',
          },
        ],
      }),
    });
    const cBody = await rConflict.json();
    assert.equal(cBody.summary.conflict_count, 1);
    assert.equal(cBody.results.tracer[0].status, 'conflict');

    const rResolve = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        device_id: 'ANDR-1',
        tracer_records: [
          {
            ...baseRecord,
            base_version: 1,
            force_resolution: 'client_wins',
            monthly_income_idr: 3800000,
            updated_at_local: '2026-12-13T09:00:00.000Z',
          },
        ],
      }),
    });
    const resBody = await rResolve.json();
    assert.equal(resBody.summary.updated_count, 1);
    assert.equal(resBody.results.tracer[0].version, 3);
  } finally {
    server.close();
  }
});

test('4. CSV Sneakernet Relay Import & Open Data Export work with RBAC + Roster', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const auth = await loginAs(baseUrl, 'pejabat_pusat');
    const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${auth.token}` };
    const validHash = pseudonymizeCohortId('NISN-SLS-001', 2026, 'SMK-SLS-02');
    const csvSample = recordsToCsv([
      {
        client_uuid: 'uuid-csv-001',
        cohort_id: validHash,
        institution_id: 'SMK-SLS-02',
        program_id: 'PRG-05',
        grad_year: 2026,
        wave_months: 6,
        status_primary: 'S2_BEKERJA_INFORMAL',
        competency_match: 1,
        months_to_first_job: 2,
        monthly_income_idr: 3100000,
        has_new_business: 0,
        business_survived_12m: '',
        age_band: '18_21',
        respondent_alias: 'Alumni Takalar',
        notes: 'Dikirim via CSV relay dari desa pesisir',
        updated_at_local: '2026-12-13T11:00:00.000Z',
      },
    ]);

    const rImp = await fetch(`${baseUrl}/api/transfer/import-csv`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ csv_text: csvSample, device_id: 'RELAY-SLS-01', province: 'Sulawesi Selatan' }),
    });
    assert.equal(rImp.status, 200);
    const impBody = await rImp.json();
    assert.equal(impBody.sync_source, 'csv_relay');
    assert.equal(impBody.summary.inserted_count, 1);

    const rImp2 = await fetch(`${baseUrl}/api/transfer/import-csv`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ csv_text: csvSample, device_id: 'RELAY-SLS-01', province: 'Sulawesi Selatan' }),
    });
    const impBody2 = await rImp2.json();
    assert.equal(impBody2.summary.duplicate_skipped, 1);

    const rExp = await fetch(`${baseUrl}/api/transfer/export?format=json`);
    assert.equal(rExp.status, 200);
    const expJson = await rExp.json();
    assert.ok(expJson.tracer_records.some((r) => r.client_uuid === 'uuid-csv-001'));
  } finally {
    server.close();
  }
});

test('5. Small-Sample Guard (n < 30) suppresses rankings on small NTT programs', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const res = await fetch(`${baseUrl}/api/catalog`);
    const data = await res.json();
    const prg08 = data.programs.find((p) => p.id === 'PRG-08');
    const prg01 = data.programs.find((p) => p.id === 'PRG-01');
    assert.equal(prg08.metrics.ranking_suppressed, true);
    assert.equal(prg08.metrics.employed_or_entrep_pct, null);
    assert.equal(prg01.metrics.ranking_suppressed, false);
  } finally {
    server.close();
  }
});

test('6. RBAC + Human-in-the-Loop Incentive Gate allows ONLY GOV_CENTRAL with written justification', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    // Unauthenticated -> 401
    const rNoAuth = await fetch(`${baseUrl}/api/incentives/INS-2026-01/decide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'APPROVE' }),
    });
    assert.equal(rNoAuth.status, 401);

    // Regional official or School operator -> 403 Forbidden!
    const regAuth = await loginAs(baseUrl, 'pejabat_ntt');
    const rReg = await fetch(`${baseUrl}/api/incentives/INS-2026-01/decide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${regAuth.token}` },
      body: JSON.stringify({ action: 'APPROVE', official_decision_note: 'Coba setujui dari akun Pemda' }),
    });
    assert.equal(rReg.status, 403);

    // Central official auto_approve: true -> 403 Governance Guardrail!
    const centralAuth = await loginAs(baseUrl, 'pejabat_pusat');
    const rAuto = await fetch(`${baseUrl}/api/incentives/INS-2026-01/decide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${centralAuth.token}` },
      body: JSON.stringify({ action: 'APPROVE', auto_approve: true }),
    });
    assert.equal(rAuto.status, 403);

    // Central official proper written justification -> 200 OK
    const rOk = await fetch(`${baseUrl}/api/incentives/INS-2026-01/decide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${centralAuth.token}` },
      body: JSON.stringify({
        action: 'APPROVE',
        official_decision_note: 'Disetujui setelah verifikasi kesenjangan alat praktik 3T NTT.',
      }),
    });
    assert.equal(rOk.status, 200);
    const okBody = await rOk.json();
    assert.equal(okBody.proposal.status, 'APPROVED_BY_OFFICIAL');
    assert.equal(okBody.proposal.official_nip, '197504122001122001');
  } finally {
    server.close();
  }
});

test('7. Unauthenticated & PUBLIC_CANDIDATE are blocked from /api/sync/push (401/403)', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const rAnon = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tracer_records: [] }),
    });
    assert.equal(rAnon.status, 401);

    const pubAuth = await loginAs(baseUrl, 'calon_siswa', '');
    const rPub = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${pubAuth.token}` },
      body: JSON.stringify({ tracer_records: [] }),
    });
    assert.equal(rPub.status, 403);
  } finally {
    server.close();
  }
});

test('8. Fake NISN & Cross-Institution Spoofing are REJECTED by Roster & Scope Lock', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const opNtt = await loginAs(baseUrl, 'op_smk_ntt');
    const rFake = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opNtt.token}` },
      body: JSON.stringify({
        device_id: 'ANDR-SPOOF',
        tracer_records: [
          {
            client_uuid: 'uuid-fake-nisn',
            nisn_or_nim: 'NISN-PALSU-999',
            institution_id: 'SMK-NTT-02',
            program_id: 'PRG-08',
            grad_year: 2026,
            wave_months: 6,
            status_primary: 'S1_BEKERJA_FORMAL',
          },
          {
            client_uuid: 'uuid-wrong-school',
            nisn_or_nim: 'NISN-JTM-001',
            institution_id: 'SMK-JTM-01', // op_smk_ntt trying to spoof SMKN 1 Sidoarjo!
            program_id: 'PRG-01',
            grad_year: 2026,
            wave_months: 6,
            status_primary: 'S1_BEKERJA_FORMAL',
          },
        ],
      }),
    });
    assert.equal(rFake.status, 200);
    const body = await rFake.json();
    assert.equal(body.summary.inserted_count, 0);
    assert.equal(body.summary.rejected_count, 2);
    assert.equal(body.results.tracer[0].status, 'rejected_unverified_cohort');
    assert.equal(body.results.tracer[1].status, 'rejected_wrong_institution');
  } finally {
    server.close();
  }
});

test('9. UMKM self-submission starts PENDING_VERIFICATION and requires School/Official approval', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const umkmAuth = await loginAs(baseUrl, 'umkm_soe');
    const rPush = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${umkmAuth.token}` },
      body: JSON.stringify({
        device_id: 'ANDR-UMKM-01',
        partner_vacancies: [
          {
            client_uuid: 'vac-umkm-pending-1',
            partner_name: 'Koperasi Jagung Soe',
            partner_type: 'UMKM',
            province: 'Nusa Tenggara Timur',
            sector: 'Pengolahan Pangan',
            program_id: 'PRG-08',
            role_title: 'Operator Pengemasan',
            opportunity_type: 'KERJA',
            slots: 4,
          },
        ],
      }),
    });
    const pushBody = await rPush.json();
    assert.equal(pushBody.results.vacancies[0].verification_status, 'PENDING_VERIFICATION');

    // UMKM cannot self-verify its own vacancy! -> 403
    const rSelfVer = await fetch(`${baseUrl}/api/vacancies/vac-umkm-pending-1/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${umkmAuth.token}` },
      body: JSON.stringify({ decision: 'VERIFIED' }),
    });
    assert.equal(rSelfVer.status, 403);

    // Operator SMK endorses it -> 200 VERIFIED!
    const opAuth = await loginAs(baseUrl, 'op_smk_ntt');
    const rApprove = await fetch(`${baseUrl}/api/vacancies/vac-umkm-pending-1/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opAuth.token}` },
      body: JSON.stringify({ decision: 'VERIFIED', note: 'Terverifikasi fisik oleh SMK' }),
    });
    assert.equal(rApprove.status, 200);
    const appBody = await rApprove.json();
    assert.equal(appBody.vacancy.verification_status, 'VERIFIED');
    assert.ok(appBody.vacancy.verified_by.includes('op_smk_ntt'));
  } finally {
    server.close();
  }
});

test('10. HMAC-SHA256 Token expires in 90 days & 5x failed PIN triggers HTTP 429 Anti Brute-Force Lockout', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const auth = await loginAs(baseUrl, 'op_smk_ntt');
    assert.equal(auth.token_ttl_days, 90);
    const payloadJson = JSON.parse(Buffer.from(auth.token.split('.')[0], 'base64url').toString('utf8'));
    const ttlDays = Math.round(
      (new Date(payloadJson.expires_at).getTime() - new Date(payloadJson.issued_at).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    assert.equal(ttlDays, 90);

    // 4 wrong PIN attempts -> 401 with remaining count
    for (let i = 1; i <= 4; i++) {
      const r = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: 'op_smk_jtm', pin: '000000' }),
      });
      assert.equal(r.status, 401);
      const b = await r.json();
      assert.equal(b.attempts_remaining, 5 - i);
    }

    // 5th wrong PIN attempt -> 429 Locked!
    const r5 = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'op_smk_jtm', pin: '000000' }),
    });
    assert.equal(r5.status, 429);

    // Even valid PIN is blocked while locked!
    const rLocked = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'op_smk_jtm', pin: '123456' }),
    });
    assert.equal(rLocked.status, 429);
  } finally {
    server.close();
  }
});

test('11. Revoking a lost/stolen device_id immediately blocks its 90-day offline token (HTTP 401)', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const rLogin = await fetch(`${baseUrl}/api/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'op_smk_ntt', pin: '123456', device_id: 'ANDR-STOLEN-99' }),
    });
    const opAuth = await rLogin.json();

    const centralAuth = await loginAs(baseUrl, 'pejabat_pusat');
    const rRevoke = await fetch(`${baseUrl}/api/auth/revoke-device`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${centralAuth.token}` },
      body: JSON.stringify({ device_id: 'ANDR-STOLEN-99' }),
    });
    assert.equal(rRevoke.status, 200);

    // Stolen phone tries to sync -> rejected with 401 DEVICE REVOKED!
    const rSync = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opAuth.token}` },
      body: JSON.stringify({ device_id: 'ANDR-STOLEN-99', tracer_records: [] }),
    });
    assert.equal(rSync.status, 401);
    const syncErr = await rSync.json();
    assert.ok(syncErr.error.includes('DICABUT'));
  } finally {
    server.close();
  }
});

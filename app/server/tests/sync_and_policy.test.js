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

test('12. UMKM can mark own vacancy FILLED/WITHDRAWN (deducts active demand slots) & cannot close others (403)', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const umkmAuth = await loginAs(baseUrl, 'umkm_soe');
    const opNtt = await loginAs(baseUrl, 'op_smk_ntt');

    // UMKM submits a new vacancy
    await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${umkmAuth.token}` },
      body: JSON.stringify({
        device_id: 'ANDR-UMKM-CLOSE',
        partner_vacancies: [
          {
            client_uuid: 'vac-umkm-fill-test',
            partner_name: 'Koperasi Pangan & Tenun Soe',
            partner_type: 'UMKM',
            province: 'Nusa Tenggara Timur',
            sector: 'Pengolahan Pangan',
            program_id: 'PRG-08',
            skkni_skill: 'SKKNI-PANGAN-PACK-01',
            role_title: 'Teknisi Pengemasan Kering',
            opportunity_type: 'KERJA',
            slots: 5,
            contact_info: 'WA 0812-9988-7766 (Ibu Sari)',
            address: 'Jl. Diponegoro No. 14, Soe, TTS, NTT',
          },
        ],
      }),
    });

    // School approves it -> now counted in active demand
    const rVer = await fetch(`${baseUrl}/api/vacancies/vac-umkm-fill-test/verify`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opNtt.token}` },
      body: JSON.stringify({ decision: 'VERIFIED' }),
    });
    assert.equal(rVer.status, 200);

    const sumBefore = await (await fetch(`${baseUrl}/api/dashboard/summary`)).json();
    const nttFoodBefore = sumBefore.demand_by_sector.find(
      (d) => d.province === 'Nusa Tenggara Timur' && d.sector === 'Pengolahan Pangan'
    );
    assert.ok(nttFoodBefore && nttFoodBefore.total_slots >= 5);

    // UMKM marks its own vacancy as FILLED -> 200 & slots move from total_slots to filled_slots!
    const rFill = await fetch(`${baseUrl}/api/vacancies/vac-umkm-fill-test/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${umkmAuth.token}` },
      body: JSON.stringify({ vacancy_status: 'FILLED', reason: '5 lulusan SMKN 2 Soe sudah diterima' }),
    });
    assert.equal(rFill.status, 200);
    const fillBody = await rFill.json();
    assert.equal(fillBody.vacancy.vacancy_status, 'FILLED');
    assert.equal(fillBody.vacancy.contact_info, 'WA 0812-9988-7766 (Ibu Sari)');
    assert.equal(fillBody.vacancy.address, 'Jl. Diponegoro No. 14, Soe, TTS, NTT');

    const sumAfter = await (await fetch(`${baseUrl}/api/dashboard/summary`)).json();
    const nttFoodAfter = sumAfter.demand_by_sector.find(
      (d) => d.province === 'Nusa Tenggara Timur' && d.sector === 'Pengolahan Pangan'
    );
    assert.equal(nttFoodAfter.total_slots, nttFoodBefore.total_slots - 5);
    assert.ok(nttFoodAfter.filled_slots >= 5);

    // UMKM tries to withdraw a seeded vacancy belonging to another company -> 403 Ownership Lock!
    const allVacs = await (await fetch(`${baseUrl}/api/vacancies`)).json();
    const otherVac = allVacs.vacancies.find((v) => v.submitted_by === 'seed');
    assert.ok(otherVac);
    const rOther = await fetch(`${baseUrl}/api/vacancies/${otherVac.client_uuid}/status`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${umkmAuth.token}` },
      body: JSON.stringify({ vacancy_status: 'WITHDRAWN' }),
    });
    assert.equal(rOther.status, 403);
  } finally {
    server.close();
  }
});

test('13. SMK Operator receives industry demand with SKKNI skills, roles, and k-anonymity metadata', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const opNtt = await loginAs(baseUrl, 'op_smk_ntt');
    const res = await fetch(`${baseUrl}/api/dashboard/summary`, {
      headers: { Authorization: `Bearer ${opNtt.token}` },
    });
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.ok(Array.isArray(body.demand_by_sector) && body.demand_by_sector.length > 0);
    const first = body.demand_by_sector[0];
    assert.ok(Array.isArray(first.top_skills));
    assert.ok(Array.isArray(first.top_roles));
    assert.equal(typeof first.filled_slots, 'number');
    assert.equal(typeof first.k_anonymity_applied, 'boolean');
  } finally {
    server.close();
  }
});

test('14. 14-Day Verification Embargo hides public metrics while allowing own SMK preview & blocks cross-school toggle (403)', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    const opJtm = await loginAs(baseUrl, 'op_smk_jtm'); // SMKN 1 Sidoarjo -> PRG-01 (n >= 30)
    const opNtt = await loginAs(baseUrl, 'op_smk_ntt'); // SMKN 2 Soe (different school)

    // Cross-school embargo toggle must fail -> 403
    const rCross = await fetch(`${baseUrl}/api/programs/PRG-01/embargo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opNtt.token}` },
      body: JSON.stringify({ embargo_status: 'EMBARGO_14_DAYS' }),
    });
    assert.equal(rCross.status, 403);

    // Owning SMK activates 14-day embargo on PRG-01 -> 200
    const rOn = await fetch(`${baseUrl}/api/programs/PRG-01/embargo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opJtm.token}` },
      body: JSON.stringify({
        embargo_status: 'EMBARGO_14_DAYS',
        embargo_note: 'Audit internal angka kohort sebelum PPDB',
      }),
    });
    assert.equal(rOn.status, 200);
    const onBody = await rOn.json();
    assert.equal(onBody.program.embargo_status, 'EMBARGO_14_DAYS');
    assert.equal(onBody.program.metrics.embargo_active, true);
    assert.equal(onBody.program.metrics.embargo_private_preview, true);

    // Public viewer calls /api/catalog -> PRG-01 metrics MUST be suppressed!
    const pubCat = await (await fetch(`${baseUrl}/api/catalog`)).json();
    const pubPrg1 = pubCat.programs.find((p) => p.id === 'PRG-01');
    assert.equal(pubPrg1.metrics.embargo_active, true);
    assert.equal(pubPrg1.metrics.ranking_suppressed, true);
    assert.equal(pubPrg1.metrics.employed_or_entrep_pct, null);

    // Owning SMK releases embargo -> PUBLISHED restores public metrics!
    const rOff = await fetch(`${baseUrl}/api/programs/PRG-01/embargo`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${opJtm.token}` },
      body: JSON.stringify({ embargo_status: 'PUBLISHED' }),
    });
    assert.equal(rOff.status, 200);

    const pubCatAfter = await (await fetch(`${baseUrl}/api/catalog`)).json();
    const pubPrg1After = pubCatAfter.programs.find((p) => p.id === 'PRG-01');
    assert.equal(pubPrg1After.metrics.embargo_active, false);
    assert.equal(pubPrg1After.metrics.ranking_suppressed, false);
    assert.notEqual(pubPrg1After.metrics.employed_or_entrep_pct, null);
  } finally {
    server.close();
  }
});

test('15. Incentive composite_score is dynamically computed from live tracer_records and partner_vacancies & locks on decision', async () => {
  const { db, server, baseUrl } = await startTestServer();
  try {
    const beforeRes = await fetch(`${baseUrl}/api/incentives`);
    assert.equal(beforeRes.status, 200);
    const beforeData = await beforeRes.json();
    const beforeNtt = beforeData.proposals.find((p) => p.id === 'INS-2026-01');
    assert.ok(beforeNtt);
    assert.equal(beforeNtt.score_mode, 'LIVE_DYNAMIC');
    assert.equal(beforeNtt.score_breakdown.source, 'live_db_computation');
    assert.equal(beforeNtt.equity_3t_bonus, 15);

    const initialGap = beforeNtt.gap_score;
    const initialComposite = beforeNtt.composite_score;
    const initialSlots = beforeNtt.score_breakdown.verified_open_slots;

    // Insert additional unmatched/job-seeking tracer records + a verified OPEN vacancy in NTT Pengolahan Pangan
    const now = new Date().toISOString();
    const insTracer = db.prepare(`
      INSERT INTO tracer_records (
        client_uuid, cohort_id, institution_id, program_id, grad_year, wave_months,
        status_primary, competency_match, age_band, is_minor_masked, respondent_alias,
        province, device_id, sync_source, submitted_by, version, updated_at_local, synced_at_server
      ) VALUES (?, ?, 'SMK-NTT-02', 'PRG-08', 2026, 6, 'S7_MENCARI_KERJA', 0, 'under_18', 1, 'Lulusan SMK',
        'Nusa Tenggara Timur', 'TEST-DEV', 'api', 'op_smk_ntt', 1, ?, ?)
    `);
    for (let i = 1; i <= 5; i++) {
      insTracer.run(`dyn-tr-${i}`, `VLK-2026-DYN00000000${i}`, now, now);
    }

    db.prepare(`
      INSERT INTO partner_vacancies (
        client_uuid, partner_name, partner_type, province, sector, program_id,
        skkni_skill, role_title, opportunity_type, slots, verified_ref,
        verification_status, vacancy_status, updated_at_local, synced_at_server
      ) VALUES ('dyn-vac-1', 'Koperasi Pangan Timor', 'UMKM', 'Nusa Tenggara Timur', 'Pengolahan Pangan', 'PRG-08',
        'SKKNI-PNG-2023-08', 'Teknisi Rantai Dingin', 'KERJA', 10, 'REF-DYN-1', 'VERIFIED', 'OPEN', ?, ?)
    `).run(now, now);

    const afterAddData = await (await fetch(`${baseUrl}/api/incentives`)).json();
    const afterAddNtt = afterAddData.proposals.find((p) => p.id === 'INS-2026-01');
    assert.equal(afterAddNtt.score_breakdown.verified_open_slots, initialSlots + 10);
    assert.ok(afterAddNtt.gap_score > initialGap, `Expected gap_score (${afterAddNtt.gap_score}) > ${initialGap}`);
    assert.ok(afterAddNtt.composite_score > initialComposite, `Expected composite_score (${afterAddNtt.composite_score}) > ${initialComposite}`);

    // Official approves -> snapshot is locked at decision time
    const centralAuth = await loginAs(baseUrl, 'pejabat_pusat');
    const decideRes = await fetch(`${baseUrl}/api/incentives/INS-2026-01/decide`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${centralAuth.token}` },
      body: JSON.stringify({
        action: 'APPROVE',
        official_name: 'Dr. Pejabat Pusat',
        official_nip: '197501012000011001',
        official_decision_note: 'Disetujui berdasarkan skor kesenjangan dinamis terbaru dan prioritas 3T.',
      }),
    });
    assert.equal(decideRes.status, 200);
    const decidedBody = await decideRes.json();
    assert.equal(decidedBody.proposal.composite_score, afterAddNtt.composite_score);
    assert.equal(decidedBody.proposal.score_mode, 'LOCKED_AT_DECISION');

    // Subsequent DB change must NOT mutate the locked official decision snapshot
    db.prepare(`UPDATE partner_vacancies SET vacancy_status = 'FILLED' WHERE client_uuid = 'dyn-vac-1'`).run();
    const afterLockData = await (await fetch(`${baseUrl}/api/incentives`)).json();
    const lockedNtt = afterLockData.proposals.find((p) => p.id === 'INS-2026-01');
    assert.equal(lockedNtt.score_mode, 'LOCKED_AT_DECISION');
    assert.equal(lockedNtt.composite_score, afterAddNtt.composite_score);
  } finally {
    server.close();
  }
});

test('16. ALUMNI login (username or NISN) can submit own Tracer Study only and is blocked from other alumni / vacancies / privileged actions', async () => {
  const { server, baseUrl } = await startTestServer();
  try {
    // Login via username
    const authUser = await loginAs(baseUrl, 'alumni_soe', '123456');
    assert.equal(authUser.user.role, 'ALUMNI');
    assert.equal(authUser.user.nisn_demo_code, 'NISN-NTT-001');
    assert.equal(authUser.roster.length, 1);
    assert.equal(authUser.roster[0].nisn_demo_code, 'NISN-NTT-001');

    // Also supports login directly with NISN
    const authNisn = await loginAs(baseUrl, 'NISN-NTT-001', '123456');
    assert.equal(authNisn.user.username, 'alumni_soe');

    const headers = {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${authUser.token}`,
    };

    // Submit own tracer -> OK; another alumni's NISN -> rejected_other_alumni; vacancy -> rejected_unauthorized
    const pushRes = await fetch(`${baseUrl}/api/sync/push`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        device_id: 'ANDR-ALUMNI-01',
        province: 'Nusa Tenggara Timur',
        tracer_records: [
          {
            client_uuid: 'uuid-alumni-self-001',
            nisn_or_nim: 'NISN-NTT-001',
            institution_id: 'SMK-NTT-02',
            program_id: 'PRG-08',
            grad_year: 2026,
            wave_months: 6,
            status_primary: 'S1_BEKERJA_FORMAL',
            competency_match: 1,
            monthly_income_idr: 2700000,
            age_band: '18_21',
          },
          {
            client_uuid: 'uuid-alumni-other-002',
            nisn_or_nim: 'NISN-NTT-002',
            institution_id: 'SMK-NTT-02',
            program_id: 'PRG-08',
            grad_year: 2026,
            wave_months: 6,
            status_primary: 'S1_BEKERJA_FORMAL',
          },
        ],
        partner_vacancies: [
          {
            client_uuid: 'vac-alumni-blocked-001',
            partner_name: 'Usaha Uji',
            partner_type: 'UMKM',
            province: 'Nusa Tenggara Timur',
            sector: 'Pengolahan Pangan',
            role_title: 'Operator',
            slots: 1,
          },
        ],
      }),
    });
    assert.equal(pushRes.status, 200);
    const pushBody = await pushRes.json();
    assert.equal(pushBody.summary.inserted_count, 1);
    assert.equal(pushBody.summary.rejected_count, 2);
    assert.equal(pushBody.results.tracer[0].status, 'inserted');
    assert.equal(pushBody.results.tracer[1].status, 'rejected_other_alumni');
    assert.equal(pushBody.results.vacancies[0].status, 'rejected_unauthorized');

    // Privileged endpoints must return 403
    const embRes = await fetch(`${baseUrl}/api/programs/PRG-08/embargo`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ embargo_status: 'EMBARGO_14_DAYS' }),
    });
    assert.equal(embRes.status, 403);
  } finally {
    server.close();
  }
});

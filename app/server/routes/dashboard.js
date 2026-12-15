import os from 'node:os';
import express from 'express';
import { K_ANONYMITY_THRESHOLD, STATUS_DEFINITIONS } from '../privacy.js';
import { computeProgramCatalog, median } from './catalog.js';

export function getLanAddresses() {
  const nets = os.networkInterfaces();
  const addresses = [];
  for (const [name, list] of Object.entries(nets)) {
    if (!list) continue;
    for (const net of list) {
      if (net.family === 'IPv4' && !net.internal) {
        addresses.push({ interface: name, address: net.address });
      }
    }
  }
  return addresses;
}

export function createDashboardRouter(db, portRef) {
  const router = express.Router();

  router.get('/summary', (req, res) => {
    const institutions = db.prepare('SELECT * FROM institutions').all();
    const programs = computeProgramCatalog(db);
    const records = db.prepare('SELECT * FROM tracer_records').all();
    const vacancies = db.prepare('SELECT * FROM partner_vacancies').all();
    const syncLogs = db.prepare('SELECT * FROM sync_logs ORDER BY id DESC LIMIT 20').all();

    const totalCohort = institutions.reduce((s, i) => s + i.cohort_size, 0);
    const totalRespondents = records.length;
    const responseRatePct = totalCohort > 0 ? Math.min(100, Math.round((totalRespondents / totalCohort) * 1000) / 10) : 0;

    let employedOrEntrep = 0;
    let competencyMatched = 0;
    const monthsToJob = [];
    const incomes = [];
    let bizTotal = 0;
    let bizSurvived = 0;
    let minorMaskedCount = 0;

    const statusCounts = {};
    for (const k of Object.keys(STATUS_DEFINITIONS)) statusCounts[k] = 0;

    for (const r of records) {
      const def = STATUS_DEFINITIONS[r.status_primary] || STATUS_DEFINITIONS.S7_MENCARI_KERJA;
      statusCounts[r.status_primary] = (statusCounts[r.status_primary] || 0) + 1;
      if (r.is_minor_masked) minorMaskedCount++;
      if (def.employedOrEntrep) {
        employedOrEntrep++;
        if (r.competency_match) competencyMatched++;
        if (r.months_to_first_job != null) monthsToJob.push(r.months_to_first_job);
        if (r.monthly_income_idr != null) incomes.push(r.monthly_income_idr);
      }
      if (r.has_new_business) {
        bizTotal++;
        if (r.business_survived_12m === 1) bizSurvived++;
      }
    }

    const activePartnerPrograms = programs.filter((p) => p.active_partners_count >= 3).length;

    // Provincial breakdown (Jatim, Sulsel, NTT)
    const provinces = ['Jawa Timur', 'Sulawesi Selatan', 'Nusa Tenggara Timur'].map((prov) => {
      const pInst = institutions.filter((i) => i.province === prov);
      const pCohort = pInst.reduce((s, i) => s + i.cohort_size, 0);
      const pRecs = records.filter((r) => r.province === prov);
      const pEmp = pRecs.filter((r) => STATUS_DEFINITIONS[r.status_primary]?.employedOrEntrep).length;
      const pMatch = pRecs.filter(
        (r) => STATUS_DEFINITIONS[r.status_primary]?.employedOrEntrep && r.competency_match
      ).length;
      const pOfflineSynced = pRecs.filter((r) => r.sync_source !== 'seed').length;
      return {
        province: prov,
        institutions_count: pInst.length,
        cohort_size: pCohort,
        respondents: pRecs.length,
        response_rate_pct: pCohort > 0 ? Math.min(100, Math.round((pRecs.length / pCohort) * 1000) / 10) : 0,
        employed_pct: pRecs.length > 0 ? Math.round((pEmp / pRecs.length) * 1000) / 10 : 0,
        competency_match_pct: pEmp > 0 ? Math.round((pMatch / pEmp) * 1000) / 10 : 0,
        live_synced_records: pOfflineSynced,
      };
    });

    // Competency gap with k-anonymity protection (ONLY count VERIFIED vacancies; separate OPEN vs FILLED!)
    const verifiedVacancies = vacancies.filter((v) => (v.verification_status || 'VERIFIED') === 'VERIFIED');
    const pendingVacancies = vacancies.filter((v) => v.verification_status === 'PENDING_VERIFICATION');

    const sectorGroups = new Map();
    for (const v of verifiedVacancies) {
      const key = `${v.province}||${v.sector}`;
      if (!sectorGroups.has(key)) {
        sectorGroups.set(key, {
          province: v.province,
          sector: v.sector,
          partners: new Set(),
          total_slots: 0,
          umkm_slots: 0,
          filled_slots: 0,
          skills: new Set(),
          roles: new Set(),
        });
      }
      const g = sectorGroups.get(key);
      const vStatus = v.vacancy_status || 'OPEN';
      if (vStatus === 'OPEN') {
        g.partners.add(v.partner_name);
        g.total_slots += v.slots;
        if (v.partner_type === 'UMKM') g.umkm_slots += v.slots;
        if (v.skkni_skill) g.skills.add(v.skkni_skill);
        if (v.role_title) g.roles.add(v.role_title);
      } else if (vStatus === 'FILLED') {
        g.filled_slots += v.slots;
      }
    }

    const demandBySector = Array.from(sectorGroups.values()).map((g) => ({
      province: g.province,
      sector: g.sector,
      partner_count: g.partners.size,
      total_slots: g.total_slots,
      umkm_slots: g.umkm_slots,
      filled_slots: g.filled_slots,
      top_skills: Array.from(g.skills).slice(0, 6),
      top_roles: Array.from(g.roles).slice(0, 6),
      k_anonymity_applied: g.partners.size < K_ANONYMITY_THRESHOLD,
      visibility_note:
        g.partners.size < K_ANONYMITY_THRESHOLD
          ? `Agregat klaster (<${K_ANONYMITY_THRESHOLD} mitra — identitas perusahaan dirahasiakan)`
          : 'Memenuhi k-anonymity (≥5 mitra)',
    }));

    // Sync reliability telemetry
    const totalSyncReceived = syncLogs.reduce((s, l) => s + l.total_received, 0);
    const totalConflicts = syncLogs.reduce((s, l) => s + l.conflict_count, 0);
    const syncSuccessRatePct =
      totalSyncReceived > 0
        ? Math.round(((totalSyncReceived - totalConflicts) / totalSyncReceived) * 1000) / 10
        : 100;

    const hostHeader = req.get('host');
    const proto = req.headers['x-forwarded-proto'] || req.protocol || 'http';

    res.json({
      generated_at: new Date().toISOString(),
      mov_kpis: {
        response_rate_pct: { value: responseRatePct, baseline: 55, target: 80, denominator: `${totalRespondents} / ${totalCohort} lulusan pilot` },
        employed_or_entrep_pct: {
          value: totalRespondents > 0 ? Math.round((employedOrEntrep / totalRespondents) * 1000) / 10 : 0,
          baseline: 62,
          target: 70,
          denominator: `${employedOrEntrep} / ${totalRespondents} responden (eksklusif anti hitung ganda)`,
        },
        competency_match_pct: {
          value: employedOrEntrep > 0 ? Math.round((competencyMatched / employedOrEntrep) * 1000) / 10 : 0,
          baseline: 48,
          target: 58,
          denominator: `${competencyMatched} / ${employedOrEntrep} lulusan bekerja`,
        },
        median_months_to_job: { value: median(monthsToJob), baseline: 5.0, target: 4.0 },
        business_survival_12m_pct: {
          value: bizTotal > 0 ? Math.round((bizSurvived / bizTotal) * 1000) / 10 : 0,
          baseline: 40,
          target: 48,
          denominator: `${bizSurvived} / ${bizTotal} usaha baru terpantau`,
        },
        median_income_idr: { value: median(incomes), baseline: 3200000, target: 3500000 },
        active_partner_programs_pct: {
          value: programs.length > 0 ? Math.round((activePartnerPrograms / programs.length) * 1000) / 10 : 0,
          baseline: 35,
          target: 65,
          denominator: `${activePartnerPrograms} / ${programs.length} program pilot`,
        },
      },
      privacy_telemetry: {
        minor_records_masked: minorMaskedCount,
        small_sample_programs_suppressed: programs.filter((p) => p.metrics.ranking_suppressed).length,
        total_programs: programs.length,
        sync_success_rate_pct: syncSuccessRatePct,
        pending_vacancies_count: pendingVacancies.length,
      },
      status_breakdown: statusCounts,
      provinces,
      demand_by_sector: demandBySector,
      recent_sync_logs: syncLogs,
      recent_live_records: records.filter((r) => r.sync_source !== 'seed').slice(-15).reverse(),
      recent_vacancies: vacancies
        .slice()
        .sort((a, b) => (a.verification_status === 'PENDING_VERIFICATION' ? -1 : 1) - (b.verification_status === 'PENDING_VERIFICATION' ? -1 : 1))
        .slice(0, 20),
      connection_info: {
        current_url: `${proto}://${hostHeader}`,
        port: portRef.port,
        lan_ips: getLanAddresses().map((x) => ({
          ...x,
          url: `http://${x.address}:${portRef.port}`,
        })),
      },
    });
  });

  return router;
}

import express from 'express';
import { STATUS_DEFINITIONS, evaluateSampleGuard, wilsonCI } from '../privacy.js';

export function median(values) {
  const nums = values.filter((v) => typeof v === 'number' && !Number.isNaN(v)).sort((a, b) => a - b);
  if (nums.length === 0) return null;
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 !== 0 ? nums[mid] : Math.round(((nums[mid - 1] + nums[mid]) / 2) * 10) / 10;
}

export function computeProgramCatalog(db, filters = {}) {
  const programs = db
    .prepare(
      `SELECT p.*, i.name AS institution_name, i.level AS institution_level,
              i.province, i.district, i.connectivity_tier, i.umr_idr
       FROM programs p
       JOIN institutions i ON p.institution_id = i.id
       ORDER BY i.province, p.name`
    )
    .all();

  const records = db.prepare('SELECT * FROM tracer_records').all();
  const byProg = new Map();
  for (const r of records) {
    if (!byProg.has(r.program_id)) byProg.set(r.program_id, []);
    byProg.get(r.program_id).push(r);
  }

  let items = programs.map((p) => {
    const recs = byProg.get(p.id) || [];
    const n = recs.length;
    const responseRatePct = p.cohort_target > 0 ? Math.min(100, Math.round((n / p.cohort_target) * 1000) / 10) : 0;

    let employedCount = 0;
    let studyOnlyCount = 0;
    let matchCount = 0;
    const monthsArr = [];
    const incomeArr = [];
    let bizTotal = 0;
    let bizSurvived = 0;

    for (const r of recs) {
      const def = STATUS_DEFINITIONS[r.status_primary] || STATUS_DEFINITIONS.S7_MENCARI_KERJA;
      if (def.employedOrEntrep) {
        employedCount++;
        if (r.competency_match) matchCount++;
        if (r.months_to_first_job != null) monthsArr.push(r.months_to_first_job);
        if (r.monthly_income_idr != null) incomeArr.push(r.monthly_income_idr);
      } else if (def.excludeFromJobSeekerDenom) {
        studyOnlyCount++;
      }
      if (r.has_new_business) {
        bizTotal++;
        if (r.business_survived_12m === 1) bizSurvived++;
      }
    }

    const guard = evaluateSampleGuard(n, responseRatePct);
    const employedPct = n > 0 ? Math.round((employedCount / n) * 1000) / 10 : null;
    const compMatchPct = employedCount > 0 ? Math.round((matchCount / employedCount) * 1000) / 10 : null;
    const medMonths = median(monthsArr);
    const medIncome = median(incomeArr);
    const umrRatio = medIncome && p.umr_idr ? Math.round((medIncome / p.umr_idr) * 100) / 100 : null;
    const ci = wilsonCI(employedCount, n);

    return {
      ...p,
      metrics: {
        sample_count: n,
        response_rate_pct: responseRatePct,
        ranking_suppressed: guard.ranking_suppressed,
        guard_reason: guard.guard_reason,
        // When n < 30, hide single-point ranking score to prevent misleading rankings (Soal 8c)
        employed_or_entrep_pct: guard.ranking_suppressed ? null : employedPct,
        employed_ci_95: guard.ranking_suppressed ? null : ci,
        competency_match_pct: guard.ranking_suppressed ? null : compMatchPct,
        median_months_to_job: guard.ranking_suppressed ? null : medMonths,
        median_income_idr: guard.ranking_suppressed ? null : medIncome,
        umr_ratio: guard.ranking_suppressed ? null : umrRatio,
        study_lanjut_pct: n > 0 ? Math.round((studyOnlyCount / n) * 1000) / 10 : null,
        business_tracked: bizTotal,
        business_survival_pct: bizTotal >= 5 ? Math.round((bizSurvived / bizTotal) * 1000) / 10 : null,
      },
    };
  });

  if (filters.province && filters.province !== 'ALL') {
    items = items.filter((x) => x.province === filters.province);
  }
  if (filters.sector && filters.sector !== 'ALL') {
    items = items.filter((x) => x.sector === filters.sector);
  }
  if (filters.level && filters.level !== 'ALL') {
    items = items.filter((x) => x.institution_level === filters.level);
  }

  return items;
}

export function createCatalogRouter(db) {
  const router = express.Router();

  router.get('/institutions', (_req, res) => {
    const institutions = db.prepare('SELECT * FROM institutions ORDER BY province, level, name').all();
    res.json({ institutions });
  });

  router.get('/catalog', (req, res) => {
    const items = computeProgramCatalog(db, {
      province: req.query.province,
      sector: req.query.sector,
      level: req.query.level,
    });
    res.json({
      generated_at: new Date().toISOString(),
      small_sample_threshold: 30,
      policy_note:
        'Peringkat otomatis dinonaktifkan untuk program dengan sampel n < 30 atau respons < 50% (Safeguard Kualitas Data Soal 8c). Data pribadi siswa SMK (<18 th) tidak dipublikasikan (UU PDP).',
      programs: items,
    });
  });

  // Single offline bootstrap payload cached by Android PWA during Field Provisioning
  router.get('/bootstrap', (_req, res) => {
    const institutions = db.prepare('SELECT * FROM institutions ORDER BY province, name').all();
    const programs = computeProgramCatalog(db);
    const recentVacancies = db
      .prepare('SELECT * FROM partner_vacancies ORDER BY synced_at_server DESC LIMIT 40')
      .all();
    res.json({
      synced_at: new Date().toISOString(),
      institutions,
      programs,
      vacancies: recentVacancies,
    });
  });

  return router;
}

import express from 'express';
import { requireRoles } from '../auth.js';
import { STATUS_DEFINITIONS, evaluateSampleGuard, wilsonCI } from '../privacy.js';

export function median(values) {
  const nums = values.filter((v) => typeof v === 'number' && !Number.isNaN(v)).sort((a, b) => a - b);
  if (nums.length === 0) return null;
  const mid = Math.floor(nums.length / 2);
  return nums.length % 2 !== 0 ? nums[mid] : Math.round(((nums[mid - 1] + nums[mid]) / 2) * 10) / 10;
}

export function computeProgramCatalog(db, filters = {}, viewer = null) {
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
    const isEmbargoed = p.embargo_status === 'EMBARGO_14_DAYS' || p.embargo_status === 'EMBARGO';
    const canPreviewPrivate =
      viewer &&
      (viewer.role === 'GOV_CENTRAL' ||
        viewer.role === 'GOV_REGIONAL' ||
        (viewer.role === 'INSTITUTION_OPERATOR' && viewer.institution_id === p.institution_id));
    const hideForEmbargo = isEmbargoed && !canPreviewPrivate;
    const hideMetrics = guard.ranking_suppressed || hideForEmbargo;

    const employedPct = n > 0 ? Math.round((employedCount / n) * 1000) / 10 : null;
    const compMatchPct = employedCount > 0 ? Math.round((matchCount / employedCount) * 1000) / 10 : null;
    const medMonths = median(monthsArr);
    const medIncome = median(incomeArr);
    const umrRatio = medIncome && p.umr_idr ? Math.round((medIncome / p.umr_idr) * 100) / 100 : null;
    const ci = wilsonCI(employedCount, n);

    const guardReason = hideForEmbargo
      ? `Dalam Masa Embargo Verifikasi 14 Hari${p.embargo_until ? ` (s.d. ${p.embargo_until.slice(0, 10)})` : ''} — sekolah/kampus sedang meninjau draf data sebelum publikasi (Soal 3d).`
      : guard.guard_reason;

    return {
      ...p,
      metrics: {
        sample_count: n,
        response_rate_pct: responseRatePct,
        embargo_active: isEmbargoed,
        embargo_private_preview: isEmbargoed && Boolean(canPreviewPrivate),
        ranking_suppressed: hideMetrics,
        guard_reason: guardReason,
        // Hide single-point metrics when n < 30 OR when program is under 14-day verification embargo for public viewers
        employed_or_entrep_pct: hideMetrics ? null : employedPct,
        employed_ci_95: hideMetrics ? null : ci,
        competency_match_pct: hideMetrics ? null : compMatchPct,
        median_months_to_job: hideMetrics ? null : medMonths,
        median_income_idr: hideMetrics ? null : medIncome,
        umr_ratio: hideMetrics ? null : umrRatio,
        study_lanjut_pct: hideForEmbargo ? null : n > 0 ? Math.round((studyOnlyCount / n) * 1000) / 10 : null,
        business_tracked: bizTotal,
        business_survival_pct: hideForEmbargo ? null : bizTotal >= 5 ? Math.round((bizSurvived / bizTotal) * 1000) / 10 : null,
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
    const items = computeProgramCatalog(
      db,
      {
        province: req.query.province,
        sector: req.query.sector,
        level: req.query.level,
      },
      req.user || null
    );
    res.json({
      generated_at: new Date().toISOString(),
      small_sample_threshold: 30,
      policy_note:
        'Peringkat otomatis dinonaktifkan untuk program dengan sampel n < 30, respons < 50%, atau sedang dalam Embargo Verifikasi 14 Hari (Soal 3d & 8c). Data pribadi siswa SMK (<18 th) tidak dipublikasikan (UU PDP).',
      programs: items,
    });
  });

  // 14-Day Verification Embargo Toggle (Soal 3d & 5b — Own School or Gov Official)
  router.post(
    '/programs/:id/embargo',
    requireRoles('INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      const { id } = req.params;
      const { embargo_status, embargo_note } = req.body || {};
      const nextStatus = String(embargo_status || '').toUpperCase();

      if (!['EMBARGO_14_DAYS', 'PUBLISHED'].includes(nextStatus)) {
        return res.status(400).json({ error: 'embargo_status harus EMBARGO_14_DAYS atau PUBLISHED.' });
      }

      const existing = db.prepare('SELECT * FROM programs WHERE id = ?').get(id);
      if (!existing) {
        return res.status(404).json({ error: 'Program tidak ditemukan.' });
      }

      if (req.user.role === 'INSTITUTION_OPERATOR' && existing.institution_id !== req.user.institution_id) {
        return res.status(403).json({
          error: 'AKSES DITOLAK (INSTITUTION SCOPE LOCK)',
          detail: 'Operator SMK/Kampus hanya dapat mengatur Embargo 14 Hari untuk program miliknya sendiri.',
        });
      }

      const now = Date.now();
      const embargoUntil =
        nextStatus === 'EMBARGO_14_DAYS' ? new Date(now + 14 * 24 * 60 * 60 * 1000).toISOString() : null;
      const actorLabel = `${req.user.display_name} (${req.user.username})`;

      db.prepare(
        `UPDATE programs
         SET embargo_status = ?, embargo_until = ?, embargo_note = ?, embargo_updated_by = ?
         WHERE id = ?`
      ).run(
        nextStatus,
        embargoUntil,
        nextStatus === 'EMBARGO_14_DAYS'
          ? String(embargo_note || 'Sedang dalam peninjauan verifikasi 14 hari oleh pimpinan sekolah/kampus').slice(0, 180)
          : null,
        actorLabel,
        id
      );

      const updated = computeProgramCatalog(db, {}, req.user).find((x) => x.id === id);
      res.json({ ok: true, program: updated });
    }
  );

  // Single offline bootstrap payload cached by Android PWA during Field Provisioning
  router.get('/bootstrap', (req, res) => {
    const institutions = db.prepare('SELECT * FROM institutions ORDER BY province, name').all();
    const programs = computeProgramCatalog(db, {}, req.user || null);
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

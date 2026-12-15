import express from 'express';
import { requireRoles } from '../auth.js';
import { STATUS_DEFINITIONS } from '../privacy.js';

function round1(val) {
  return Math.round(val * 10) / 10;
}

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

const CONNECTIVITY_BONUS = {
  offline_3t: 15,
  intermittent: 10,
  good: 0,
};

/**
 * Dynamically computes gap_score (0-85), equity_3t_bonus (0-15), and composite_score (0-100)
 * for an incentive proposal from live tracer_records, partner_vacancies, programs, and institutions.
 */
export function computeDynamicIncentiveScore(db, proposal) {
  // 1. Find matching programs & institutions in the proposal's province + sector
  const matchedPrograms = db
    .prepare(
      `SELECT p.id, p.cohort_target, i.id AS institution_id, i.connectivity_tier
       FROM programs p
       JOIN institutions i ON p.institution_id = i.id
       WHERE i.province = ? AND p.sector = ?`
    )
    .all(proposal.province, proposal.sector);

  const programIds = matchedPrograms.map((p) => p.id);
  const totalCohortTarget = matchedPrograms.reduce((acc, p) => acc + (Number(p.cohort_target) || 0), 0);

  // 2. Aggregate tracer_records for matching programs (fallback to province if no program in sector)
  let tracerRows = [];
  if (programIds.length > 0) {
    const placeholders = programIds.map(() => '?').join(', ');
    tracerRows = db
      .prepare(`SELECT status_primary, competency_match, has_new_business, business_survived_12m FROM tracer_records WHERE program_id IN (${placeholders})`)
      .all(...programIds);
  } else {
    tracerRows = db
      .prepare(`SELECT status_primary, competency_match, has_new_business, business_survived_12m FROM tracer_records WHERE province = ?`)
      .all(proposal.province);
  }

  const n = tracerRows.length;
  let employedCount = 0;
  let matchCount = 0;

  for (const r of tracerRows) {
    const def = STATUS_DEFINITIONS[r.status_primary] || STATUS_DEFINITIONS.S7_MENCARI_KERJA;
    if (def.employedOrEntrep) {
      employedCount++;
      if (r.competency_match) matchCount++;
    }
  }

  const employedRate = n > 0 ? employedCount / n : 0.5;
  const competencyMatchRate = employedCount > 0 ? matchCount / employedCount : 0.5;

  const employmentGap = 1 - employedRate; // 0..1
  const competencyGap = 1 - competencyMatchRate; // 0..1

  // 3. Aggregate verified & open partner_vacancies for matching province + sector
  const vacancyAgg = db
    .prepare(
      `SELECT COUNT(*) AS open_vacancies, COALESCE(SUM(slots), 0) AS open_slots
       FROM partner_vacancies
       WHERE province = ? AND sector = ?
         AND verification_status = 'VERIFIED'
         AND vacancy_status = 'OPEN'`
    )
    .get(proposal.province, proposal.sector);

  const openVacancies = Number(vacancyAgg?.open_vacancies) || 0;
  const openSlots = Number(vacancyAgg?.open_slots) || 0;

  // Normalize demand pressure against half of cohort target (min denominator 10)
  const demandDenom = Math.max(10, totalCohortTarget * 0.5);
  const demandPressure = clamp(openSlots / demandDenom, 0, 1);

  // Transparent Gap Score breakdown (total 0..85):
  // - Competency mismatch gap: max 35 pts
  // - Employment absorption gap: max 25 pts
  // - Verified open industry demand pressure: max 25 pts
  const competencyGapPoints = round1(clamp(competencyGap * 35, 0, 35));
  const employmentGapPoints = round1(clamp(employmentGap * 25, 0, 25));
  const demandPressurePoints = round1(clamp(demandPressure * 25, 0, 25));
  const gapScore = round1(clamp(competencyGapPoints + employmentGapPoints + demandPressurePoints, 0, 85));

  // 4. Equity 3T Bonus (0..15) derived from unique institutions' connectivity_tier
  const uniqueInstTiers = new Map();
  for (const p of matchedPrograms) {
    uniqueInstTiers.set(p.institution_id, p.connectivity_tier);
  }
  const tiers = [...uniqueInstTiers.values()];
  const equity3tBonus =
    tiers.length > 0
      ? round1(
          clamp(
            tiers.reduce((sum, t) => sum + (CONNECTIVITY_BONUS[t] ?? 0), 0) / tiers.length,
            0,
            15
          )
        )
      : round1(clamp(Number(proposal.equity_3t_bonus) || 0, 0, 15));

  const compositeScore = round1(clamp(gapScore + equity3tBonus, 0, 100));

  return {
    gap_score: gapScore,
    equity_3t_bonus: equity3tBonus,
    composite_score: compositeScore,
    score_breakdown: {
      source: 'live_db_computation',
      tracer_sample_count: n,
      employed_pct: n > 0 ? round1(employedRate * 100) : null,
      competency_match_pct: employedCount > 0 ? round1(competencyMatchRate * 100) : null,
      verified_open_vacancies: openVacancies,
      verified_open_slots: openSlots,
      competency_gap_points: competencyGapPoints,
      employment_gap_points: employmentGapPoints,
      demand_pressure_points: demandPressurePoints,
      connectivity_tiers: tiers,
      computed_at: new Date().toISOString(),
    },
  };
}

export function createIncentivesRouter(db) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    const rawProposals = db.prepare('SELECT * FROM incentive_proposals').all();

    const proposals = rawProposals
      .map((p) => {
        const dynamic = computeDynamicIncentiveScore(db, p);
        const isLocked = p.status === 'APPROVED_BY_OFFICIAL' || p.status === 'REJECTED_BY_OFFICIAL';
        return {
          ...p,
          gap_score: isLocked ? p.gap_score : dynamic.gap_score,
          equity_3t_bonus: isLocked ? p.equity_3t_bonus : dynamic.equity_3t_bonus,
          composite_score: isLocked ? p.composite_score : dynamic.composite_score,
          score_mode: isLocked ? 'LOCKED_AT_DECISION' : 'LIVE_DYNAMIC',
          score_breakdown: dynamic.score_breakdown,
        };
      })
      .sort((a, b) => b.composite_score - a.composite_score);

    res.json({
      governance_rule:
        'MANDAT TATA KELOLA (SOAL 3 & 5): VokasiLink hanya berfungsi sebagai Decision Support System (DSS). Sistem DILARANG menetapkan penerima anggaran secara otomatis — setiap persetujuan/penolakan wajib melalui otentikasi & justifikasi tertulis Pejabat Berwenang (KPA).',
      formula_transparency:
        'Skor Simulasi (Dinamis Live DB) = Skor Kesenjangan Kompetensi & Permintaan (0–85: Mismatch 35 + Serapan 25 + Lowongan Terverifikasi 25) + Bonus Pemerataan Daerah 3T (0–15)',
      proposals,
    });
  });

  // Strict Human-in-the-Loop + RBAC Gate (ONLY GOV_CENTRAL official may decide budget incentives!)
  router.post('/:id/decide', requireRoles('GOV_CENTRAL'), (req, res) => {
    const { id } = req.params;
    const { action, official_name, official_nip, official_decision_note, auto_approve } = req.body || {};

    if (auto_approve === true) {
      return res.status(403).json({
        error: 'DITOLAK OLEH GUARDRAIL TATA KELOLA',
        detail:
          'Sistem dilarang melakukan persetujuan anggaran secara otomatis tanpa keputusan pejabat berwenang (Mandat VokasiLink & Soal 3e).',
      });
    }

    const resolvedName = String(official_name || req.user.display_name || '').trim();
    const resolvedNip = String(official_nip || req.user.official_nip || '').trim();

    if (!['APPROVE', 'REJECT'].includes(action)) {
      return res.status(400).json({ error: 'Aksi harus APPROVE atau REJECT.' });
    }
    if (resolvedName.length < 3) {
      return res.status(400).json({ error: 'Nama Pejabat Berwenang wajib diisi.' });
    }
    if (resolvedNip.length < 6) {
      return res.status(400).json({ error: 'NIP / ID Pejabat Berwenang wajib diisi untuk audit trail.' });
    }
    if (!official_decision_note || String(official_decision_note).trim().length < 10) {
      return res.status(400).json({
        error: 'Catatan justifikasi kebijakan tertulis (minimal 10 karakter) wajib diisi oleh pejabat.',
      });
    }

    const existing = db.prepare('SELECT * FROM incentive_proposals WHERE id = ?').get(id);
    if (!existing) {
      return res.status(404).json({ error: 'Usulan intervensi tidak ditemukan.' });
    }

    const dynamic = computeDynamicIncentiveScore(db, existing);
    const nextStatus = action === 'APPROVE' ? 'APPROVED_BY_OFFICIAL' : 'REJECTED_BY_OFFICIAL';
    const now = new Date().toISOString();

    db.prepare(
      `UPDATE incentive_proposals
       SET gap_score = ?, equity_3t_bonus = ?, composite_score = ?,
           status = ?, official_name = ?, official_nip = ?, official_decision_note = ?, decided_at = ?
       WHERE id = ?`
    ).run(
      dynamic.gap_score,
      dynamic.equity_3t_bonus,
      dynamic.composite_score,
      nextStatus,
      resolvedName,
      resolvedNip,
      String(official_decision_note).trim(),
      now,
      id
    );

    const updated = db.prepare('SELECT * FROM incentive_proposals WHERE id = ?').get(id);
    res.json({
      ok: true,
      proposal: {
        ...updated,
        score_mode: 'LOCKED_AT_DECISION',
        score_breakdown: dynamic.score_breakdown,
      },
    });
  });

  return router;
}

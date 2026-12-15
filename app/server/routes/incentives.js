import express from 'express';
import { requireRoles } from '../auth.js';

export function createIncentivesRouter(db) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    const proposals = db
      .prepare('SELECT * FROM incentive_proposals ORDER BY composite_score DESC')
      .all();
    res.json({
      governance_rule:
        'MANDAT TATA KELOLA (SOAL 3 & 5): VokasiLink hanya berfungsi sebagai Decision Support System (DSS). Sistem DILARANG menetapkan penerima anggaran secara otomatis — setiap persetujuan/penolakan wajib melalui otentikasi & justifikasi tertulis Pejabat Berwenang (KPA).',
      formula_transparency: 'Skor Simulasi = Skor Kesenjangan Kompetensi (0–85) + Bonus Pemerataan Daerah 3T (0–15)',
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

    const nextStatus = action === 'APPROVE' ? 'APPROVED_BY_OFFICIAL' : 'REJECTED_BY_OFFICIAL';
    const now = new Date().toISOString();

    db.prepare(
      `UPDATE incentive_proposals
       SET status = ?, official_name = ?, official_nip = ?, official_decision_note = ?, decided_at = ?
       WHERE id = ?`
    ).run(
      nextStatus,
      resolvedName,
      resolvedNip,
      String(official_decision_note).trim(),
      now,
      id
    );

    const updated = db.prepare('SELECT * FROM incentive_proposals WHERE id = ?').get(id);
    res.json({ ok: true, proposal: updated });
  });

  return router;
}

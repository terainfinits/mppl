import express from 'express';
import { requireRoles } from '../auth.js';

export function createVacanciesRouter(db) {
  const router = express.Router();

  router.get('/', (req, res) => {
    let vacancies = db
      .prepare(
        "SELECT * FROM partner_vacancies ORDER BY CASE WHEN verification_status = 'PENDING_VERIFICATION' THEN 0 ELSE 1 END, CASE WHEN COALESCE(vacancy_status, 'OPEN') = 'OPEN' THEN 0 ELSE 1 END, synced_at_server DESC LIMIT 100"
      )
      .all();

    if (req.query.mine === '1' && req.user) {
      vacancies = vacancies.filter(
        (v) =>
          v.submitted_by === req.user.username ||
          (req.user.verified_ref && v.verified_ref && v.verified_ref.startsWith(req.user.verified_ref))
      );
    }
    if (req.query.status && ['OPEN', 'FILLED', 'WITHDRAWN'].includes(String(req.query.status).toUpperCase())) {
      const target = String(req.query.status).toUpperCase();
      vacancies = vacancies.filter((v) => (v.vacancy_status || 'OPEN') === target);
    }
    if (req.query.province && req.query.province !== 'ALL') {
      vacancies = vacancies.filter((v) => v.province === req.query.province);
    }

    res.json({ vacancies });
  });

  // Allow UMKM/Partner (own vacancy only) or School/Gov to mark a vacancy FILLED, WITHDRAWN, or re-OPEN
  router.post(
    '/:uuid/status',
    requireRoles('PARTNER_UMKM', 'INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      const { uuid } = req.params;
      const { vacancy_status, reason } = req.body || {};
      const nextStatus = String(vacancy_status || '').toUpperCase();

      if (!['OPEN', 'FILLED', 'WITHDRAWN'].includes(nextStatus)) {
        return res.status(400).json({ error: 'vacancy_status harus OPEN, FILLED, atau WITHDRAWN.' });
      }

      const existing = db.prepare('SELECT * FROM partner_vacancies WHERE client_uuid = ?').get(uuid);
      if (!existing) {
        return res.status(404).json({ error: 'Data lowongan mitra tidak ditemukan.' });
      }

      // Ownership lock: PARTNER_UMKM may only close/withdraw their own vacancies
      if (req.user.role === 'PARTNER_UMKM') {
        const ownsByUser = existing.submitted_by === req.user.username;
        const ownsByRef =
          req.user.verified_ref &&
          existing.verified_ref &&
          existing.verified_ref.startsWith(req.user.verified_ref);
        if (!ownsByUser && !ownsByRef) {
          return res.status(403).json({
            error: 'AKSES DITOLAK (OWNERSHIP LOCK)',
            detail: 'Akun UMKM hanya dapat menarik atau menandai terisi lowongan milik sendiri.',
          });
        }
      }

      const now = new Date().toISOString();
      const actorLabel = `${req.user.display_name} (${req.user.username})`;
      const isClosed = nextStatus !== 'OPEN';

      db.prepare(
        `UPDATE partner_vacancies
         SET vacancy_status = ?, closed_at = ?, closed_by = ?, closed_reason = ?
         WHERE client_uuid = ?`
      ).run(
        nextStatus,
        isClosed ? now : null,
        isClosed ? actorLabel : null,
        isClosed ? String(reason || (nextStatus === 'FILLED' ? 'Kuota lowongan sudah terisi' : 'Lowongan ditarik oleh mitra')).slice(0, 160) : null,
        uuid
      );

      const updated = db.prepare('SELECT * FROM partner_vacancies WHERE client_uuid = ?').get(uuid);
      res.json({ ok: true, vacancy: updated });
    }
  );

  // Endorse / Reject UMKM vacancies (prevents fake vacancies from random people!)
  router.post(
    '/:uuid/verify',
    requireRoles('INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'),
    (req, res) => {
      const { uuid } = req.params;
      const { decision, note } = req.body || {};
      if (!['VERIFIED', 'REJECTED'].includes(decision)) {
        return res.status(400).json({ error: 'Keputusan harus VERIFIED atau REJECTED.' });
      }
      const existing = db.prepare('SELECT * FROM partner_vacancies WHERE client_uuid = ?').get(uuid);
      if (!existing) {
        return res.status(404).json({ error: 'Data lowongan mitra tidak ditemukan.' });
      }
      const now = new Date().toISOString();
      const verifierLabel = `${req.user.display_name} (${req.user.username})`;
      const refUpdate = note ? `${existing.verified_ref} | ${String(note).slice(0, 60)}` : existing.verified_ref;

      db.prepare(
        `UPDATE partner_vacancies
         SET verification_status = ?, verified_by = ?, verified_at = ?, verified_ref = ?
         WHERE client_uuid = ?`
      ).run(decision, verifierLabel, now, refUpdate, uuid);

      const updated = db.prepare('SELECT * FROM partner_vacancies WHERE client_uuid = ?').get(uuid);
      res.json({ ok: true, vacancy: updated });
    }
  );

  return router;
}

import express from 'express';
import { requireRoles } from '../auth.js';

export function createVacanciesRouter(db) {
  const router = express.Router();

  router.get('/', (_req, res) => {
    const vacancies = db
      .prepare('SELECT * FROM partner_vacancies ORDER BY CASE WHEN verification_status = \'PENDING_VERIFICATION\' THEN 0 ELSE 1 END, synced_at_server DESC LIMIT 60')
      .all();
    res.json({ vacancies });
  });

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

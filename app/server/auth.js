import crypto from 'node:crypto';
import express from 'express';

const TOKEN_SECRET = process.env.VOKASILINK_AUTH_SECRET || 'vokasilink-offline-rbac-hmac-2026';
export const TOKEN_TTL_DAYS = 90;
export const MAX_FAILED_ATTEMPTS = 5;
export const LOCKOUT_MS = 15 * 60 * 1000; // 15 minutes

// Per-instance brute-force tracker & device revocation set
export function createAuthState() {
  return {
    failedAttempts: new Map(), // username -> { count, lockedUntil }
    revokedDevices: new Set(),
    failedLog: [], // recent failed attempts for audit/dashboard
  };
}

export const DEMO_USERS = [
  {
    username: 'calon_siswa',
    pin: '123456',
    display_name: 'Andi Pratama (Calon Siswa & Orang Tua)',
    role: 'PUBLIC_CANDIDATE',
    role_label: 'Calon Siswa / Publik',
    institution_id: null,
    province: 'Nusa Tenggara Timur',
    official_nip: null,
    verified_ref: null,
    description: 'Hanya dapat melihat & membandingkan Katalog Prospek Kerja (read-only).',
  },
  {
    username: 'alumni_soe',
    pin: '123456',
    display_name: 'Riko Neno (Alumni SMKN 2 Soe 3T)',
    role: 'ALUMNI',
    role_label: 'Alumni / Lulusan',
    institution_id: 'SMK-NTT-02',
    program_id: 'PRG-08',
    nisn_demo_code: 'NISN-NTT-001',
    province: 'Nusa Tenggara Timur',
    official_nip: null,
    verified_ref: null,
    description: 'Isi Tracer Study mandiri (khusus NISN milik sendiri), lihat Katalog Prospek, dan Sync Offline.',
  },
  {
    username: 'alumni_sidoarjo',
    pin: '123456',
    display_name: 'Siti Rahma (Alumni SMKN 1 Sidoarjo)',
    role: 'ALUMNI',
    role_label: 'Alumni / Lulusan',
    institution_id: 'SMK-JTM-01',
    program_id: 'PRG-01',
    nisn_demo_code: 'NISN-JTM-001',
    province: 'Jawa Timur',
    official_nip: null,
    verified_ref: null,
    description: 'Isi Tracer Study mandiri (khusus NISN milik sendiri), lihat Katalog Prospek, dan Sync Offline.',
  },
  {
    username: 'op_smk_ntt',
    pin: '123456',
    display_name: 'Ibu Maria Lopo (Operator SMKN 2 Soe 3T)',
    role: 'INSTITUTION_OPERATOR',
    role_label: 'Pejabat / Operator SMK',
    institution_id: 'SMK-NTT-02',
    province: 'Nusa Tenggara Timur',
    official_nip: '198402102010012004',
    verified_ref: 'VERIF-SMK-NTT-02',
    description: 'Input Tracer Study (khusus roster SMKN 2 Soe 3T), Katalog Prospek, dan Sync Offline/CSV.',
  },
  {
    username: 'op_smk_jtm',
    pin: '123456',
    display_name: 'Bpk. Hendra Wijaya (Operator SMKN 1 Sidoarjo)',
    role: 'INSTITUTION_OPERATOR',
    role_label: 'Pejabat / Operator SMK',
    institution_id: 'SMK-JTM-01',
    province: 'Jawa Timur',
    official_nip: '198107152009021002',
    verified_ref: 'VERIF-SMK-JTM-01',
    description: 'Input Tracer Study (khusus roster SMKN 1 Sidoarjo), Katalog Prospek, dan Sync Offline/CSV.',
  },
  {
    username: 'umkm_soe',
    pin: '123456',
    display_name: 'Koperasi Pangan & Tenun Soe (UMKM)',
    role: 'PARTNER_UMKM',
    role_label: 'Mitra UMKM / Industri',
    institution_id: null,
    province: 'Nusa Tenggara Timur',
    official_nip: null,
    verified_ref: 'UMKM-TTS-2026-08',
    description: 'Input kebutuhan tenaga kerja/magang UMKM (masuk status MENUNGGU VERIFIKASI sekolah/admin).',
  },
  {
    username: 'pejabat_ntt',
    pin: '123456',
    display_name: 'Drs. Yohanes Bria (Disdik/Disnaker Prov. NTT)',
    role: 'GOV_REGIONAL',
    role_label: 'Pejabat Daerah (Pemda)',
    institution_id: null,
    province: 'Nusa Tenggara Timur',
    official_nip: '197209181998031005',
    verified_ref: null,
    description: 'Pantau Dashboard wilayah & verifikasi UMKM; tidak berwenang mengesahkan anggaran pusat.',
  },
  {
    username: 'pejabat_pusat',
    pin: '123456',
    display_name: 'Dr. Rina Kusuma, M.Pd. (KPA Konsorsium Pusat)',
    role: 'GOV_CENTRAL',
    role_label: 'Pejabat Pusat (KPA)',
    institution_id: null,
    province: 'ALL',
    official_nip: '197504122001122001',
    verified_ref: null,
    description: 'Akses penuh Dashboard Nasional, verifikasi UMKM, dan kewenangan tunggal pengesahan insentif.',
  },
];

export function signSessionToken(user, deviceId = null) {
  const now = Date.now();
  const payload = {
    username: user.username,
    display_name: user.display_name,
    role: user.role,
    role_label: user.role_label,
    institution_id: user.institution_id,
    program_id: user.program_id || null,
    nisn_demo_code: user.nisn_demo_code || null,
    province: user.province,
    official_nip: user.official_nip,
    verified_ref: user.verified_ref,
    device_id: deviceId,
    issued_at: new Date(now).toISOString(),
    // 90-day offline validity (HMAC-SHA256) for remote 3T field provisioning
    expires_at: new Date(now + TOKEN_TTL_DAYS * 24 * 60 * 60 * 1000).toISOString(),
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [encoded, sig] = parts;
  const expected = crypto.createHmac('sha256', TOKEN_SECRET).update(encoded).digest('base64url');
  if (sig.length !== expected.length) return null;
  if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
  try {
    const payload = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8'));
    if (payload.expires_at && new Date(payload.expires_at).getTime() < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function createAttachAuth(authState) {
  return (req, _res, next) => {
    const authHeader = req.headers.authorization || '';
    let rawToken = null;
    if (authHeader.startsWith('Bearer ')) {
      rawToken = authHeader.slice(7).trim();
    } else if (req.body && typeof req.body.offline_token === 'string') {
      rawToken = req.body.offline_token.trim();
    }
    const verified = rawToken ? verifySessionToken(rawToken) : null;
    if (verified && verified.device_id && authState.revokedDevices.has(verified.device_id)) {
      req.user = null;
      req.authRevoked = true;
    } else {
      req.user = verified;
    }
    next();
  };
}

export function attachAuth(req, res, next) {
  return createAttachAuth(createAuthState())(req, res, next);
}

export function requireRoles(...allowedRoles) {
  return (req, res, next) => {
    if (req.authRevoked) {
      return res.status(401).json({
        error: 'PERANGKAT DICABUT (DEVICE REVOKED)',
        detail: 'Akses perangkat ini telah dicabut oleh Admin Konsorsium (mis. HP hilang/dicuri). Silakan login ulang di perangkat resmi.',
      });
    }
    if (!req.user) {
      return res.status(401).json({
        error: 'AUTENTIKASI DIPERLUKAN (RBAC)',
        detail: 'Anda harus login terlebih dahulu dengan akun resmi sebelum melakukan aksi ini.',
      });
    }
    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'AKSES DITOLAK (RBAC)',
        detail: `Peran "${req.user.role_label}" (${req.user.role}) tidak memiliki izin untuk aksi ini. Diperlukan peran: ${allowedRoles.join(', ')}.`,
      });
    }
    next();
  };
}

export function createAuthRouter(db, authState = createAuthState()) {
  const router = express.Router();

  router.get('/demo-accounts', (_req, res) => {
    res.json({
      accounts: DEMO_USERS.map(({ pin: _pin, ...pub }) => pub),
      demo_pin_hint: '123456',
      token_ttl_days: TOKEN_TTL_DAYS,
      max_failed_attempts: MAX_FAILED_ATTEMPTS,
    });
  });

  router.post('/login', (req, res) => {
    const { username, pin, device_id } = req.body || {};
    const uname = String(username || '').trim();
    const now = Date.now();

    // Anti Brute-Force Check (Lockout after 5 consecutive failed PIN attempts!)
    const tracker = authState.failedAttempts.get(uname) || { count: 0, lockedUntil: 0 };
    if (tracker.lockedUntil > now) {
      const waitMin = Math.ceil((tracker.lockedUntil - now) / 60000);
      return res.status(429).json({
        error: 'AKUN DIKUNCI SEMENTARA (ANTI BRUTE-FORCE)',
        detail: `Terlalu banyak percobaan PIN salah (${MAX_FAILED_ATTEMPTS}×). Coba lagi dalam ${waitMin} menit atau hubungi Admin Konsorsium.`,
        locked_until: new Date(tracker.lockedUntil).toISOString(),
      });
    }

    const user = DEMO_USERS.find(
      (u) =>
        u.username === uname ||
        (u.nisn_demo_code && u.nisn_demo_code.toUpperCase() === uname.toUpperCase())
    );
    const pinInvalid = !user || (user.role !== 'PUBLIC_CANDIDATE' && String(pin || '') !== user.pin);

    if (pinInvalid) {
      const nextCount = tracker.count + 1;
      const lockedUntil = nextCount >= MAX_FAILED_ATTEMPTS ? now + LOCKOUT_MS : 0;
      authState.failedAttempts.set(uname, { count: nextCount, lockedUntil });
      authState.failedLog.unshift({
        at: new Date(now).toISOString(),
        username: uname || '(kosong)',
        device_id: device_id || 'unknown',
        attempt_number: nextCount,
        locked: lockedUntil > 0,
      });
      if (authState.failedLog.length > 50) authState.failedLog.pop();

      if (lockedUntil > 0) {
        return res.status(429).json({
          error: 'AKUN DIKUNCI SEMENTARA (ANTI BRUTE-FORCE)',
          detail: `Gagal ${MAX_FAILED_ATTEMPTS}× berturut-turut. Akun "${uname}" dikunci 15 menit dan dicatat di log audit keamanan.`,
          attempts_remaining: 0,
          locked_until: new Date(lockedUntil).toISOString(),
        });
      }
      return res.status(401).json({
        error: 'Username atau PIN salah.',
        detail: `Sisa percobaan sebelum akun dikunci: ${MAX_FAILED_ATTEMPTS - nextCount}× (PIN demo: 123456).`,
        attempts_remaining: MAX_FAILED_ATTEMPTS - nextCount,
      });
    }

    // Success -> reset failed attempts
    authState.failedAttempts.delete(uname);

    const boundDeviceId = device_id ? String(device_id).slice(0, 64) : null;
    if (boundDeviceId && authState.revokedDevices.has(boundDeviceId)) {
      authState.revokedDevices.delete(boundDeviceId); // fresh authorized re-login restores device
    }

    const token = signSessionToken(user, boundDeviceId);
    const { pin: _pin, ...safeUser } = user;

    let roster = [];
    if (user.role === 'ALUMNI' && user.institution_id && user.nisn_demo_code) {
      roster = db
        .prepare(
          'SELECT cohort_hash, nisn_demo_code, institution_id, program_id, grad_year, student_masked_label FROM cohort_roster WHERE institution_id = ? AND UPPER(nisn_demo_code) = UPPER(?)'
        )
        .all(user.institution_id, user.nisn_demo_code);
    } else if (user.role === 'INSTITUTION_OPERATOR' && user.institution_id) {
      roster = db
        .prepare(
          'SELECT cohort_hash, nisn_demo_code, institution_id, program_id, grad_year, student_masked_label FROM cohort_roster WHERE institution_id = ?'
        )
        .all(user.institution_id);
    } else if (user.role === 'GOV_CENTRAL' || user.role === 'GOV_REGIONAL') {
      roster = db
        .prepare(
          'SELECT cohort_hash, nisn_demo_code, institution_id, program_id, grad_year, student_masked_label FROM cohort_roster'
        )
        .all();
    }

    res.json({
      ok: true,
      token,
      token_ttl_days: TOKEN_TTL_DAYS,
      user: safeUser,
      roster,
    });
  });

  // Device Revocation (e.g. if a field Android phone is lost/stolen in 3T area)
  router.post('/revoke-device', requireRoles('GOV_CENTRAL'), (req, res) => {
    const { device_id } = req.body || {};
    if (!device_id) return res.status(400).json({ error: 'device_id wajib diisi.' });
    authState.revokedDevices.add(String(device_id).trim());
    res.json({ ok: true, revoked_device_id: String(device_id).trim() });
  });

  router.get('/audit-failed-logins', requireRoles('GOV_CENTRAL', 'GOV_REGIONAL'), (_req, res) => {
    res.json({
      failed_logins: authState.failedLog,
      revoked_devices: Array.from(authState.revokedDevices),
    });
  });

  router.get('/me', (req, res) => {
    if (!req.user) return res.status(401).json({ error: 'Belum login atau token tidak valid.' });
    res.json({ user: req.user });
  });

  return router;
}

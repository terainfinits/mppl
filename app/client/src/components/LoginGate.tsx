import { useEffect, useRef, useState } from 'react';
import { ShieldCheck, Lock, UserCheck, Building2, Briefcase, Landmark, GraduationCap, Award, AlertCircle } from 'lucide-react';
import { ensureDeviceIdentity, hashLocalPin, saveAuthSession } from '../db/localDb';
import type { AuthSession, AuthUser, RosterEntry } from '../types';

interface Props {
  isEffectiveOffline: boolean;
  onLoggedIn: (session: AuthSession) => void;
}

const FALLBACK_ACCOUNTS: AuthUser[] = [
  {
    username: 'calon_siswa',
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

export function LoginGate({ isEffectiveOffline, onLoggedIn }: Props) {
  const [accounts, setAccounts] = useState<AuthUser[]>(FALLBACK_ACCOUNTS);
  const [username, setUsername] = useState('op_smk_ntt');
  const [pin, setPin] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const pinInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isEffectiveOffline) return;
    fetch('/api/auth/demo-accounts')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d?.accounts?.length) setAccounts(d.accounts);
      })
      .catch(() => {});
  }, [isEffectiveOffline]);

  async function doLogin(targetUser: string, targetPin: string) {
    setErr(null);
    setLoading(true);
    try {
      if (isEffectiveOffline) {
        throw new Error(
          'Login awal (Field Provisioning) membutuhkan sinyal 1× untuk mengambil Offline Signed Token & Roster sekolah dari server.'
        );
      }
      const { deviceId } = await ensureDeviceIdentity();
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username: targetUser, pin: targetPin, device_id: deviceId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail ? `${data.error} ${data.detail}` : data.error || 'Login gagal');
      const session: AuthSession = {
        token: data.token,
        user: data.user,
        logged_in_at: new Date().toISOString(),
        local_pin_hash: targetPin ? hashLocalPin(targetUser, targetPin) : undefined,
      };
      await saveAuthSession(session, (data.roster || []) as RosterEntry[]);
      onLoggedIn(session);
    } catch (e) {
      setErr((e as Error).message);
    } finally {
      setLoading(false);
    }
  }

  function roleIcon(role: AuthUser['role']) {
    if (role === 'PUBLIC_CANDIDATE') return <GraduationCap className="w-4 h-4 text-cyan-700" />;
    if (role === 'ALUMNI') return <Award className="w-4 h-4 text-teal-700" />;
    if (role === 'INSTITUTION_OPERATOR') return <Building2 className="w-4 h-4 text-emerald-700" />;
    if (role === 'PARTNER_UMKM') return <Briefcase className="w-4 h-4 text-amber-700" />;
    return <Landmark className="w-4 h-4 text-indigo-700" />;
  }

  return (
    <div className="min-h-[82vh] flex items-center justify-center px-3 py-6">
      <div className="max-w-4xl w-full space-y-5">
        <div className="text-center space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-900 text-xs font-bold">
            <ShieldCheck className="w-4 h-4" />
            <span>RBAC 6 POV • Offline Signed Token (HMAC-SHA256) • Roster Verification</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            Masuk ke VokasiLink Indonesia
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 max-w-2xl mx-auto">
            Mencegah input fiktif &amp; brute-force (lockout 5× salah PIN). Login 1× saat ada sinyal
            akan menyimpan <strong>Offline Signed Token HMAC-SHA256 (berlaku 90 hari)</strong> &amp;{' '}
            <strong>Roster Kohort resmi</strong> di IndexedDB HP agar tetap sah digunakan saat Mode Pesawat di pedalaman 3T.
          </p>
        </div>

        {err && (
          <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-900 text-xs sm:text-sm flex items-start gap-2">
            <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            <span className="font-medium">{err}</span>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Standard Login Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              doLogin(username, pin);
            }}
            className="lg:col-span-2 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-sm">
                <Lock className="w-4 h-4 text-cyan-800" />
                <span>Login Akun Resmi</span>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">Username / NISN Alumni</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  PIN Akses <span className="text-slate-400 font-normal">(wajib diisi kecuali Calon Siswa)</span>
                </label>
                <input
                  ref={pinInputRef}
                  type="password"
                  value={pin}
                  onChange={(e) => setPin(e.target.value)}
                  placeholder="Masukkan PIN..."
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm font-mono"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 px-4 rounded-xl bg-cyan-900 hover:bg-cyan-950 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <UserCheck className="w-4 h-4" />
              <span>{loading ? 'Memverifikasi...' : 'Masuk & Unduh Token Offline'}</span>
            </button>
          </form>

          {/* Demo POV Selector Cards (Fills username only; privileged roles MUST enter PIN!) */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
            <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-3">
              Daftar Akun Demo (Klik untuk Pilih Username — Akun Berwenang Wajib Isi PIN)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {accounts.map((acc) => {
                const isSelected = username === acc.username;
                return (
                  <button
                    key={acc.username}
                    type="button"
                    disabled={loading}
                    onClick={() => {
                      setUsername(acc.username);
                      setErr(null);
                      if (acc.role === 'PUBLIC_CANDIDATE') {
                        doLogin(acc.username, '');
                      } else {
                        setPin('');
                        setTimeout(() => pinInputRef.current?.focus(), 50);
                      }
                    }}
                    className={`text-left p-3 rounded-xl border transition group ${
                      isSelected
                        ? 'border-cyan-700 bg-cyan-50/70 ring-1 ring-cyan-700'
                        : 'border-slate-200 hover:border-cyan-700 hover:bg-cyan-50/40'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-900 group-hover:text-cyan-900">
                        {roleIcon(acc.role)}
                        {acc.role_label}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        {acc.role === 'PUBLIC_CANDIDATE' ? 'Publik (Tanpa PIN)' : acc.username}
                      </span>
                    </div>
                    <p className="text-xs font-semibold text-slate-700 mt-1 truncate">{acc.display_name}</p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{acc.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

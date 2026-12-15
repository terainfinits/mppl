import { useState } from 'react';
import { Briefcase, CheckCircle2, Lock, Save, ShieldAlert } from 'lucide-react';
import { localDb, generateUuid } from '../db/localDb';
import type { AuthUser, ProgramItem, Province } from '../types';

interface Props {
  currentUser: AuthUser;
  programs: ProgramItem[];
  isEffectiveOffline: boolean;
  onSaved: () => void;
}

export function PartnerForm({ currentUser, programs, isEffectiveOffline, onSaved }: Props) {
  const [partnerName, setPartnerName] = useState(
    currentUser.role === 'PARTNER_UMKM' ? currentUser.display_name : ''
  );
  const [partnerType, setPartnerType] = useState<'UMKM' | 'INDUSTRY' | 'INCUBATOR'>('UMKM');
  const [province, setProvince] = useState<Province>(
    (['Jawa Timur', 'Sulawesi Selatan', 'Nusa Tenggara Timur'].includes(currentUser.province)
      ? currentUser.province
      : 'Nusa Tenggara Timur') as Province
  );
  const [sector, setSector] = useState('Pengolahan Pangan');
  const [programId, setProgramId] = useState<string>(programs[0]?.id || 'PRG-08');
  const [roleTitle, setRoleTitle] = useState('');
  const [opportunityType, setOpportunityType] = useState<'KERJA' | 'MAGANG' | 'INKUBASI'>('KERJA');
  const [slots, setSlots] = useState(3);
  const [verifiedRef, setVerifiedRef] = useState(currentUser.verified_ref || 'VERIF-SMK-NTT-02');
  const [isAnonForecast, setIsAnonForecast] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!partnerName.trim() || !roleTitle.trim()) return;
    const uuid = generateUuid();
    const prog = programs.find((p) => p.id === programId);

    await localDb.vacancyOutbox.put({
      client_uuid: uuid,
      partner_name: partnerName.trim(),
      partner_type: partnerType,
      province,
      sector,
      program_id: programId || null,
      skkni_skill: prog?.skkni_code || 'SKKNI-UMKM-2026',
      role_title: roleTitle.trim(),
      opportunity_type: opportunityType,
      slots: Math.max(1, slots),
      verified_ref: verifiedRef.trim() || 'VERIF-LAPANGAN-SMK',
      is_anonymous_forecast: isAnonForecast ? 1 : 0,
      sync_status: 'pending',
      updated_at_local: new Date().toISOString(),
    });

    setPartnerName('');
    setRoleTitle('');
    setSavedMsg(`Data peluang "${roleTitle.trim()}" tersimpan lokal di IndexedDB (siap sinkronisasi)!`);
    onSaved();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-slate-800 to-cyan-900 px-5 py-4 text-white">
          <div className="flex items-center gap-2">
            <Briefcase className="w-5 h-5 text-cyan-300" />
            <div>
              <h2 className="text-lg font-bold">Pendataan Mitra &amp; Lowongan UMKM (60 Detik)</h2>
              <p className="text-xs text-slate-300">
                Dirancang agar UMKM informal di desa &amp; industri mitra mudah mendata kebutuhan tenaga kerja — bisa diisi saat offline
              </p>
            </div>
          </div>
        </div>

        {currentUser.role === 'PARTNER_UMKM' && (
          <div className="mx-5 mt-4 p-3 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs flex items-start gap-2">
            <ShieldAlert className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />
            <span>
              <strong>Alur Anti-Lowongan Palsu:</strong> Input dari akun UMKM otomatis berstatus{' '}
              <strong>MENUNGGU VERIFIKASI</strong> hingga disetujui (<em>endorse</em>) oleh Operator SMK lokal atau
              Pejabat Daerah/Pusat sebelum masuk ke analitik publik.
            </span>
          </div>
        )}

        {savedMsg && (
          <div className="mx-5 mt-4 p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{savedMsg}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Nama UMKM / Perusahaan / Inkubator *
              </label>
              <input
                required
                type="text"
                value={partnerName}
                onChange={(e) => setPartnerName(e.target.value)}
                placeholder="Mis. Koperasi Olahan Jagung Soe"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Mitra</label>
              <select
                value={partnerType}
                onChange={(e) => setPartnerType(e.target.value as 'UMKM' | 'INDUSTRY' | 'INCUBATOR')}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
              >
                <option value="UMKM">UMKM / Usaha Lokal</option>
                <option value="INDUSTRY">Perusahaan / Industri</option>
                <option value="INCUBATOR">Inkubator Bisnis</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Provinsi</label>
              <select
                value={province}
                onChange={(e) => setProvince(e.target.value as Province)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
              >
                <option value="Nusa Tenggara Timur">Nusa Tenggara Timur</option>
                <option value="Sulawesi Selatan">Sulawesi Selatan</option>
                <option value="Jawa Timur">Jawa Timur</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Sektor Prioritas</label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
              >
                <option value="Pengolahan Pangan">Pengolahan Pangan</option>
                <option value="Manufaktur">Manufaktur</option>
                <option value="Maritim">Maritim</option>
                <option value="Pariwisata">Pariwisata</option>
                <option value="Layanan Digital">Layanan Digital</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Posisi / Kompetensi yang Dibutuhkan *
              </label>
              <input
                required
                type="text"
                value={roleTitle}
                onChange={(e) => setRoleTitle(e.target.value)}
                placeholder="Mis. Teknisi Pengemasan Pangan & Pemasaran"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Kebutuhan (Orang)</label>
              <input
                type="number"
                min={1}
                max={200}
                value={slots}
                onChange={(e) => setSlots(Number(e.target.value))}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Jenis Peluang</label>
              <select
                value={opportunityType}
                onChange={(e) => setOpportunityType(e.target.value as 'KERJA' | 'MAGANG' | 'INKUBASI')}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
              >
                <option value="KERJA">Lowongan Kerja</option>
                <option value="MAGANG">Magang Terstruktur</option>
                <option value="INKUBASI">Inkubasi Usaha Baru</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">Tautkan Program SKKNI</label>
              <select
                value={programId}
                onChange={(e) => setProgramId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white"
              >
                {programs.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bukti Verifikasi (Anti Lowongan Palsu)
              </label>
              <input
                type="text"
                value={verifiedRef}
                onChange={(e) => setVerifiedRef(e.target.value)}
                placeholder="NIB / Kode Verifikasi SMK"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>
          </div>

          <label className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700 cursor-pointer">
            <input
              type="checkbox"
              checked={isAnonForecast}
              onChange={(e) => setIsAnonForecast(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded accent-cyan-800"
            />
            <span>
              <strong className="inline-flex items-center gap-1 text-slate-900">
                <Lock className="w-3.5 h-3.5 text-cyan-700" /> Rahasiakan Identitas Perusahaan (K-Anonymity Agregat)
              </strong>
              <br />
              Rencana kebutuhan tenaga kerja hanya ditampilkan sebagai total agregat sektor–provinsi (melindungi rahasia bisnis industri, Soal 3b).
            </span>
          </label>

          <button
            type="submit"
            className="w-full py-3 px-4 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
          >
            <Save className="w-4 h-4" />
            <span>
              {isEffectiveOffline ? 'Simpan Lowongan Offline ke HP' : 'Simpan ke Antrean Outbox'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}

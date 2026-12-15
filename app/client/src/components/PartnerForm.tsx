import { useCallback, useEffect, useState } from 'react';
import { Briefcase, CheckCircle2, Lock, RefreshCw, RotateCcw, Save, ShieldAlert, XCircle } from 'lucide-react';
import { localDb, generateUuid } from '../db/localDb';
import { getAuthHeaders, pushAndPullSync } from '../services/syncService';
import type { AuthUser, ProgramItem, Province, ServerVacancyItem } from '../types';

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
  const [contactInfo, setContactInfo] = useState('');
  const [address, setAddress] = useState('');
  const [isAnonForecast, setIsAnonForecast] = useState(false);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);
  const [myVacancies, setMyVacancies] = useState<ServerVacancyItem[]>([]);
  const [loadingList, setLoadingList] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  const loadMyVacancies = useCallback(async () => {
    if (isEffectiveOffline) return;
    setLoadingList(true);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch('/api/vacancies?mine=1', { headers, cache: 'no-store' });
      if (res.ok) {
        const data = await res.json();
        setMyVacancies(Array.isArray(data.vacancies) ? data.vacancies : []);
      }
    } catch {
      // ignore offline error
    } finally {
      setLoadingList(false);
    }
  }, [isEffectiveOffline]);

  useEffect(() => {
    loadMyVacancies();
  }, [loadMyVacancies]);

  async function handleChangeVacancyStatus(
    uuid: string,
    nextStatus: 'OPEN' | 'FILLED' | 'WITHDRAWN',
    roleTitleLabel: string
  ) {
    setStatusFeedback(null);
    const defaultReason =
      nextStatus === 'FILLED'
        ? 'Kuota lowongan sudah terisi oleh lulusan'
        : nextStatus === 'WITHDRAWN'
        ? 'Lowongan ditarik sementara oleh mitra UMKM'
        : 'Lowongan dibuka kembali';
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/vacancies/${uuid}/status`, {
        method: 'POST',
        headers,
        body: JSON.stringify({ vacancy_status: nextStatus, reason: defaultReason }),
      });
      const json = await res.json();
      if (!res.ok) {
        setStatusFeedback({ type: 'err', text: json.detail || json.error || 'Gagal memperbarui status lowongan.' });
      } else {
        setStatusFeedback({
          type: 'ok',
          text:
            nextStatus === 'FILLED'
              ? `Lowongan "${roleTitleLabel}" ditandai SUDAH TERISI (otomatis keluar dari kuota aktif).`
              : nextStatus === 'WITHDRAWN'
              ? `Lowongan "${roleTitleLabel}" berhasil DITARIK dari daftar aktif.`
              : `Lowongan "${roleTitleLabel}" dibuka kembali (OPEN).`,
        });
        await loadMyVacancies();
      }
    } catch {
      setStatusFeedback({ type: 'err', text: 'Gagal menghubungi server — pastikan koneksi aktif.' });
    }
  }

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
      contact_info: contactInfo.trim(),
      address: address.trim(),
      is_anonymous_forecast: isAnonForecast ? 1 : 0,
      sync_status: 'pending',
      updated_at_local: new Date().toISOString(),
    });

    const submittedTitle = roleTitle.trim();
    if (currentUser.role !== 'PARTNER_UMKM') {
      setPartnerName('');
    }
    setRoleTitle('');

    if (!isEffectiveOffline) {
      const syncRes = await pushAndPullSync(false);
      if (syncRes.ok) {
        setSavedMsg(
          `Lowongan "${submittedTitle}" berhasil dikirim ke server (status: MENUNGGU VERIFIKASI SMK/Pejabat)!`
        );
      } else {
        setSavedMsg(
          `Lowongan "${submittedTitle}" tersimpan lokal di IndexedDB (${syncRes.message}) — silakan kirim lewat tab Sync.`
        );
      }
      await loadMyVacancies();
    } else {
      setSavedMsg(
        `Lowongan "${submittedTitle}" tersimpan lokal di HP (Mode Offline) — buka tab Sync saat ada sinyal.`
      );
    }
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kontak PIC (No. WA / Telepon / Email) *
              </label>
              <input
                required
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="Mis. WA 0812-3456-7890 (Ibu Sari)"
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Alamat Usaha / Lokasi Kerja *
              </label>
              <input
                required
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Mis. Jl. Diponegoro No. 14, Soe, TTS, NTT"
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
              {isEffectiveOffline ? 'Simpan Lowongan Offline ke HP' : 'Simpan & Kirim Lowongan ke Server'}
            </span>
          </button>
        </form>
      </div>

      {/* Daftar Lowongan Milik UMKM di Server — Dapat Ditandai Terisi (FILLED) atau Ditarik (WITHDRAWN) */}
      <div className="mt-5 bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-5 py-3.5 bg-slate-50 border-b border-slate-200 flex items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Kelola Lowongan Saya di Server ({myVacancies.length})
            </h3>
            <p className="text-[11px] text-slate-500">
              Tandai lowongan yang sudah terisi atau tarik lowongan agar kuota kebutuhan industri di SMK tetap akurat
            </p>
          </div>
          <button
            type="button"
            onClick={loadMyVacancies}
            disabled={isEffectiveOffline || loadingList}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 bg-white hover:bg-slate-100 disabled:opacity-50 text-xs font-semibold text-slate-700 inline-flex items-center gap-1"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loadingList ? 'animate-spin' : ''}`} />
            Muat Ulang
          </button>
        </div>

        {statusFeedback && (
          <div
            className={`mx-5 mt-3 p-2.5 rounded-xl text-xs font-medium ${
              statusFeedback.type === 'ok'
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border border-rose-200 text-rose-900'
            }`}
          >
            {statusFeedback.text}
          </div>
        )}

        <div className="p-5">
          {isEffectiveOffline ? (
            <p className="text-xs text-slate-500 italic">
              Mode Offline aktif — hubungkan ke server untuk melihat atau menarik lowongan yang sudah tersinkron.
            </p>
          ) : myVacancies.length === 0 ? (
            <p className="text-xs text-slate-500 italic">
              Belum ada lowongan milik akun ini di server. Setelah menyimpan form di atas, lakukan Sinkronisasi di tab Sync.
            </p>
          ) : (
            <div className="space-y-2.5">
              {myVacancies.map((v) => {
                const vStat = v.vacancy_status || 'OPEN';
                return (
                  <div
                    key={v.client_uuid}
                    className={`p-3.5 rounded-xl border ${
                      vStat === 'OPEN'
                        ? 'border-slate-200 bg-white'
                        : 'border-slate-200 bg-slate-50 opacity-90'
                    }`}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          <span className="text-sm font-bold text-slate-900">{v.role_title}</span>
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 text-slate-700">
                            {v.slots} orang • {v.opportunity_type}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              v.verification_status === 'VERIFIED'
                                ? 'bg-emerald-100 text-emerald-800'
                                : v.verification_status === 'REJECTED'
                                ? 'bg-rose-100 text-rose-800'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {v.verification_status === 'VERIFIED'
                              ? 'TERVERIFIKASI'
                              : v.verification_status === 'REJECTED'
                              ? 'DITOLAK'
                              : 'MENUNGGU VERIFIKASI'}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                              vStat === 'OPEN'
                                ? 'bg-cyan-100 text-cyan-800'
                                : vStat === 'FILLED'
                                ? 'bg-indigo-100 text-indigo-800'
                                : 'bg-slate-200 text-slate-700'
                            }`}
                          >
                            {vStat === 'OPEN'
                              ? 'AKTIF (OPEN)'
                              : vStat === 'FILLED'
                              ? 'SUDAH TERISI (FILLED)'
                              : 'DITARIK (WITHDRAWN)'}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-600">
                          {v.partner_name} • {v.sector} ({v.province}) • SKKNI: <code>{v.skkni_skill}</code>
                        </p>
                        {(v.contact_info || v.address) && (
                          <p className="text-[11px] text-slate-600 mt-0.5">
                            {v.contact_info ? `Kontak: ${v.contact_info}` : ''}
                            {v.contact_info && v.address ? ' • ' : ''}
                            {v.address ? `Alamat: ${v.address}` : ''}
                          </p>
                        )}
                        {v.closed_reason && (
                          <p className="text-[11px] text-slate-500 mt-0.5 italic">
                            Catatan penutupan: {v.closed_reason}
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        {vStat === 'OPEN' ? (
                          <>
                            <button
                              type="button"
                              onClick={() => handleChangeVacancyStatus(v.client_uuid, 'FILLED', v.role_title)}
                              className="px-2.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-[11px] font-bold inline-flex items-center gap-1"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              Tandai Terisi
                            </button>
                            <button
                              type="button"
                              onClick={() => handleChangeVacancyStatus(v.client_uuid, 'WITHDRAWN', v.role_title)}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 text-slate-800 text-[11px] font-bold inline-flex items-center gap-1"
                            >
                              <XCircle className="w-3.5 h-3.5" />
                              Tarik Lowongan
                            </button>
                          </>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleChangeVacancyStatus(v.client_uuid, 'OPEN', v.role_title)}
                            className="px-2.5 py-1.5 rounded-lg border border-cyan-300 bg-cyan-50 hover:bg-cyan-100 text-cyan-900 text-[11px] font-bold inline-flex items-center gap-1"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Buka Kembali
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

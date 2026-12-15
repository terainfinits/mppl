import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  Lock,
  MapPin,
  Phone,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  TrendingUp,
  XCircle,
} from 'lucide-react';
import { bootstrapOfflineCache, getAuthHeaders } from '../services/syncService';
import type { AuthUser, ProgramItem, ServerVacancyItem } from '../types';

interface DemandSectorItem {
  province: string;
  sector: string;
  partner_count: number;
  total_slots: number;
  umkm_slots: number;
  filled_slots: number;
  top_skills: string[];
  top_roles: string[];
  k_anonymity_applied: boolean;
  visibility_note: string;
}

interface Props {
  currentUser: AuthUser;
  programs: ProgramItem[];
  isEffectiveOffline: boolean;
  onCatalogUpdated: () => void;
}

export function IndustryDemandPanel({
  currentUser,
  programs,
  isEffectiveOffline,
  onCatalogUpdated,
}: Props) {
  const defaultProv = ['Jawa Timur', 'Sulawesi Selatan', 'Nusa Tenggara Timur'].includes(currentUser.province)
    ? currentUser.province
    : 'ALL';

  const [provinceFilter, setProvinceFilter] = useState<string>(defaultProv);
  const [demandSectors, setDemandSectors] = useState<DemandSectorItem[]>([]);
  const [vacancies, setVacancies] = useState<ServerVacancyItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [banner, setBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [embargoNote, setEmbargoNote] = useState(
    'Sedang dalam verifikasi internal 14 hari oleh pimpinan sekolah sebelum publikasi katalog'
  );

  const ownPrograms = useMemo(() => {
    if (currentUser.role === 'INSTITUTION_OPERATOR' && currentUser.institution_id) {
      return programs.filter((p) => p.institution_id === currentUser.institution_id);
    }
    return programs;
  }, [programs, currentUser]);

  const loadData = useCallback(async () => {
    if (isEffectiveOffline) return;
    setLoading(true);
    try {
      const headers = await getAuthHeaders();
      const [sumRes, vacRes] = await Promise.all([
        fetch('/api/dashboard/summary', { headers, cache: 'no-store' }),
        fetch('/api/vacancies', { headers, cache: 'no-store' }),
      ]);
      if (sumRes.ok) {
        const sumJson = await sumRes.json();
        setDemandSectors(Array.isArray(sumJson.demand_by_sector) ? sumJson.demand_by_sector : []);
      }
      if (vacRes.ok) {
        const vacJson = await vacRes.json();
        setVacancies(Array.isArray(vacJson.vacancies) ? vacJson.vacancies : []);
      }
    } catch {
      setBanner({ type: 'err', text: 'Gagal memuat data kebutuhan industri dari server.' });
    } finally {
      setLoading(false);
    }
  }, [isEffectiveOffline]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  async function handleVerifyUmkm(uuid: string, decision: 'VERIFIED' | 'REJECTED', roleTitle: string) {
    setBanner(null);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/vacancies/${uuid}/verify`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          decision,
          note: decision === 'VERIFIED' ? 'Disetujui oleh Operator SMK Lokal' : 'Ditolak karena tidak sesuai',
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({ type: 'err', text: json.detail || json.error || 'Gagal memverifikasi lowongan UMKM.' });
      } else {
        setBanner({
          type: 'ok',
          text:
            decision === 'VERIFIED'
              ? `Lowongan "${roleTitle}" DISETUJUI dan kini masuk peta kebutuhan industri aktif.`
              : `Lowongan "${roleTitle}" DITOLAK.`,
        });
        await loadData();
      }
    } catch {
      setBanner({ type: 'err', text: 'Gagal menghubungi server.' });
    }
  }

  async function handleToggleEmbargo(prog: ProgramItem, nextStatus: 'EMBARGO_14_DAYS' | 'PUBLISHED') {
    setBanner(null);
    try {
      const headers = await getAuthHeaders();
      const res = await fetch(`/api/programs/${prog.id}/embargo`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          embargo_status: nextStatus,
          embargo_note: nextStatus === 'EMBARGO_14_DAYS' ? embargoNote : null,
        }),
      });
      const json = await res.json();
      if (!res.ok) {
        setBanner({ type: 'err', text: json.detail || json.error || 'Gagal memperbarui status embargo.' });
      } else {
        setBanner({
          type: 'ok',
          text:
            nextStatus === 'EMBARGO_14_DAYS'
              ? `Program "${prog.name}" masuk EMBARGO VERIFIKASI 14 HARI — metrik disembunyikan dari publik sampai disahkan.`
              : `Program "${prog.name}" telah DISAHKAN (PUBLISHED) dan tayang di Katalog Publik.`,
        });
        await bootstrapOfflineCache(false);
        onCatalogUpdated();
      }
    } catch {
      setBanner({ type: 'err', text: 'Gagal menghubungi server.' });
    }
  }

  const filteredDemand = useMemo(() => {
    if (provinceFilter === 'ALL') return demandSectors;
    return demandSectors.filter((d) => d.province === provinceFilter);
  }, [demandSectors, provinceFilter]);

  const pendingUmkm = useMemo(() => {
    return vacancies.filter(
      (v) =>
        v.verification_status === 'PENDING_VERIFICATION' &&
        (provinceFilter === 'ALL' || v.province === provinceFilter)
    );
  }, [vacancies, provinceFilter]);

  const activeOpenVacancies = useMemo(() => {
    return vacancies.filter(
      (v) =>
        (v.verification_status || 'VERIFIED') === 'VERIFIED' &&
        (v.vacancy_status || 'OPEN') === 'OPEN' &&
        (provinceFilter === 'ALL' || v.province === provinceFilter)
    );
  }, [vacancies, provinceFilter]);

  return (
    <div className="space-y-5">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-900 text-[11px] font-bold mb-1">
              PORTAL SEKOLAH &amp; KAMPUS • PENYELARASAN KURIKULUM &amp; TATA KELOLA
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Kebutuhan Industri (SKKNI), Verifikasi UMKM &amp; Embargo 14 Hari
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Membantu SMK/Kampus membaca kebutuhan kompetensi pasar kerja regional secara teragregasi (k-anonymity), memverifikasi UMKM lokal, dan mengendalikan embargo publikasi 14 hari.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={provinceFilter}
              onChange={(e) => setProvinceFilter(e.target.value)}
              className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-semibold bg-white text-slate-800"
            >
              <option value="ALL">Semua Provinsi</option>
              <option value="Nusa Tenggara Timur">Nusa Tenggara Timur (3T)</option>
              <option value="Sulawesi Selatan">Sulawesi Selatan</option>
              <option value="Jawa Timur">Jawa Timur</option>
            </select>
            <button
              type="button"
              onClick={loadData}
              disabled={isEffectiveOffline || loading}
              className="px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {banner && (
          <div
            className={`mt-3 p-3 rounded-xl text-xs font-medium ${
              banner.type === 'ok'
                ? 'bg-emerald-50 border border-emerald-200 text-emerald-900'
                : 'bg-rose-50 border border-rose-200 text-rose-900'
            }`}
          >
            {banner.text}
          </div>
        )}
      </div>

      {/* Section 1: Peta Kebutuhan Industri & Kompetensi SKKNI */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <TrendingUp className="w-5 h-5 text-cyan-800" />
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              1. Peta Kebutuhan Tenaga Kerja &amp; Kompetensi Industri (SKKNI)
            </h3>
            <p className="text-[11px] text-slate-500">
              Hanya menghitung lowongan <strong>TERVERIFIKASI</strong> yang masih <strong>AKTIF (OPEN)</strong>. Lowongan yang sudah ditandai <em>Terisi</em> oleh UMKM otomatis berpindah ke kolom Serapan.
            </p>
          </div>
        </div>

        {isEffectiveOffline ? (
          <p className="text-xs text-slate-500 italic">
            Mode Offline aktif — hubungkan ke server untuk melihat agregat kebutuhan industri terkini.
          </p>
        ) : filteredDemand.length === 0 ? (
          <p className="text-xs text-slate-500 italic">Belum ada data kebutuhan industri pada wilayah ini.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredDemand.map((d) => (
              <div
                key={`${d.province}-${d.sector}`}
                className="rounded-xl border border-slate-200 p-3.5 bg-slate-50/70 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wide text-cyan-800">
                      {d.province}
                    </span>
                    <h4 className="text-sm font-bold text-slate-900">{d.sector}</h4>
                  </div>
                  <div className="text-right">
                    <div className="text-base font-extrabold text-cyan-900">{d.total_slots} kuota aktif</div>
                    <div className="text-[10px] text-slate-500">
                      UMKM: {d.umkm_slots} • Terisi: {d.filled_slots}
                    </div>
                  </div>
                </div>

                {d.top_skills && d.top_skills.length > 0 && (
                  <div>
                    <div className="text-[10px] font-semibold text-slate-500 mb-1">Kompetensi SKKNI Dicari:</div>
                    <div className="flex flex-wrap gap-1">
                      {d.top_skills.map((sk) => (
                        <span
                          key={sk}
                          className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-[10px] font-mono text-slate-700"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {d.top_roles && d.top_roles.length > 0 && (
                  <p className="text-[11px] text-slate-700">
                    <strong>Posisi dicari:</strong> {d.top_roles.join(', ')}
                  </p>
                )}

                <div className="flex items-center gap-1.5 text-[10px] text-slate-600 pt-1 border-t border-slate-200">
                  <Lock className="w-3 h-3 text-amber-700 shrink-0" />
                  <span>{d.visibility_note}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 2: Lowongan & Magang Aktif (OPEN) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Briefcase className="w-5 h-5 text-emerald-700" />
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              2. Peluang Kerja, Magang &amp; Inkubasi Aktif ({activeOpenVacancies.length})
            </h3>
            <p className="text-[11px] text-slate-500">
              Identitas mitra yang memilih proyeksi anonim otomatis disamarkan (k-anonymity) untuk melindungi rahasia dagang.
            </p>
          </div>
        </div>

        {activeOpenVacancies.length === 0 ? (
          <p className="text-xs text-slate-500 italic">Tidak ada lowongan aktif pada filter wilayah ini.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left border-collapse">
              <thead>
                <tr className="bg-slate-100 text-slate-700 border-b border-slate-200">
                  <th className="py-2 px-3">Posisi &amp; Jenis</th>
                  <th className="py-2 px-3">Mitra</th>
                  <th className="py-2 px-3">Kontak &amp; Alamat (Untuk SMK/Kampus)</th>
                  <th className="py-2 px-3">Sektor &amp; SKKNI</th>
                  <th className="py-2 px-3 text-right">Kuota</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeOpenVacancies.slice(0, 12).map((v) => (
                  <tr key={v.client_uuid} className="hover:bg-slate-50">
                    <td className="py-2 px-3">
                      <div className="font-bold text-slate-900">{v.role_title}</div>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-cyan-50 text-cyan-800 font-semibold">
                        {v.opportunity_type}
                      </span>
                    </td>
                    <td className="py-2 px-3 text-slate-700">
                      {v.is_anonymous_forecast ? (
                        <span className="italic text-slate-500 inline-flex items-center gap-1">
                          <Lock className="w-3 h-3" /> Mitra Industri Anonim ({v.province})
                        </span>
                      ) : (
                        <>
                          <div>{v.partner_name}</div>
                          <div className="text-[10px] text-slate-500">{v.partner_type}</div>
                        </>
                      )}
                    </td>
                    <td className="py-2 px-3 text-slate-700">
                      <div className="inline-flex items-center gap-1 font-medium text-cyan-900">
                        <Phone className="w-3 h-3 text-cyan-700 shrink-0" />
                        <span>{v.contact_info || 'Belum dicantumkan'}</span>
                      </div>
                      <div className="text-[10px] text-slate-600 flex items-start gap-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400 shrink-0 mt-0.5" />
                        <span>{v.address || v.province}</span>
                      </div>
                    </td>
                    <td className="py-2 px-3">
                      <div>{v.sector}</div>
                      <code className="text-[10px] text-slate-500">{v.skkni_skill}</code>
                    </td>
                    <td className="py-2 px-3 text-right font-bold text-emerald-800">{v.slots} org</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Section 3: Antrean Verifikasi UMKM Lokal */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <ShieldAlert className="w-5 h-5 text-amber-700" />
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              3. Antrean Verifikasi Lowongan UMKM Lokal ({pendingUmkm.length})
            </h3>
            <p className="text-[11px] text-slate-500">
              Mitigasi Risiko R08 (Anti-Lowongan Palsu): Operator SMK/Kampus memverifikasi kelayakan UMKM sebelum tampil di analitik publik.
            </p>
          </div>
        </div>

        {pendingUmkm.length === 0 ? (
          <p className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl p-3">
            Semua lowongan UMKM pada wilayah ini sudah terverifikasi (tidak ada antrean tertunda).
          </p>
        ) : (
          <div className="space-y-2.5">
            {pendingUmkm.map((v) => (
              <div
                key={v.client_uuid}
                className="p-3.5 rounded-xl border border-amber-200 bg-amber-50/50 flex flex-wrap items-center justify-between gap-3"
              >
                <div>
                  <div className="text-sm font-bold text-slate-900">
                    {v.role_title} ({v.slots} org • {v.opportunity_type})
                  </div>
                  <div className="text-[11px] text-slate-600">
                    {v.partner_name} ({v.province} — {v.sector}) • Ref: <code>{v.verified_ref}</code>
                  </div>
                  <div className="text-[11px] text-cyan-900 mt-1 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1 font-semibold">
                      <Phone className="w-3 h-3 text-cyan-700" />
                      {v.contact_info || 'Kontak belum diisi'}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-700">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {v.address || v.province}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleVerifyUmkm(v.client_uuid, 'VERIFIED', v.role_title)}
                    className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold inline-flex items-center gap-1"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" /> Setujui
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVerifyUmkm(v.client_uuid, 'REJECTED', v.role_title)}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold inline-flex items-center gap-1"
                  >
                    <XCircle className="w-3.5 h-3.5" /> Tolak
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Section 4: Kontrol Embargo Verifikasi 14 Hari (Soal 3d & 5b) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center gap-2 mb-3">
          <Clock className="w-5 h-5 text-violet-700" />
          <div>
            <h3 className="text-sm sm:text-base font-bold text-slate-900">
              4. Simulasi Embargo Verifikasi 14 Hari — Program Institusi Anda ({ownPrograms.length})
            </h3>
            <p className="text-[11px] text-slate-500">
              Sesuai Soal 3d: Sekolah/Kampus berhak menahan publikasi angka kohort selama 14 hari untuk audit internal. Saat Embargo aktif, publik tidak melihat skor program namun sekolah tetap dapat meninjau draf privat.
            </p>
          </div>
        </div>

        <div className="mb-3">
          <label className="block text-[11px] font-semibold text-slate-600 mb-1">
            Catatan Alasan Embargo (bila mengaktifkan embargo):
          </label>
          <input
            type="text"
            value={embargoNote}
            onChange={(e) => setEmbargoNote(e.target.value)}
            className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
          />
        </div>

        <div className="space-y-2.5">
          {ownPrograms.map((p) => {
            const isEmbargo = p.embargo_status === 'EMBARGO_14_DAYS' || p.embargo_status === 'EMBARGO';
            return (
              <div
                key={p.id}
                className={`p-3.5 rounded-xl border flex flex-wrap items-center justify-between gap-3 ${
                  isEmbargo ? 'border-violet-300 bg-violet-50/60' : 'border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-slate-900">{p.name}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        isEmbargo ? 'bg-violet-200 text-violet-900' : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {isEmbargo ? 'EMBARGO 14 HARI (PRIVAT)' : 'PUBLISHED (TAYANG PUBLIK)'}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-600 mt-0.5">
                    {p.institution_name} • Sampel n = {p.metrics.sample_count} • Respons {p.metrics.response_rate_pct}%
                    {isEmbargo && p.embargo_until ? ` • S.d. ${p.embargo_until.slice(0, 10)}` : ''}
                  </p>
                </div>

                <div>
                  {isEmbargo ? (
                    <button
                      type="button"
                      disabled={isEffectiveOffline}
                      onClick={() => handleToggleEmbargo(p, 'PUBLISHED')}
                      className="px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <ShieldCheck className="w-3.5 h-3.5" /> Sahkan &amp; Publikasikan
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={isEffectiveOffline}
                      onClick={() => handleToggleEmbargo(p, 'EMBARGO_14_DAYS')}
                      className="px-3 py-1.5 rounded-lg bg-violet-700 hover:bg-violet-800 disabled:opacity-50 text-white text-xs font-bold inline-flex items-center gap-1"
                    >
                      <Clock className="w-3.5 h-3.5" /> Aktifkan Embargo 14 Hari
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

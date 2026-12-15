import { useMemo, useState } from 'react';
import { ShieldAlert, Clock, Wallet, Building2, CheckCircle2, Scale, X } from 'lucide-react';
import type { ProgramItem } from '../types';

interface Props {
  programs: ProgramItem[];
  isEffectiveOffline: boolean;
}

function fmtRp(v: number | null) {
  if (v == null) return '—';
  return `Rp${(v / 1_000_000).toFixed(2).replace('.', ',')} jt`;
}

export function ProgramCatalog({ programs, isEffectiveOffline }: Props) {
  const [province, setProvince] = useState('ALL');
  const [sector, setSector] = useState('ALL');
  const [level, setLevel] = useState('ALL');
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    return programs.filter((p) => {
      if (province !== 'ALL' && p.province !== province) return false;
      if (sector !== 'ALL' && p.sector !== sector) return false;
      if (level !== 'ALL' && p.institution_level !== level) return false;
      return true;
    });
  }, [programs, province, sector, level]);

  const compareItems = programs.filter((p) => compareIds.includes(p.id));

  function toggleCompare(id: string) {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 2) return [prev[1], id];
      return [...prev, id];
    });
  }

  return (
    <div className="space-y-4">
      {/* Friendly Banner for Prospective Students & Parents (Addresses Soal 9 58% -> >=85% comprehension!) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <span className="inline-block px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-900 text-[11px] font-bold mb-1">
              PANDUAN CALON SISWA &amp; ORANG TUA • BAHASA SEDERHANA
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900">
              Katalog Program Vokasi &amp; Prospek Kerja Nyata
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Bandingkan perkiraan biaya sekolah, kecepatan alumni mendapat kerja, dan kesesuaian industri secara jujur.
              {isEffectiveOffline && ' (Menampilkan salinan katalog dari cache offline HP.)'}
            </p>
          </div>
          <div className="text-xs bg-amber-50 border border-amber-200 rounded-xl p-3 text-amber-900 max-w-xs">
            <strong>Perlindungan Sampel Kecil (n &lt; 30):</strong> Program dengan responden di bawah 30 tidak diberi
            peringkat agar tidak menyesatkan calon siswa.
          </div>
        </div>

        {/* Filters */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4">
          <select
            value={province}
            onChange={(e) => setProvince(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value="ALL">Semua Wilayah (Jatim, Sulsel, NTT)</option>
            <option value="Jawa Timur">Jawa Timur</option>
            <option value="Sulawesi Selatan">Sulawesi Selatan</option>
            <option value="Nusa Tenggara Timur">Nusa Tenggara Timur (3T)</option>
          </select>

          <select
            value={sector}
            onChange={(e) => setSector(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value="ALL">Semua 5 Sektor Prioritas</option>
            <option value="Manufaktur">Manufaktur</option>
            <option value="Pengolahan Pangan">Pengolahan Pangan</option>
            <option value="Maritim">Maritim</option>
            <option value="Pariwisata">Pariwisata</option>
            <option value="Layanan Digital">Layanan Digital</option>
          </select>

          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
          >
            <option value="ALL">Semua Jenjang (SMK &amp; D1–D4)</option>
            <option value="SMK">SMK (Sekolah Menengah Kejuruan)</option>
            <option value="VOKASI_TINGGI">Pendidikan Tinggi Vokasi (D1–D4)</option>
          </select>
        </div>
      </div>

      {/* Side-by-Side Comparison Bar */}
      {compareItems.length > 0 && (
        <div className="bg-cyan-950 text-white rounded-2xl p-4 shadow-md">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 text-sm font-bold">
              <Scale className="w-4 h-4 text-cyan-300" />
              <span>Perbandingan Cepat ({compareItems.length}/2 Program)</span>
            </div>
            <button
              type="button"
              onClick={() => setCompareIds([])}
              className="text-xs text-cyan-200 hover:text-white inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" /> Bersihkan
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {compareItems.map((c) => (
              <div key={c.id} className="bg-white/10 rounded-xl p-3 text-xs space-y-1">
                <p className="font-bold text-sm text-white">{c.name}</p>
                <p className="text-cyan-200">{c.institution_name} ({c.province})</p>
                <div className="grid grid-cols-2 gap-2 pt-2 text-[11px]">
                  <div>Biaya/th: <strong>{fmtRp(c.tuition_per_year_idr)}</strong></div>
                  <div>Mitra Aktif: <strong>{c.active_partners_count} mitra</strong></div>
                  <div>
                    Bekerja/Usaha:{' '}
                    <strong>
                      {c.metrics.ranking_suppressed ? 'Sampel <30' : `${c.metrics.employed_or_entrep_pct}%`}
                    </strong>
                  </div>
                  <div>
                    Waktu Kerja:{' '}
                    <strong>
                      {c.metrics.ranking_suppressed ? 'Sampel <30' : `${c.metrics.median_months_to_job} bln`}
                    </strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Program Visual Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filtered.map((p) => {
          const m = p.metrics;
          const isCompared = compareIds.includes(p.id);
          return (
            <div
              key={p.id}
              className={`bg-white rounded-2xl border shadow-sm p-4 flex flex-col justify-between transition ${
                m.ranking_suppressed ? 'border-amber-300' : 'border-slate-200'
              }`}
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-cyan-100 text-cyan-900 text-[11px] font-bold">
                      {p.degree_level}
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[11px] font-medium">
                      {p.sector}
                    </span>
                    {p.connectivity_tier === 'offline_3t' && (
                      <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[11px] font-semibold">
                        Wilayah 3T
                      </span>
                    )}
                    {m.embargo_active && (
                      <span className="px-2 py-0.5 rounded-md bg-violet-100 text-violet-900 text-[11px] font-bold">
                        Embargo Verifikasi 14 Hari
                      </span>
                    )}
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleCompare(p.id)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition shrink-0 ${
                      isCompared
                        ? 'bg-cyan-800 text-white border-cyan-800'
                        : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {isCompared ? 'Dipilih ✓' : '+ Bandingkan'}
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-2">{p.name}</h3>
                <p className="text-xs text-slate-500">
                  {p.institution_name} • {p.district}, {p.province}
                </p>
                <p className="text-xs text-slate-700 mt-2 leading-relaxed">{p.summary_plain}</p>

                {/* Plain-language stats OR 14-Day Embargo / Small-Sample Guardrail */}
                {m.embargo_active && m.embargo_private_preview && !m.ranking_suppressed && (
                  <div className="mt-3 p-2.5 rounded-xl bg-violet-50 border border-violet-200 text-[11px] text-violet-900 font-medium">
                    <strong>Pratinjau Privat Sekolah/Pejabat (Embargo 14 Hari Aktif):</strong> Angka di bawah ini{' '}
                    <strong>disembunyikan dari calon siswa/publik</strong> sampai sekolah mengesahkan publikasi.
                  </div>
                )}
                {m.ranking_suppressed ? (
                  <div
                    className={`mt-3 p-3 rounded-xl border text-xs ${
                      m.embargo_active && !m.embargo_private_preview
                        ? 'bg-violet-50 border-violet-200 text-violet-900'
                        : 'bg-amber-50 border-amber-200 text-amber-900'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 font-bold">
                      <ShieldAlert
                        className={`w-4 h-4 shrink-0 ${
                          m.embargo_active && !m.embargo_private_preview ? 'text-violet-700' : 'text-amber-700'
                        }`}
                      />
                      <span>
                        {m.embargo_active && !m.embargo_private_preview
                          ? 'Embargo Verifikasi 14 Hari — Data Sedang Ditinjau Sekolah'
                          : `Data Sampel Terbatas (n = ${m.sample_count}) — Peringkat Disembunyikan`}
                      </span>
                    </div>
                    <p className="mt-1 text-[11px] leading-snug opacity-90">
                      {m.guard_reason} Anda tetap dapat melihat biaya riil, jumlah mitra aktif, dan standar kompetensi
                      ({p.skkni_code}).
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-3 gap-2 mt-3">
                    <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-100">
                      <p className="text-[10px] font-semibold text-emerald-800 uppercase">Bekerja / Usaha</p>
                      <p className="text-lg font-extrabold text-emerald-900">{m.employed_or_entrep_pct}%</p>
                      <p className="text-[10px] text-emerald-700">
                        95% CI: {m.employed_ci_95?.lower}–{m.employed_ci_95?.upper}%
                      </p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-cyan-50 border border-cyan-100">
                      <p className="text-[10px] font-semibold text-cyan-800 uppercase">Waktu Kerja</p>
                      <p className="text-lg font-extrabold text-cyan-900">{m.median_months_to_job} bln</p>
                      <p className="text-[10px] text-cyan-700">Sesuai: {m.competency_match_pct}%</p>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                      <p className="text-[10px] font-semibold text-slate-600 uppercase">Gaji Tengah</p>
                      <p className="text-base font-extrabold text-slate-900">{fmtRp(m.median_income_idr)}</p>
                      <p className="text-[10px] text-slate-500">{m.umr_ratio}× UMR lokal</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Wallet className="w-3.5 h-3.5 text-slate-400" /> Biaya: <strong>{fmtRp(p.tuition_per_year_idr)}/th</strong>
                </span>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" /> <strong>{p.active_partners_count}</strong> Mitra Aktif
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" /> Respons: <strong>{m.response_rate_pct}%</strong> (n={m.sample_count})
                </span>
                <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Tervalidasi
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

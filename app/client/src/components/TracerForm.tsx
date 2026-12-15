import { useEffect, useMemo, useState } from 'react';
import { CheckCircle2, ShieldAlert, Save, ArrowRight, WifiOff, Lock, ShieldCheck, XCircle } from 'lucide-react';
import { localDb, generateUuid, buildLocalPseudonym } from '../db/localDb';
import {
  STATUS_OPTIONS,
  type AuthUser,
  type Institution,
  type ProgramItem,
  type RosterEntry,
  type StatusPrimary,
} from '../types';

interface Props {
  currentUser: AuthUser;
  roster: RosterEntry[];
  institutions: Institution[];
  programs: ProgramItem[];
  isEffectiveOffline: boolean;
  onSaved: () => void;
  onGoToSync: () => void;
}

export function TracerForm({
  currentUser,
  roster,
  institutions,
  programs,
  isEffectiveOffline,
  onSaved,
  onGoToSync,
}: Props) {
  const isAlumni = currentUser.role === 'ALUMNI';
  const lockedInstitutionId =
    currentUser.role === 'INSTITUTION_OPERATOR' || isAlumni ? currentUser.institution_id : null;
  const lockedProgramId = isAlumni ? currentUser.program_id || null : null;
  const lockedNisn = isAlumni ? currentUser.nisn_demo_code || null : null;

  const [institutionId, setInstitutionId] = useState<string>(
    lockedInstitutionId || institutions[7]?.id || institutions[0]?.id || 'SMK-NTT-02'
  );

  useEffect(() => {
    if (lockedInstitutionId) {
      setInstitutionId(lockedInstitutionId);
    }
  }, [lockedInstitutionId]);

  const filteredPrograms = useMemo(
    () => programs.filter((p) => p.institution_id === institutionId),
    [programs, institutionId]
  );

  const instRoster = useMemo(
    () => roster.filter((r) => r.institution_id === institutionId),
    [roster, institutionId]
  );

  const [programId, setProgramId] = useState<string>(
    lockedProgramId || filteredPrograms[0]?.id || 'PRG-08'
  );
  const [nisnOrNim, setNisnOrNim] = useState<string>(
    lockedNisn || instRoster[0]?.nisn_demo_code || 'NISN-NTT-001'
  );
  const [gradYear, setGradYear] = useState(2026);
  const [waveMonths, setWaveMonths] = useState<3 | 6 | 12 | 24>(6);
  const [ageBand, setAgeBand] = useState<'under_18' | '18_21' | '22_plus'>('under_18');
  const [statusPrimary, setStatusPrimary] = useState<StatusPrimary>('S2_BEKERJA_INFORMAL');
  const [competencyMatch, setCompetencyMatch] = useState(true);
  const [monthsToFirstJob, setMonthsToFirstJob] = useState('3');
  const [monthlyIncome, setMonthlyIncome] = useState('2900000');
  const [bizSurvived12m, setBizSurvived12m] = useState<'1' | '0' | ''>('1');
  const [notes, setNotes] = useState('');
  const [savedBanner, setSavedBanner] = useState<string | null>(null);

  useEffect(() => {
    if (lockedNisn) {
      setNisnOrNim(lockedNisn);
      return;
    }
    if (instRoster[0] && !instRoster.some((r) => r.nisn_demo_code === nisnOrNim)) {
      setNisnOrNim(instRoster[0].nisn_demo_code);
    }
  }, [institutionId, instRoster, lockedNisn]);

  const selectedInst = institutions.find((i) => i.id === institutionId);
  const activeProgId = filteredPrograms.some((p) => p.id === programId)
    ? programId
    : filteredPrograms[0]?.id || programId;

  const rosterMatch = useMemo(() => {
    const clean = nisnOrNim.trim().toUpperCase();
    if (!clean) return null;
    return instRoster.find(
      (r) => r.nisn_demo_code.toUpperCase() === clean || r.cohort_hash.toUpperCase() === clean
    ) || null;
  }, [instRoster, nisnOrNim]);

  const statusMeta = STATUS_OPTIONS.find((s) => s.value === statusPrimary)!;
  const isMinor = ageBand === 'under_18';
  const previewCohortId = rosterMatch
    ? rosterMatch.cohort_hash
    : buildLocalPseudonym(nisnOrNim || 'INVALID', gradYear, institutionId);

  async function saveRecord(allowUnverifiedForDemo = false) {
    if (!rosterMatch && !allowUnverifiedForDemo) return;
    const inst = institutions.find((i) => i.id === institutionId);
    const uuid = generateUuid();
    const now = new Date().toISOString();

    await localDb.tracerOutbox.put({
      client_uuid: uuid,
      cohort_id: rosterMatch ? rosterMatch.cohort_hash : previewCohortId,
      nisn_or_nim: nisnOrNim.trim(),
      institution_id: institutionId,
      program_id: activeProgId,
      grad_year: rosterMatch ? rosterMatch.grad_year : gradYear,
      wave_months: waveMonths,
      status_primary: statusPrimary,
      competency_match: statusMeta.employed ? (competencyMatch ? 1 : 0) : 0,
      months_to_first_job: statusMeta.employed && monthsToFirstJob !== '' ? Number(monthsToFirstJob) : null,
      monthly_income_idr: statusMeta.employed && monthlyIncome !== '' ? Number(monthlyIncome) : null,
      has_new_business: statusMeta.entrep ? 1 : 0,
      business_survived_12m: statusMeta.entrep && bizSurvived12m !== '' ? Number(bizSurvived12m) : null,
      age_band: ageBand,
      is_minor_masked: isMinor ? 1 : 0,
      respondent_alias: isMinor
        ? 'Lulusan SMK [Identitas Anak Disamarkan — UU PDP]'
        : `Alumni ${gradYear} (${inst?.district || 'Pilot'})`,
      province: inst?.province || 'Nusa Tenggara Timur',
      notes:
        notes.trim() ||
        (allowUnverifiedForDemo
          ? 'Uji penolakan NISN palsu di Server'
          : isEffectiveOffline
          ? `Diinput offline oleh ${currentUser.username}`
          : `Diinput oleh ${currentUser.username}`),
      base_version: 1,
      sync_status: 'pending',
      sync_note: allowUnverifiedForDemo
        ? 'Uji NISN tidak terdaftar — tekan Sinkronkan di Sync Center untuk melihat penolakan Server!'
        : isEffectiveOffline
        ? `Tersimpan lokal di IndexedDB (Terverifikasi Roster Offline oleh ${currentUser.username})`
        : 'Terverifikasi Roster — siap disinkronkan ke Server',
      updated_at_local: now,
    });

    setNotes('');
    setSavedBanner(
      allowUnverifiedForDemo
        ? `Data uji NISN palsu (${nisnOrNim}) dimasukkan ke antrean — buka Sync Center & klik Sinkronkan untuk melihat penolakan backend!`
        : isEffectiveOffline
        ? `Tersimpan PERMANEN di IndexedDB HP (Terverifikasi Roster Offline, UUID: ${uuid.slice(0, 8)}...) meski tanpa sinyal!`
        : `Tersimpan ke Antrean Outbox (Terverifikasi Roster, UUID: ${uuid.slice(0, 8)}...) — siap disinkronkan!`
    );
    onSaved();
  }

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="bg-gradient-to-r from-cyan-800 to-teal-700 px-5 py-4 text-white">
          <div className="flex items-center justify-between gap-2">
            <div>
              <h2 className="text-lg font-bold">
                {isAlumni ? 'Form Tracer Study Mandiri Alumni (≤3 Menit)' : 'Form Tracer Study Lapangan (≤3 Menit)'}
              </h2>
              <p className="text-xs text-cyan-100 mt-0.5">
                {isAlumni ? 'Alumni Terverifikasi:' : 'Petugas Sah:'} <strong>{currentUser.display_name}</strong> • Validasi Roster Kohort Offline Aktif
              </p>
            </div>
            {isEffectiveOffline && (
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shrink-0">
                <WifiOff className="w-3.5 h-3.5" /> Mode Offline
              </span>
            )}
          </div>
        </div>

        {savedBanner && (
          <div className="mx-5 mt-4 p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-sm flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="font-semibold text-xs sm:text-sm">{savedBanner}</p>
            </div>
            <button
              type="button"
              onClick={onGoToSync}
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shrink-0"
            >
              Buka Sync <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        <form
          onSubmit={(e) => {
            e.preventDefault();
            saveRecord(false);
          }}
          className="p-5 space-y-4"
        >
          {/* Institution & Program */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                SMK / Kampus Vokasi Pilot
                {lockedInstitutionId && (
                  <span className="ml-1.5 inline-flex items-center gap-0.5 text-[10px] text-emerald-700 font-bold">
                    <Lock className="w-3 h-3" /> Terkunci RBAC
                  </span>
                )}
              </label>
              <select
                disabled={!!lockedInstitutionId}
                value={institutionId}
                onChange={(e) => {
                  const nextInst = e.target.value;
                  setInstitutionId(nextInst);
                  const nextProgs = programs.filter((p) => p.institution_id === nextInst);
                  if (nextProgs[0]) setProgramId(nextProgs[0].id);
                  const instObj = institutions.find((i) => i.id === nextInst);
                  setAgeBand(instObj?.level === 'SMK' ? 'under_18' : '22_plus');
                }}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-700"
              >
                {institutions.map((i) => (
                  <option key={i.id} value={i.id}>
                    {i.name} — {i.province} {i.connectivity_tier === 'offline_3t' ? '(3T)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Program Keahlian / Prodi
              </label>
              <select
                disabled={!!lockedProgramId}
                value={activeProgId}
                onChange={(e) => setProgramId(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-sm bg-white disabled:bg-slate-100 disabled:text-slate-700"
              >
                {filteredPrograms.length > 0 ? (
                  filteredPrograms.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.name} ({p.degree_level})
                    </option>
                  ))
                ) : (
                  <option value={activeProgId}>Program Default ({activeProgId})</option>
                )}
              </select>
            </div>
          </div>

          {/* Roster Verification Field (Anti-Impersonation Offline & Online!) */}
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label className="text-xs font-bold text-slate-800">
                Kode NISN / NIM Lulusan (Wajib Terdaftar di Roster Kohort Resmi) *
              </label>
              <span className="text-[11px] font-mono text-cyan-800">
                Cohort Hash: {previewCohortId}
              </span>
            </div>

            <input
              required
              disabled={!!lockedNisn}
              type="text"
              value={nisnOrNim}
              onChange={(e) => setNisnOrNim(e.target.value)}
              placeholder="Masukkan NISN/NIM resmi dari daftar sekolah..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-mono bg-white disabled:bg-slate-100 disabled:text-slate-700"
            />

            {/* Quick demo chips for valid roster vs fake NISN */}
            {!isAlumni && (
              <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                <span className="text-slate-500 font-semibold">Contoh Roster Sah:</span>
                {instRoster.slice(0, 3).map((r) => (
                  <button
                    key={r.cohort_hash}
                    type="button"
                    onClick={() => {
                      setNisnOrNim(r.nisn_demo_code);
                      setGradYear(r.grad_year);
                    }}
                    className="px-2 py-0.5 rounded-md bg-emerald-100 hover:bg-emerald-200 text-emerald-900 font-mono font-semibold"
                  >
                    {r.nisn_demo_code}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setNisnOrNim('NISN-PALSU-999')}
                  className="px-2 py-0.5 rounded-md bg-rose-100 hover:bg-rose-200 text-rose-900 font-mono font-semibold"
                >
                  Uji NISN Palsu (NISN-PALSU-999)
                </button>
              </div>
            )}

            {rosterMatch ? (
              <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>
                  <strong>Terverifikasi di Roster Sekolah (Offline OK):</strong> {rosterMatch.student_masked_label}
                </span>
              </div>
            ) : (
              <div className="p-2.5 rounded-lg bg-rose-50 border border-rose-200 text-xs text-rose-900 space-y-1.5">
                <div className="flex items-start gap-2">
                  <XCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>DITOLAK VALIDASI ROSTER:</strong> Kode <code className="font-mono">{nisnOrNim || '(kosong)'}</code>{' '}
                    tidak ada pada daftar lulusan resmi institusi ini (mencegah input fiktif atas nama orang lain).
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => saveRecord(true)}
                  className="text-[11px] font-bold underline text-rose-800 hover:text-rose-950"
                >
                  [Demo Keamanan] Paksa kirim ke antrean untuk buktikan Server juga menolak NISN palsu →
                </button>
              </div>
            )}
          </div>

          {/* Wave & Age Band */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Gelombang Tracer
              </label>
              <div className="grid grid-cols-4 gap-1">
                {([3, 6, 12, 24] as const).map((w) => (
                  <button
                    key={w}
                    type="button"
                    onClick={() => setWaveMonths(w)}
                    className={`py-2 rounded-lg text-xs font-bold border transition ${
                      waveMonths === w
                        ? 'bg-cyan-800 text-white border-cyan-800'
                        : 'bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    T+{w}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Kelompok Usia (UU PDP)
              </label>
              <select
                value={ageBand}
                onChange={(e) => setAgeBand(e.target.value as 'under_18' | '18_21' | '22_plus')}
                className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
              >
                <option value="under_18">&lt; 18 Tahun (Anak / SMK)</option>
                <option value="18_21">18 – 21 Tahun</option>
                <option value="22_plus">≥ 22 Tahun</option>
              </select>
            </div>
          </div>

          {isMinor && (
            <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-200 text-xs text-cyan-900 flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-cyan-700 shrink-0 mt-0.5" />
              <span>
                <strong>Perlindungan Data Anak Aktif (UU PDP No. 27/2022):</strong> Identitas mentah tidak disimpan di
                analitik pusat; hanya Cohort ID pseudonim &amp; status agregat.
              </span>
            </div>
          )}

          {/* Mutually Exclusive Status */}
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1.5">
              Status Utama Saat Ini <span className="text-cyan-700">(Eksklusif — Anti Hitung Ganda)</span>
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {STATUS_OPTIONS.map((opt) => {
                const selected = statusPrimary === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setStatusPrimary(opt.value)}
                    className={`text-left p-3 rounded-xl border transition ${
                      selected
                        ? 'border-cyan-700 bg-cyan-50/70 ring-1 ring-cyan-700'
                        : 'border-slate-200 hover:border-slate-300 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-xs font-bold text-slate-900">{opt.label}</span>
                      {opt.badge && (
                        <span className="px-1.5 py-0.5 rounded bg-teal-700 text-white text-[10px] font-semibold">
                          1×
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{opt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {statusMeta.employed && (
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Waktu Tunggu Kerja Pertama (Bulan)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max="24"
                    value={monthsToFirstJob}
                    onChange={(e) => setMonthsToFirstJob(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Pendapatan Bersih Bulanan (Rp)
                  </label>
                  <input
                    type="number"
                    step="100000"
                    min="0"
                    value={monthlyIncome}
                    onChange={(e) => setMonthlyIncome(e.target.value)}
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm bg-white"
                  />
                  {selectedInst && (
                    <p className="text-[11px] text-slate-500 mt-0.5">
                      Referensi UMR {selectedInst.district}: Rp{selectedInst.umr_idr.toLocaleString('id-ID')}
                    </p>
                  )}
                </div>
              </div>

              <label className="flex items-center gap-2.5 text-sm text-slate-800 cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={competencyMatch}
                  onChange={(e) => setCompetencyMatch(e.target.checked)}
                  className="w-4 h-4 rounded accent-cyan-800"
                />
                <span>Pekerjaan / usaha sesuai dengan kompetensi jurusan (SKKNI / KBJI)</span>
              </label>

              {statusMeta.entrep && (
                <div className="pt-2 border-t border-slate-200">
                  <label className="block text-xs font-semibold text-slate-700 mb-1">
                    Apakah usaha baru masih aktif bertahan 12 bulan?
                  </label>
                  <div className="flex gap-2">
                    {[
                      { val: '1', lbl: 'Ya, Bertahan Aktif' },
                      { val: '0', lbl: 'Tidak / Tutup' },
                      { val: '', lbl: 'Belum 12 Bulan' },
                    ].map((opt) => (
                      <button
                        key={opt.val}
                        type="button"
                        onClick={() => setBizSurvived12m(opt.val as '1' | '0' | '')}
                        className={`flex-1 py-2 px-2 rounded-lg text-xs font-semibold border ${
                          bizSurvived12m === opt.val
                            ? 'bg-cyan-800 text-white border-cyan-800'
                            : 'bg-white text-slate-700 border-slate-300'
                        }`}
                      >
                        {opt.lbl}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Catatan Lapangan (Opsional)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Mis. Diinput di Desa Soe tanpa sinyal oleh enumerator SMK"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={!rosterMatch}
            className="w-full py-3 px-4 rounded-xl bg-cyan-800 hover:bg-cyan-900 disabled:bg-slate-300 disabled:cursor-not-allowed text-white font-bold text-sm shadow-sm flex items-center justify-center gap-2 transition"
          >
            <Save className="w-4 h-4" />
            <span>
              {!rosterMatch
                ? 'Masukkan NISN/NIM Terdaftar di Roster untuk Menyimpan'
                : isEffectiveOffline
                ? 'Simpan Offline ke IndexedDB HP (Terverifikasi Roster)'
                : 'Simpan ke Antrean Outbox (Siap Sync)'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}

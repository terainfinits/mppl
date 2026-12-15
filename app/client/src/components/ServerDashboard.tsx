import { useCallback, useEffect, useRef, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Activity,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  Download,
  Upload,
  CheckCircle2,
  XCircle,
  Lock,
  Smartphone,
  Server,
} from 'lucide-react';

import { getAuthHeaders } from '../services/syncService';
import type { AuthUser } from '../types';

interface DashboardData {
  generated_at: string;
  mov_kpis: {
    response_rate_pct: { value: number; baseline: number; target: number; denominator: string };
    employed_or_entrep_pct: { value: number; baseline: number; target: number; denominator: string };
    competency_match_pct: { value: number; baseline: number; target: number; denominator: string };
    median_months_to_job: { value: number | null; baseline: number; target: number };
    business_survival_12m_pct: { value: number; baseline: number; target: number; denominator: string };
    median_income_idr: { value: number | null; baseline: number; target: number };
    active_partner_programs_pct: { value: number; baseline: number; target: number; denominator: string };
  };
  privacy_telemetry: {
    minor_records_masked: number;
    small_sample_programs_suppressed: number;
    total_programs: number;
    sync_success_rate_pct: number;
    pending_vacancies_count?: number;
  };
  provinces: Array<{
    province: string;
    institutions_count: number;
    cohort_size: number;
    respondents: number;
    response_rate_pct: number;
    employed_pct: number;
    competency_match_pct: number;
    live_synced_records: number;
  }>;
  demand_by_sector: Array<{
    province: string;
    sector: string;
    partner_count: number;
    total_slots: number;
    umkm_slots: number;
    k_anonymity_applied: boolean;
    visibility_note: string;
  }>;
  recent_sync_logs: Array<{
    id: number;
    synced_at: string;
    device_id: string;
    province: string;
    sync_source: string;
    total_received: number;
    inserted_count: number;
    updated_count: number;
    duplicate_skipped: number;
    conflict_count: number;
    status: string;
  }>;
  recent_live_records: Array<{
    client_uuid: string;
    cohort_id: string;
    province: string;
    program_id: string;
    status_primary: string;
    is_minor_masked: number;
    device_id: string;
    sync_source: string;
    synced_at_server: string;
  }>;
  recent_vacancies: Array<{
    client_uuid: string;
    partner_name: string;
    partner_type: string;
    province: string;
    sector: string;
    role_title: string;
    slots: number;
    verified_ref: string;
    verification_status: string;
    verified_by?: string | null;
    submitted_by?: string;
  }>;
  connection_info: {
    current_url: string;
    port: number;
    lan_ips: Array<{ interface: string; address: string; url: string }>;
  };
}

interface IncentiveProposal {
  id: string;
  title: string;
  province: string;
  sector: string;
  target_institutions: string;
  intervention_type: string;
  estimated_budget_idr: number;
  gap_score: number;
  equity_3t_bonus: number;
  composite_score: number;
  evidence_summary: string;
  status: string;
  official_name: string | null;
  official_nip: string | null;
  official_decision_note: string | null;
  decided_at: string | null;
}

export function ServerDashboard({
  currentUser,
  isEffectiveOffline,
}: {
  currentUser: AuthUser;
  isEffectiveOffline: boolean;
}) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [proposals, setProposals] = useState<IncentiveProposal[]>([]);
  const [govRule, setGovRule] = useState('');
  const [selectedQrUrl, setSelectedQrUrl] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [alertBanner, setAlertBanner] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [decidingId, setDecidingId] = useState<string | null>(null);
  const [officialName, setOfficialName] = useState(currentUser.display_name || 'Dr. Rina Kusuma, M.Pd.');
  const [officialNip, setOfficialNip] = useState(currentUser.official_nip || '197504122001122001');
  const [officialNote, setOfficialNote] = useState('');
  const csvUploadRef = useRef<HTMLInputElement>(null);

  const canApproveBudget = currentUser.role === 'GOV_CENTRAL';
  const canVerifyUmkm = ['INSTITUTION_OPERATOR', 'GOV_REGIONAL', 'GOV_CENTRAL'].includes(currentUser.role);

  const loadAll = useCallback(async () => {
    if (isEffectiveOffline) return;
    setLoading(true);
    try {
      const [dRes, iRes] = await Promise.all([
        fetch('/api/dashboard/summary', { cache: 'no-store' }),
        fetch('/api/incentives', { cache: 'no-store' }),
      ]);
      if (dRes.ok) {
        const dJson: DashboardData = await dRes.json();
        setData(dJson);
        setSelectedQrUrl((prev) => {
          if (prev) return prev;
          const isLocalhost = dJson.connection_info.current_url.includes('localhost') || dJson.connection_info.current_url.includes('127.0.0.1');
          if (isLocalhost && dJson.connection_info.lan_ips[0]) {
            return dJson.connection_info.lan_ips[0].url;
          }
          return dJson.connection_info.current_url;
        });
      }
      if (iRes.ok) {
        const iJson = await iRes.json();
        setProposals(iJson.proposals || []);
        setGovRule(iJson.governance_rule || '');
      }
    } catch {
      // handled silently if server temporarily unreachable
    } finally {
      setLoading(false);
    }
  }, [isEffectiveOffline]);

  useEffect(() => {
    loadAll();
    const timer = setInterval(loadAll, 5000);
    return () => clearInterval(timer);
  }, [loadAll]);

  async function handleTestAutoApprove(id: string) {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/incentives/${id}/decide`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ action: 'APPROVE', auto_approve: true }),
    });
    const body = await res.json();
    setAlertBanner({
      type: 'err',
      text: `HTTP ${res.status} — ${body.error}: ${body.detail}`,
    });
  }

  async function handleOfficialDecision(id: string, action: 'APPROVE' | 'REJECT') {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/incentives/${id}/decide`, {
      method: 'POST',
      headers,
      body: JSON.stringify({
        action,
        official_name: officialName,
        official_nip: officialNip,
        official_decision_note: officialNote,
      }),
    });
    const body = await res.json();
    if (!res.ok) {
      setAlertBanner({ type: 'err', text: `HTTP ${res.status} — ${body.detail || body.error || 'Gagal menyimpan keputusan'}` });
      return;
    }
    setDecidingId(null);
    setOfficialNote('');
    setAlertBanner({
      type: 'ok',
      text: `Keputusan resmi pejabat (${officialName} / NIP ${officialNip}) tercatat di audit trail untuk ${id}.`,
    });
    loadAll();
  }

  async function handleVerifyVacancy(uuid: string, decision: 'VERIFIED' | 'REJECTED') {
    const headers = await getAuthHeaders();
    const res = await fetch(`/api/vacancies/${uuid}/verify`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ decision }),
    });
    const body = await res.json();
    if (!res.ok) {
      setAlertBanner({ type: 'err', text: `HTTP ${res.status} — ${body.detail || body.error}` });
      return;
    }
    setAlertBanner({
      type: 'ok',
      text: `Lowongan "${body.vacancy.partner_name}" diubah statusnya menjadi ${decision} oleh ${currentUser.display_name}.`,
    });
    loadAll();
  }

  async function handleServerFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const isJson = file.name.toLowerCase().endsWith('.json') || text.trim().startsWith('{');
      const headers = await getAuthHeaders();
      const res = await fetch(isJson ? '/api/transfer/import-json' : '/api/transfer/import-csv', {
        method: 'POST',
        headers,
        body: isJson
          ? text
          : JSON.stringify({ csv_text: text, device_id: 'SERVER-ADMIN-CSV', province: 'Nusa Tenggara Timur' }),
      });
      const body = await res.json();
      if (!res.ok) throw new Error(body.detail || body.error);
      setAlertBanner({
        type: 'ok',
        text: `Impor ${isJson ? 'JSON' : 'CSV'} Relay di Server BERHASIL: +${body.summary.inserted_count} masuk, ${body.summary.duplicate_skipped} duplikat dicegah, ${body.summary.rejected_count || 0} ditolak!`,
      });
      loadAll();
    } catch (err) {
      setAlertBanner({ type: 'err', text: (err as Error).message });
    } finally {
      e.target.value = '';
    }
  }

  if (isEffectiveOffline) {
    return (
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-6 text-center text-amber-900">
        <Server className="w-8 h-8 mx-auto mb-2 text-amber-700" />
        <h2 className="font-bold text-base">Dashboard Pusat Membutuhkan Koneksi ke Server</h2>
        <p className="text-xs mt-1">
          Anda sedang dalam mode offline. Gunakan tab <strong>Tracer Study</strong>, <strong>Mitra UMKM</strong>,{' '}
          <strong>Katalog</strong>, atau <strong>Sync Center</strong> yang berjalan 100% offline.
        </p>
      </div>
    );
  }

  if (!data) {
    return <div className="text-center py-12 text-sm text-slate-500">Memuat Dashboard Live Server...</div>;
  }

  const k = data.mov_kpis;
  const kpiCards = [
    { label: 'Respons Tracer (6 Bln)', val: `${k.response_rate_pct.value}%`, base: '55%', tgt: '≥80%', sub: k.response_rate_pct.denominator },
    { label: 'Bekerja / Berusaha (1×)', val: `${k.employed_or_entrep_pct.value}%`, base: '62%', tgt: '≥70%', sub: k.employed_or_entrep_pct.denominator },
    { label: 'Kesesuaian Kompetensi', val: `${k.competency_match_pct.value}%`, base: '48%', tgt: '≥58%', sub: k.competency_match_pct.denominator },
    { label: 'Median Waktu Kerja', val: `${k.median_months_to_job.value ?? '—'} bln`, base: '5,0 bln', tgt: '≤4,0 bln', sub: 'Lulusan bekerja' },
    { label: 'Usaha Bertahan 12 Bln', val: `${k.business_survival_12m_pct.value}%`, base: '40%', tgt: '≥48%', sub: k.business_survival_12m_pct.denominator },
    {
      label: 'Median Pendapatan',
      val: k.median_income_idr.value ? `Rp${(k.median_income_idr.value / 1_000_000).toFixed(2).replace('.', ',')} jt` : '—',
      base: 'Rp3,2 jt',
      tgt: '≥Rp3,5 jt',
      sub: 'Disandingkan UMR daerah',
    },
  ];

  const qrChoices = [
    { label: 'URL Saat Ini (Tunnel HTTPS / Host)', url: data.connection_info.current_url },
    ...data.connection_info.lan_ips.map((ip) => ({ label: `LAN ${ip.interface}`, url: ip.url })),
  ];

  return (
    <div className="space-y-5">
      {alertBanner && (
        <div
          className={`p-3.5 rounded-xl border text-xs sm:text-sm flex items-start justify-between gap-2 ${
            alertBanner.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : 'bg-rose-50 border-rose-300 text-rose-900'
          }`}
        >
          <span className="font-semibold">{alertBanner.text}</span>
          <button type="button" onClick={() => setAlertBanner(null)} className="text-xs underline shrink-0">
            Tutup
          </button>
        </div>
      )}

      {/* TOP HERO: LIVE SERVER STATUS + ANDROID QR CONNECTION + DATA PORTABILITY */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-gradient-to-br from-slate-900 via-cyan-950 to-teal-900 text-white rounded-2xl p-5 shadow-sm flex flex-col justify-between">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold">
                <Activity className="w-3.5 h-3.5 animate-pulse" /> LIVE SERVER AKTIF (Auto-Refresh 5 dtk)
              </span>
              <h2 className="text-xl font-bold mt-2">Dashboard Pusat Konsorsium VokasiLink Indonesia</h2>
              <p className="text-xs text-cyan-100/80 mt-0.5">
                Database SQLite Lokal (Portabel ke PostgreSQL) • Pilot 6 SMK &amp; 3 Kampus (Jatim, Sulsel, NTT)
              </p>
            </div>
            <button
              type="button"
              onClick={loadAll}
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold inline-flex items-center gap-1.5"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} /> Segarkan
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4 text-xs">
            <div className="bg-white/10 rounded-xl p-2.5">
              <p className="text-cyan-200 text-[10px]">Reliabilitas Sync</p>
              <p className="text-lg font-extrabold text-emerald-300">{data.privacy_telemetry.sync_success_rate_pct}%</p>
              <p className="text-[10px] text-white/70">Target ≥98%</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5">
              <p className="text-cyan-200 text-[10px]">Data Anak UU PDP</p>
              <p className="text-lg font-extrabold">{data.privacy_telemetry.minor_records_masked}</p>
              <p className="text-[10px] text-white/70">Disamarkan otomatis</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5">
              <p className="text-cyan-200 text-[10px]">Guard Sampel &lt;30</p>
              <p className="text-lg font-extrabold text-amber-300">
                {data.privacy_telemetry.small_sample_programs_suppressed}/{data.privacy_telemetry.total_programs}
              </p>
              <p className="text-[10px] text-white/70">Prodi ditahan ranking</p>
            </div>
            <div className="bg-white/10 rounded-xl p-2.5">
              <p className="text-cyan-200 text-[10px]">Program Mitra Aktif</p>
              <p className="text-lg font-extrabold">{k.active_partner_programs_pct.value}%</p>
              <p className="text-[10px] text-white/70">Target ≥65%</p>
            </div>
          </div>

          {/* Open Data Portability & CSV Server Import (Soal 8e & Sneakernet) */}
          <div className="mt-4 pt-3 border-t border-white/15 flex flex-wrap items-center gap-2 text-xs">
            <input ref={csvUploadRef} type="file" accept=".csv,.json" onChange={handleServerFileUpload} className="hidden" />
            <button
              type="button"
              onClick={() => csvUploadRef.current?.click()}
              className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold inline-flex items-center gap-1.5"
            >
              <Upload className="w-3.5 h-3.5" /> Impor CSV/JSON Relay di Server
            </button>
            <a
              href="/api/transfer/export?format=csv"
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Ekspor Terbuka (.CSV)
            </a>
            <a
              href="/api/transfer/export?format=json"
              className="px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white font-semibold inline-flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" /> Ekspor Terbuka (.JSON)
            </a>
          </div>
        </div>

        {/* ANDROID DEMO QR CODE CARD */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm flex flex-col items-center justify-between text-center">
          <div className="flex items-center gap-1.5 text-cyan-900 font-bold text-sm">
            <Smartphone className="w-4 h-4" />
            <span>Scan dari HP Android (Demo)</span>
          </div>
          <div className="my-2 p-2.5 bg-white rounded-xl border border-slate-200 shadow-inner">
            <QRCodeSVG value={selectedQrUrl || window.location.origin} size={136} fgColor="#0E3F50" />
          </div>
          <div className="w-full space-y-1.5">
            <select
              value={selectedQrUrl}
              onChange={(e) => setSelectedQrUrl(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-2 py-1 text-[11px] bg-slate-50"
            >
              {qrChoices.map((ch, idx) => (
                <option key={idx} value={ch.url}>
                  {ch.label}: {ch.url}
                </option>
              ))}
            </select>
            <p className="text-[11px] font-mono text-cyan-800 break-all">{selectedQrUrl}</p>
          </div>
        </div>
      </div>

      {/* 6 CORE MOV KPI CARDS */}
      <div className="grid grid-cols-2 lg:grid-cols-6 gap-3">
        {kpiCards.map((c) => (
          <div key={c.label} className="bg-white rounded-2xl border border-slate-200 p-3.5 shadow-sm">
            <p className="text-[11px] font-semibold text-slate-500">{c.label}</p>
            <p className="text-2xl font-extrabold text-cyan-900 mt-1">{c.val}</p>
            <div className="flex items-center justify-between text-[10px] mt-1.5 text-slate-500">
              <span>Base: {c.base}</span>
              <span className="font-bold text-emerald-700">Tgt: {c.tgt}</span>
            </div>
            <p className="text-[10px] text-slate-400 mt-1 truncate" title={c.sub}>
              {c.sub}
            </p>
          </div>
        ))}
      </div>

      {/* LIVE SYNC ACTIVITY MONITOR + REGIONAL BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-emerald-600" />
              Live Sync Activity Monitor (HP Android &amp; CSV Relay)
            </h3>
            <span className="text-[11px] text-slate-400">
              Update: {new Date(data.generated_at).toLocaleTimeString('id-ID')}
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2 pr-2">Waktu</th>
                  <th className="py-2 pr-2">Perangkat / Wilayah</th>
                  <th className="py-2 pr-2">Jalur</th>
                  <th className="py-2 text-right">Masuk / Dup</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {data.recent_sync_logs.slice(0, 8).map((l) => (
                  <tr key={l.id} className="hover:bg-slate-50">
                    <td className="py-2 pr-2 text-[11px] text-slate-500 whitespace-nowrap">
                      {new Date(l.synced_at).toLocaleTimeString('id-ID')}
                    </td>
                    <td className="py-2 pr-2">
                      <span className="font-mono font-bold text-slate-800">{l.device_id}</span>
                      <div className="text-[10px] text-slate-500">{l.province}</div>
                    </td>
                    <td className="py-2 pr-2">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          l.sync_source === 'api'
                            ? 'bg-cyan-100 text-cyan-900'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {l.sync_source === 'api'
                          ? 'In-App API'
                          : l.sync_source === 'csv_relay'
                          ? 'CSV Relay'
                          : 'JSON Relay'}
                      </span>
                    </td>
                    <td className="py-2 text-right font-semibold whitespace-nowrap">
                      <span className="text-emerald-700">+{l.inserted_count + l.updated_count}</span>
                      {l.duplicate_skipped > 0 && (
                        <span className="text-slate-400 ml-1">({l.duplicate_skipped} dup)</span>
                      )}
                      {l.conflict_count > 0 && (
                        <span className="text-rose-600 ml-1">({l.conflict_count} konf)</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regional + K-Anonymity Demand */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-2.5">Disagregasi 3 Provinsi Pilot (Jatim, Sulsel, NTT)</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500">
                    <th className="py-1.5">Provinsi</th>
                    <th className="py-1.5 text-right">Respons</th>
                    <th className="py-1.5 text-right">Bekerja</th>
                    <th className="py-1.5 text-right">Sesuai</th>
                    <th className="py-1.5 text-right">Sync Live</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {data.provinces.map((pr) => (
                    <tr key={pr.province}>
                      <td className="py-2 font-semibold text-slate-800">{pr.province}</td>
                      <td className="py-2 text-right">{pr.response_rate_pct}% ({pr.respondents}/{pr.cohort_size})</td>
                      <td className="py-2 text-right font-bold text-emerald-700">{pr.employed_pct}%</td>
                      <td className="py-2 text-right">{pr.competency_match_pct}%</td>
                      <td className="py-2 text-right font-bold text-cyan-800">+{pr.live_synced_records}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 mb-2 flex items-center gap-1.5">
              <Lock className="w-4 h-4 text-cyan-800" />
              Kebutuhan Industri &amp; UMKM (K-Anonymity ≥5 Mitra)
            </h3>
            <div className="space-y-1.5 max-h-44 overflow-y-auto">
              {data.demand_by_sector.map((d, idx) => (
                <div key={idx} className="p-2 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-slate-800">{d.sector}</span> — {d.province}
                    <p className="text-[10px] text-slate-500">{d.visibility_note}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="font-bold text-cyan-900">{d.total_slots} slot</span>
                    <div className="text-[10px] text-slate-500">UMKM: {d.umkm_slots}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ANTREAN VERIFIKASI LOWONGAN UMKM (PENDING -> VERIFIED) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">
              ANTI LOWONGAN PALSU • VERIFIKASI MITRA &amp; UMKM
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-1">
              Antrean Verifikasi Lowongan UMKM ({data.privacy_telemetry.pending_vacancies_count || 0} Menunggu Persetujuan)
            </h3>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {(data.recent_vacancies || []).slice(0, 8).map((v) => (
            <div
              key={v.client_uuid}
              className={`p-3 rounded-xl border text-xs flex flex-col justify-between gap-2 ${
                v.verification_status === 'PENDING_VERIFICATION'
                  ? 'border-amber-300 bg-amber-50/60'
                  : v.verification_status === 'REJECTED'
                  ? 'border-rose-200 bg-rose-50/40'
                  : 'border-slate-200 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <strong className="text-slate-900">{v.partner_name}</strong>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      v.verification_status === 'PENDING_VERIFICATION'
                        ? 'bg-amber-500 text-white'
                        : v.verification_status === 'REJECTED'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {v.verification_status === 'PENDING_VERIFICATION'
                      ? 'MENUNGGU VERIFIKASI'
                      : v.verification_status === 'REJECTED'
                      ? 'DITOLAK'
                      : 'TERVERIFIKASI ✓'}
                  </span>
                </div>
                <p className="text-slate-700 mt-0.5">
                  {v.role_title} ({v.slots} org) • {v.sector} • {v.province}
                </p>
                <p className="text-[10px] text-slate-500 mt-0.5">
                  Ref: {v.verified_ref} {v.verified_by ? `• Disetujui oleh: ${v.verified_by}` : ''}
                </p>
              </div>
              {v.verification_status === 'PENDING_VERIFICATION' && canVerifyUmkm && (
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => handleVerifyVacancy(v.client_uuid, 'VERIFIED')}
                    className="flex-1 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-[11px]"
                  >
                    Verifikasi &amp; Tayangkan ✓
                  </button>
                  <button
                    type="button"
                    onClick={() => handleVerifyVacancy(v.client_uuid, 'REJECTED')}
                    className="px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold text-[11px]"
                  >
                    Tolak
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* SIMULASI ALOKASI INSENTIF — HUMAN IN THE LOOP GATE */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 mb-4">
          <div>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-rose-100 text-rose-900 text-[11px] font-bold">
              <ShieldAlert className="w-3.5 h-3.5" /> GUARDRAIL TATA KELOLA — HUMAN-IN-THE-LOOP WAJIB
            </span>
            <h3 className="text-base font-bold text-slate-900 mt-1">
              Simulasi Alokasi Insentif Pendidikan (Decision Support — Bukan Keputusan Otomatis)
            </h3>
            <p className="text-xs text-slate-600 mt-0.5">{govRule}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {proposals.map((p) => (
            <div key={p.id} className="rounded-xl border border-slate-200 p-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-mono font-bold text-slate-500">{p.id}</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                      p.status === 'APPROVED_BY_OFFICIAL'
                        ? 'bg-emerald-100 text-emerald-800'
                        : p.status === 'REJECTED_BY_OFFICIAL'
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {p.status === 'APPROVED_BY_OFFICIAL'
                      ? 'DISAHKAN PEJABAT ✓'
                      : p.status === 'REJECTED_BY_OFFICIAL'
                      ? 'DITOLAK PEJABAT'
                      : 'DRAF SIMULASI (MENUNGGU PEJABAT)'}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-slate-900 mt-1.5">{p.title}</h4>
                <p className="text-xs text-slate-600 mt-0.5">
                  {p.target_institutions} • {p.province}
                </p>
                <p className="text-[11px] text-slate-600 mt-2 leading-relaxed">{p.evidence_summary}</p>
                <div className="flex flex-wrap gap-2 mt-2.5 text-[11px]">
                  <span className="px-2 py-1 rounded bg-slate-100 font-semibold">
                    Skor Gap: {p.gap_score} + Bonus 3T: {p.equity_3t_bonus} = <strong>{p.composite_score}</strong>
                  </span>
                  <span className="px-2 py-1 rounded bg-cyan-50 text-cyan-900 font-semibold">
                    Est. Intervensi: Rp{(p.estimated_budget_idr / 1_000_000_000).toFixed(2).replace('.', ',')} M
                  </span>
                </div>
              </div>

              {p.official_name ? (
                <div className="mt-3 pt-2.5 border-t border-slate-100 text-[11px] text-slate-700 bg-slate-50 p-2.5 rounded-lg">
                  <p className="font-bold inline-flex items-center gap-1 text-emerald-800">
                    <ShieldCheck className="w-3.5 h-3.5" /> Audit Trail Pejabat: {p.official_name} (NIP {p.official_nip})
                  </p>
                  <p className="mt-0.5 italic">"{p.official_decision_note}"</p>
                </div>
              ) : decidingId === p.id ? (
                <div className="mt-3 pt-3 border-t border-slate-200 space-y-2 text-xs">
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={officialName}
                      onChange={(e) => setOfficialName(e.target.value)}
                      placeholder="Nama Pejabat Berwenang"
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5"
                    />
                    <input
                      type="text"
                      value={officialNip}
                      onChange={(e) => setOfficialNip(e.target.value)}
                      placeholder="NIP Pejabat"
                      className="rounded-lg border border-slate-300 px-2.5 py-1.5 font-mono"
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={officialNote}
                    onChange={(e) => setOfficialNote(e.target.value)}
                    placeholder="Justifikasi kebijakan tertulis (min. 10 karakter)..."
                    className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => handleOfficialDecision(p.id, 'APPROVE')}
                      className="flex-1 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white font-bold inline-flex items-center justify-center gap-1"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" /> Sahkan Resmi
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOfficialDecision(p.id, 'REJECT')}
                      className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-700 text-white font-bold inline-flex items-center justify-center gap-1"
                    >
                      <XCircle className="w-3.5 h-3.5" /> Tolak Usulan
                    </button>
                    <button
                      type="button"
                      onClick={() => setDecidingId(null)}
                      className="px-2.5 py-1.5 rounded-lg bg-slate-200 text-slate-700 font-semibold"
                    >
                      Batal
                    </button>
                  </div>
                </div>
              ) : (
                <div className="mt-3 pt-2.5 border-t border-slate-100 flex flex-wrap gap-2">
                  {canApproveBudget ? (
                    <>
                      <button
                        type="button"
                        onClick={() => setDecidingId(p.id)}
                        className="flex-1 py-2 px-3 rounded-lg bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-bold"
                      >
                        Tinjau &amp; Putuskan (Pejabat Pusat)
                      </button>
                      <button
                        type="button"
                        onClick={() => handleTestAutoApprove(p.id)}
                        className="py-2 px-3 rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50 text-[11px] font-semibold"
                        title="Buktikan bahwa server menolak otomatis menetapkan penerima anggaran"
                      >
                        Uji Tolak Auto-Approve
                      </button>
                    </>
                  ) : (
                    <div className="w-full flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="text-amber-800 font-semibold">
                        Terkunci RBAC: Pengesahan anggaran pusat khusus akun Pejabat Pusat (KPA).
                      </span>
                      <button
                        type="button"
                        onClick={() => handleTestAutoApprove(p.id)}
                        className="px-2.5 py-1 rounded-lg border border-rose-300 text-rose-700 hover:bg-rose-50 font-semibold"
                      >
                        Uji Coba Akses (Harus 403)
                      </button>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

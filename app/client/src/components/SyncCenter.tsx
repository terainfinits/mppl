import { useRef, useState } from 'react';
import {
  RefreshCw,
  Download,
  Upload,
  CheckCircle2,
  AlertTriangle,
  Smartphone,
  ShieldCheck,
  FileSpreadsheet,
  FileJson,
  Zap,
  Trash2,
} from 'lucide-react';
import { localDb, updateDeviceIdentity } from '../db/localDb';
import {
  pushAndPullSync,
  resolveRecordConflict,
  simulateConflictForDemo,
  type StorageHealth,
  type SyncRunResult,
} from '../services/syncService';
import {
  exportOutboxAsCsv,
  exportOutboxAsJsonBundle,
  importPortableFile,
} from '../services/portableBundle';
import type { LocalTracerRecord, LocalVacancyRecord, Province } from '../types';

interface Props {
  deviceId: string;
  defaultProvince: Province;
  isEffectiveOffline: boolean;
  simulatedOffline: boolean;
  autoSyncEnabled: boolean;
  onToggleAutoSync: () => void;
  storageHealth: StorageHealth | null;
  tracerRecords: LocalTracerRecord[];
  vacancyRecords: LocalVacancyRecord[];
  lastSyncAt: string | null;
  canInstallPwa: boolean;
  onInstallPwa: () => void;
  onChanged: () => void;
}

export function SyncCenter({
  deviceId,
  defaultProvince,
  isEffectiveOffline,
  simulatedOffline,
  autoSyncEnabled,
  onToggleAutoSync,
  storageHealth,
  tracerRecords,
  vacancyRecords,
  lastSyncAt,
  canInstallPwa,
  onInstallPwa,
  onChanged,
}: Props) {
  const [editDevId, setEditDevId] = useState(deviceId);
  const [editProv, setEditProv] = useState<Province>(defaultProvince);
  const [syncing, setSyncing] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'warn' | 'err'; text: string } | null>(null);
  const [importMode, setImportMode] = useState<'queue_local' | 'server_direct'>('queue_local');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const pendingTracer = tracerRecords.filter((r) => r.sync_status === 'pending');
  const conflictTracer = tracerRecords.filter((r) => r.sync_status === 'conflict');
  const syncedTracer = tracerRecords.filter((r) => r.sync_status === 'synced');
  const pendingVacancies = vacancyRecords.filter((v) => v.sync_status === 'pending');

  async function handleSaveDevice() {
    await updateDeviceIdentity(editDevId, editProv);
    setStatusMsg({ type: 'ok', text: `Identitas perangkat diperbarui: ${editDevId} (${editProv})` });
    onChanged();
  }

  async function handleSync(includeRetry = false) {
    setSyncing(true);
    try {
      const res: SyncRunResult = await pushAndPullSync(simulatedOffline, includeRetry);
      setStatusMsg({
        type: !res.ok ? 'warn' : res.conflicts > 0 ? 'warn' : 'ok',
        text: res.message,
      });
      onChanged();
    } catch (err) {
      setStatusMsg({ type: 'err', text: `Gagal sinkronisasi: ${(err as Error).message}` });
    } finally {
      setSyncing(false);
    }
  }

  async function handleResolve(uuid: string, choice: 'client_wins' | 'server_wins') {
    try {
      const msg = await resolveRecordConflict(uuid, choice, simulatedOffline);
      setStatusMsg({ type: 'ok', text: msg });
      onChanged();
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    }
  }

  async function handleSimConflict(uuid: string) {
    try {
      const msg = await simulateConflictForDemo(uuid);
      setStatusMsg({ type: 'warn', text: msg });
      onChanged();
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    }
  }

  async function handleExport(kind: 'csv' | 'json') {
    const count =
      kind === 'csv' ? await exportOutboxAsCsv(false) : await exportOutboxAsJsonBundle(false);
    if (count === 0) {
      setStatusMsg({ type: 'warn', text: 'Belum ada data di penyimpanan lokal HP untuk diekspor.' });
    } else {
      setStatusMsg({
        type: 'ok',
        text: `Berhasil mengekspor ${count} record ke file ${kind.toUpperCase()} lokal (berjalan 100% offline!).`,
      });
    }
  }

  async function handleFileImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const msg = await importPortableFile(file, importMode, simulatedOffline);
      setStatusMsg({ type: 'ok', text: msg });
      onChanged();
    } catch (err) {
      setStatusMsg({ type: 'err', text: (err as Error).message });
    } finally {
      e.target.value = '';
    }
  }

  async function handleClearSynced() {
    const ids = syncedTracer.map((r) => r.client_uuid);
    await localDb.tracerOutbox.bulkDelete(ids);
    const vIds = vacancyRecords.filter((v) => v.sync_status === 'synced').map((v) => v.client_uuid);
    await localDb.vacancyOutbox.bulkDelete(vIds);
    setStatusMsg({ type: 'ok', text: 'Riwayat yang sudah tersinkron dibersihkan dari daftar lokal (data di server tetap utuh).' });
    onChanged();
  }

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      {/* Status Feedback Banner */}
      {statusMsg && (
        <div
          className={`p-3.5 rounded-xl border text-sm flex items-start gap-2.5 ${
            statusMsg.type === 'ok'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
              : statusMsg.type === 'warn'
              ? 'bg-amber-50 border-amber-200 text-amber-900'
              : 'bg-rose-50 border-rose-200 text-rose-900'
          }`}
        >
          {statusMsg.type === 'ok' ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          )}
          <span className="font-medium">{statusMsg.text}</span>
        </div>
      )}

      {/* Dual-Mode Sync Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* JALUR 1: IN-APP REST API SYNC */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-block px-2 py-0.5 rounded bg-cyan-100 text-cyan-900 text-[11px] font-bold">
              JALUR 1 (UTAMA) — IN-APP SYNC API
            </span>
            <h2 className="text-lg font-bold text-slate-900 mt-1.5">Sinkronisasi Saat Kembali ke Area Sinyal</h2>
            <p className="text-xs text-slate-600 mt-1">
              Data dari HP dibawa ke wilayah bersinyal lalu didorong secara <strong>idempoten</strong> (aman ditekan
              berulang kali, 0 data duplikat) dengan deteksi konflik versi.
            </p>

            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                <p className="text-xl font-extrabold text-amber-900">
                  {pendingTracer.length + pendingVacancies.length}
                </p>
                <p className="text-[11px] font-semibold text-amber-800">Pending Offline</p>
              </div>
              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <p className="text-xl font-extrabold text-emerald-900">
                  {syncedTracer.length + vacancyRecords.filter((v) => v.sync_status === 'synced').length}
                </p>
                <p className="text-[11px] font-semibold text-emerald-800">Tersinkron</p>
              </div>
              <div className="p-2.5 rounded-xl bg-rose-50 border border-rose-200">
                <p className="text-xl font-extrabold text-rose-900">{conflictTracer.length}</p>
                <p className="text-[11px] font-semibold text-rose-800">Konflik Versi</p>
              </div>
            </div>
          </div>

          <div className="mt-4 space-y-2.5">
            <button
              type="button"
              disabled={syncing}
              onClick={() => handleSync(false)}
              className={`w-full py-3 px-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition shadow-sm ${
                isEffectiveOffline
                  ? 'bg-slate-200 text-slate-600 cursor-not-allowed'
                  : 'bg-cyan-800 hover:bg-cyan-900 text-white'
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${syncing ? 'animate-spin' : ''}`} />
              <span>
                {syncing
                  ? 'Menyinkronkan ke Server...'
                  : isEffectiveOffline
                  ? 'Menunggu Sinyal Kembali (Offline)'
                  : 'Sinkronkan Sekarang ke Server'}
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <label className="inline-flex items-center gap-2 text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={autoSyncEnabled}
                  onChange={onToggleAutoSync}
                  className="w-4 h-4 accent-cyan-800"
                />
                <span>Auto-Sync otomatis saat sinyal kembali</span>
              </label>

              {syncedTracer.length > 0 && !isEffectiveOffline && (
                <button
                  type="button"
                  onClick={() => handleSync(true)}
                  className="text-cyan-800 hover:underline font-semibold"
                  title="Kirim ulang semua data untuk membuktikan 0 duplikat (Idempotency)"
                >
                  Uji Kirim Ulang (Anti-Duplikat)
                </button>
              )}
            </div>
            {lastSyncAt && (
              <p className="text-[11px] text-slate-400">
                Sinkronisasi terakhir: {new Date(lastSyncAt).toLocaleString('id-ID')}
              </p>
            )}
          </div>
        </div>

        {/* JALUR 2: SNEAKERNET CSV / JSON RELAY */}
        <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col justify-between">
          <div>
            <span className="inline-block px-2 py-0.5 rounded bg-amber-100 text-amber-900 text-[11px] font-bold">
              JALUR 2 (PEDALAMAN EKSTREM) — CSV / JSON RELAY
            </span>
            <h2 className="text-lg font-bold text-slate-900 mt-1.5">Ekspor Cadangan &amp; Relay Antar-HP (Sneakernet)</h2>
            <p className="text-xs text-slate-600 mt-1">
              Jika HP petugas di desa 3T tidak keluar ke kota, ekspor file <strong>.csv</strong> atau{' '}
              <strong>.vokasilink.json</strong> saat Mode Pesawat, kirim via Bluetooth/Nearby Share ke 1 HP koordinator
              atau unggah langsung ke Server.
            </p>

            <div className="grid grid-cols-2 gap-2 mt-4">
              <button
                type="button"
                onClick={() => handleExport('csv')}
                className="py-2.5 px-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-700" />
                <span>Ekspor .CSV Offline</span>
              </button>
              <button
                type="button"
                onClick={() => handleExport('json')}
                className="py-2.5 px-3 rounded-xl border border-slate-300 hover:bg-slate-50 text-xs font-bold text-slate-800 flex items-center justify-center gap-1.5"
              >
                <FileJson className="w-4 h-4 text-cyan-700" />
                <span>Ekspor Paket .JSON</span>
              </button>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100 space-y-2">
            <label className="block text-[11px] font-semibold text-slate-700">
              Impor File dari HP Rekan / Excel Sekolah:
            </label>
            <div className="flex gap-1.5 text-[11px]">
              <button
                type="button"
                onClick={() => setImportMode('queue_local')}
                className={`flex-1 py-1.5 px-2 rounded-lg border font-semibold ${
                  importMode === 'queue_local'
                    ? 'bg-slate-900 text-white border-slate-900'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Tampung di HP Ini (Offline OK)
              </button>
              <button
                type="button"
                onClick={() => setImportMode('server_direct')}
                className={`flex-1 py-1.5 px-2 rounded-lg border font-semibold ${
                  importMode === 'server_direct'
                    ? 'bg-cyan-800 text-white border-cyan-800'
                    : 'bg-white text-slate-700 border-slate-300'
                }`}
              >
                Kirim Langsung ke Server
              </button>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.json"
              onChange={handleFileImport}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="w-full py-2.5 px-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center justify-center gap-1.5"
            >
              <Upload className="w-4 h-4" />
              <span>Pilih File .CSV atau .vokasilink.json untuk Diimpor</span>
            </button>
          </div>
        </div>
      </div>

      {/* CONFLICT RESOLUTION SECTION (Shows whenever conflict exists!) */}
      {conflictTracer.length > 0 && (
        <div className="bg-rose-50 rounded-2xl border-2 border-rose-300 p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-900">
            <AlertTriangle className="w-5 h-5 text-rose-600" />
            <h3 className="font-bold text-base">
              Resolusi Konflik Versi ({conflictTracer.length} Record Membutuhkan Keputusan Anda)
            </h3>
          </div>
          {conflictTracer.map((c) => {
            const srv = c.server_conflict_json ? JSON.parse(c.server_conflict_json) : null;
            return (
              <div key={c.client_uuid} className="bg-white rounded-xl border border-rose-200 p-4 space-y-3">
                <div className="flex flex-wrap justify-between gap-2 text-xs">
                  <span className="font-mono font-bold text-slate-800">{c.cohort_id}</span>
                  <span className="text-rose-700 font-semibold">{c.sync_note}</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                    <p className="font-bold text-amber-900 mb-1">Versi Lokal HP (Offline)</p>
                    <p>Pendapatan: <strong>Rp{(c.monthly_income_idr || 0).toLocaleString('id-ID')}</strong></p>
                    <p className="text-slate-600 mt-0.5">Catatan: {c.notes}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-200">
                    <p className="font-bold text-cyan-900 mb-1">Versi Server Pusat (v{srv?.version})</p>
                    <p>Pendapatan: <strong>Rp{(srv?.monthly_income_idr || 0).toLocaleString('id-ID')}</strong></p>
                    <p className="text-slate-600 mt-0.5">Catatan: {srv?.notes}</p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => handleResolve(c.client_uuid, 'client_wins')}
                    className="px-3.5 py-2 rounded-lg bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold"
                  >
                    Pertahankan Versi HP (Kirim ke Server)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleResolve(c.client_uuid, 'server_wins')}
                    className="px-3.5 py-2 rounded-lg bg-cyan-800 hover:bg-cyan-900 text-white text-xs font-bold"
                  >
                    Gunakan Versi Server
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Device Identity & Storage Persistence Proof */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-cyan-800" />
            <div>
              <h3 className="text-sm font-bold text-slate-900">Identitas Perangkat &amp; Status IndexedDB Permanen</h3>
              <p className="text-xs text-slate-500">
                Terlihat langsung di Live Sync Monitor Laptop Server saat HP ini sinkronisasi
              </p>
            </div>
          </div>
          {canInstallPwa && (
            <button
              type="button"
              onClick={onInstallPwa}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold inline-flex items-center gap-1.5 self-start"
            >
              <Download className="w-4 h-4" /> Install Aplikasi ke Layar Utama (PWA)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-3">
          <input
            type="text"
            value={editDevId}
            onChange={(e) => setEditDevId(e.target.value)}
            placeholder="Mis. ANDR-NTT-SOE-01"
            className="rounded-xl border border-slate-300 px-3 py-2 text-xs font-mono"
          />
          <select
            value={editProv}
            onChange={(e) => setEditProv(e.target.value as Province)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-xs bg-white"
          >
            <option value="Nusa Tenggara Timur">Nusa Tenggara Timur (3T)</option>
            <option value="Sulawesi Selatan">Sulawesi Selatan</option>
            <option value="Jawa Timur">Jawa Timur</option>
          </select>
          <button
            type="button"
            onClick={handleSaveDevice}
            className="py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold"
          >
            Simpan Identitas HP
          </button>
        </div>

        {storageHealth && (
          <div className="mt-3 p-3 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <strong>{storageHealth.persisted ? 'Persistent Storage AKTIF' : 'IndexedDB Chrome Android Aman'}:</strong>{' '}
              {storageHealth.browserNote} (Terpakai: {storageHealth.usageMB} MB / ~{storageHealth.quotaMB.toLocaleString('id-ID')} MB).
            </div>
          </div>
        )}
      </div>

      {/* Local Outbox Table */}
      <div className="bg-white rounded-2xl border border-slate-200 p-4 sm:p-5 shadow-sm">
        <div className="flex items-center justify-between gap-2 mb-3">
          <h3 className="text-sm font-bold text-slate-900">
            Antrean Lokal Perangkat (IndexedDB Outbox — {tracerRecords.length} Tracer, {vacancyRecords.length} Mitra)
          </h3>
          {syncedTracer.length > 0 && (
            <button
              type="button"
              onClick={handleClearSynced}
              className="text-xs text-slate-500 hover:text-rose-600 inline-flex items-center gap-1"
            >
              <Trash2 className="w-3.5 h-3.5" /> Bersihkan yg Tersinkron
            </button>
          )}
        </div>

        {tracerRecords.length === 0 && vacancyRecords.length === 0 ? (
          <p className="text-xs text-slate-500 py-6 text-center bg-slate-50 rounded-xl border border-dashed border-slate-200">
            Belum ada data lokal di perangkat ini. Silakan isi form <strong>Tracer Study</strong> atau{' '}
            <strong>Mitra UMKM</strong> (bisa dilakukan saat Mode Pesawat!).
          </p>
        ) : (
          <div className="space-y-2">
            {tracerRecords.map((r) => (
              <div
                key={r.client_uuid}
                className="p-3 rounded-xl border border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        r.sync_status === 'synced'
                          ? 'bg-emerald-100 text-emerald-800'
                          : r.sync_status === 'rejected'
                          ? 'bg-rose-600 text-white'
                          : r.sync_status === 'conflict'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-amber-100 text-amber-900'
                      }`}
                    >
                      {r.sync_status === 'synced'
                        ? 'TERSINKRON ✓'
                        : r.sync_status === 'rejected'
                        ? 'DITOLAK SERVER ✗'
                        : r.sync_status === 'conflict'
                        ? 'KONFLIK !'
                        : 'PENDING OFFLINE'}
                    </span>
                    <span className="font-mono font-semibold text-slate-800">{r.cohort_id}</span>
                    {r.is_minor_masked === 1 && (
                      <span className="px-1.5 py-0.5 rounded bg-cyan-100 text-cyan-900 text-[10px] font-semibold">
                        UU PDP Anak
                      </span>
                    )}
                  </div>
                  <p className="text-slate-700 mt-1">
                    {r.program_id} • {r.province} • T+{r.wave_months} bln • <strong>{r.status_primary}</strong>
                  </p>
                  {r.sync_note && <p className="text-[11px] text-slate-500 mt-0.5">{r.sync_note}</p>}
                </div>

                {r.sync_status === 'synced' && !isEffectiveOffline && (
                  <button
                    type="button"
                    onClick={() => handleSimConflict(r.client_uuid)}
                    className="self-start sm:self-center px-2.5 py-1.5 rounded-lg bg-slate-100 hover:bg-amber-100 text-slate-700 hover:text-amber-900 text-[11px] font-semibold inline-flex items-center gap-1 shrink-0"
                    title="Ubah record ini di server & lokal untuk mendemokan Resolusi Konflik"
                  >
                    <Zap className="w-3 h-3" /> Uji Konflik
                  </button>
                )}
              </div>
            ))}

            {vacancyRecords.map((v) => (
              <div
                key={v.client_uuid}
                className="p-3 rounded-xl border border-slate-200 bg-slate-50/50 flex items-center justify-between gap-2 text-xs"
              >
                <div>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-bold mr-1.5 ${
                      v.sync_status === 'synced'
                        ? v.verification_status === 'PENDING_VERIFICATION'
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-emerald-100 text-emerald-800'
                        : 'bg-amber-100 text-amber-900'
                    }`}
                  >
                    {v.sync_status === 'synced'
                      ? v.verification_status === 'PENDING_VERIFICATION'
                        ? 'TERSINKRON • MENUNGGU VERIFIKASI'
                        : 'MITRA TERVERIFIKASI ✓'
                      : 'MITRA PENDING OFFLINE'}
                  </span>
                  <strong>{v.partner_name}</strong> ({v.partner_type}) — {v.role_title} ({v.slots} org, {v.province})
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

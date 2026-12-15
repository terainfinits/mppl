import { useState } from 'react';
import { Wifi, WifiOff, HardDrive, RefreshCw, ShieldCheck, Info } from 'lucide-react';
import type { StorageHealth } from '../services/syncService';

interface Props {
  isEffectiveOffline: boolean;
  browserOnline: boolean;
  simulatedOffline: boolean;
  onToggleSimOffline: () => void;
  pendingCount: number;
  conflictCount: number;
  storageHealth: StorageHealth | null;
  onOpenSync: () => void;
}

export function NetworkStatusBar({
  isEffectiveOffline,
  browserOnline,
  simulatedOffline,
  onToggleSimOffline,
  pendingCount,
  conflictCount,
  storageHealth,
  onOpenSync,
}: Props) {
  const [showStorageInfo, setShowStorageInfo] = useState(false);

  return (
    <div
      className={`sticky top-0 z-40 border-b transition-colors ${
        isEffectiveOffline
          ? 'bg-amber-600 text-white border-amber-700'
          : 'bg-cyan-900 text-white border-cyan-950'
      }`}
    >
      <div className="max-w-6xl mx-auto px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
        <div className="flex items-center gap-2">
          {isEffectiveOffline ? (
            <span className="inline-flex items-center gap-1.5 font-semibold">
              <WifiOff className="w-4 h-4 shrink-0" />
              <span>
                {!browserOnline
                  ? 'MODE OFFLINE (Tanpa Sinyal / Mode Pesawat)'
                  : 'SIMULASI OFFLINE AKTIF'}
              </span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-semibold text-cyan-50">
              <Wifi className="w-4 h-4 text-emerald-300 shrink-0" />
              <span>ONLINE — Terhubung ke Server</span>
            </span>
          )}
        </div>

        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
          {/* Storage Persistence Pill (Answers 7-day myth live!) */}
          <button
            type="button"
            onClick={() => setShowStorageInfo((v) => !v)}
            className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-black/20 hover:bg-black/30 text-[11px] font-medium transition"
            title="Cek status penyimpanan permanen IndexedDB"
          >
            {storageHealth?.persisted ? (
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <HardDrive className="w-3.5 h-3.5 text-cyan-200" />
            )}
            <span>
              {storageHealth?.persisted ? 'IndexedDB Permanen' : 'IndexedDB Lokal'}
            </span>
            <Info className="w-3 h-3 opacity-75" />
          </button>

          {/* Pending / Conflict Badge */}
          <button
            type="button"
            onClick={onOpenSync}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
              conflictCount > 0
                ? 'bg-rose-500 text-white animate-pulse'
                : pendingCount > 0
                ? 'bg-white text-amber-800 shadow-sm'
                : 'bg-white/15 text-white hover:bg-white/25'
            }`}
          >
            <RefreshCw className="w-3 h-3" />
            {conflictCount > 0
              ? `${conflictCount} Konflik`
              : pendingCount > 0
              ? `${pendingCount} Antrean Offline`
              : 'Tersinkron'}
          </button>

          {/* Quick Demo Offline Toggle */}
          <button
            type="button"
            onClick={onToggleSimOffline}
            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition ${
              simulatedOffline
                ? 'bg-white text-amber-800 border-white'
                : 'bg-transparent text-white border-white/40 hover:bg-white/15'
            }`}
          >
            {simulatedOffline ? 'Matikan Simulasi Offline' : 'Simulasi Offline'}
          </button>
        </div>
      </div>

      {showStorageInfo && storageHealth && (
        <div className="bg-slate-900/95 text-slate-100 border-t border-white/10">
          <div className="max-w-6xl mx-auto px-4 py-2.5 text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <p className="font-semibold text-emerald-300">
                Status Penyimpanan Offline Perangkat: {storageHealth.persisted ? 'PERSISTENT (Dilindungi OS)' : 'STANDAR CHROME/ANDROID'}
              </p>
              <p className="text-slate-300 mt-0.5">{storageHealth.browserNote}</p>
              <p className="text-slate-400 mt-0.5">
                Pemakaian lokal: {storageHealth.usageMB} MB dari kuota ~{storageHealth.quotaMB.toLocaleString('id-ID')} MB.
                Batas hapus 7 hari hanya berlaku di Safari/iOS non-PWA, bukan Chrome Android.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowStorageInfo(false)}
              className="self-start sm:self-center px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-white text-xs"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ClipboardList,
  Briefcase,
  BookOpen,
  RefreshCw,
  LayoutDashboard,
  LogOut,
  ShieldCheck,
  Lock,
  TrendingUp,
} from 'lucide-react';
import {
  localDb,
  ensureDeviceIdentity,
  getLastSyncTime,
  getSavedAuthSession,
  clearAuthSession,
  hashLocalPin,
} from './db/localDb';
import {
  bootstrapOfflineCache,
  checkStoragePersistence,
  pushAndPullSync,
  type StorageHealth,
} from './services/syncService';
import type {
  AuthSession,
  Institution,
  LocalTracerRecord,
  LocalVacancyRecord,
  ProgramItem,
  Province,
  RosterEntry,
  UserRole,
} from './types';
import { NetworkStatusBar } from './components/NetworkStatusBar';
import { LoginGate } from './components/LoginGate';
import { TracerForm } from './components/TracerForm';
import { PartnerForm } from './components/PartnerForm';
import { ProgramCatalog } from './components/ProgramCatalog';
import { SyncCenter } from './components/SyncCenter';
import { ServerDashboard } from './components/ServerDashboard';
import { IndustryDemandPanel } from './components/IndustryDemandPanel';

type TabKey = 'tracer' | 'demand' | 'partner' | 'catalog' | 'sync' | 'dashboard';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

const ROLE_TABS: Record<UserRole, TabKey[]> = {
  PUBLIC_CANDIDATE: ['catalog'],
  ALUMNI: ['tracer', 'catalog', 'sync'],
  PARTNER_UMKM: ['partner', 'catalog', 'sync'],
  INSTITUTION_OPERATOR: ['tracer', 'demand', 'catalog', 'sync'],
  GOV_REGIONAL: ['dashboard', 'demand', 'catalog', 'sync'],
  GOV_CENTRAL: ['dashboard', 'demand', 'catalog', 'sync'],
};

function defaultTabForRole(role: UserRole): TabKey {
  if (role === 'PUBLIC_CANDIDATE') return 'catalog';
  if (role === 'PARTNER_UMKM') return 'partner';
  if (role === 'GOV_REGIONAL' || role === 'GOV_CENTRAL') return 'dashboard';
  return 'tracer';
}

export default function App() {
  const [authSession, setAuthSession] = useState<AuthSession | null>(null);
  const [authLoaded, setAuthLoaded] = useState(false);
  const [isLocalLocked, setIsLocalLocked] = useState(false);
  const [unlockPin, setUnlockPin] = useState('');
  const [localFailCount, setLocalFailCount] = useState(0);
  const [localLockError, setLocalLockError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('catalog');

  const [browserOnline, setBrowserOnline] = useState<boolean>(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [simulatedOffline, setSimulatedOffline] = useState(false);
  const [autoSyncEnabled, setAutoSyncEnabled] = useState(false);

  const [deviceId, setDeviceId] = useState('ANDR-NTT-INIT');
  const [defaultProvince, setDefaultProvince] = useState<Province>('Nusa Tenggara Timur');
  const [storageHealth, setStorageHealth] = useState<StorageHealth | null>(null);
  const [institutions, setInstitutions] = useState<Institution[]>([]);
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [roster, setRoster] = useState<RosterEntry[]>([]);
  const [tracerRecords, setTracerRecords] = useState<LocalTracerRecord[]>([]);
  const [vacancyRecords, setVacancyRecords] = useState<LocalVacancyRecord[]>([]);
  const [lastSyncAt, setLastSyncAt] = useState<string | null>(null);
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);

  const isEffectiveOffline = !browserOnline || simulatedOffline;

  const refreshLocalState = useCallback(async () => {
    const idMeta = await ensureDeviceIdentity();
    setDeviceId(idMeta.deviceId);
    setDefaultProvince(idMeta.province);
    const [insts, progs, rosterRows, tracers, vacs, lastSync, savedAuth] = await Promise.all([
      localDb.institutions.toArray(),
      localDb.programs.toArray(),
      localDb.roster.toArray(),
      localDb.tracerOutbox.orderBy('updated_at_local').reverse().toArray(),
      localDb.vacancyOutbox.orderBy('updated_at_local').reverse().toArray(),
      getLastSyncTime(),
      getSavedAuthSession(),
    ]);
    setInstitutions(insts);
    setPrograms(progs);
    setRoster(rosterRows);
    setTracerRecords(tracers);
    setVacancyRecords(vacs);
    setLastSyncAt(lastSync);
    if (savedAuth) {
      setAuthSession((prev) => {
        if (!prev) setActiveTab(defaultTabForRole(savedAuth.user.role));
        return savedAuth;
      });
    }
    setAuthLoaded(true);
  }, []);

  useEffect(() => {
    (async () => {
      await refreshLocalState();
      const health = await checkStoragePersistence();
      setStorageHealth(health);
      if (navigator.onLine) {
        const ok = await bootstrapOfflineCache(false);
        if (ok) await refreshLocalState();
      }
    })();
  }, [refreshLocalState]);

  useEffect(() => {
    const onOnline = async () => {
      setBrowserOnline(true);
      if (!simulatedOffline) {
        await bootstrapOfflineCache(false);
        if (autoSyncEnabled && authSession) {
          await pushAndPullSync(false);
        }
        await refreshLocalState();
      }
    };
    const onOffline = () => setBrowserOnline(false);
    const onBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    window.addEventListener('beforeinstallprompt', onBeforeInstall);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      window.removeEventListener('beforeinstallprompt', onBeforeInstall);
    };
  }, [simulatedOffline, autoSyncEnabled, authSession, refreshLocalState]);

  async function handleInstallPwa() {
    if (!installPrompt) return;
    await installPrompt.prompt();
    await installPrompt.userChoice;
    setInstallPrompt(null);
    const health = await checkStoragePersistence();
    setStorageHealth(health);
  }

  async function handleLogout() {
    await clearAuthSession();
    setAuthSession(null);
    setIsLocalLocked(false);
    setLocalFailCount(0);
    setLocalLockError(null);
  }

  async function handleLocalUnlock(e: React.FormEvent) {
    e.preventDefault();
    if (!authSession) return;
    const expectedHash = authSession.local_pin_hash;
    const enteredHash = hashLocalPin(authSession.user.username, unlockPin);
    if (!expectedHash || enteredHash === expectedHash) {
      setIsLocalLocked(false);
      setUnlockPin('');
      setLocalFailCount(0);
      setLocalLockError(null);
      return;
    }
    const nextFails = localFailCount + 1;
    setUnlockPin('');
    if (nextFails >= 5) {
      await clearAuthSession();
      setAuthSession(null);
      setIsLocalLocked(false);
      setLocalFailCount(0);
      setLocalLockError(null);
      alert('5× salah PIN lokal saat offline: Offline Signed Token otomatis dihapus demi keamanan perangkat!');
    } else {
      setLocalFailCount(nextFails);
      setLocalLockError(`PIN lokal salah! Sisa percobaan offline: ${5 - nextFails}/5 (setelah 5× gagal, token offline otomatis dihapus).`);
    }
  }

  const pendingCount =
    tracerRecords.filter((r) => r.sync_status === 'pending').length +
    vacancyRecords.filter((v) => v.sync_status === 'pending').length;
  const conflictCount = tracerRecords.filter((r) => r.sync_status === 'conflict').length;

  const allowedTabs = useMemo(
    () => (authSession ? ROLE_TABS[authSession.user.role] : ['catalog']),
    [authSession]
  );

  const allNavItems: Array<{
    key: TabKey;
    label: string;
    shortLabel: string;
    icon: typeof ClipboardList;
    badge?: number;
  }> = [
    { key: 'tracer', label: 'Tracer Study', shortLabel: 'Tracer', icon: ClipboardList },
    { key: 'demand', label: 'Kebutuhan Industri', shortLabel: 'Industri', icon: TrendingUp },
    { key: 'partner', label: 'Mitra / UMKM', shortLabel: 'UMKM', icon: Briefcase },
    { key: 'catalog', label: 'Katalog Prospek', shortLabel: 'Katalog', icon: BookOpen },
    {
      key: 'sync',
      label: 'Sync Center',
      shortLabel: 'Sync',
      icon: RefreshCw,
      badge: pendingCount + conflictCount,
    },
    { key: 'dashboard', label: 'Dashboard Pusat', shortLabel: 'Server', icon: LayoutDashboard },
  ];

  const navItems = allNavItems.filter((item) => allowedTabs.includes(item.key));

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 pb-20 sm:pb-8">
      <NetworkStatusBar
        isEffectiveOffline={isEffectiveOffline}
        browserOnline={browserOnline}
        simulatedOffline={simulatedOffline}
        onToggleSimOffline={async () => {
          const next = !simulatedOffline;
          setSimulatedOffline(next);
          if (!next && navigator.onLine) {
            await bootstrapOfflineCache(false);
            if (autoSyncEnabled && authSession) await pushAndPullSync(false);
            await refreshLocalState();
          }
        }}
        pendingCount={pendingCount}
        conflictCount={conflictCount}
        storageHealth={storageHealth}
        onOpenSync={() => {
          if (allowedTabs.includes('sync')) setActiveTab('sync');
        }}
      />

      {!authLoaded ? (
        <div className="flex-1 flex items-center justify-center text-sm text-slate-500">
          Memuat sesi offline...
        </div>
      ) : !authSession ? (
        <LoginGate
          isEffectiveOffline={isEffectiveOffline}
          onLoggedIn={async (session) => {
            setAuthSession(session);
            setActiveTab(defaultTabForRole(session.user.role));
            if (navigator.onLine && !simulatedOffline) {
              await bootstrapOfflineCache(false);
            }
            await refreshLocalState();
          }}
        />
      ) : (
        <>
          {/* Top Desktop/Tablet Header */}
          <header className="bg-white border-b border-slate-200">
            <div className="max-w-6xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-cyan-900 text-white font-black flex items-center justify-center shadow-sm">
                  VL
                </div>
                <div>
                  <h1 className="text-sm sm:text-base font-extrabold text-slate-900 leading-tight">
                    VokasiLink Indonesia
                  </h1>
                  <p className="text-[11px] text-emerald-800 font-semibold inline-flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>
                      {authSession.user.role_label}: {authSession.user.display_name}
                    </span>
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <nav className="hidden md:flex items-center gap-1">
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const active = activeTab === item.key;
                    return (
                      <button
                        key={item.key}
                        type="button"
                        onClick={() => setActiveTab(item.key)}
                        className={`relative px-3 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition ${
                          active
                            ? 'bg-cyan-900 text-white shadow-sm'
                            : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        <span>{item.label}</span>
                        {item.badge ? (
                          <span
                            className={`ml-0.5 px-1.5 py-0.2 rounded-full text-[10px] ${
                              active ? 'bg-amber-400 text-slate-950' : 'bg-amber-500 text-white'
                            }`}
                          >
                            {item.badge}
                          </span>
                        ) : null}
                      </button>
                    );
                  })}
                </nav>

                {authSession.user.role !== 'PUBLIC_CANDIDATE' && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsLocalLocked(true);
                      setUnlockPin('');
                      setLocalLockError(null);
                    }}
                    className="px-2.5 py-1.5 rounded-xl border border-cyan-300 bg-cyan-50 hover:bg-cyan-100 text-xs font-bold text-cyan-900 inline-flex items-center gap-1"
                    title="Kunci layar lokal (100% jalan saat offline / Mode Pesawat)"
                  >
                    <Lock className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Kunci Lokal</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleLogout}
                  className="px-2.5 py-1.5 rounded-xl border border-slate-300 hover:bg-slate-100 text-xs font-bold text-slate-700 inline-flex items-center gap-1"
                  title="Ganti akun / POV demo"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Ganti POV</span>
                </button>
              </div>
            </div>
          </header>

          {/* Offline Local App Lock Overlay (5x wrong PIN locally wipes Offline Token!) */}
          {isLocalLocked && (
            <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-sm flex items-center justify-center p-4">
              <form
                onSubmit={handleLocalUnlock}
                className="max-w-sm w-full bg-white rounded-2xl p-6 shadow-2xl space-y-4 text-center"
              >
                <div className="w-12 h-12 rounded-2xl bg-cyan-900 text-white flex items-center justify-center mx-auto">
                  <Lock className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-extrabold text-slate-900">Kunci Layar Lokal (Offline OK)</h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Akun: <strong>{authSession.user.display_name}</strong>
                    <br />
                    Diverifikasi 100% lokal tanpa internet. 5× salah PIN akan menghapus Token Offline secara otomatis.
                  </p>
                </div>
                {localLockError && (
                  <p className="p-2.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold">
                    {localLockError}
                  </p>
                )}
                <input
                  autoFocus
                  type="password"
                  value={unlockPin}
                  onChange={(e) => setUnlockPin(e.target.value)}
                  placeholder="Masukkan PIN (demo: 123456)"
                  className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-center text-base font-mono tracking-widest"
                />
                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl bg-cyan-900 hover:bg-cyan-950 text-white font-bold text-sm"
                >
                  Buka Kunci Offline
                </button>
              </form>
            </div>
          )}

          {/* Main Content */}
          <main className="flex-1 max-w-6xl w-full mx-auto px-3 sm:px-4 py-5">
            {activeTab === 'tracer' && allowedTabs.includes('tracer') && (
              <TracerForm
                currentUser={authSession.user}
                roster={roster}
                institutions={institutions}
                programs={programs}
                isEffectiveOffline={isEffectiveOffline}
                onSaved={refreshLocalState}
                onGoToSync={() => setActiveTab('sync')}
              />
            )}
            {activeTab === 'demand' && allowedTabs.includes('demand') && (
              <IndustryDemandPanel
                currentUser={authSession.user}
                programs={programs}
                isEffectiveOffline={isEffectiveOffline}
                onCatalogUpdated={refreshLocalState}
              />
            )}
            {activeTab === 'partner' && allowedTabs.includes('partner') && (
              <PartnerForm
                currentUser={authSession.user}
                programs={programs}
                isEffectiveOffline={isEffectiveOffline}
                onSaved={refreshLocalState}
              />
            )}
            {activeTab === 'catalog' && (
              <ProgramCatalog programs={programs} isEffectiveOffline={isEffectiveOffline} />
            )}
            {activeTab === 'sync' && allowedTabs.includes('sync') && (
              <SyncCenter
                deviceId={deviceId}
                defaultProvince={defaultProvince}
                isEffectiveOffline={isEffectiveOffline}
                simulatedOffline={simulatedOffline}
                autoSyncEnabled={autoSyncEnabled}
                onToggleAutoSync={() => setAutoSyncEnabled((v) => !v)}
                storageHealth={storageHealth}
                tracerRecords={tracerRecords}
                vacancyRecords={vacancyRecords}
                lastSyncAt={lastSyncAt}
                canInstallPwa={!!installPrompt}
                onInstallPwa={handleInstallPwa}
                onChanged={refreshLocalState}
              />
            )}
            {activeTab === 'dashboard' && allowedTabs.includes('dashboard') && (
              <ServerDashboard
                currentUser={authSession.user}
                isEffectiveOffline={isEffectiveOffline}
              />
            )}
          </main>

          {/* Mobile Android Bottom Navigation Bar (Filtered by RBAC) */}
          <nav
            className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-white border-t border-slate-200 px-1 py-1.5 flex items-center justify-around gap-0.5 shadow-lg"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => setActiveTab(item.key)}
                  className={`relative flex-1 flex flex-col items-center justify-center py-1 rounded-xl text-[10px] font-bold transition ${
                    active ? 'text-cyan-900 bg-cyan-50' : 'text-slate-500'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-0.5" />
                  <span>{item.shortLabel}</span>
                  {item.badge ? (
                    <span className="absolute top-0.5 right-2 px-1.5 rounded-full bg-amber-500 text-white text-[9px] font-extrabold">
                      {item.badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>
        </>
      )}
    </div>
  );
}

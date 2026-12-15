import Dexie, { type Table } from 'dexie';
import type {
  AuthSession,
  Institution,
  LocalTracerRecord,
  LocalVacancyRecord,
  ProgramItem,
  Province,
  RosterEntry,
} from '../types';

export interface DeviceMetaRow {
  key: string;
  value: string;
}

class VokasiLinkOfflineDB extends Dexie {
  institutions!: Table<Institution, string>;
  programs!: Table<ProgramItem, string>;
  tracerOutbox!: Table<LocalTracerRecord, string>;
  vacancyOutbox!: Table<LocalVacancyRecord, string>;
  deviceMeta!: Table<DeviceMetaRow, string>;
  roster!: Table<RosterEntry, string>;

  constructor() {
    super('VokasiLinkOfflineDB_v1');
    this.version(1).stores({
      institutions: 'id, province, level',
      programs: 'id, institution_id, province, sector',
      tracerOutbox: 'client_uuid, sync_status, institution_id, program_id, updated_at_local',
      vacancyOutbox: 'client_uuid, sync_status, province, updated_at_local',
      deviceMeta: 'key',
    });
    this.version(2).stores({
      institutions: 'id, province, level',
      programs: 'id, institution_id, province, sector',
      tracerOutbox: 'client_uuid, sync_status, institution_id, program_id, updated_at_local',
      vacancyOutbox: 'client_uuid, sync_status, province, updated_at_local',
      deviceMeta: 'key',
      roster: 'cohort_hash, institution_id, nisn_demo_code',
    });
  }
}

export const localDb = new VokasiLinkOfflineDB();

// Embedded minimal fallback so forms remain usable even if offline before initial API bootstrap
export const FALLBACK_INSTITUTIONS: Institution[] = [
  { id: 'SMK-JTM-01', name: 'SMKN 1 Sidoarjo (Pilot)', level: 'SMK', province: 'Jawa Timur', district: 'Sidoarjo', connectivity_tier: 'good', umr_idr: 4638000, cohort_size: 75 },
  { id: 'SMK-JTM-02', name: 'SMKN 2 Malang (Pilot)', level: 'SMK', province: 'Jawa Timur', district: 'Malang', connectivity_tier: 'good', umr_idr: 3309000, cohort_size: 60 },
  { id: 'PTV-JTM-01', name: 'Politeknik Vokasi Surabaya (Pilot)', level: 'VOKASI_TINGGI', province: 'Jawa Timur', district: 'Surabaya', connectivity_tier: 'good', umr_idr: 4725000, cohort_size: 65 },
  { id: 'SMK-SLS-01', name: 'SMKN 3 Makassar (Pilot)', level: 'SMK', province: 'Sulawesi Selatan', district: 'Makassar', connectivity_tier: 'good', umr_idr: 3643000, cohort_size: 55 },
  { id: 'SMK-SLS-02', name: 'SMKN 1 Takalar Maritim (Pilot)', level: 'SMK', province: 'Sulawesi Selatan', district: 'Takalar', connectivity_tier: 'intermittent', umr_idr: 3434000, cohort_size: 38 },
  { id: 'PTV-SLS-01', name: 'Politeknik Pertanian & Pangan Sulsel (Pilot)', level: 'VOKASI_TINGGI', province: 'Sulawesi Selatan', district: 'Pangkep', connectivity_tier: 'intermittent', umr_idr: 3434000, cohort_size: 50 },
  { id: 'SMK-NTT-01', name: 'SMKN 1 Labuan Bajo Pariwisata (Pilot)', level: 'SMK', province: 'Nusa Tenggara Timur', district: 'Manggarai Barat', connectivity_tier: 'intermittent', umr_idr: 2186000, cohort_size: 42 },
  { id: 'SMK-NTT-02', name: 'SMKN 2 Soe Pedalaman 3T (Pilot)', level: 'SMK', province: 'Nusa Tenggara Timur', district: 'Timor Tengah Selatan', connectivity_tier: 'offline_3t', umr_idr: 2186000, cohort_size: 26 },
  { id: 'PTV-NTT-01', name: 'Politeknik Maritim Kupang (Pilot)', level: 'VOKASI_TINGGI', province: 'Nusa Tenggara Timur', district: 'Kupang', connectivity_tier: 'offline_3t', umr_idr: 2250000, cohort_size: 32 },
];

export async function ensureDeviceIdentity(): Promise<{ deviceId: string; province: Province }> {
  let row = await localDb.deviceMeta.get('device_id');
  if (!row) {
    const suffix = Math.random().toString(36).slice(2, 6).toUpperCase();
    const isAndroid = /android/i.test(navigator.userAgent);
    const id = `${isAndroid ? 'ANDR' : 'WEB'}-NTT-${suffix}`;
    await localDb.deviceMeta.put({ key: 'device_id', value: id });
    row = { key: 'device_id', value: id };
  }
  let prov = await localDb.deviceMeta.get('default_province');
  if (!prov) {
    await localDb.deviceMeta.put({ key: 'default_province', value: 'Nusa Tenggara Timur' });
    prov = { key: 'default_province', value: 'Nusa Tenggara Timur' };
  }
  const instCount = await localDb.institutions.count();
  if (instCount === 0) {
    await localDb.institutions.bulkPut(FALLBACK_INSTITUTIONS);
  }
  return { deviceId: row.value, province: prov.value as Province };
}

export async function updateDeviceIdentity(deviceId: string, province: Province) {
  await localDb.deviceMeta.put({ key: 'device_id', value: deviceId.trim() || 'ANDR-FIELD-01' });
  await localDb.deviceMeta.put({ key: 'default_province', value: province });
}

export async function getLastSyncTime(): Promise<string | null> {
  const row = await localDb.deviceMeta.get('last_sync_at');
  return row ? row.value : null;
}

export async function getSavedAuthSession(): Promise<AuthSession | null> {
  const row = await localDb.deviceMeta.get('auth_session');
  if (!row) return null;
  try {
    return JSON.parse(row.value) as AuthSession;
  } catch {
    return null;
  }
}

export async function saveAuthSession(session: AuthSession, rosterList: RosterEntry[] = []) {
  await localDb.deviceMeta.put({ key: 'auth_session', value: JSON.stringify(session) });
  if (rosterList.length > 0) {
    await localDb.roster.clear();
    await localDb.roster.bulkPut(rosterList);
  }
}

export function hashLocalPin(username: string, pin: string): string {
  // Deterministic salted hash for 100% offline local app unlock (works on both HTTPS & HTTP LAN)
  const raw = `vlk-pin-salt-2026|${username.trim().toLowerCase()}|${pin.trim()}`;
  let h1 = 0xdeadbeef ^ raw.length;
  let h2 = 0x41c6ce57 ^ raw.length;
  for (let i = 0; i < raw.length; i++) {
    const ch = raw.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return `${(h2 >>> 0).toString(16).padStart(8, '0')}${(h1 >>> 0).toString(16).padStart(8, '0')}`;
}

export async function clearAuthSession() {
  await localDb.deviceMeta.delete('auth_session');
}

export async function findOfflineRosterMatch(
  nisnCode: string,
  institutionId: string
): Promise<RosterEntry | undefined> {
  const clean = nisnCode.trim().toUpperCase();
  if (!clean) return undefined;
  const all = await localDb.roster.where('institution_id').equals(institutionId).toArray();
  return all.find((r) => r.nisn_demo_code.toUpperCase() === clean || r.cohort_hash.toUpperCase() === clean);
}

export function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'vlk-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
}

/**
 * Deterministic client-side pseudonym preview (server re-verifies with HMAC-SHA256)
 */
export function buildLocalPseudonym(nisnOrNim: string, gradYear: number, instId: string): string {
  const raw = `${nisnOrNim || generateUuid()}|${gradYear}|${instId}`;
  let h = 2166136261;
  for (let i = 0; i < raw.length; i++) {
    h ^= raw.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const hex = (h >>> 0).toString(16).toUpperCase().padStart(8, '0');
  return `VLK-${gradYear}-LOC${hex}`;
}

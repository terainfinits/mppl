import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DatabaseSync } from 'node:sqlite';
import { pseudonymizeCohortId } from './privacy.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultDbPath = path.join(__dirname, 'data', 'vokasilink.db');

export function createDatabase(dbPath = process.env.VOKASILINK_DB_PATH || defaultDbPath) {
  if (dbPath !== ':memory:') {
    fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  }
  const db = new DatabaseSync(dbPath);
  db.exec('PRAGMA journal_mode = WAL;');
  db.exec('PRAGMA foreign_keys = ON;');
  initSchema(db);
  runSafeMigrations(db);
  seedIfEmpty(db);
  seedRoster(db);
  // Ensure seeded vacancies also have default demo contact & address
  db.exec(
    "UPDATE partner_vacancies SET contact_info = 'WA 0812-3400-1001 (PIC Mitra)', address = 'Sentra Usaha / Kawasan Industri ' || province WHERE contact_info = '' OR contact_info IS NULL"
  );
  return db;
}

function runSafeMigrations(db) {
  const safeAlter = (sql) => {
    try {
      db.exec(sql);
    } catch {
      // column already exists
    }
  };
  safeAlter("ALTER TABLE tracer_records ADD COLUMN submitted_by TEXT NOT NULL DEFAULT 'seed'");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN verification_status TEXT NOT NULL DEFAULT 'VERIFIED'");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN verified_by TEXT");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN verified_at TEXT");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN submitted_by TEXT NOT NULL DEFAULT 'seed'");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN vacancy_status TEXT NOT NULL DEFAULT 'OPEN'");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN closed_at TEXT");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN closed_by TEXT");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN closed_reason TEXT");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN contact_info TEXT NOT NULL DEFAULT ''");
  safeAlter("ALTER TABLE partner_vacancies ADD COLUMN address TEXT NOT NULL DEFAULT ''");
  safeAlter("ALTER TABLE programs ADD COLUMN embargo_until TEXT");
  safeAlter("ALTER TABLE programs ADD COLUMN embargo_note TEXT");
  safeAlter("ALTER TABLE programs ADD COLUMN embargo_updated_by TEXT");
  // Backfill demo contact & address for existing seeded vacancies that don't have one yet
  try {
    db.exec(
      "UPDATE partner_vacancies SET contact_info = 'WA 0812-3400-1001 (PIC Mitra)', address = 'Sentra Usaha / Kawasan Industri ' || province WHERE contact_info = '' OR contact_info IS NULL"
    );
  } catch {
    // ignore
  }
}

function initSchema(db) {
  db.exec(`
    CREATE TABLE IF NOT EXISTS institutions (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      level TEXT NOT NULL CHECK(level IN ('SMK', 'VOKASI_TINGGI')),
      province TEXT NOT NULL CHECK(province IN ('Jawa Timur', 'Sulawesi Selatan', 'Nusa Tenggara Timur')),
      district TEXT NOT NULL,
      connectivity_tier TEXT NOT NULL CHECK(connectivity_tier IN ('good', 'intermittent', 'offline_3t')),
      umr_idr INTEGER NOT NULL,
      cohort_size INTEGER NOT NULL,
      is_pilot INTEGER NOT NULL DEFAULT 1
    );

    CREATE TABLE IF NOT EXISTS programs (
      id TEXT PRIMARY KEY,
      institution_id TEXT NOT NULL REFERENCES institutions(id),
      name TEXT NOT NULL,
      sector TEXT NOT NULL CHECK(sector IN ('Manufaktur', 'Pengolahan Pangan', 'Maritim', 'Pariwisata', 'Layanan Digital')),
      degree_level TEXT NOT NULL,
      skkni_code TEXT NOT NULL,
      kbji_code TEXT NOT NULL,
      tuition_per_year_idr INTEGER NOT NULL,
      capacity INTEGER NOT NULL,
      cohort_target INTEGER NOT NULL,
      active_partners_count INTEGER NOT NULL DEFAULT 0,
      validated INTEGER NOT NULL DEFAULT 1,
      embargo_status TEXT NOT NULL DEFAULT 'PUBLISHED',
      embargo_until TEXT,
      embargo_note TEXT,
      embargo_updated_by TEXT,
      summary_plain TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS tracer_records (
      client_uuid TEXT PRIMARY KEY,
      cohort_id TEXT NOT NULL,
      institution_id TEXT NOT NULL REFERENCES institutions(id),
      program_id TEXT NOT NULL REFERENCES programs(id),
      grad_year INTEGER NOT NULL DEFAULT 2026,
      wave_months INTEGER NOT NULL CHECK(wave_months IN (3, 6, 12, 24)),
      status_primary TEXT NOT NULL,
      competency_match INTEGER NOT NULL DEFAULT 0,
      months_to_first_job REAL,
      monthly_income_idr INTEGER,
      has_new_business INTEGER NOT NULL DEFAULT 0,
      business_survived_12m INTEGER,
      age_band TEXT NOT NULL DEFAULT '18_21',
      is_minor_masked INTEGER NOT NULL DEFAULT 0,
      respondent_alias TEXT NOT NULL,
      province TEXT NOT NULL,
      notes TEXT DEFAULT '',
      device_id TEXT NOT NULL DEFAULT 'seed',
      sync_source TEXT NOT NULL DEFAULT 'seed',
      submitted_by TEXT NOT NULL DEFAULT 'seed',
      version INTEGER NOT NULL DEFAULT 1,
      updated_at_local TEXT NOT NULL,
      synced_at_server TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_tracer_program ON tracer_records(program_id);
    CREATE INDEX IF NOT EXISTS idx_tracer_province ON tracer_records(province);

    CREATE TABLE IF NOT EXISTS cohort_roster (
      cohort_hash TEXT PRIMARY KEY,
      nisn_demo_code TEXT NOT NULL,
      institution_id TEXT NOT NULL REFERENCES institutions(id),
      program_id TEXT NOT NULL REFERENCES programs(id),
      grad_year INTEGER NOT NULL,
      student_masked_label TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS partner_vacancies (
      client_uuid TEXT PRIMARY KEY,
      partner_name TEXT NOT NULL,
      partner_type TEXT NOT NULL CHECK(partner_type IN ('INDUSTRY', 'UMKM', 'INCUBATOR')),
      province TEXT NOT NULL,
      sector TEXT NOT NULL,
      program_id TEXT REFERENCES programs(id),
      skkni_skill TEXT NOT NULL,
      role_title TEXT NOT NULL,
      opportunity_type TEXT NOT NULL CHECK(opportunity_type IN ('KERJA', 'MAGANG', 'INKUBASI')),
      slots INTEGER NOT NULL DEFAULT 1,
      verified_ref TEXT NOT NULL,
      is_anonymous_forecast INTEGER NOT NULL DEFAULT 0,
      verification_status TEXT NOT NULL DEFAULT 'VERIFIED' CHECK(verification_status IN ('PENDING_VERIFICATION', 'VERIFIED', 'REJECTED')),
      verified_by TEXT,
      verified_at TEXT,
      submitted_by TEXT NOT NULL DEFAULT 'seed',
      vacancy_status TEXT NOT NULL DEFAULT 'OPEN' CHECK(vacancy_status IN ('OPEN', 'FILLED', 'WITHDRAWN')),
      closed_at TEXT,
      closed_by TEXT,
      closed_reason TEXT,
      contact_info TEXT NOT NULL DEFAULT '',
      address TEXT NOT NULL DEFAULT '',
      device_id TEXT NOT NULL DEFAULT 'seed',
      sync_source TEXT NOT NULL DEFAULT 'seed',
      version INTEGER NOT NULL DEFAULT 1,
      updated_at_local TEXT NOT NULL,
      synced_at_server TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sync_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      synced_at TEXT NOT NULL,
      device_id TEXT NOT NULL,
      province TEXT NOT NULL,
      sync_source TEXT NOT NULL,
      total_received INTEGER NOT NULL,
      inserted_count INTEGER NOT NULL,
      updated_count INTEGER NOT NULL,
      duplicate_skipped INTEGER NOT NULL,
      conflict_count INTEGER NOT NULL,
      status TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS incentive_proposals (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      province TEXT NOT NULL,
      sector TEXT NOT NULL,
      target_institutions TEXT NOT NULL,
      intervention_type TEXT NOT NULL,
      estimated_budget_idr INTEGER NOT NULL,
      gap_score REAL NOT NULL,
      equity_3t_bonus REAL NOT NULL,
      composite_score REAL NOT NULL,
      evidence_summary TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'DRAFT_SIMULATION',
      official_name TEXT,
      official_nip TEXT,
      official_decision_note TEXT,
      decided_at TEXT
    );
  `);
}

// Deterministic pseudo-random generator for reproducible pilot data
function mulberry32(seed) {
  let a = seed;
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedIfEmpty(db) {
  const existing = db.prepare('SELECT COUNT(*) AS cnt FROM institutions').get();
  if (existing.cnt > 0) return;

  const now = new Date().toISOString();

  // Exact Pilot: 6 SMK + 3 Kampus Vokasi across Jawa Timur, Sulawesi Selatan, and NTT
  const institutions = [
    ['SMK-JTM-01', 'SMKN 1 Sidoarjo (Pilot)', 'SMK', 'Jawa Timur', 'Sidoarjo', 'good', 4638000, 75],
    ['SMK-JTM-02', 'SMKN 2 Malang (Pilot)', 'SMK', 'Jawa Timur', 'Malang', 'good', 3309000, 60],
    ['PTV-JTM-01', 'Politeknik Vokasi Surabaya (Pilot)', 'VOKASI_TINGGI', 'Jawa Timur', 'Surabaya', 'good', 4725000, 65],
    ['SMK-SLS-01', 'SMKN 3 Makassar (Pilot)', 'SMK', 'Sulawesi Selatan', 'Makassar', 'good', 3643000, 55],
    ['SMK-SLS-02', 'SMKN 1 Takalar Maritim (Pilot)', 'SMK', 'Sulawesi Selatan', 'Takalar', 'intermittent', 3434000, 38],
    ['PTV-SLS-01', 'Politeknik Pertanian & Pangan Sulsel (Pilot)', 'VOKASI_TINGGI', 'Sulawesi Selatan', 'Pangkep', 'intermittent', 3434000, 50],
    ['SMK-NTT-01', 'SMKN 1 Labuan Bajo Pariwisata (Pilot)', 'SMK', 'Nusa Tenggara Timur', 'Manggarai Barat', 'intermittent', 2186000, 42],
    ['SMK-NTT-02', 'SMKN 2 Soe Pedalaman 3T (Pilot)', 'SMK', 'Nusa Tenggara Timur', 'Timor Tengah Selatan', 'offline_3t', 2186000, 26],
    ['PTV-NTT-01', 'Politeknik Maritim Kupang (Pilot)', 'VOKASI_TINGGI', 'Nusa Tenggara Timur', 'Kupang', 'offline_3t', 2250000, 32],
  ];

  const insInst = db.prepare(
    'INSERT INTO institutions (id, name, level, province, district, connectivity_tier, umr_idr, cohort_size) VALUES (?, ?, ?, ?, ?, ?, ?, ?)'
  );
  for (const row of institutions) insInst.run(...row);

  // 12 Pilot Programs (including 2 programs with n < 30 to demonstrate Small-Sample Guard!)
  const programs = [
    ['PRG-01', 'SMK-JTM-01', 'Teknik Pemesinan & Otomasi CNC', 'Manufaktur', 'SMK', 'SKKNI-MNF-2023-04', 'KBJI-7223', 1800000, 90, 55, 8, 1, 'PUBLISHED', 'Belajar mengoperasikan mesin CNC & perawatan pabrik manufaktur Sidoarjo–Surabaya dengan magang langsung di 8 perusahaan mitra.'],
    ['PRG-02', 'SMK-JTM-02', 'Pengembangan Gim & Layanan Web UMKM', 'Layanan Digital', 'SMK', 'SKKNI-TIK-2024-11', 'KBJI-2513', 2100000, 72, 48, 6, 1, 'PUBLISHED', 'Fokus membuat aplikasi web, desain digital, dan dukungan operasional digital untuk perusahaan teknologi & UMKM Malang.'],
    ['PRG-03', 'PTV-JTM-01', 'D4 Teknologi Rekayasa Otomasi Industri', 'Manufaktur', 'D4', 'SKKNI-MNF-2024-09', 'KBJI-3115', 7500000, 80, 60, 12, 1, 'PUBLISHED', 'Jenjang Sarjana Terapan berorientasi teknisi senior & penyelia otomasi pabrik dengan kesesuaian industri tinggi.'],
    ['PRG-04', 'SMK-SLS-01', 'Agriteknologi Pengolahan Pangan Lokal', 'Pengolahan Pangan', 'SMK', 'SKKNI-PNG-2023-02', 'KBJI-7514', 1500000, 64, 50, 5, 1, 'PUBLISHED', 'Mengolah hasil kakao, rumput laut, dan pangan olahan Sulsel berstandar higienis untuk kerja di pabrik pangan atau wirausaha UMKM.'],
    ['PRG-05', 'SMK-SLS-02', 'Nautika & Rantai Dingin Perikanan', 'Maritim', 'SMK', 'SKKNI-MRT-2023-07', 'KBJI-3152', 1200000, 48, 38, 3, 1, 'PUBLISHED', 'Keterampilan kapal niaga/perikanan pesisir dan sistem pendingin hasil laut untuk pasar kerja pesisir Sulawesi Selatan.'],
    ['PRG-06', 'PTV-SLS-01', 'D3 Teknologi Pengolahan Hasil Laut & Pangan', 'Pengolahan Pangan', 'D3', 'SKKNI-PNG-2024-05', 'KBJI-3142', 4800000, 60, 50, 7, 1, 'PUBLISHED', 'Diploma 3 terapan mutu pangan ekspor dan rantai dingin perikanan bersama mitra koperasi dan inkubator bisnis Sulsel.'],
    ['PRG-07', 'SMK-NTT-01', 'Perhotelan & Ekowisata Bahari', 'Pariwisata', 'SMK', 'SKKNI-PRW-2023-03', 'KBJI-5151', 1400000, 56, 42, 6, 1, 'PUBLISHED', 'Keterampilan layanan perhotelan, pemandu ekowisata, dan usaha homestay ramah lingkungan di koridor Labuan Bajo.'],
    // Intentionally small sample (n < 30) to demonstrate Small-Sample Guard!
    ['PRG-08', 'SMK-NTT-02', 'Pengolahan Pangan Kering & Tenun UMKM (3T)', 'Pengolahan Pangan', 'SMK', 'SKKNI-PNG-2023-08', 'KBJI-7516', 900000, 32, 26, 2, 1, 'PUBLISHED', 'Program berbasis potensi lokal Timor Tengah Selatan (akses 3T). Fokus wirausaha pangan olahan tahan lama & koperasi desa.'],
    ['PRG-09', 'PTV-NTT-01', 'D3 Teknik Mesin Kapal & Logistik Maritim', 'Maritim', 'D3', 'SKKNI-MRT-2024-01', 'KBJI-3151', 3900000, 40, 32, 3, 1, 'PUBLISHED', 'Diploma 3 perawatan mesin kapal antar-pulau dan logistik pelabuhan NTT; cocok untuk daerah kepulauan.'],
    ['PRG-10', 'PTV-NTT-01', 'D2 Layanan Digital Pariwisata Daerah (Rintisan)', 'Layanan Digital', 'D2', 'SKKNI-TIK-2024-03', 'KBJI-3512', 3200000, 24, 18, 1, 1, 'EMBARGO_14D', 'Program rintisan pemasaran digital pariwisata & UMKM NTT (sampel kohort perdana masih di bawah 30).'],
  ];

  const insProg = db.prepare(
    `INSERT INTO programs (id, institution_id, name, sector, degree_level, skkni_code, kbji_code, tuition_per_year_idr, capacity, cohort_target, active_partners_count, validated, embargo_status, summary_plain)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const row of programs) insProg.run(...row);

  // Seed Tracer Records (deterministic, realistic pilot distribution)
  const rand = mulberry32(20261213);
  const instMap = Object.fromEntries(institutions.map((x) => [x[0], { level: x[2], province: x[3], umr: x[6] }]));

  // Target seeded response counts per program (notice PRG-08 has 16 and PRG-10 has 11 -> triggers Small-Sample Guard n < 30!)
  const seedCounts = {
    'PRG-01': 42,
    'PRG-02': 36,
    'PRG-03': 46,
    'PRG-04': 35,
    'PRG-05': 30,
    'PRG-06': 36,
    'PRG-07': 32,
    'PRG-08': 16, // < 30 -> Small-Sample Guard!
    'PRG-09': 22, // < 30 -> Small-Sample Guard!
    'PRG-10': 11, // < 30 -> Small-Sample Guard!
  };

  const insTracer = db.prepare(`
    INSERT INTO tracer_records (
      client_uuid, cohort_id, institution_id, program_id, grad_year, wave_months,
      status_primary, competency_match, months_to_first_job, monthly_income_idr,
      has_new_business, business_survived_12m, age_band, is_minor_masked,
      respondent_alias, province, notes, device_id, sync_source, version,
      updated_at_local, synced_at_server
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  let seq = 1;
  for (const p of programs) {
    const [progId, instId, , , degree] = p;
    const meta = instMap[instId];
    const count = seedCounts[progId] || 20;
    const isCampus = meta.level === 'VOKASI_TINGGI';

    for (let i = 0; i < count; i++) {
      const r = rand();
      let status;
      if (r < (isCampus ? 0.42 : 0.28)) status = 'S1_BEKERJA_FORMAL';
      else if (r < (isCampus ? 0.56 : 0.50)) status = 'S2_BEKERJA_INFORMAL';
      else if (r < (isCampus ? 0.68 : 0.62)) status = 'S3_WIRAUSAHA';
      else if (r < (isCampus ? 0.74 : 0.67)) status = 'S4_BEKERJA_DAN_WIRAUSAHA';
      else if (r < (isCampus ? 0.78 : 0.72)) status = 'S5_KERJA_SAMBIL_STUDI';
      else if (r < (isCampus ? 0.82 : 0.84)) status = 'S6_STUDI_LANJUT';
      else status = 'S7_MENCARI_KERJA';

      const employed = !['S6_STUDI_LANJUT', 'S7_MENCARI_KERJA'].includes(status);
      const hasBiz = ['S3_WIRAUSAHA', 'S4_BEKERJA_DAN_WIRAUSAHA'].includes(status) ? 1 : 0;
      const compMatch = employed ? (rand() < (isCampus ? 0.62 : 0.51) ? 1 : 0) : 0;
      const monthsFirst = employed ? Math.round((1.5 + rand() * 6.5) * 10) / 10 : null;
      const baseWage = meta.umr * (isCampus ? 1.15 : 0.88);
      const income = employed ? Math.round((baseWage * (0.75 + rand() * 0.55)) / 50000) * 50000 : null;
      const survived12 = hasBiz ? (rand() < 0.44 ? 1 : 0) : null;
      const isMinor = !isCampus && rand() < 0.45 ? 1 : 0;
      const ageBand = isMinor ? 'under_18' : isCampus ? '22_plus' : '18_21';
      const alias = isMinor ? 'Lulusan SMK [Identitas Anak Disamarkan — UU PDP]' : `Alumni ${degree} #${seq}`;
      const cohortId = pseudonymizeCohortId(`NISN-${progId}-${seq}`, 2025, instId);
      const wave = hasBiz ? 12 : 6;
      const clientUuid = `seed-tracer-${String(seq).padStart(4, '0')}`;

      insTracer.run(
        clientUuid,
        cohortId,
        instId,
        progId,
        2025,
        wave,
        status,
        compMatch,
        monthsFirst,
        income,
        hasBiz,
        survived12,
        ageBand,
        isMinor,
        alias,
        meta.province,
        'Data kohort pilot awal',
        `seed-${meta.province.slice(0, 3).toLowerCase()}`,
        'seed',
        1,
        '2026-11-20T09:00:00.000Z',
        now
      );
      seq++;
    }
  }

  // Seed Partner Vacancies & UMKM opportunities (6 per sector/province mix to show k-anonymity)
  const vacancies = [
    ['seed-vac-01', 'PT Maspion Presisi Sidoarjo', 'INDUSTRY', 'Jawa Timur', 'Manufaktur', 'PRG-01', 'SKKNI-MNF-2023-04', 'Operator Mesin CNC 5-Axis', 'KERJA', 12, 'NIB-35150091234', 0],
    ['seed-vac-02', 'PT Industri Komponen Jatim', 'INDUSTRY', 'Jawa Timur', 'Manufaktur', 'PRG-03', 'SKKNI-MNF-2024-09', 'Teknisi PLC & Otomasi Lini', 'MAGANG', 10, 'NIB-35780088122', 1],
    ['seed-vac-03', 'CV Karya Bubut Gresik', 'UMKM', 'Jawa Timur', 'Manufaktur', 'PRG-01', 'SKKNI-MNF-2023-04', 'Asisten Pemesinan Bubut', 'KERJA', 4, 'VERIF-SMK-JTM-01', 0],
    ['seed-vac-04', 'PT Logam Mulia Nusantara', 'INDUSTRY', 'Jawa Timur', 'Manufaktur', 'PRG-03', 'SKKNI-MNF-2024-09', 'Quality Control Manufaktur', 'KERJA', 6, 'NIB-35780011223', 1],
    ['seed-vac-05', 'PT Mekatronika Surabaya', 'INDUSTRY', 'Jawa Timur', 'Manufaktur', 'PRG-03', 'SKKNI-MNF-2024-09', 'Junior Automation Engineer', 'KERJA', 5, 'NIB-35780055432', 0],
    ['seed-vac-06', 'Studio Digital Arema Kreatif', 'UMKM', 'Jawa Timur', 'Layanan Digital', 'PRG-02', 'SKKNI-TIK-2024-11', 'Frontend Web & Konten UMKM', 'MAGANG', 5, 'VERIF-SMK-JTM-02', 0],
    ['seed-vac-07', 'Koperasi Olahan Rumput Laut Takalar', 'UMKM', 'Sulawesi Selatan', 'Pengolahan Pangan', 'PRG-04', 'SKKNI-PNG-2023-02', 'Staf Produksi & Uji Higienitas', 'KERJA', 6, 'VERIF-SMK-SLS-01', 0],
    ['seed-vac-08', 'PT ColdChain Maritim Makassar', 'INDUSTRY', 'Sulawesi Selatan', 'Maritim', 'PRG-05', 'SKKNI-MRT-2023-07', 'Teknisi Pendingin Kapal & Gudang', 'KERJA', 8, 'NIB-73710044210', 1],
    ['seed-vac-09', 'Inkubator Bisnis Pangan Celebes', 'INCUBATOR', 'Sulawesi Selatan', 'Pengolahan Pangan', 'PRG-06', 'SKKNI-PNG-2024-05', 'Program Inkubasi Usaha Pangan 12 Bln', 'INKUBASI', 15, 'INK-SLS-2026-01', 0],
    ['seed-vac-10', 'Komodo Eco Resort Labuan Bajo', 'INDUSTRY', 'Nusa Tenggara Timur', 'Pariwisata', 'PRG-07', 'SKKNI-PRW-2023-03', 'Guest Relation & Housekeeping', 'MAGANG', 10, 'NIB-53150077231', 0],
    ['seed-vac-11', 'Koperasi Pangan Kering TTS (3T)', 'UMKM', 'Nusa Tenggara Timur', 'Pengolahan Pangan', 'PRG-08', 'SKKNI-PNG-2023-08', 'Pengolah Jagung & Kemasan UMKM', 'KERJA', 3, 'VERIF-SMK-NTT-02', 0],
    ['seed-vac-12', 'PT Pelayaran Rakyat Flobamora', 'INDUSTRY', 'Nusa Tenggara Timur', 'Maritim', 'PRG-09', 'SKKNI-MRT-2024-01', 'Asisten Teknisi Mesin Kapal', 'MAGANG', 4, 'NIB-53710066109', 0],
  ];

  const insVac = db.prepare(`
    INSERT INTO partner_vacancies (
      client_uuid, partner_name, partner_type, province, sector, program_id,
      skkni_skill, role_title, opportunity_type, slots, verified_ref,
      is_anonymous_forecast, device_id, sync_source, version, updated_at_local, synced_at_server
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'seed', 'seed', 1, '2026-11-22T10:00:00.000Z', ?)
  `);
  for (const v of vacancies) insVac.run(...v, now);

  // Seed initial Sync Logs so Live Monitor shows realistic pilot history
  const insLog = db.prepare(`
    INSERT INTO sync_logs (synced_at, device_id, province, sync_source, total_received, inserted_count, updated_count, duplicate_skipped, conflict_count, status)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  insLog.run('2026-12-12T08:15:00.000Z', 'ANDR-NTT-SOE-01', 'Nusa Tenggara Timur', 'csv_relay', 16, 16, 0, 0, 0, 'SUCCESS');
  insLog.run('2026-12-12T10:42:00.000Z', 'ANDR-SLS-TKL-02', 'Sulawesi Selatan', 'api', 30, 29, 0, 1, 0, 'SUCCESS');
  insLog.run('2026-12-13T07:30:00.000Z', 'ANDR-JTM-SDA-01', 'Jawa Timur', 'api', 42, 42, 0, 0, 0, 'SUCCESS');

  // Seed Incentive Proposals (Decision Support ONLY — Human-in-the-Loop!)
  const proposals = [
    [
      'INS-2026-01',
      'Paket Peralatan Praktik Rantai Dingin & Uji Mutu Pangan 3T',
      'Nusa Tenggara Timur',
      'Pengolahan Pangan',
      'SMKN 2 Soe Pedalaman 3T & Politeknik Maritim Kupang',
      'Peralatan Praktik & Pelatihan Instruktur',
      1850000000,
      82.5,
      15.0,
      97.5,
      'Kesenjangan kompetensi tinggi di sektor pangan/maritim NTT; bonus pemerataan akses 3T diterapkan agar daerah tertinggal tidak tertinggal oleh sampel kecil.',
      'DRAFT_SIMULATION',
    ],
    [
      'INS-2026-02',
      'Inkubasi Bisnis & Pendampingan Pasar 12 Bulan Lulusan Wirausaha',
      'Sulawesi Selatan',
      'Pengolahan Pangan',
      'SMKN 3 Makassar & Politeknik Pertanian/Pangan Sulsel',
      'Pendampingan Inkubator Usaha',
      1200000000,
      78.0,
      8.0,
      86.0,
      'Ketahanan usaha 12 bulan masih di kisaran 44% (target MOV 48%); pendampingan pasca-T+6 oleh inkubator diproyeksikan meningkatkan kelangsungan usaha.',
      'DRAFT_SIMULATION',
    ],
    [
      'INS-2026-03',
      'Sertifikasi Kompetensi SKKNI CNC & Otomasi Lini Industri',
      'Jawa Timur',
      'Manufaktur',
      'SMKN 1 Sidoarjo & Politeknik Vokasi Surabaya',
      'Beasiswa Sertifikasi & Sinkronisasi Kurikulum',
      1450000000,
      79.5,
      0.0,
      79.5,
      'Permintaan industri manufaktur tinggi (>37 lowongan terverifikasi) namun kesesuaian kompetensi SMK masih perlu sertifikasi CNC tingkat lanjut.',
      'DRAFT_SIMULATION',
    ],
    [
      'INS-2026-04',
      'Penguatan Kelas Industri Ekowisata & Bahasa Layanan Labuan Bajo',
      'Nusa Tenggara Timur',
      'Pariwisata',
      'SMKN 1 Labuan Bajo Pariwisata',
      'Pelatihan Pengajar & Magang Terstruktur',
      950000000,
      71.0,
      12.0,
      83.0,
      'Penyerapan pariwisata musiman cukup kuat, namun dibutuhkan standardisasi layanan perhotelan & pemetaan kompetensi bahasa untuk menaikkan upah riil.',
      'DRAFT_SIMULATION',
    ],
  ];

  const insProp = db.prepare(`
    INSERT INTO incentive_proposals (
      id, title, province, sector, target_institutions, intervention_type,
      estimated_budget_idr, gap_score, equity_3t_bonus, composite_score,
      evidence_summary, status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);
  for (const pr of proposals) insProp.run(...pr);

  seedRoster(db);
}

export function seedRoster(db) {
  const existingRoster = db.prepare('SELECT COUNT(*) AS cnt FROM cohort_roster').get();
  if (existingRoster.cnt > 0) return;

  const rosterRows = [
    // SMKN 2 Soe Pedalaman 3T (NTT) — 5 official cohort graduates ready for live demo
    ['NISN-NTT-001', 'SMK-NTT-02', 'PRG-08', 2026, 'Lulusan #01 SMKN 2 Soe (Tersertifikasi Roster)'],
    ['NISN-NTT-002', 'SMK-NTT-02', 'PRG-08', 2026, 'Lulusan #02 SMKN 2 Soe (Tersertifikasi Roster)'],
    ['NISN-NTT-003', 'SMK-NTT-02', 'PRG-08', 2026, 'Lulusan #03 SMKN 2 Soe (Tersertifikasi Roster)'],
    ['NISN-NTT-004', 'SMK-NTT-02', 'PRG-08', 2026, 'Lulusan #04 SMKN 2 Soe (Tersertifikasi Roster)'],
    ['NISN-NTT-005', 'SMK-NTT-02', 'PRG-08', 2025, 'Lulusan #05 SMKN 2 Soe (Kohort 2025)'],
    // SMKN 1 Sidoarjo (Jawa Timur)
    ['NISN-JTM-001', 'SMK-JTM-01', 'PRG-01', 2026, 'Lulusan #01 SMKN 1 Sidoarjo (Roster Resmi)'],
    ['NISN-JTM-002', 'SMK-JTM-01', 'PRG-01', 2026, 'Lulusan #02 SMKN 1 Sidoarjo (Roster Resmi)'],
    ['NISN-JTM-003', 'SMK-JTM-01', 'PRG-01', 2026, 'Lulusan #03 SMKN 1 Sidoarjo (Roster Resmi)'],
    // SMKN 1 Takalar Maritim (Sulawesi Selatan)
    ['NISN-SLS-001', 'SMK-SLS-02', 'PRG-05', 2026, 'Lulusan #01 SMKN 1 Takalar (Roster Resmi)'],
    ['NISN-SLS-002', 'SMK-SLS-02', 'PRG-05', 2026, 'Lulusan #02 SMKN 1 Takalar (Roster Resmi)'],
    // Politeknik Maritim Kupang (NTT)
    ['NIM-NTT-001', 'PTV-NTT-01', 'PRG-09', 2026, 'Alumni D3 #01 Poltek Maritim Kupang'],
    ['NIM-NTT-002', 'PTV-NTT-01', 'PRG-09', 2026, 'Alumni D3 #02 Poltek Maritim Kupang'],
  ];

  const ins = db.prepare(
    'INSERT OR IGNORE INTO cohort_roster (cohort_hash, nisn_demo_code, institution_id, program_id, grad_year, student_masked_label) VALUES (?, ?, ?, ?, ?, ?)'
  );
  for (const [nisn, instId, progId, yr, label] of rosterRows) {
    ins.run(pseudonymizeCohortId(nisn, yr, instId), nisn, instId, progId, yr, label);
  }
}

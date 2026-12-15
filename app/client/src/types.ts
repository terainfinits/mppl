export type Province = 'Jawa Timur' | 'Sulawesi Selatan' | 'Nusa Tenggara Timur';

export type UserRole =
  | 'PUBLIC_CANDIDATE'
  | 'ALUMNI'
  | 'INSTITUTION_OPERATOR'
  | 'PARTNER_UMKM'
  | 'GOV_REGIONAL'
  | 'GOV_CENTRAL';

export interface AuthUser {
  username: string;
  display_name: string;
  role: UserRole;
  role_label: string;
  institution_id: string | null;
  program_id?: string | null;
  nisn_demo_code?: string | null;
  province: string;
  official_nip: string | null;
  verified_ref: string | null;
  description?: string;
}

export interface RosterEntry {
  cohort_hash: string;
  nisn_demo_code: string;
  institution_id: string;
  program_id: string;
  grad_year: number;
  student_masked_label: string;
}

export interface AuthSession {
  token: string;
  user: AuthUser;
  logged_in_at: string;
  local_pin_hash?: string;
}

export interface Institution {
  id: string;
  name: string;
  level: 'SMK' | 'VOKASI_TINGGI';
  province: Province;
  district: string;
  connectivity_tier: 'good' | 'intermittent' | 'offline_3t';
  umr_idr: number;
  cohort_size: number;
}

export interface ProgramMetrics {
  sample_count: number;
  response_rate_pct: number;
  embargo_active?: boolean;
  embargo_private_preview?: boolean;
  ranking_suppressed: boolean;
  guard_reason: string | null;
  employed_or_entrep_pct: number | null;
  employed_ci_95: { lower: number | null; upper: number | null } | null;
  competency_match_pct: number | null;
  median_months_to_job: number | null;
  median_income_idr: number | null;
  umr_ratio: number | null;
  study_lanjut_pct: number | null;
  business_tracked: number;
  business_survival_pct: number | null;
}

export interface ProgramItem {
  id: string;
  institution_id: string;
  institution_name: string;
  institution_level: 'SMK' | 'VOKASI_TINGGI';
  province: Province;
  district: string;
  connectivity_tier: 'good' | 'intermittent' | 'offline_3t';
  umr_idr: number;
  name: string;
  sector: 'Manufaktur' | 'Pengolahan Pangan' | 'Maritim' | 'Pariwisata' | 'Layanan Digital';
  degree_level: string;
  skkni_code: string;
  kbji_code: string;
  tuition_per_year_idr: number;
  capacity: number;
  cohort_target: number;
  active_partners_count: number;
  validated: number;
  embargo_status: string;
  embargo_until?: string | null;
  embargo_note?: string | null;
  embargo_updated_by?: string | null;
  summary_plain: string;
  metrics: ProgramMetrics;
}

export type StatusPrimary =
  | 'S1_BEKERJA_FORMAL'
  | 'S2_BEKERJA_INFORMAL'
  | 'S3_WIRAUSAHA'
  | 'S4_BEKERJA_DAN_WIRAUSAHA'
  | 'S5_KERJA_SAMBIL_STUDI'
  | 'S6_STUDI_LANJUT'
  | 'S7_MENCARI_KERJA';

export interface LocalTracerRecord {
  client_uuid: string;
  cohort_id: string;
  nisn_or_nim?: string;
  institution_id: string;
  program_id: string;
  grad_year: number;
  wave_months: 3 | 6 | 12 | 24;
  status_primary: StatusPrimary;
  competency_match: number;
  months_to_first_job: number | null;
  monthly_income_idr: number | null;
  has_new_business: number;
  business_survived_12m: number | null;
  age_band: 'under_18' | '18_21' | '22_plus';
  is_minor_masked: number;
  respondent_alias: string;
  province: Province;
  notes: string;
  base_version: number;
  sync_status: 'pending' | 'synced' | 'conflict' | 'rejected';
  sync_note?: string;
  server_conflict_json?: string | null;
  updated_at_local: string;
  synced_at?: string | null;
}

export interface LocalVacancyRecord {
  client_uuid: string;
  partner_name: string;
  partner_type: 'INDUSTRY' | 'UMKM' | 'INCUBATOR';
  province: Province;
  sector: string;
  program_id: string | null;
  skkni_skill: string;
  role_title: string;
  opportunity_type: 'KERJA' | 'MAGANG' | 'INKUBASI';
  slots: number;
  verified_ref: string;
  contact_info?: string;
  address?: string;
  is_anonymous_forecast: number;
  verification_status?: 'PENDING_VERIFICATION' | 'VERIFIED' | 'REJECTED';
  vacancy_status?: 'OPEN' | 'FILLED' | 'WITHDRAWN';
  sync_status: 'pending' | 'synced' | 'rejected';
  updated_at_local: string;
  synced_at?: string | null;
}

export interface ServerVacancyItem {
  client_uuid: string;
  partner_name: string;
  partner_type: 'INDUSTRY' | 'UMKM' | 'INCUBATOR';
  province: string;
  sector: string;
  program_id: string | null;
  skkni_skill: string;
  role_title: string;
  opportunity_type: 'KERJA' | 'MAGANG' | 'INKUBASI';
  slots: number;
  verified_ref: string;
  contact_info?: string;
  address?: string;
  is_anonymous_forecast: number;
  verification_status: 'PENDING_VERIFICATION' | 'VERIFIED' | 'REJECTED';
  verified_by?: string | null;
  verified_at?: string | null;
  submitted_by?: string;
  vacancy_status?: 'OPEN' | 'FILLED' | 'WITHDRAWN';
  closed_at?: string | null;
  closed_by?: string | null;
  closed_reason?: string | null;
  synced_at_server?: string;
}

export const STATUS_OPTIONS: Array<{
  value: StatusPrimary;
  label: string;
  desc: string;
  badge?: string;
  employed: boolean;
  entrep: boolean;
}> = [
  {
    value: 'S1_BEKERJA_FORMAL',
    label: 'Bekerja Formal (Perusahaan / Instansi)',
    desc: 'Ada perjanjian kerja / slip gaji / terdaftar BPJS TK',
    employed: true,
    entrep: false,
  },
  {
    value: 'S2_BEKERJA_INFORMAL',
    label: 'Bekerja Informal / UMKM / Lepas',
    desc: 'Kerja ≥15 jam/mgg di UMKM, usaha keluarga berbayar, atau freelance',
    employed: true,
    entrep: false,
  },
  {
    value: 'S3_WIRAUSAHA',
    label: 'Wirausaha Aktif',
    desc: 'Menjalankan usaha sendiri/kelompok dengan transaksi nyata 30 hari terakhir',
    employed: true,
    entrep: true,
  },
  {
    value: 'S4_BEKERJA_DAN_WIRAUSAHA',
    label: 'Bekerja Sekaligus Wirausaha',
    desc: 'Memiliki pekerjaan sekaligus mengelola usaha mandiri',
    badge: 'Dihitung 1× (Anti Hitung Ganda)',
    employed: true,
    entrep: true,
  },
  {
    value: 'S5_KERJA_SAMBIL_STUDI',
    label: 'Kerja Sambil Melanjutkan Studi',
    desc: 'Kuliah/kursus lanjutan sambil bekerja ≥15 jam/mgg',
    employed: true,
    entrep: false,
  },
  {
    value: 'S6_STUDI_LANJUT',
    label: 'Studi Lanjut Penuh Waktu',
    desc: 'Melanjutkan kuliah D1–D4/S1 tanpa bekerja (bukan pengangguran)',
    employed: false,
    entrep: false,
  },
  {
    value: 'S7_MENCARI_KERJA',
    label: 'Mencari Kerja / Belum Bekerja',
    desc: 'Belum bekerja, tidak sedang berusaha, dan tidak studi penuh waktu',
    employed: false,
    entrep: false,
  },
];

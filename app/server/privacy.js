import crypto from 'node:crypto';

export const SMALL_SAMPLE_THRESHOLD = 30;
export const K_ANONYMITY_THRESHOLD = 5;

const COHORT_HMAC_SECRET = process.env.VOKASILINK_HMAC_SECRET || 'vokasilink-pilot-salt-2026-uupdp';

/**
 * Generate one-way pseudonymized Cohort ID so raw NIK/NISN/NIM never enters central analytics.
 */
export function pseudonymizeCohortId(rawIdentifier, gradYear, institutionId) {
  if (typeof rawIdentifier === 'string' && rawIdentifier.startsWith('VLK-')) {
    return rawIdentifier;
  }
  const normalized = `${String(rawIdentifier || crypto.randomUUID()).trim().toUpperCase()}|${gradYear}|${institutionId}`;
  const hash = crypto
    .createHmac('sha256', COHORT_HMAC_SECRET)
    .update(normalized)
    .digest('hex')
    .slice(0, 12)
    .toUpperCase();
  return `VLK-${gradYear}-${hash}`;
}

/**
 * Protect minor student data (<18 years / SMK) per UU PDP No. 27/2022.
 */
export function applyMinorPrivacyGuard(record, institutionLevel = 'SMK') {
  const isMinor =
    record.age_band === 'under_18' ||
    (institutionLevel === 'SMK' && (!record.age_band || record.age_band === 'under_18'));

  const clean = { ...record };
  // Never store raw phone/NIK/full personal address in central analytics
  delete clean.raw_nik;
  delete clean.raw_phone;
  delete clean.raw_name;

  if (isMinor) {
    clean.is_minor_masked = 1;
    clean.age_band = 'under_18';
    clean.respondent_alias = 'Lulusan SMK [Identitas Anak Disamarkan — UU PDP]';
  } else {
    clean.is_minor_masked = 0;
    clean.age_band = clean.age_band || '18_21';
    clean.respondent_alias =
      clean.respondent_alias && !clean.respondent_alias.includes('@')
        ? String(clean.respondent_alias).slice(0, 40)
        : `Alumni ${clean.grad_year || 2026}`;
  }
  return clean;
}

/**
 * Wilson score 95% confidence interval for proportions (Soal 8c statistical safeguard).
 */
export function wilsonCI(successes, n) {
  if (!n || n <= 0) return { lower: null, upper: null };
  const z = 1.96;
  const p = successes / n;
  const denom = 1 + (z * z) / n;
  const center = (p + (z * z) / (2 * n)) / denom;
  const margin = (z * Math.sqrt((p * (1 - p) + (z * z) / (4 * n)) / n)) / denom;
  return {
    lower: Math.max(0, Math.round((center - margin) * 1000) / 10),
    upper: Math.min(100, Math.round((center + margin) * 1000) / 10),
  };
}

/**
 * Evaluate whether a program's statistics can be ranked publicly or must be suppressed (n < 30).
 */
export function evaluateSampleGuard(sampleCount, responseRatePct) {
  const suppressed = sampleCount < SMALL_SAMPLE_THRESHOLD || responseRatePct < 50;
  return {
    sample_count: sampleCount,
    ranking_suppressed: suppressed,
    guard_reason: suppressed
      ? sampleCount < SMALL_SAMPLE_THRESHOLD
        ? `Sampel terbatas (n = ${sampleCount} < ${SMALL_SAMPLE_THRESHOLD}) — peringkat disembunyikan untuk mencegah kesimpulan menyesatkan.`
        : `Respons tracer (${responseRatePct}%) masih di bawah ambang 50% — peringkat ditahan sementara.`
      : null,
  };
}

/**
 * Mutually exclusive status helper (Soal 1d — prevents double counting worker-entrepreneurs).
 */
export const STATUS_DEFINITIONS = {
  S1_BEKERJA_FORMAL: { label: 'Bekerja Formal', employedOrEntrep: true, worker: true, entrep: false, excludeFromJobSeekerDenom: false },
  S2_BEKERJA_INFORMAL: { label: 'Bekerja Informal / UMKM', employedOrEntrep: true, worker: true, entrep: false, excludeFromJobSeekerDenom: false },
  S3_WIRAUSAHA: { label: 'Wirausaha Aktif', employedOrEntrep: true, worker: false, entrep: true, excludeFromJobSeekerDenom: false },
  S4_BEKERJA_DAN_WIRAUSAHA: { label: 'Bekerja & Wirausaha (Dihitung 1×)', employedOrEntrep: true, worker: true, entrep: true, excludeFromJobSeekerDenom: false },
  S5_KERJA_SAMBIL_STUDI: { label: 'Kerja Sambil Studi', employedOrEntrep: true, worker: true, entrep: false, excludeFromJobSeekerDenom: false },
  S6_STUDI_LANJUT: { label: 'Studi Lanjut Penuh Waktu', employedOrEntrep: false, worker: false, entrep: false, excludeFromJobSeekerDenom: true },
  S7_MENCARI_KERJA: { label: 'Mencari Kerja / Belum Bekerja', employedOrEntrep: false, worker: false, entrep: false, excludeFromJobSeekerDenom: false },
};

# Deskripsi Perancangan Perangkat Lunak (DPPL)
## *Software Design Document* (SDD — Standar IEEE 1016)
### Platform Ekosistem Pendidikan Vokasi — **VokasiLink Indonesia** (Varian G)

**Acuan Standar & Dokumen Induk:**
1. **IEEE Std 1016™-2009** — *IEEE Standard for Information Technology — Systems Design — Software Design Descriptions (SDD)*.
2. **Dokumen Induk IPMP:** *Integrated Project Management Plan* VokasiLink Indonesia (`VLK-IPMP-2026-VG`, Acuan Jack T. Marchewka 5th ed. & PMBOK 5th ed.).
3. **Regulasi & Taksonomi:** UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), SKKNI/KKNI, dan KBJI (Klasifikasi Baku Jabatan Indonesia).

---

## Kontrol Dokumen (*Document Control*)

| Atribut | Keterangan |
| :--- | :--- |
| **Kode Dokumen** | `VLK-DPPL-SDD-2026-VG` |
| **Versi / Status** | **Versi 1.0 — Final Design Baseline (Sinkron dengan Prototipe `app/`)** |
| **Tanggal** | 15 Desember 2026 |
| **Penyusun** | Solution Architect / Tech Lead, Frontend & Backend Engineer, Data & Privacy Specialist |
| **Keterkaitan PLC/SDLC** | Artefak Fase 2 (*Design — WBS 1.3*) & Baseline Teknis Fase 3 (*Iterasi 1–3*) |

---

# Bab 1 — Pendahuluan

## 1.1 Tujuan Dokumen
Dokumen **Deskripsi Perancangan Perangkat Lunak (DPPL / SDD)** ini menjabarkan rancangan teknis rinci dari platform **VokasiLink Indonesia** sebagai turunan operasional dari *Scope Statement*, *Architecture Decision Records* (ADR-01 s.d. ADR-04), dan *Requirements Traceability Matrix* (RTM) pada IPMP (`Soal 5`). Dokumen ini menjadi acuan tunggal bagi tim pengembang (*Frontend PWA*, *Backend API*, *Data/Privacy*), QA, auditor keamanan (*Pentest*), dan pengelola operasional pasca-serah terima.

## 1.2 Ruang Lingkup Sistem
VokasiLink Indonesia dibangun dengan pendekatan **Alternatif 3 (Kustomisasi Open-Source)** untuk melayani pilot **6 SMK dan 3 Kampus Vokasi** di **Jawa Timur, Sulawesi Selatan, dan Nusa Tenggara Timur (NTT)** dengan dukungan penuh **mode *offline-first* di wilayah 3T**:
- **Katalog Program & Prospek Kerja Publik:** Transparan, non-jargon, dilindungi *Embargo Verifikasi 14 Hari* dan *Small-Sample Guard* (`n < 30` atau respons `< 50%`).
- ***Tracer Study* Longitudinal Offline-First (3, 6, 12, 24 bulan):** Aplikasi PWA Android berbasis IndexedDB (`Dexie.js`) + *Persistent Storage*, klasifikasi status eksklusif (`S1–S7`, anti hitung ganda), dan *Dual-Mode Sync* (REST API Idempoten + *Sneakernet Relay* CSV/JSON).
- **Portal Mitra Industri & Input UMKM 60 Detik:** Pencatatan lowongan kerja/magang/inkubasi dengan mekanisme verifikasi (`PENDING_VERIFICATION → VERIFIED/REJECTED`) serta pemetaan kompetensi SKKNI/KBJI.
- **Dashboard Analitik MOV & Kesenjangan Kompetensi:** Dilengkapi *k-anonymity* (`≥5` perusahaan/sel), rasio pendapatan terhadap UMR regional, serta disagregasi SMK vs Vokasi Tinggi.
- **Simulator Alokasi Insentif (*Human-in-the-Loop*):** *Decision Support System* (DSS) transparan yang **secara sistemik melarang persetujuan anggaran otomatis** tanpa otentikasi dan catatan justifikasi tertulis Pejabat Berwenang (KPA).

## 1.3 Daftar Istilah & Akronim
| Istilah | Definisi |
| :--- | :--- |
| **PWA** | *Progressive Web App* — aplikasi web yang dapat diinstal di HP Android dan bekerja penuh saat *offline* (Mode Pesawat) melalui *Service Worker* & *IndexedDB*. |
| **Cohort ID** | Identitas pseudonim satu arah berbasis `HMAC-SHA256` (`VLK-<Tahun>-<12Hex>`) untuk melacak lulusan longitudinal tanpa menyimpan NIK/NISN mentah di database analitik. |
| **Small-Sample Guard** | Aturan otomatis yang menyembunyikan persentase dan melarang pemeringkatan program bila responden `n < 30` atau tingkat respons `< 50%`. |
| **Human-in-the-Loop** | Mekanisme penguncian (*hard-coded gate*) pada modul insentif agar penetapan anggaran hanya dapat dilakukan oleh Pejabat Pusat (`GOV_CENTRAL`) dengan NIP & catatan tertulis. |
| **Sneakernet Relay** | Mekanisme transfer data luring menggunakan ekspor/impor berkas `.csv` atau `.vokasilink.json` saat perangkat lapangan di wilayah 3T tidak memiliki sinyal internet sama sekali. |

---

# Bab 2 — Perancangan Arsitektur Sistem (*Architectural Design*)

## 2.1 Ringkasan Keputusan Arsitektur (ADR-01 s.d. ADR-04)
| ID ADR | Keputusan Arsitektur | Implementasi Nyata pada `app/` |
| :---: | :--- | :--- |
| **ADR-01** | **Hybrid Terpusat–Federatif (*Hub-and-Spoke* Terpseudonim)** | Data PII mentah (NIK, telepon, nama lengkap) dihapus sebelum masuk analitik pusat (`privacy.js`). Identitas direpresentasikan dengan `cohort_id` berbasis `HMAC-SHA256` dan tabel *roster* terpisah per institusi. |
| **ADR-02** | **Dual-Mode Integration (REST API Idempoten + Batch CSV/JSON)** | Mesin ingesti tunggal `ingestSyncBatch()` (`routes/sync.js`) melayani baik `POST /api/sync/push` maupun `POST /api/transfer/import-csv` & `import-json` (`routes/transfer.js`). |
| **ADR-03** | ***Offline-First* PWA Android + IndexedDB (`Dexie.js`)** | Frontend React + Vite PWA (`workbox`) dengan 6 *object stores* lokal di `localDb.ts` (`VokasiLinkOfflineDB_v1`), *Outbox Queue*, dan `FALLBACK_INSTITUTIONS` tertanam. |
| **ADR-04** | **Akses Berlapis Berbasis Peran (RBAC + Privacy Guard)** | Token sesi bertanda tangan `HMAC-SHA256` berlaku 90 hari untuk provisioning 3T (`auth.js`), 5 peran operasional + anti *brute-force* (lockout 5× salah PIN / 15 menit) + *Device Revocation*. |

## 2.2 Arsitektur Lapisan (*Layered Architecture*) & *Deployment View*

```mermaid
flowchart TB
    subgraph FieldDevice["Node 1: Perangkat Klien Lapangan & Publik (Android Chrome / Desktop Browser)"]
        PWA["React 19 + TypeScript + Vite PWA\n(Workbox Service Worker — App Shell Cache)"]
        IDB[("IndexedDB (Dexie.js)\nVokasiLinkOfflineDB_v1\n- institutions, programs\n- tracerOutbox, vacancyOutbox\n- deviceMeta, roster")]
        PWA <--> IDB
    end

    subgraph Transport["Jalur Komunikasi Dual-Mode"]
        HTTPS["Mode A / LAN: HTTPS / HTTP REST API\nBearer HMAC-SHA256 Token (90 Hari)"]
        Relay["Mode B (3T Ekstrem): Sneakernet File Relay\nEkspor/Impor .csv & .vokasilink.json"]
    end

    subgraph AppServer["Node 2: Server Aplikasi Konsorsium (Node.js + Express 5)"]
        MW["Middleware Layer\nCORS + JSON Parser (5 MB) + createAttachAuth()"]
        AuthMod["Auth & RBAC Engine (auth.js)\nAnti Brute-Force + Device Revocation"]
        PrivMod["Privacy & Safeguard Engine (privacy.js)\nHMAC Cohort ID + Minor Masking\n+ Small-Sample Guard + Wilson 95% CI"]
        Routes["Domain Routers (routes/*.js)\ncatalog | sync | transfer | vacancies | dashboard | incentives"]
        MW --> AuthMod --> Routes
        Routes <--> PrivMod
    end

    subgraph Storage["Node 3: Penyimpanan Relasional Portabel"]
        SQL[("SQLite (node:sqlite WAL Mode — Pilot/Demo)\nMigrasi 100% SQL Standar ke PostgreSQL (Produksi)\n7 Tabel Inti + Foreign Keys ON")]
    end

    PWA <-->|"Online / Sinyal Intermiten"| HTTPS <--> MW
    PWA -.->|"Offline Total (Mode Pesawat)"| Relay -.-> Routes
    Routes <--> SQL
```

---

# Bab 3 — Perancangan Data (*Data Design*)

## 3.1 *Entity-Relationship Diagram* (ERD — Server Relasional)

Skema basis data pada `app/server/db.js` dirancang dengan `PRAGMA foreign_keys = ON` dan `WAL mode` agar kompatibel penuh untuk migrasi ke PostgreSQL tanpa perubahan logika domain:

```mermaid
erDiagram
    INSTITUTIONS ||--o{ PROGRAMS : "menyelenggarakan"
    INSTITUTIONS ||--o{ COHORT_ROSTER : "memiliki_roster"
    INSTITUTIONS ||--o{ TRACER_RECORDS : "melaporkan"
    PROGRAMS ||--o{ COHORT_ROSTER : "terdaftar_pada"
    PROGRAMS ||--o{ TRACER_RECORDS : "diukur_melalui"
    PROGRAMS ||--o{ PARTNER_VACANCIES : "terkait_dengan"

    INSTITUTIONS {
        TEXT id PK
        TEXT name
        TEXT level "SMK | VOKASI_TINGGI"
        TEXT province "Jatim | Sulsel | NTT"
        TEXT district
        TEXT connectivity_tier "good | intermittent | offline_3t"
        INTEGER umr_idr
        INTEGER cohort_size
        INTEGER is_pilot
    }

    PROGRAMS {
        TEXT id PK
        TEXT institution_id FK
        TEXT name
        TEXT sector "5 Sektor Prioritas"
        TEXT degree_level
        TEXT skkni_code
        TEXT kbji_code
        INTEGER tuition_per_year_idr
        INTEGER capacity
        INTEGER cohort_target
        INTEGER active_partners_count
        INTEGER validated
        TEXT embargo_status "PUBLISHED | EMBARGO_14_DAYS"
        TEXT embargo_until
        TEXT embargo_note
        TEXT summary_plain
    }

    COHORT_ROSTER {
        TEXT cohort_hash PK
        TEXT nisn_demo_code
        TEXT institution_id FK
        TEXT program_id FK
        INTEGER grad_year
        TEXT student_masked_label
    }

    TRACER_RECORDS {
        TEXT client_uuid PK
        TEXT cohort_id "HMAC-SHA256 Pseudonim"
        TEXT institution_id FK
        TEXT program_id FK
        INTEGER grad_year
        INTEGER wave_months "3 | 6 | 12 | 24"
        TEXT status_primary "S1..S7 Eksklusif"
        INTEGER competency_match "0 | 1"
        REAL months_to_first_job
        INTEGER monthly_income_idr
        INTEGER has_new_business "0 | 1"
        INTEGER business_survived_12m
        TEXT age_band "under_18 | 18_21 | 22_plus"
        INTEGER is_minor_masked "0 | 1"
        TEXT respondent_alias
        TEXT province
        TEXT device_id
        TEXT sync_source "api | csv_relay | json_relay | seed"
        TEXT submitted_by
        INTEGER version
        TEXT updated_at_local
        TEXT synced_at_server
    }

    PARTNER_VACANCIES {
        TEXT client_uuid PK
        TEXT partner_name
        TEXT partner_type "INDUSTRY | UMKM | INCUBATOR"
        TEXT province
        TEXT sector
        TEXT program_id FK
        TEXT skkni_skill
        TEXT role_title
        TEXT opportunity_type "KERJA | MAGANG | INKUBASI"
        INTEGER slots
        TEXT verified_ref
        INTEGER is_anonymous_forecast
        TEXT verification_status "PENDING_VERIFICATION | VERIFIED | REJECTED"
        TEXT verified_by
        TEXT verified_at
        TEXT vacancy_status "OPEN | FILLED | WITHDRAWN"
        TEXT closed_at
        TEXT closed_reason
        TEXT contact_info "WA / Telepon / Email PIC"
        TEXT address "Alamat Usaha / Lokasi Kerja"
        TEXT sync_source
        INTEGER version
    }

    SYNC_LOGS {
        INTEGER id PK
        TEXT synced_at
        TEXT device_id
        TEXT province
        TEXT sync_source
        INTEGER total_received
        INTEGER inserted_count
        INTEGER updated_count
        INTEGER duplicate_skipped
        INTEGER conflict_count
        TEXT status
    }

    INCENTIVE_PROPOSALS {
        TEXT id PK
        TEXT title
        TEXT province
        TEXT sector
        TEXT target_institutions
        TEXT intervention_type
        INTEGER estimated_budget_idr
        REAL gap_score
        REAL equity_3t_bonus
        REAL composite_score
        TEXT evidence_summary
        TEXT status "DRAFT_SIMULATION | APPROVED_BY_OFFICIAL | REJECTED_BY_OFFICIAL"
        TEXT official_name
        TEXT official_nip
        TEXT official_decision_note
        TEXT decided_at
    }
```

## 3.2 Kamus Data Ringkas & Indeks Basis Data Server
| Tabel | Kunci Utama & Indeks | Aturan Integritas & Kepatuhan |
| :--- | :--- | :--- |
| **`institutions`** | `PK(id)` | `CHECK(level IN ('SMK','VOKASI_TINGGI'))`, `CHECK(province IN ('Jawa Timur','Sulawesi Selatan','Nusa Tenggara Timur'))`, `CHECK(connectivity_tier IN ('good','intermittent','offline_3t'))`. |
| **`programs`** | `PK(id)`, `FK(institution_id)` | Memetakan program ke `skkni_code` & `kbji_code` serta menyimpan `embargo_status` (`PUBLISHED` / `EMBARGO_14_DAYS`), `embargo_until`, dan `embargo_note` untuk jendela verifikasi 14 hari. |
| **`cohort_roster`** | `PK(cohort_hash)`, `FK(institution_id, program_id)` | Validasi anti-entri fiktif saat operator sekolah menginput *tracer* secara *online* maupun *offline*. |
| **`tracer_records`** | `PK(client_uuid)`, `FK(institution_id, program_id)`, `IDX(program_id)`, `IDX(province)` | `client_uuid` menjamin **idempotensi** (0 duplikat); `wave_months IN (3,6,12,24)`; `is_minor_masked = 1` otomatis bagi `under_18`/SMK; `version` mendukung deteksi konflik sinkronisasi. |
| **`partner_vacancies`** | `PK(client_uuid)`, `FK(program_id)` | Lowongan UMKM baru berstatus `PENDING_VERIFICATION` hingga diverifikasi sekolah/Pemda (`VERIFIED`/`REJECTED`, Risiko `R08`). Menyimpan `contact_info` & `address` agar Operator SMK/Kampus dapat menghubungi mitra, serta `vacancy_status` (`OPEN`/`FILLED`/`WITHDRAWN`) sehingga lowongan terisi/ditarik otomatis keluar dari kuota kebutuhan aktif. |
| **`sync_logs`** | `PK(id AUTOINCREMENT)` | Audit trail setiap batch sinkronisasi (API, CSV, JSON): jumlah masuk, update, duplikat dilewati, dan konflik. |
| **`incentive_proposals`** | `PK(id)` | Status awal `DRAFT_SIMULATION`; perubahan ke `APPROVED_BY_OFFICIAL`/`REJECTED_BY_OFFICIAL` wajib mengisi `official_name`, `official_nip`, `official_decision_note`, dan `decided_at`. |

## 3.3 Skema Penyimpanan Lokal Klien (*IndexedDB — Dexie.js*)
Basis data lokal `VokasiLinkOfflineDB_v1` (versi skema `2` di `app/client/src/db/localDb.ts`) menyimpan 6 *object stores* permanen di HP Android:

| Object Store | Indeks Dexie | Fungsi dalam Mode *Offline-First* (3T) |
| :--- | :--- | :--- |
| `institutions` | `id, province, level` | Cache profil 9 institusi pilot (dilengkapi `FALLBACK_INSTITUTIONS` tertanam bila belum sempat *bootstrap*). |
| `programs` | `id, institution_id, province, sector` | Cache katalog program & metrik prospek kerja agar tetap bisa dibuka saat Mode Pesawat. |
| `tracerOutbox` | `client_uuid, sync_status, institution_id, program_id, updated_at_local` | Antrean lokal (*Outbox*) penyimpanan hasil *tracer* luring (`pending` → `synced` / `conflict`). |
| `vacancyOutbox` | `client_uuid, sync_status, province, updated_at_local` | Antrean lokal input lowongan/magang UMKM 60 detik saat tidak ada sinyal. |
| `deviceMeta` | `key` | Menyimpan `device_id`, `default_province`, `last_sync_at`, dan `auth_session` (token 90 hari + hash PIN lokal). |
| `roster` | `cohort_hash, institution_id, nisn_demo_code` | Cache daftar *roster* lulusan milik sekolah operator untuk validasi *offline* tanpa koneksi server. |

---

# Bab 4 — Perancangan Komponen & Modul (*Component Design*)

## 4.1 Dekomposisi Modul Backend (`app/server/`)
| Modul / Berkas | Tanggung Jawab Utama | Ketergantungan |
| :--- | :--- | :--- |
| `index.js` | *Entry point* Express, konfigurasi CORS, JSON limit 5 MB, registrasi middleware autentikasi, pemasangan 6 router API, dan *static serving* build PWA (`client/dist`). | `db.js`, `auth.js`, `routes/*` |
| `db.js` | Inisialisasi SQLite (`node:sqlite`), aktivasi WAL & Foreign Keys, migrasi aman (`runSafeMigrations`), serta *deterministic seeding* 9 institusi pilot, program, kohort, dan usulan insentif. | `privacy.js` |
| `auth.js` | Otentikasi PIN, penandatanganan & verifikasi token `HMAC-SHA256` (TTL 90 hari), middleware `requireRoles()`, proteksi *anti brute-force* (lockout 5× gagal selama 15 menit), dan *Device Revocation*. | `crypto`, `express` |
| `privacy.js` | Mesin kepatuhan UU PDP & kualitas statistik: `pseudonymizeCohortId()`, `applyMinorPrivacyGuard()`, `wilsonCI()`, `evaluateSampleGuard()`, dan definisi status eksklusif `STATUS_DEFINITIONS` (`S1–S7`). | `crypto` |
| `routes/catalog.js` | Agregasi metrik katalog program (`computeProgramCatalog`), penghitungan median, penerapan *Small-Sample Guard* (`n < 30`), dan penyediaan payload `/api/bootstrap` untuk *field provisioning*. | `privacy.js` |
| `routes/sync.js` | Mesin ingesti idempoten inti `ingestSyncBatch()`: validasi RBAC, validasi *roster* institusi, deteksi duplikat berbasis `client_uuid`, deteksi konflik versi (`version`), dan pencatatan `sync_logs`. | `auth.js`, `privacy.js` |
| `routes/transfer.js` | Parser & generator CSV RFC-4180 (`recordsToCsv`, `parseCsvText`), impor *Sneakernet Relay* (CSV & JSON bundle), serta ekspor portabilitas data terbuka (`vokasilink-open-1.0`, Soal 8e). | `auth.js`, `routes/sync.js` |
| `routes/vacancies.js` | Daftar lowongan mitra (memprioritaskan status `PENDING_VERIFICATION`) dan alur persetujuan/penolakan lowongan UMKM oleh operator sekolah/Pemda. | `auth.js` |
| `routes/dashboard.js` | Agregasi KPI MOV nasional & per provinsi (Jatim, Sulsel, NTT), distribusi status `S1–S7`, analitik kesenjangan kompetensi dengan *k-anonymity* (`≥5` perusahaan/sel), dan informasi alamat LAN server. | `privacy.js`, `routes/catalog.js` |
| `routes/incentives.js` | Daftar simulasi usulan insentif transparan (`Skor Kesenjangan 0–85 + Bonus 3T 0–15`) dan *Human-in-the-Loop Gate* yang menolak `auto_approve: true` serta mewajibkan peran `GOV_CENTRAL` + NIP + justifikasi ≥10 karakter. | `auth.js` |

## 4.2 Dekomposisi Modul Frontend PWA (`app/client/src/`)
| Modul / Komponen | Tanggung Jawab Utama |
| :--- | :--- |
| `App.tsx` | Kerangka navigasi berbasis peran RBAC, manajemen sesi autentikasi (online & offline unlock), dan orkestrasi sinkronisasi otomatis saat jaringan pulih. |
| `db/localDb.ts` | Definisi skema `Dexie.js`, identitas perangkat (`ensureDeviceIdentity`), hash PIN lokal *offline* (`hashLocalPin`), pencarian *roster* luring, dan pratinjau pseudonim lokal. |
| `services/syncService.ts` | Klien REST API untuk *bootstrap*, *push* antrean `tracerOutbox` & `vacancyOutbox`, *pull* pembaruan server, serta penanganan status `synced`/`conflict`/`rejected`. |
| `services/portableBundle.ts` | Generator & pembaca file `.csv` dan `.vokasilink.json` di sisi browser untuk jalur cadangan *Sneakernet Relay* 3T. |
| `components/LoginGate.tsx` | Gerbang login peran & PIN (mendukung login *online* dengan penerbitan token 90 hari serta *offline unlock* saat Mode Pesawat). |
| `components/NetworkStatusBar.tsx` | Indikator status konektivitas (*Online / Offline 3T*), status *Persistent Storage*, dan jumlah antrean *Outbox* yang belum tersinkron. |
| `components/ProgramCatalog.tsx` | Katalog program ramah calon siswa/orang tua dengan filter provinsi/sektor/jenjang, perbandingan prospek & biaya, serta peringatan visual *Small-Sample Guard*. |
| `components/TracerForm.tsx` | Formulir *Tracer Study* ≤3 menit (gelombang 3/6/12/24 bln), pilihan 7 status eksklusif (`S1–S7`), validasi *roster* luring, dan penandaan otomatis data anak (`under_18`). |
| `components/PartnerForm.tsx` | Formulir input lowongan/magang UMKM 60 detik (`vacancyOutbox` offline) sekaligus daftar **Kelola Lowongan Saya** untuk menandai lowongan **Sudah Terisi (`FILLED`)**, **Tarik Lowongan (`WITHDRAWN`)**, atau **Buka Kembali (`OPEN`)**. |
| `components/IndustryDemandPanel.tsx` | Portal khusus Sekolah/Kampus (`INSTITUTION_OPERATOR`) & Pemda/Pusat: peta **Kebutuhan Industri & Kompetensi SKKNI** (*k-anonymity*), daftar lowongan aktif (`OPEN`), antrean **Verifikasi UMKM Lokal**, serta kontrol **Embargo Verifikasi 14 Hari**. |
| `components/SyncCenter.tsx` | Pusat kendali sinkronisasi: tombol *Sync Now*, ekspor/impor file CSV & JSON *Sneakernet Relay*, dan antarmuka resolusi konflik versi. |
| `components/ServerDashboard.tsx` | Dashboard eksekutif: KPI MOV live, pemecahan 3 provinsi, verifikasi lowongan UMKM, audit *failed logins/device revocation*, dan panel persetujuan insentif *Human-in-the-Loop*. |

## 4.3 Algoritma Kritis & *Policy Guardrails*
1. **Pseudonimisasi Cohort ID (`privacy.js`):**
   - Input `rawIdentifier | gradYear | institutionId` di-hash satu arah dengan `HMAC-SHA256(COHORT_HMAC_SECRET)` → diambil 12 karakter heksadesimal huruf kapital → format `VLK-<gradYear>-<12HEX>`.
   - Seluruh atribut PII mentah (`raw_nik`, `raw_phone`, `raw_name`) dihapus sebelum penulisan ke SQLite/PostgreSQL.
2. **Perlindungan Data Anak (<18 Tahun — UU PDP):**
   - Jika `age_band === 'under_18'` atau institusi berjenjang `SMK` tanpa `age_band` dewasa, sistem menetapkan `is_minor_masked = 1` dan menimpa `respondent_alias` menjadi `'Lulusan SMK [Identitas Anak Disamarkan — UU PDP]'`.
3. ***Small-Sample Guard* & *Wilson 95% CI* (`privacy.js` & `catalog.js`):**
   - Jika `n < 30` atau `response_rate_pct < 50%`, maka `ranking_suppressed = true` dan seluruh metrik angka tunggal (`employed_or_entrep_pct`, `competency_match_pct`, `median_income_idr`, dll.) dikembalikan sebagai `null` pada respons API katalog publik.
   - Jika `n ≥ 30`, sistem menghitung interval kepercayaan 95% (*Wilson Score*, $z = 1{,}96$) untuk menghindari interpretasi titik tunggal yang semu.

---

# Bab 5 — Perancangan Antarmuka & Kontrak REST API (*Interface Design*)

## 5.1 Spesifikasi Endpoint REST API

| Grup | Method & Endpoint | Akses RBAC | Fungsi & Respons Kunci |
| :--- | :--- | :--- | :--- |
| **Auth** | `GET /api/auth/demo-accounts` | Publik | Daftar akun uji peran (tanpa PIN), masa berlaku token (`90` hari), dan batas percobaan (`5×`). |
| **Auth** | `POST /api/auth/login` | Publik | Autentikasi `{username, pin, device_id}` → mengembalikan token `HMAC-SHA256` (90 hari), profil `user`, dan `roster` institusi. `429` bila terkena *anti brute-force lockout*. |
| **Auth** | `GET /api/auth/me` | Authenticated | Memverifikasi token aktif (`Authorization: Bearer <token>`). |
| **Auth** | `POST /api/auth/revoke-device` | `GOV_CENTRAL` | Mencabut akses perangkat lapangan (`device_id`) jika HP hilang/dicuri di wilayah 3T. |
| **Auth** | `GET /api/auth/audit-failed-logins` | `GOV_CENTRAL`, `GOV_REGIONAL` | Log percobaan PIN gagal & daftar perangkat yang dicabut. |
| **Katalog** | `GET /api/institutions` | Publik | Daftar 9 institusi pilot lengkap dengan UMR, tier konektivitas, dan ukuran kohort. |
| **Katalog** | `GET /api/catalog` | Publik / Auth | Katalog program (query `?province=&sector=&level=`) lengkap dengan *Small-Sample Guard*, Wilson 95% CI, serta penahanan metrik publik saat **Embargo 14 Hari** (pratinjau privat tetap aktif bagi sekolah pemilik & pejabat). |
| **Katalog** | `POST /api/programs/:id/embargo` | `INSTITUTION_OPERATOR` *(milik sendiri)*, `GOV_REGIONAL`, `GOV_CENTRAL` | Mengaktifkan (`EMBARGO_14_DAYS`, otomatis +14 hari) atau mengesahkan (`PUBLISHED`) jendela verifikasi 14 hari program (Soal 3d). Lintas sekolah ditolak `403`. |
| **Katalog** | `GET /api/bootstrap` | Publik | Paket *provisioning* tunggal (institusi, katalog program, 40 lowongan terbaru) untuk di-cache ke IndexedDB HP Android sebelum masuk daerah 3T. |
| **Sync** | `GET /api/sync/health` | Publik | Pemeriksaan status server & waktu sinkronisasi (`engine: node:sqlite`). |
| **Sync** | `POST /api/sync/push` | `INSTITUTION_OPERATOR`, `PARTNER_UMKM`, `GOV_REGIONAL`, `GOV_CENTRAL` | Ingesti batch idempoten `{device_id, province, sync_source, tracer_records[], partner_vacancies[]}` → ringkasan `inserted`, `updated`, `duplicate_skipped`, `conflict_count`, `rejected`. |
| **Sync** | `GET /api/sync/pull` | Publik / Auth | Tarik pembaruan *tracer* & lowongan sejak stempel waktu `?since=<ISO8601>`. |
| **Sync** | `POST /api/sync/simulate-server-edit` | `INSTITUTION_OPERATOR`, `GOV_REGIONAL`, `GOV_CENTRAL` | Utilitas uji untuk mensimulasikan perubahan versi di server guna memverifikasi deteksi konflik. |
| **Transfer** | `POST /api/transfer/import-csv` | Operator / Mitra / Gov | Impor berkas CSV hasil ekspor *offline* HP Android (*Sneakernet Relay*) melalui mesin `ingestSyncBatch()`. |
| **Transfer** | `POST /api/transfer/import-json` | Operator / Mitra / Gov | Impor bundel `.vokasilink.json` berisi *tracer* & lowongan mitra luring. |
| **Transfer** | `GET /api/transfer/export` | Publik / Auth | Ekspor portabilitas data terbuka (`?format=csv` atau `?format=json`, skema `vokasilink-open-1.0`) untuk pencegahan *vendor lock-in* (Soal 8e). |
| **Mitra** | `GET /api/vacancies` | Publik / Auth | Daftar lowongan kerja/magang/inkubasi (urutan `PENDING_VERIFICATION` terlebih dahulu). |
| **Mitra** | `POST /api/vacancies/:uuid/verify` | `INSTITUTION_OPERATOR`, `GOV_REGIONAL`, `GOV_CENTRAL` | Memverifikasi (`VERIFIED`) atau menolak (`REJECTED`) lowongan UMKM beserta catatan audit. |
| **Mitra** | `POST /api/vacancies/:uuid/status` | `PARTNER_UMKM` *(milik sendiri)*, `INSTITUTION_OPERATOR`, `GOV_REGIONAL`, `GOV_CENTRAL` | Mengubah status siklus hidup lowongan (`OPEN` ↔ `FILLED` / `WITHDRAWN`) beserta alasan penutupan. Lowongan `FILLED`/`WITHDRAWN` otomatis keluar dari kuota aktif `demand_by_sector`; UMKM yang mencoba mengubah lowongan pihak lain ditolak `403`. |
| **Analitik** | `GET /api/dashboard/summary` | Publik / Auth | Ringkasan KPI MOV, agregat 3 provinsi, kesenjangan kompetensi ber-*k-anonymity* (`≥5` mitra/sel), serta 20 `sync_logs` terakhir. |
| **Insentif** | `GET /api/incentives` | Publik / Auth | Daftar simulasi usulan alokasi insentif beserta formula transparan & aturan tata kelola. |
| **Insentif** | `POST /api/incentives/:id/decide` | **`GOV_CENTRAL` (Eksklusif)** | Keputusan resmi `{action: APPROVE|REJECT, official_name, official_nip, official_decision_note}`. Mengembalikan `403` bila `auto_approve: true` atau peran bukan `GOV_CENTRAL`. |

## 5.2 Format Pertukaran Data *Sneakernet Relay* (CSV & JSON)
- **Header CSV Standar (16 Kolom — UTF-8 BOM):**
  `client_uuid,cohort_id,institution_id,program_id,grad_year,wave_months,status_primary,competency_match,months_to_first_job,monthly_income_idr,has_new_business,business_survived_12m,age_band,respondent_alias,notes,updated_at_local`
- **Struktur JSON Bundle (`.vokasilink.json`):**
  Memuat metadata `schema_version: "vokasilink-open-1.0"`, `device_id`, `province`, `exported_at`, `privacy_compliance`, array `tracer_records[]`, dan `partner_vacancies[]`.

---

# Bab 6 — Perancangan Perilaku (*Behavioral / Sequence Design*)

## 6.1 Sequence Diagram 1 — Pengisian *Tracer* Offline 3T & *Dual-Mode Idempotent Sync*

```mermaid
sequenceDiagram
    actor Op as Operator SMK (HP Android 3T)
    participant PWA as Android PWA (TracerForm)
    participant IDB as IndexedDB (Dexie Outbox)
    participant API as Sync Gateway (/api/sync/push)
    participant Priv as Privacy Engine (privacy.js)
    participant DB as SQLite / PostgreSQL

    Note over Op,IDB: Kondisi Mode Pesawat (Offline Total di Wilayah 3T)
    Op->>PWA: Input Tracer (NISN/Roster, Status S1-S7, Usia <18)
    PWA->>IDB: Validasi roster lokal + simpan ke tracerOutbox (client_uuid, status='pending')
    IDB-->>PWA: Tersimpan permanen (Persistent Storage)

    alt Jalur A: Perangkat Kembali Mendapat Sinyal
        Op->>PWA: Klik "Sinkronkan Sekarang" (atau auto-sync)
        PWA->>API: POST /api/sync/push (Bearer Token 90 hr + batch tracer_records)
        API->>API: Cek RBAC (INSTITUTION_OPERATOR) & Validasi Roster
        API->>Priv: pseudonymizeCohortId() + applyMinorPrivacyGuard()
        Priv-->>API: Cohort ID HMAC + Minor Masked (0 PII mentah)
        API->>DB: Cek client_uuid (Idempotency & Version Conflict Check)
        alt Record Baru
            API->>DB: INSERT tracer_records + INSERT sync_logs
            API-->>PWA: status: inserted
        else client_uuid & version Sama (Push Ulang)
            API-->>PWA: status: duplicate_skipped (0 duplikat)
        else Server Version Lebih Baru
            API-->>PWA: status: conflict (tampilkan di SyncCenter)
        end
        PWA->>IDB: Tandai status='synced' / 'conflict'
    else Jalur B: Offline Ekstrem (Sneakernet Relay)
        Op->>PWA: Ekspor .csv / .vokasilink.json ke memori HP
        Op->>API: Unggah file via /api/transfer/import-csv atau import-json di titik sinyal/kantor
        API->>DB: Proses lewat ingestSyncBatch() yang sama (sync_source='csv_relay')
    end
```

## 6.2 Sequence Diagram 2 — *Small-Sample Guard* Katalog Publik & *Human-in-the-Loop* Insentif

```mermaid
sequenceDiagram
    actor User as Calon Siswa / Orang Tua
    actor KPA as Pejabat Pusat (GOV_CENTRAL)
    participant Cat as Catalog Router (/api/catalog)
    participant Inc as Incentives Router (/api/incentives)
    participant Guard as Privacy & Policy Engine
    participant DB as SQLite / PostgreSQL

    User->>Cat: GET /api/catalog?province=Nusa Tenggara Timur
    Cat->>DB: Ambil programs + tracer_records
    Cat->>Guard: evaluateSampleGuard(n, responseRate) & wilsonCI()
    alt n < 30 atau respons < 50%
        Guard-->>Cat: ranking_suppressed = true (skor diset null)
        Cat-->>User: Tampilkan peringatan "Sampel Terbatas — Peringkat Disembunyikan"
    else n >= 30 dan respons >= 50%
        Guard-->>Cat: ranking_suppressed = false + Wilson 95% CI
        Cat-->>User: Tampilkan Kartu Prospek Kerja & Rasio UMR
    end

    KPA->>Inc: POST /api/incentives/:id/decide (Bearer GOV_CENTRAL, NIP, justifikasi)
    alt auto_approve == true ATAU peran != GOV_CENTRAL
        Inc-->>KPA: HTTP 403 DITOLAK OLEH GUARDRAIL TATA KELOLA
    else Validasi KPA + NIP + Justifikasi >= 10 karakter lolos
        Inc->>DB: UPDATE status = APPROVED_BY_OFFICIAL + simpan audit trail
        Inc-->>KPA: HTTP 200 OK (Keputusan tercatat permanen)
    end
```

---

# Bab 7 — Perancangan Antarmuka Pengguna & Matriks Akses (*UI & RBAC Design*)

## 7.1 Matriks Akses Layar per Peran (5 Peran Operasional)

| Menu / Layar UI (`client/src/components/`) | `PUBLIC_CANDIDATE` (Calon Siswa/Ortu) | `INSTITUTION_OPERATOR` (Operator SMK/Kampus) | `PARTNER_UMKM` (Mitra UMKM/Industri) | `GOV_REGIONAL` (Pemda 3 Provinsi) | `GOV_CENTRAL` (Pejabat Pusat / KPA) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **1. Gerbang Login (`LoginGate`)** | Akses Langsung | PIN + Token 90 hr | PIN + Token 90 hr | PIN + Token 90 hr | PIN + Token 90 hr |
| **2. Katalog Prospek (`ProgramCatalog`)** | **Baca & Bandingkan** | Baca | Baca | Baca | Baca |
| **3. Input Tracer Offline (`TracerForm`)** | — | **Tulis (Khusus Roster Sendiri)** | — | — | Tulis (Nasional) |
| **4. Input & Kelola Lowongan UMKM (`PartnerForm`)** | — | — | **Tulis (`PENDING`) + Tarik/Tandai Terisi (`FILLED`/`WITHDRAWN`)** | — | — |
| **5. Kebutuhan Industri, Verifikasi UMKM & Embargo 14 Hari (`IndustryDemandPanel`)** | — | **Lihat SKKNI/Kebutuhan + Verifikasi UMKM + Toggle Embargo Program Sendiri** | — | **Lihat Nasional/Wilayah + Verifikasi UMKM + Embargo** | **Akses Penuh Nasional + Verifikasi UMKM + Embargo** |
| **5. Pusat Sync & CSV (`SyncCenter`)** | — | **Sync API & Relay CSV/JSON** | Sync API & Relay | Sync API & Relay | Sync API & Relay + Ekspor Terbuka |
| **6. Dashboard MOV & Verifikasi UMKM (`ServerDashboard`)** | — | Verifikasi UMKM | — | **Pantau Wilayah + Verifikasi UMKM + Audit Login** | **Akses Penuh Nasional + Device Revocation** |
| **7. Pengesahan Insentif (`ServerDashboard`)** | — | Lihat Simulasi | — | Lihat Simulasi *(Ditolak `403` jika klik sahkan)* | **Kewenangan Tunggal (`APPROVE/REJECT` + NIP + Catatan)** |

## 7.2 Prinsip Desain Antarmuka (Hasil Pembelajaran LLC-1)
- **Ramah Orang Tua & Non-Jargon:** Katalog menyajikan kartu perbandingan visual (prospek kerja, estimasi biaya/tahun, waktu tunggu kerja, rasio UMR) tanpa istilah statistik rumit; peringkat otomatis disembunyikan untuk sampel kecil (`n < 30`).
- **Tahan Putus Sinyal (*Resilient Mobile UX*):** `NetworkStatusBar` selalu menampilkan status jaringan dan jumlah antrean *Outbox* di bagian atas layar; formulir *tracer* dirancang selesai dalam ≤3 menit pada layar HP Android kelas menengah ke bawah.

---

# Bab 8 — Matriks Keterlacakan Desain (*Design Traceability Matrix*)

| ID Kebutuhan (IPMP Soal 5) | Tujuan MOV | Komponen / Modul Implementasi | Tabel DB / Store Lokal | Pengujian Otomatis (`app/server/tests/sync_and_policy.test.js`) |
| :---: | :--- | :--- | :--- | :--- |
| **FR-01 / FR-02** | Mitra aktif ≥65%; Kebekerjaan ≥70% | `routes/catalog.js`, `ProgramCatalog.tsx`, `IndustryDemandPanel.tsx` | `programs`, `institutions` | Uji respons `/api/catalog`, *bootstrap* offline, & Test #14 (Embargo 14 Hari + Scope Lock `403`). |
| **FR-03** | Kohort longitudinal 3/6/12/24 bln | `privacy.js` (`pseudonymizeCohortId`) | `cohort_roster`, `tracer_records` | Uji transformasi NISN → `VLK-2026-*` tanpa PII mentah. |
| **FR-04 / FR-05** | Respons tracer ≥80%, sync ≥98% | `routes/sync.js`, `routes/transfer.js`, `localDb.ts`, `SyncCenter.tsx` | `tracerOutbox`, `tracer_records`, `sync_logs` | Uji idempotensi 2× push = 0 duplikat, deteksi konflik versi, & CSV/JSON *round-trip*. |
| **FR-06 / FR-07** | Mitra aktif ≥65%, kesesuaian ≥58% | `routes/vacancies.js`, `PartnerForm.tsx`, `IndustryDemandPanel.tsx` | `partner_vacancies`, `vacancyOutbox` | Test #9 (`PENDING` → `VERIFIED`), Test #12 (UMKM `FILLED`/`WITHDRAWN` + Ownership Lock `403`), Test #13 (SKKNI & kebutuhan industri SMK). |
| **FR-08 / FR-09** | Usaha bertahan 12 bln ≥48% | `routes/dashboard.js`, `ServerDashboard.tsx` | `tracer_records`, `partner_vacancies` | Uji agregasi *k-anonymity* (`≥5` mitra/sel) & status eksklusif `S4` (anti hitung ganda). |
| **FR-10** | Alokasi insentif akuntabel | `routes/incentives.js`, `ServerDashboard.tsx` | `incentive_proposals` | Uji penolakan `403` untuk `auto_approve: true` & peran non-`GOV_CENTRAL`; sukses dengan NIP + catatan. |
| **NFR-01** | Cegah peringkat sampel kecil | `privacy.js` (`evaluateSampleGuard`, `wilsonCI`) | `programs`, `tracer_records` | Uji otomatis `n < 30` → `ranking_suppressed: true` & metrik tunggal bernilai `null`. |
| **NFR-02** | Inklusi 3T (Mode Pesawat) | Vite PWA Workbox, `localDb.ts`, `portableBundle.ts` | 6 *object stores* IndexedDB | Verifikasi *fallback* institusi & ekspor/impor CSV/JSON tanpa jaringan. |
| **NFR-03** | Kepatuhan UU PDP & Data Anak | `auth.js`, `privacy.js` (`applyMinorPrivacyGuard`) | `tracer_records` (`is_minor_masked`) | Uji *minor masking* otomatis, *anti brute-force lockout* (`429`), dan *device revocation* (`401`). |

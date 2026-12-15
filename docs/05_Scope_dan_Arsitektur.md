# Soal 5 — Scope Management dan Arsitektur Sistem

**Bobot:** 10% | **PMBOK Knowledge Areas:** Scope, Integration, Quality Management  
**Acuan Marchewka:** Bab 5 (*Defining and Managing Project Scope — Scope Statement, Requirements, Architecture Trade-offs*)

> **Konteks Masalah:** Daftar usulan fitur pada mandat belum merupakan *scope* yang disetujui. Data tersebar di sekolah, kampus, industri, UMKM, dan instansi pemerintah dengan definisi program/kompetensi berbeda; sebagian sekolah memiliki konektivitas terbatas; data siswa SMK melibatkan anak di bawah umur (<18 th); dan sistem dilarang otomatis menentukan penerima anggaran.

---

## 5a. Penurunan *Project Objectives* dan Kebutuhan dari MOV

| Tujuan MOV (Soal 1) | *Project Objectives* (Bulan 1–8) | Kebutuhan Fungsional & Non-Fungsional Utama |
| :--- | :--- | :--- |
| **Obj-1:** Informasi prospek kerja akurat & dipahami calon siswa/keluarga | Membangun Katalog Program & Prospek Kerja tervalidasi untuk 6 SMK + 3 Kampus pilot sebelum PPDB (pemahaman ≥85%). | `FR-01` Katalog program lintas sektor/wilayah; `FR-02` Kartu perbandingan prospek & biaya ramah orang tua; `NFR-01` *Small-sample guard* (`n < 30`) & embargo 14 hari. |
| **Obj-2:** Pengukuran kebekerjaan & usaha longitudinal andal termasuk wilayah 3T | Membangun sistem *Tracer Study* kohort (3/6/12/24 bln) berkemampuan *offline-first* di HP Android (respons ≥80%, sync ≥98%). | `FR-03` Identitas kohort pseudonim; `FR-04` Form *tracer* offline-first anti *double-counting*; `FR-05` Dual-mode Sync (REST API Idempoten + Ekspor/Impor CSV/JSON); `NFR-02` Penyimpanan lokal permanen (`IndexedDB + Persistent Storage`). |
| **Obj-3:** Keterlibatan industri & UMKM serta pemetaan kesenjangan kompetensi | Menyediakan Portal Mitra, pencatatan lowongan UMKM ringan, dan Dashboard Kesenjangan Kompetensi berbasis SKKNI/KBJI (mitra aktif ≥65%). | `FR-06` Portal mitra & input lowongan UMKM offline/ringan; `FR-07` Pemetaan kompetensi SKKNI/KKNI–KBJI; `FR-08` Dashboard kesenjangan kompetensi ber-k-anonymity (≥5 perusahaan/sel). |
| **Obj-4:** Dukungan alokasi insentif akuntabel & pelacakan usaha baru | Menyediakan pelacakan usaha baru (ketahanan 12 bln) & simulator alokasi insentif *human-in-the-loop* dengan kepatuhan penuh UU PDP. | `FR-09` Pelacakan usaha rintisan & inkubasi; `FR-10` Simulasi alokasi insentif wajib persetujuan pejabat (*audit trail*); `FR-11` Impor *batch* data administratif terstandar; `NFR-03` RBAC, enkripsi, & perlindungan data anak (<18 th). |

---

## 5b. Prioritisasi MoSCoW dan Batasan *In-Scope* vs *Out-of-Scope*

### Prioritisasi Kebutuhan (MoSCoW)
- **MUST HAVE (*In-Scope* Inti Pilot — Wajib Selesai Bulan 8):**
  - Katalog program & prospek kerja ramah calon siswa/ortu + embargo verifikasi 14 hari + *small-sample guard* (`n < 30`).
  - Identitas kohort pseudonim & perlindungan data anak (UU PDP).
  - Aplikasi klien **Offline-First PWA (Android)** untuk *Tracer Study* (3/6/12/24 bln, klasifikasi eksklusif anti hitung ganda) & input data UMKM lapangan.
  - Mesin sinkronisasi **Dual-Mode**: REST API Idempoten + resolusi konflik + **Ekspor/Impor CSV & JSON Bundle**.
  - Portal mitra (profil, magang/lowongan terverifikasi) & Dashboard Kesenjangan Kompetensi (SKKNI/KBJI).
  - Modul Pelacakan Usaha Baru & Simulasi Alokasi Insentif **Decision Support (*Human-in-the-Loop*)**.
  - Impor *batch* terstandar (CSV/JSON) untuk rekonsiliasi data administratif (Dapodik/PDDikti/UMR).
- **SHOULD HAVE (*In-Scope* Iterasi 3, Fleksibel untuk *De-scoping* bila Tertekan Jadwal/Biaya):**
  - Pencocokan peluang kerja/magang berbasis aturan (*rule-based competency matching* sederhana, non-AI).
  - Modul tiket keberatan/banding online terintegrasi (dapat jatuh kembali ke form/email terstruktur bila diperlukan).
  - Pengingat otomatis WhatsApp/SMS gateway untuk gelombang *tracer* 1–2.
- **COULD HAVE (Ditunda ke Fase 2 / Pasca-Pilot jika Terjadi Tekanan EVM seperti Bulan 4):**
  - Konektor API *real-time* langsung ke seluruh sistem eksternal pemerintah (Dapodik/PDDikti/BPJS/OSS) — pada pilot cukup memakai *adapter batch* terstandar.
  - Ekspansi antarmuka bahasa daerah lokal selain Bahasa Indonesia sederhana.
- **WON'T HAVE (*Out-of-Scope* Tegas untuk Proyek 8 Bulan Ini):**
  - **Otomatisasi penetapan penerima anggaran/insentif tanpa pejabat berwenang** (melanggar mandat tata kelola!).
  - **Prediksi kebutuhan tenaga kerja berbasis AI & rekomendasi otomatis program studi** (ditolak pada Change Request Bulan 4 karena risiko bias algoritmik & data dasar belum matang).
  - **Integrasi transaksi pembiayaan/penyaluran kredit perbankan langsung** (hanya pencatatan rujukan inkubator/pembiayaan).
  - **Rollout penuh ke seluruh 60 SMK & 12 Kampus** dalam 8 bulan (proyek 8 bulan hanya mencakup **pilot 6 SMK + 3 Kampus** di 3 provinsi; *scale-up* masuk operasional Tahun 2–3).
  - **Pengadaan perangkat keras sekolah / subsidi kuota / anggaran alat praktik** (masuk anggaran intervensi pendidikan yang terpisah).

---

## 5c. Perbandingan Arsitektur & *Architecture Decision Records* (ADR)

### Matriks Perbandingan Empat Dimensi Arsitektur

| Dimensi Keputusan | Opsi A | Opsi B | **Keputusan Terpilih (ADR)** | Argumentasi Berbasis Konteks VokasiLink |
| :--- | :--- | :--- | :--- | :--- |
| **ADR-01: Topologi Data** | **Terpusat Penuh** (semua data mentah termasuk NIK disedot ke pusat) | **Federatif Penuh** (tiap SMK/kampus kelola server sendiri) | **Hybrid Terpusat–Federatif (*Hub-and-Spoke* Terpseudonim)** | SMK di NTT/Sulsel tidak memiliki server/admin TI untuk federasi penuh, sedangkan sentralisasi PII mentah berisiko tinggi terhadap UU PDP. Maka **identitas PII mentah tetap di institusi/gateway sekolah**, sementara **Hub Pusat** menyimpan data terstandar menggunakan *Cohort ID* pseudonim. |
| **ADR-02: Pola Integrasi** | **API *Real-Time* Saja** | ***Batch File* Manual Saja** | **Dual-Mode: REST API Idempoten + *Batch* CSV/JSON Terstandar** | Akses API pemerintah (Dapodik/PDDikti) belum dijamin saat pilot, dan desa 3T membutuhkan opsi *sneakernet* CSV/JSON. Dual-mode menjamin operasi jalan hari pertama tanpa menunggu negosiasi API selesai sekaligus siap *API-first* jangka panjang. |
| **ADR-03: Model Akses Klien** | **Web *Online-Only*** | **Native Android APK Terpisah** | ***Offline-First* Progressive Web App (PWA) + IndexedDB (`Persistent Storage`)** | Web *online-only* gagal total di sekolah NTT berkonektivitas terbatas. Native APK menambah biaya pemeliharaan ganda & hambatan distribusi Play Store. **PWA Android** cukup dibuka sekali di area sinyal (*field provisioning*), dapat di-*install* ke *Home Screen*, bekerja 100% saat **Mode Pesawat** dengan penyimpanan **IndexedDB permanen** (bebas batas 7 hari Safari karena berjalan di Chrome Android + `navigator.storage.persist()`), serta mendukung ekspor file lokal CSV/JSON sebagai cadangan fisik. |
| **ADR-04: Akses Analitik & Dashboard** | **Publik Terbuka Penuh** (semua angka & sekolah terbuka) | **Tertutup Internal Pemerintah Saja** | **Berlapis Berbasis Peran (Publik Kurasi + Privat Institusi + Analitik Kebijakan RBAC)** | Menjawab paradoks transparansi: **Publik/Calon Siswa** melihat prospek kerja tervalidasi dengan *small-sample guard* (`n < 30`) & tanpa data pribadi; **Sekolah/Kampus** melihat rincian programnya sendiri + embargo 14 hari; **Industri** melihat agregat k-anonymity; **Pejabat** melihat simulasi kebijakan + *audit trail*. |

### Diagram Arsitektur Teknis Implementasi VokasiLink Indonesia

```mermaid
flowchart TB
    subgraph ClientLayer["Lapisan Klien Lapangan & Publik (Android PWA / Browser Desktop)"]
        Mobile["HP Android Petugas/Lulusan (Mode Offline/3T)\nPWA + Service Worker + IndexedDB (Dexie.js)\n+ Persistent Storage + Outbox Queue"]
        PublicWeb["Browser Calon Siswa & Orang Tua\nKatalog Program & Prospek (Small-Sample Guard)"]
        AdminUI["Desktop Dashboard Pusat (Pejabat/Board/Operator)\nLive MOV Analytics, Sync Monitor & Simulasi Insentif"]
    end

    subgraph SyncLayer["Lapisan Sinkronisasi & Integrasi Dual-Mode"]
        SyncAPI["REST Sync Gateway\nPOST /api/sync/push (UUID Idempotent)\nGET /api/sync/pull + Conflict Detection"]
        BatchIO["Portable Relay & Admin Batch\nEkspor/Impor CSV & Signed JSON\n(Sneakernet 3T + Dapodik/PDDikti Batch)"]
    end

    subgraph CoreLayer["Server Inti VokasiLink (Open-Source Node.js / Express + Guard Layer)"]
        Auth["RBAC & Audit Trail\n(Publik / Sekolah / Mitra / Pejabat / DPO)"]
        Privacy["Privacy & Policy Engine\n- Pseudonymized Cohort ID (HMAC-SHA256)\n- Minor Masking (<18 th UU PDP)\n- Small-Sample Suppressor (n < 30)\n- Human-in-the-Loop Budget Lock"]
        Domain["Domain Services\nKatalog | Tracer | Mitra/UMKM | Usaha | Insentif"]
    end

    subgraph DataLayer["Lapisan Penyimpanan Portabel"]
        DB[("Database Relasional SQL\nPilot/Demo: SQLite (node:sqlite)\nProduksi: PostgreSQL (100% Skema Portabel)")]
    end

    Mobile <-->|"Saat Ada Sinyal"| SyncAPI
    Mobile -.->|"Saat 3T Ekstrem (.csv/.json)"| BatchIO
    PublicWeb <--> Auth
    AdminUI <--> Auth
    SyncAPI --> Auth
    BatchIO --> Auth
    Auth --> Privacy --> Domain --> DB
```

---

## 5d. Identitas Kohort, Pemetaan Kompetensi, Kualitas Data, Privasi & Perlindungan Data Anak

1. **Skema Identitas Kohort Longitudinal (*Pseudonymized Cohort ID*):**
   - Untuk melacak lulusan yang sama pada T+3, T+6, T+12, dan T+24 bulan tanpa mengekspos NIK/NISN/NIM mentah di database analitik, setiap lulusan dibangkitkan identitas pseudonim satu arah:
     $$\text{cohort\_id} = \text{HMAC-SHA256}\left(\text{Salt}_{\text{institusi}},\; \text{NISN/NIM} \parallel \text{Tahun\_Lulus} \parallel \text{Kode\_Institusi}\right)$$
   - Tabel pemetaan identitas mentah (*re-identification vault*) dipisahkan secara logis/enkripsi dan hanya dapat diakses oleh Operator Sekolah asal untuk keperluan tindak lanjut *tracer*, **tidak pernah diekspos ke analitik pusat, mitra industri, atau publik**.
2. **Standarisasi Pemetaan Program & Kompetensi (Mengatasi Definisi Berbeda):**
   - Menggunakan **Taksonomi Jembatan (*Crosswalk Table*)** tiga lapis:
     - *Sisi Pendidikan:* Kode Spektrum Keahlian SMK (Kemendikbud) & Kode Prodi PDDikti (D1–D4) → dipetakan ke **Klaster 5 Sektor VokasiLink** (Manufaktur, Pangan, Maritim, Pariwisata, Layanan Digital).
     - *Sisi Kompetensi:* Dipetakan ke unit kompetensi **SKKNI / KKNI** (Level 2–3 untuk SMK; Level 3–6 untuk D1–D4).
     - *Sisi Pasar Kerja:* Dipetakan ke **KBJI (Klasifikasi Baku Jabatan Indonesia — 4 digit)** sehingga "kesesuaian kompetensi" diukur secara konsisten lintas sekolah dan industri.
3. **Kontrol Kualitas Data (*Data Quality Gates*):**
   - Validasi di sisi klien (offline) & server: kunci idempoten `client_uuid`, validasi tipe/rentang pendapatan & waktu tunggu, aturan konsistensi status eksklusif (`S1–S7`), deteksi duplikasi lowongan/mitra palsu (wajib verifikasi NIB/NPWP/verifikasi lokal SMK untuk UMKM), dan pencatatan jejak asal data (`sync_source`, `device_id`, `timestamp`).
4. **Privasi UU PDP (No. 27/2022), RBAC, dan Perlindungan Data Anak (<18 Tahun):**
   - **Data Anak SMK:** Siswa SMK kelas X–XII dan sebagian lulusan baru berusia **<18 tahun** (termasuk *Data Pribadi Spesifik* menurut Pasal 4 ayat (2) UU PDP). Kontrol wajib:
     - **Persetujuan Wali/Orang Tua (*Verifiable Parental Consent*)** sebelum pengumpulan data opsional yang dapat mengidentifikasi individu.
     - **Data Minimization & Automatic Masking:** Nama lengkap, nomor HP, alamat, dan tanggal lahir persis **otomatis disamarkan (`is_minor_masked = true`)** di seluruh lapisan analitik dan API publik; usia hanya disimpan sebagai kelompok rentang (*age band*).
     - **Zero-PII Public Catalog:** Katalog publik hanya menyajikan statistik agregat tervalidasi dengan ambang minimum `n ≥ 30` (mencegah *re-identification* tak langsung pada jurusan kecil).
   - **RBAC (5 Peran Ketat):** `PUBLIC_CANDIDATE`, `GRADUATE`, `INSTITUTION_OPERATOR` (terbatas pada lembaganya), `PARTNER_INDUSTRY` (hanya lowongan sendiri & agregat klaster), `GOV_OFFICIAL` (analitik kebijakan & kewenangan pengesahan insentif), `SYSTEM_ADMIN / DPO`.

---

## 5e. Analisis Trade-Off & *Requirements Traceability Matrix* (RTM)

### Analisis Trade-Off (Biaya – Jadwal – Risiko)
1. **PWA Offline-First vs Native Android App:** Menghemat ±Rp250 juta & 6 minggu jadwal (1 basis kode untuk Android & Desktop), risiko keterbatasan akses *background OS* dimitigasi dengan `Persistent Storage` + tombol Sync manual jelas + jalur cadangan ekspor CSV.
2. **Batch Impor Administratif (Pilot) vs Integrasi API Real-Time:** Mengamankan jadwal 8 bulan pra-PPDB dari risiko birokrasi izin API eksternal; konsekuensinya adalah jeda pembaruan data administratif bulanan, dimitigasi melalui format CSV/JSON terstandar dan validasi skema otomatis.
3. **Pseudonimisasi & Embargo 14 Hari vs Kecepatan Publikasi:** Menambah jeda 14 hari sebelum hasil kohort tayang ke publik, namun krusial mengurangi risiko resistensi sekolah dan pelanggaran UU PDP.

### *Requirements Traceability Matrix* (RTM: MOV → Objective → Req → Arsitektur → Acceptance Criteria)

| ID Req | Referensi MOV | Objective | Komponen Arsitektur (ADR) | Iterasi & WBS | Metode Uji & Acceptance Criteria |
| :---: | :--- | :---: | :--- | :---: | :--- |
| **FR-01 / FR-02** | Pemahaman calon siswa ≥85%; Mitra aktif ≥65% | Obj-1 | Katalog Web Publik + Embargo 14 hr (ADR-04) | Iterasi 1 (WBS 2.2) | A/B Test pada 120 siswa/ortu: skor pemahaman ≥85%; 95% profil pilot tervalidasi. |
| **FR-03** | Kohort longitudinal 3/6/12/24 bln | Obj-2 | Cohort ID HMAC-SHA256 Pseudonim (ADR-01) | Iterasi 1 (WBS 2.2) | Uji integrasi: lulusan terlacak lintas gelombang tanpa PII mentah di DB pusat. |
| **FR-04 / FR-05** | Respons tracer ≥80%; Kebekerjaan ≥70% | Obj-2 | Android PWA + IndexedDB + Dual-Mode Sync API/CSV (ADR-02, ADR-03) | Iterasi 2 (WBS 3.1) | Uji Mode Pesawat 72 jam + uji idempotency 2× push = 0 duplikat; sync lapangan ≥98%; CSV round-trip 100% akurat. |
| **FR-06 / FR-07** | Kesesuaian kerja ≥58%; Mitra aktif ≥65% | Obj-3 | Portal Mitra + Input UMKM 60 dtk + Crosswalk SKKNI/KBJI | Iterasi 2 (WBS 3.2) | 100% program terpetakan ke SKKNI/KBJI; input lowongan UMKM offline berhasil sinkron. |
| **FR-08 / FR-09** | Usaha bertahan 12 bln ≥48%; Kesesuaian ≥58% | Obj-3/4 | Dashboard Kesenjangan (k-anonymity ≥5) + Pelacakan Usaha | Iterasi 3 (WBS 4.1) | Uji agregasi: sel <5 perusahaan otomatis diagregasi; setiap usaha baru memiliki *business_id* terlacak T+12. |
| **FR-10** | Efektivitas insentif & akuntabilitas | Obj-4 | Simulator Insentif + *Human-in-the-Loop Gate* (ADR-04) | Iterasi 3 (WBS 4.1) | Uji keamanan/unit: API menolak status `APPROVED` tanpa otentikasi pejabat + catatan justifikasi tertulis. |
| **NFR-01** | Cegah peringkat menyesatkan sampel kecil | Obj-1/4 | Small-Sample Suppressor (`n < 30`) | Iterasi 1 & 3 | Automated test: program dengan `n = 12` mengembalikan `ranking_suppressed: true` & menyembunyikan ranking. |
| **NFR-02** | Inklusi 3T (NTT/Sulsel) | Obj-2 | Service Worker Workbox + `navigator.storage.persist()` | Iterasi 2 (WBS 3.1) | Reload halaman saat Mode Pesawat berhasil 100%; status Persistent Storage terdeteksi & data bertahan pasca-restart. |
| **NFR-03** | Kepatuhan UU PDP & Data Anak | Obj-1–4 | RBAC 5 Peran + Minor Masking + Enkripsi TLS/At-Rest | Iterasi 1–3 | Uji penetrasi & audit DPO: 0 kebocoran PII siswa <18 th pada seluruh endpoint publik/mitra. |

---

## Ringkasan Artefak Soal 5
- **Artefak 5.1:** Project Scope Statement (MoSCoW, In-Scope & Out-of-Scope) — Bagian 5a–5b.
- **Artefak 5.2:** Architecture Decision Records (ADR-01 s.d. ADR-04) & Diagram Arsitektur — Bagian 5c–5d.
- **Artefak 5.3:** Requirements Traceability Matrix (RTM) & Analisis Trade-Off — Bagian 5e.

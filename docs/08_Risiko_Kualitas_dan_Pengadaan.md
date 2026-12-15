# Soal 8 — Manajemen Risiko, Kualitas, dan Pengadaan

**Bobot:** 10% | **PMBOK Knowledge Areas:** Risk, Quality, Procurement Management  
**Acuan Marchewka:** Bab 7 (*Managing Project Risk*), Bab 10 (*Project Quality Management*), PMBOK Procurement

> **Konteks Masalah:** Proyek menghadapi risiko berlapis — non-respons *tracer*, bias seleksi, data lowongan palsu, manipulasi indikator demi insentif, kebocoran data (termasuk data anak SMK), ketergantungan vendor, kegagalan sinkronisasi di daerah 3T, dan salah tafsir peringkat dari sampel kecil.

---

## 8a. Risk Register (14 Risiko Teknis & Nonteknis) dan *Probability–Impact Matrix*

Skala **Probabilitas (P)** `1–5` dan **Dampak (I)** `1–5` → **Skor Risiko = P × I** (*Ekstrem ≥15*, *Tinggi 10–14*, *Sedang 5–9*, *Rendah 1–4*).

| ID | Risiko (Kategori) | P | I | Skor | Owner | Early Trigger / Indikator Dini | Strategi & Rencana Respons (Mitigasi + Kontingensi) |
| :---: | :--- | :---: | :---: | :---: | :--- | :--- | :--- |
| **R01** | **Non-respons *tracer* tetap tinggi (<75%)** *(Nonteknis/Data)* | 4 | 5 | **20** | Field Lead & BA | Respons gelombang 1 (H+7) <35% | **Mitigasi:** *Micro-survey* ≤3 mnt, *value exchange* lowongan, PWA *offline* enumerator di 3T. **Kontingensi:** Sub-sampel follow-up telepon 15% + pembobotan IPW & *Lee bounds*. |
| **R02** | **Bias seleksi responden** (yang mengisi hanya lulusan kota/sudah kerja) *(Statistik)* | 4 | 4 | **16** | Data Analyst | Perbedaan karakteristik responden vs populasi >10 pp | **Mitigasi:** Pelacakan kuota respons per wilayah (Jatim/Sulsel/NTT) & status KIP. **Kontingensi:** Koreksi IPW wajib + pelaporan sensitivitas *bounds* pada laporan publik/pejabat. |
| **R03** | **Manipulasi / *gaming* indikator oleh sekolah demi insentif** *(Organisasi/Tata Kelola)* | 4 | 5 | **20** | Komite Validasi & DPO | Lonjakan kebekerjaan >20 pp mendadak atau pola jawaban identik | **Mitigasi:** Hapus insentif berbasis skor mentah otomatis; *call-back* audit acak 5% responden; deteksi anomali otomatis (IP/device/waktu isi). **Kontingensi:** Bekukan skor insentif & investigasi Board. |
| **R04** | **Calon peserta didik & ortu gagal memahami informasi katalog** *(UX/Adopsi)* | 4 | 4 | **16** | QA/UX Researcher | Skor kuis pemahaman uji awal <75% *(terjadi 58% di Bl. 4!)* | **Mitigasi:** Co-design bahasa sehari-hari, kartu visual prospek vs biaya, A/B test LLC-1. **Kontingensi:** Revisi cepat UI/copywriting + materi infografis cetak di SMP/SMK. |
| **R05** | **Kegagalan sinkronisasi *offline* / konflik data / HP hilang di wilayah 3T** *(Teknis)* | 4 | 4 | **16** | Frontend & Backend Eng | Rasio sync gagal >5% *(terjadi 15% di Bl. 4!)* | **Mitigasi:** IndexedDB + `Persistent Storage`, *chunked idempotent API*, *conflict resolver*, ekspor cadangan file CSV/JSON ke memori lokal. **Kontingensi:** Aktifkan penuh *CSV Sneakernet Relay*. |
| **R06** | **Kebocoran data pribadi & data anak SMK (<18 th)** *(Keamanan/Hukum)* | 3 | 5 | **15** | Tech Lead & DPO | Temuan kerentanan *pentest* atau anomali akses API | **Mitigasi:** Pseudonimisasi *Cohort ID*, *minor masking*, enkripsi TLS/AES-256, RBAC ketat, *pentest* independen. **Kontingensi:** *Incident Response Plan* UU PDP (notifikasi <3×24 jam, rotasi kunci). |
| **R07** | **Akses data administratif pemerintah (Dapodik/PDDikti/BPJS) tertunda** *(Integrasi)* | 4 | 4 | **16** | PM & Sponsor | PKS integrasi API belum diteken pada akhir Bl. 2 | **Mitigasi:** Arsitektur *Dual-Mode* (ADR-02) tidak bergantung pada API *real-time*. **Kontingensi:** Gunakan impor *batch* CSV/JSON terstandar dan rekonsiliasi sekolah pilot. |
| **R08** | **Data lowongan palsu / penipuan kerja / mitra tidak aktif** *(Data/Mitra)* | 3 | 4 | **12** | Field Lead & Backend Eng | Laporan pelamar atau akun mitra tanpa NIB/verifikasi | **Mitigasi:** Verifikasi NIB/NPWP (industri) atau *endorsement* SMK lokal (UMKM), moderasi lowongan, tombol lapor. **Kontingensi:** *Takedown* <24 jam & daftar hitam akun. |
| **R09** | **Peringkat menyesatkan dari jurusan bersampel kecil (`n < 30`)** *(Kualitas/Reputasi)* | 4 | 3 | **12** | Data Analyst | Prodi pilot memiliki jumlah responden <30 | **Mitigasi:** Aturan sistemik *Small-Sample Guard* (otomatis tahan peringkat & tampilkan rentang kepercayaan). **Kontingensi:** Agregasi lintas 2–3 tahun kohort atau tingkat klaster sektor. |
| **R10** | **Resistensi sekolah & industri menahan data** *(Stakeholder)* | 4 | 4 | **16** | PM & Project Board | Validasi program <80% atau mitra aktif <60% | **Mitigasi:** Embargo 14 hari, hapus *leaderboard*, *k-anonymity* industri (≥5 perusahaan/sel), mekanisme banding. **Kontingensi:** Mediasi Pemda/Asosiasi & penyesuaian insentif partisipasi. |
| **R11** | **Ketergantungan vendor (*vendor lock-in*) & hilangnya pengetahuan** *(Pengadaan)* | 3 | 4 | **12** | PM & Tech Lead | Kode/dokumentasi tertahan di repositori vendor | **Mitigasi:** Pilihan *Open Source* (Alt 3), repositori Git milik konsorsium sejak Hari 1, *knowledge transfer* sejak Bl. 6. **Kontingensi:** Aktivasi *Vendor Exit Plan* (Bagian 8e). |
| **R12** | ***Scope creep* dari sponsor di tengah jalan (mis. fitur AI)** *(Scope/Jadwal)* | 4 | 4 | **16** | PM & Project Board | Usulan fitur besar di luar baseline *(terjadi di Bl. 4!)* | **Mitigasi:** Kontrol perubahan ketat (CCB) berbasis MOV & EVM. **Kontingensi:** Tolak/tunda ke Fase 2 & lindungi jalur kritis pra-PPDB. |
| **R13** | **Keterlambatan jadwal menabrak kalender PPDB SMK/Kampus** *(Jadwal)* | 3 | 5 | **15** | PM | SPI <0,85 pada akhir Bl. 4 *(terjadi SPI 0,72!)* | **Mitigasi:** *Tracking* jalur kritis (`A–B–C–E–G–J–K–L–M`), *buffer* 2 mgg sebelum puncak PPDB. **Kontingensi:** *Controlled de-scoping* fitur *Could-Have* & percepatan uji paralel. |
| **R14** | **Salah guna simulasi insentif sebagai keputusan otomatis ("kotak hitam")** *(Governance)* | 2 | 5 | **10** | Project Board & DPO | Pejabat menyetujui massal tanpa tinjauan konteks 3T | **Mitigasi:** *Hard-coded Human-in-the-Loop Gate* (wajib otentikasi + catatan justifikasi), transparansi bobot rumus. **Kontingensi:** Audit berkala Inspektorat/Komite Independen. |

### *Probability–Impact Matrix*

```mermaid
quadrantChart
    title Probability-Impact Matrix (14 Risiko VokasiLink Indonesia)
    x-axis Impact Rendah (1) --> Impact Ekstrem (5)
    y-axis Probabilitas Rendah (1) --> Probabilitas Tinggi (5)
    quadrant-1 Zona Merah (Prioritas Mitigasi Utama)
    quadrant-2 Pantau Ketat (Frekuensi Tinggi)
    quadrant-3 Risiko Rendah (Monitor)
    quadrant-4 Dampak Tinggi (Kontingensi Siaga)
    R01 Non-Respons Tracer: [0.92, 0.84]
    R03 Manipulasi Indikator: [0.95, 0.80]
    R02 Bias Seleksi: [0.78, 0.80]
    R04 Gagal Paham Katalog: [0.76, 0.78]
    R05 Gagal Sync 3T: [0.80, 0.76]
    R07 Delay Data Admin: [0.74, 0.82]
    R10 Resistensi Sekolah: [0.82, 0.74]
    R12 Scope Creep Sponsor: [0.78, 0.72]
    R06 Kebocoran Data Anak: [0.94, 0.58]
    R13 Tabrak Kalender PPDB: [0.90, 0.60]
    R08 Lowongan Palsu: [0.76, 0.56]
    R11 Vendor Lock-In: [0.72, 0.54]
    R09 Sampel Kecil Menyesatkan: [0.60, 0.76]
    R14 Salah Guna Insentif: [0.92, 0.36]
```

---

## 8b. Klasifikasi Risiko Berdasarkan Mekanisme Penanganannya

Sesuai pertanyaan 8b, tidak semua risiko selesai dengan teknologi semata — setiap risiko dikelompokkan menurut **tuas penanganan utamanya**:

| Kelompok Penanganan | ID Risiko | Mengapa Pendekatan Ini Tepat? |
| :--- | :---: | :--- |
| **1. Dikurangi melalui Pembelajaran (*Learning / LLC*)** | **R01, R02, R04, R07** | Akar masalahnya adalah *ketidakpastian perilaku pengguna & kondisi lapangan* (cara ortu memahami grafik, saluran survei yang disukai alumni, kesiapan instansi data). Diselesaikan melalui eksperimen iteratif, A/B testing, dan adaptasi cepat di Iterasi 1–2. |
| **2. Dikurangi melalui Kontrol Teknis (*Technical Controls*)** | **R05, R06, R08, R09, R11** | Akar masalahnya adalah *keandalan sistem, keamanan, dan integritas statistik*. Diselesaikan melalui arsitektur *offline-first* PWA + *idempotent sync* + CSV *fallback*, pseudonimisasi HMAC & *minor masking*, validasi NIB/moderasi, *small-sample suppressor* (`n<30`), dan standar *open-source* portabel. |
| **3. Dikurangi melalui Perubahan Organisasi & Tata Kelola (*Organizational Change*)** | **R03, R10, R12, R13, R14** | Akar masalahnya adalah *insentif kelembagaan, kekuasaan, dan perilaku politik*. Tidak bisa selesai hanya dengan kode — membutuhkan pemisahan kewenangan pejabat, penghapusan *leaderboard* sekolah, embargo 14 hari, audit acak independen, disiplin CCB, dan *change management* Pemda. |

---

## 8c. *Quality Management Plan* (Software, Data, & Interpretasi Indikator)

### 1. Kualitas Perangkat Lunak (*Software Quality Assurance*)
- **Standar Kode & Uji Otomatis:** *Unit & integration test coverage* ≥80% pada modul kritis (*Sync Engine*, *Idempotency*, *Privacy Masking*, *Small-Sample Guard*, *Incentive Gate*).
- **Uji Ketahanan Offline & Performa 3T:** Aplikasi PWA harus terbuka <3 detik pada jaringan 3G / 0 detik saat *cached* offline; lolos uji Mode Pesawat 72 jam & *0 data loss / 0 duplicate* saat sinkronisasi 500 record simultan; ukuran *initial bundle* <1,5 MB.
- **Keamanan & Kepatuhan:** Lolos uji OWASP Top 10 & *penetration test* independen tanpa temuan *High/Critical* sebelum SG-4.

### 2. Kualitas Data (*Data Quality Dimensions*)
- **Kelengkapan (*Completeness*):** ≥95% profil program pilot tervalidasi; field wajib *tracer* tervalidasi di sisi klien sebelum masuk *Outbox*.
- **Keunikan (*Uniqueness*):** Kunci unik `client_uuid` (per transaksi) dan komposit `(cohort_id, wave_months)` (per gelombang survei) menjamin **0% duplikasi**.
- **Akurasi & Kewajaran (*Validity*):** Validasi rentang numerik (waktu tunggu 0–24 bln; pendapatan dengan tanda *flag* outlier >Rp30 jt/bln untuk lulusan baru agar diverifikasi), serta *audit call-back* 5% sampel responden.
- **Keterlacakan (*Lineage*):** Setiap baris data menyimpan `sync_source` (`api`/`csv_relay`/`json_relay`), `device_id`, `updated_at_local`, dan `synced_at_server`.

### 3. Kualitas Interpretasi Indikator & Pencegahan Peringkat Menyesatkan dari Sampel Kecil
- **Aturan Wajib *Small-Sample Guard* (`n < 30` atau Respons `< 50%`):**
  - Pada program/jurusan dengan jumlah responden `n < 30` (sangat umum pada jurusan khusus atau sekolah kecil di NTT), sistem **secara otomatis menyembunyikan persentase tunggal dan melarang pemeringkatan**, menggantinya dengan label: *"Data Terbatas (n = X) — Belum Memadai untuk Perbandingan/Peringkat"*.
- **Pelaporan Ketidakpastian (*Wilson 95% Confidence Interval*):**
  - Untuk `n ≥ 30`, setiap metrik kebekerjaan/kesesuaian di dashboard analitik menyertakan **interval kepercayaan 95%** (metode *Wilson score*) dan tingkat respons kohortnya. Contoh: *"70% bekerja (95% CI: 63%–76%, n = 140, respons = 78%)"*.
- **Konteks Wajib (*Contextualized Framing*):**
  - Larangan membandingkan langsung pendapatan nominal Surabaya vs NTT tanpa menampilkan **Rasio terhadap UMR lokal** dan **Indeks Akses 3T**.

---

## 8d. Rencana Pengadaan (*Procurement Plan*): Kriteria Vendor, Jenis Kontrak & Penerimaan

Karena Alternatif 3 dipilih (Kustomisasi *Open Source* Rp950 jt/6 bln inti + layanan uji keamanan independen), pengadaan vendor diatur ketat:

### 1. Kriteria Seleksi Vendor Kustomisasi *Open Source* (Skor Minimum Lulus = 80/100)
| Kriteria Evaluasi Vendor | Bobot | Indikator Bukti |
| :--- | :---: | :--- |
| Rekam jejak arsitektur *open-source* & *offline-first* PWA / aplikasi lapangan 3T | 30% | ≥2 proyek sejenis dengan demo sistem berjalan & referensi klien |
| Penguasaan keamanan data, privasi (UU PDP), & kualitas *engineering* (automated test) | 20% | Sampel kode, standar CI/CD, & sertifikasi keamanan personel |
| Kewajaran biaya & transparansi rincian harga (*open-book*) dalam plafon | 20% | Harga kompetitif ≤Rp950 jt tanpa biaya lisensi tersembunyi |
| Komitmen kepemilikan HKI penuh oleh Konsorsium & rencana *knowledge transfer* | 20% | Persetujuan eksplisit repositori Git milik klien & lisensi terbuka |
| Kapasitas personel kunci yang berdedikasi penuh selama 6–8 bulan | 10% | CV personel yang dikunci dalam kontrak (*key personnel clause*) |

### 2. Jenis Kontrak
- **Vendor Kustomisasi Platform Inti (Rp950 jt):** **Fixed-Price Incentive Fee (FPIF) / Firm-Fixed-Price Berbasis *Milestone* (FFP-Milestone)** — pembayaran diikat pada kelulusan *Stage Gate* & *Acceptance Criteria* tiap iterasi:
  - Termin 1 (20%): Lulus SG-1 (Desain, ADR, Setup Open-Source Core).
  - Termin 2 (25%): Lulus Iterasi 1 (Katalog tervalidasi & RBAC/Privasi).
  - Termin 3 (30%): Lulus Iterasi 2 (Offline-First PWA, Sync ≥98%, Portal Mitra).
  - Termin 4 (15%): Lulus Iterasi 3 & UAT 9 Institusi Pilot (SG-4).
  - Retensi (10%): Dibayar setelah 30 hari *Hypercare*, serah terima kode sumber penuh, dan *sign-off* dokumentasi portabilitas.
- **Auditor Keamanan (*Pentest*) & Penasihat Pakar:** **Time & Materials (T&M) dengan *Not-To-Exceed (NTE) Cap*** karena ruang lingkup konsultasi/audit terukur per hari-orang.

### 3. Kriteria Penerimaan Pekerjaan (*Deliverable Acceptance*)
Setiap termin hanya dibayar apabila lulus verifikasi bersama PM, Tech Lead, QA, dan *Senior User* melalui **Berita Acara Uji Terima (BAST)** yang mensyaratkan: (1) seluruh *acceptance criteria* RTM terpenuhi, (2) 0 *defect Critical/High*, (3) seluruh kode sumber ter-push ke repositori Konsorsium dan dapat di-*build* ulang secara independen oleh tim internal (*independent build test*), dan (4) dokumentasi lengkap tersedia.

---

## 8e. Portabilitas Data, Dokumentasi, dan *Vendor Exit Strategy*

1. **Portabilitas Data (*Zero Lock-In by Design*):**
   - **Skema Relasional Terbuka (SQL Standar):** Tidak menggunakan *proprietary cloud database* atau enkripsi tertutup milik vendor. Skema SQLite/PostgreSQL dapat diekspor utuh kapan saja.
   - **Fitur Ekspor Terbuka Bawaan (*One-Click Open Export*):** Tersedia ekspor penuh data terstruktur dalam format **CSV (RFC 4180), JSON tervalidasi skema (JSON Schema), dan SQL Dump**, disertai kamus data (*Data Dictionary*) & pemetaan SKKNI/KBJI.
2. **Kepemilikan Aset & Dokumentasi:**
   - Seluruh repositori kode (*Git*), *container/deployment scripts*, *Infrastructure-as-Code*, skrip migrasi database, dokumentasi API (OpenAPI/Swagger), dan panduan operasional berada di bawah akun organisasi **Konsorsium VokasiLink** sejak hari pertama (bukan diserahkan di akhir proyek).
3. ***Vendor Exit Strategy* (Protokol Keluar Terencana dalam 30 Hari):**
   - **Klausul Kontrak Wajib:** Kewajiban transisi maksimum 30 hari kerja jika kontrak berakhir atau diputus sepihak (*termination for convenience/cause*), termasuk penghapusan bersertifikat atas seluruh salinan data di lingkungan vendor.
   - **Uji Kesiapan Mandiri (*Exit Drill* di Bulan 7):** Sebelum pembayaran termin akhir/retensi, tim internal Konsorsium **wajib membuktikan mampu men-deploy ulang seluruh sistem (server + PWA client + restore database + impor CSV) dari nol tanpa bantuan vendor**.

---

## Ringkasan Artefak Soal 8
- **Artefak 8.1:** Risk Register (14 Risiko) & Probability–Impact Matrix + Klasifikasi Penanganan — Bagian 8a–8b.
- **Artefak 8.2:** Quality Management Plan (Software, Data Quality & Small-Sample Statistical Safeguards) — Bagian 8c.
- **Artefak 8.3:** Procurement Plan, Kontrak FFP-Milestone, Data Portability & Vendor Exit Strategy — Bagian 8d–8e.

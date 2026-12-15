# Soal 9 — Pengendalian Proyek (EVM) dan Manajemen Perubahan (*Change Control*)

**Bobot:** 10% | **PMBOK Knowledge Areas:** Integration, Time, Cost, Scope, Risk, Communications Management  
**Acuan Marchewka:** Bab 10 & Bab 11 (*Project Monitoring & Control — Earned Value Management & Integrated Change Control*)

> **Data Status Bulan ke-4 (Akhir Minggu 16 / Stage Gate 2):**
> - **Data EVM:** $\text{BAC} = \text{Rp1.500 juta}$, $\text{PV} = \text{Rp750 juta}$, $\text{EV} = \text{Rp540 juta}$, $\text{AC} = \text{Rp680 juta}$.
> - **Hasil Pilot Bulan ke-4:** Respons *tracer* `60%` (target `80%`); Data program tervalidasi `96%` (target `95%`); Mitra aktif mengirim data `50%` (target `80%`); Calon peserta memahami informasi `58%` (target `85%`); Sinkronisasi data berhasil `85%` (target `98%`).
> - **Change Request Sponsor (CR-01):** Menambahkan (1) prediksi kebutuhan tenaga kerja berbasis AI, (2) rekomendasi otomatis program studi, dan (3) integrasi pembiayaan usaha; dengan usulan tambahan **Rp350 juta** dan **+3 bulan** (total menjadi Rp1.850 juta / 11 bulan).

---

## 9a. Perhitungan *Earned Value Management* (EVM) Lengkap beserta Asumsi

| Metrik EVM | Rumus | Perhitungan (Rp Juta) | Hasil | Status / Interpretasi |
| :--- | :--- | :--- | :---: | :--- |
| **Cost Variance (CV)** | $\text{EV} - \text{AC}$ | $540 - 680$ | **−Rp140,00 jt** | **Over Budget** (pengeluaran Rp140 jt lebih besar dari nilai kerja yang selesai) |
| **Schedule Variance (SV)** | $\text{EV} - \text{PV}$ | $540 - 750$ | **−Rp210,00 jt** | **Behind Schedule** (terlambat 28% dari jadwal rencana — setara ±1,1 bulan) |
| **Cost Performance Index (CPI)** | $\text{EV} / \text{AC}$ | $540 / 680$ | **0,7941** (~0,79) | Setiap Rp1,00 yang dibelanjakan baru menghasilkan nilai kerja **Rp0,79** |
| **Schedule Performance Index (SPI)** | $\text{EV} / \text{PV}$ | $540 / 750$ | **0,7200** (0,72) | Kemajuan fisik baru mencapai **72%** dari target rencana Bulan 4 |
| **TCPI (ke BAC Awal)** | $(\text{BAC} - \text{EV}) / (\text{BAC} - \text{AC})$ | $(1.500 - 540) / (1.500 - 680) = 960 / 820$ | **1,1707** | Memerlukan efisiensi biaya **117,1%** pada sisa proyek agar tetap di Rp1.500 jt tanpa pangkas scope (*hampir mustahil tanpa de-scoping*) |

### Proyeksi *Estimate at Completion* (EAC) & *Variance at Completion* (VAC) — Tiga Skenario Asumsi

| Skenario & Asumsi (Marchewka / PMBOK) | Rumus EAC | EAC (Rp Juta) | VAC ($\text{BAC} - \text{EAC}$) | Arti Praktis bagi Project Board |
| :--- | :--- | :---: | :---: | :--- |
| **1. Atypical Variance** *(Asumsi: pembengkakan Bl. 1–4 bersifat sekali terjadi/eksepsional; sisa kerja sesuai tarif rencana)* | $\text{AC} + (\text{BAC} - \text{EV})$ | **Rp1.640,00 jt** | **−Rp140,00 jt** | Defisit minimal Rp140 jt (masih dapat diserap bila *contingency* Rp150 jt + *de-scoping* diaktifkan). |
| **2. Typical / CPI Berlanjut** *(Asumsi paling realistis jika tanpa tindakan korektif: efisiensi CPI = 0,794 berlanjut hingga selesai)* | $\text{BAC} / \text{CPI}$ | **Rp1.888,89 jt** | **−Rp388,89 jt** | Proyek akan membengkak **+Rp388,9 jt** melampaui plafon jika tidak segera dilakukan *de-scoping* & perbaikan proses! |
| **3. Worst-Case (CPI × SPI)** *(Asumsi: keterlambatan jadwal memaksa lembur/rework sehingga biaya & jadwal saling memperburuk)* | $\text{AC} + \frac{\text{BAC} - \text{EV}}{\text{CPI} \times \text{SPI}}$ | **Rp2.359,01 jt** | **−Rp859,01 jt** | Skenario krisis (+57% over budget) apabila terjadi *scope creep* seperti CR AI tanpa kendali. |

---

## 9b. Interpretasi Kinerja Proyek dan Hasil Pilot terhadap MOV

### 1. Diagnosis Kinerja Proyek (Status: **MERAH — Kritis**)
- Proyek mengalami **keterlambatan jadwal serius (SPI 0,72)** dan **pemborosan biaya (CPI 0,79)**. Dengan sisa waktu efektif hanya 4 bulan menuju tenggat PPDB (Bulan 8), tren *business-as-usual* akan meleset dari kalender PPDB **dan** jebol dari plafon Rp1.500 juta.

### 2. Diagnosis Hasil Pilot Bulan ke-4 terhadap MOV (Soal 1)

| Indikator Pilot | Target | Realisasi | Selisih | Status & Implikasi terhadap MOV |
| :--- | :---: | :---: | :---: | :--- |
| **Data program tervalidasi** | 95% | **96%** | **+1 pp** | **HIJAU (Tercapai):** Bukti bahwa pendekatan embargo 14 hari & dialog bersama sekolah berhasil membangun kepercayaan data institusi! |
| **Sinkronisasi data berhasil** | 98% | **85%** | **−13 pp** | **MERAH (Ancaman Inklusi 3T):** 15% transaksi gagal sinkron — berisiko kehilangan data lapangan NTT/Sulsel dan membuat operator frustrasi kembali ke kertas. |
| **Respons *tracer* pilot** | 80% | **60%** | **−20 pp** | **MERAH (Ancaman Validitas Kohort):** Baru naik +5 pp dari baseline 55%; terlalu rendah untuk mencegah bias seleksi & menjamin keandalan MOV. |
| **Mitra aktif mengirim data** | 80% | **50%** | **−30 pp** | **MERAH (Ancaman Relevansi Pasar):** Separuh mitra (terutama UMKM) belum mengirim data kebutuhan kompetensi/lowongan; berisiko melemahkan akurasi kesenjangan kompetensi. |
| **Calon peserta memahami informasi** | 85% | **58%** | **−27 pp** | **MERAH PALING KRITIS (Ancaman MOV Inti!):** Meskipun 96% data program valid, **42% konsumen informasi utama (calon siswa & ortu) tidak memahami tampilannya**. Mengacu analisis sensitivitas Soal 2d, kegagalan adopsi/pemahaman adalah faktor #1 yang meruntuhkan NPV proyek! |

---

## 9c. Identifikasi Asumsi yang Gagal & Tindakan Korektif Berbasis LLC

| Asumsi Awal yang Gagal (Terungkap di Bl. 4) | Akar Masalah (*Understand & Frame*) | Rencana & Aksi Korektif LLC (*Plan → Act*) | Ukuran Keberhasilan (*Reflect & Learn* di SG-3 Bl. 6) |
| :--- | :--- | :--- | :--- |
| **Asumsi 1:** Data valid (96%) otomatis dipahami calon siswa & orang tua. | Tampilan katalog terlalu padat tabel statistik/jargon (*median, SKKNI, CI*) tanpa narasi biaya vs peluang kerja yang intuitif. | **LLC UX Sprint (2 mgg):** Rombak UI katalog menjadi **Kartu Prospek Visual Bahasa Sehari-hari** (ikon cepat kerja, biaya riil, warning sampel kecil) + uji ulang A/B pada 60 siswa/ortu di 3 provinsi. | Skor pemahaman naik dari **58% → ≥85%**. |
| **Asumsi 2:** Sinkronisasi *online-when-available* standar cukup untuk sekolah 3T. | Sinyal seluler terputus di tengah upload *batch* besar menyebabkan *timeout* & duplikasi (gagal 15%). | **LLC Engineering Fix:** Terapkan *chunked idempotent push* (per 10 record dengan `client_uuid`), `Persistent Storage` IndexedDB, *retry* otomatis, serta aktifkan jalur cadangan **Ekspor/Impor CSV & JSON *Sneakernet Relay***. | Keberhasilan sinkronisasi naik dari **85% → ≥98%** (0 duplikat). |
| **Asumsi 3:** Lulusan akan mengisi *tracer* mandiri lewat tautan web standar. | Survei masih dirasa panjang (>8 mnt), kurang manfaat balik langsung, dan banyak alumni 3T tidak rutin membuka tautan daring. | **LLC Field Fix:** Pangkas *micro-survey* jadi **≤3 menit (8 pertanyaan inti)**, kaitkan langsung dengan daftar lowongan/magang lokal, dan kerahkan enumerator/wali kelas pakai PWA *offline*. | Respons *tracer* pilot naik dari **60% → ≥75–80%**. |
| **Asumsi 4:** Mitra industri & UMKM mau masuk portal web untuk input form formal. | Industri khawatir data bocor; UMKM merasa form terlalu birokratis. | **LLC Partner Fix:** Sediakan **input lowongan UMKM 60 detik** via enumerator sekolah/WhatsApp terstruktur + tanda tangani jaminan *k-anonymity* agregat bersama asosiasi industri. | Mitra aktif mengirim data naik dari **50% → ≥65–80%**. |

---

## 9d. Evaluasi Perubahan melalui *Integrated Change Control* (CR-01 Sponsor)

**Usulan CR-01:** (1) Prediksi kebutuhan tenaga kerja berbasis AI; (2) Rekomendasi otomatis program studi; (3) Integrasi pembiayaan usaha; dengan biaya **+Rp350 juta** dan waktu **+3 bulan** (menjadi Rp1.850 juta / 11 bulan).

### Matriks Evaluasi Formal CCB (*Change Control Board*)

| Dimensi Evaluasi ICC | Analisis Dampak CR-01 | Penilaian |
| :--- | :--- | :---: |
| **Keselarasan MOV & Prinsip *Garbage-In Garbage-Out*** | Membangun AI di atas data pilot yang responsnya baru **60%**, mitra aktif baru **50%**, dan belum memiliki deret waktu historis multi-tahun akan menghasilkan prediksi menyesatkan (*garbage-in, garbage-out*). | **Sangat Negatif** |
| **Risiko Bias Algoritmik & Keadilan 3T** | Rekomendasi otomatis program studi yang dilatih pada data historis berpotensi mengalami **bias seleksi urban** (mempromosikan jurusan kota besar di Jatim dan mendiskreditkan sekolah kecil/3T di NTT yang datanya sedikit), melanggar mandat pemerataan daerah tertinggal! | **Risiko Etik & Kebijakan Ekstrem** |
| **Kepatuhan Mandat Tata Kelola** | Rekomendasi otomatis + integrasi pembiayaan usaha mendekati otomatisasi keputusan publik dan memicu penolakan inkubator/lembaga pembiayaan (Soal 3a: menolak intervensi kelayakan kredit) serta potensi konflik regulasi OJK/keuangan. | **Melanggar Batas Mandat** |
| **Dampak Jadwal & Kalender PPDB** | Tambahan +3 bulan (total 11 bulan, apalagi dengan SPI saat ini 0,72!) **pasti melewatkan siklus penerimaan peserta didik baru (PPDB Mei–Juni)**, memusnahkan jendela adopsi satu tahun penuh! | **Fatal terhadap Jadwal** |
| **Dampak Biaya & Risiko Eksekusi** | Melampaui batas proyek Rp1,5 M (+23,3%) ketika proyek inti saja sedang mengalami `CPI = 0,79` (`EAC typical Rp1.889 jt`), dan melampaui kapasitas keahlian *Machine Learning* tim inti 8 orang. | **Tidak Layak** |

**Keputusan CCB yang Direkomendasikan:** **TOLAK untuk Proyek Pilot 8 Bulan ini; TANGGUHKAN (*Defer*) ke *Product Roadmap* Fase 2 (Tahun ke-2/3)** dengan prasyarat ketat (*entry criteria* Fase 2): (a) data kohort ≥2 siklus lengkap dengan respons ≥80%, (b) audit keadilan algoritmik (*fairness audit* lintas 3 wilayah), dan (c) anggaran & tim ML/integrasi keuangan terpisah.

---

## 9e. Rekomendasi Strategis, Dampak & *Revised Iteration Plan* (Bulan 5–8)

### Rekomendasi Resmi PM kepada Project Board
**LANJUTKAN PROYEK dengan *CONTROLLED DE-SCOPING* + *RE-PLANNING* ITERASI 2–3 (TANPA MENAMBAH PLAFON Rp1.500 JUTA DAN TANPA MENUNDA TENGGAT PPDB BULAN 8).**  
*(Bukan "lanjut tanpa perubahan" karena EAC akan tembus Rp1,89 M; bukan "hentikan/kill" karena validasi program 96% membuktikan kemitraan sekolah berjalan dan masalah 58%/85% bersifat dapat diperbaiki cepat lewat LLC; dan bukan "rebaseline +Rp350 jt/+3 bln" karena melewatkan PPDB).*

### Rincian Dampak Keputusan terhadap 4 Dimensi Utama
1. **Dampak terhadap MOV (Positif):** Mengalihkan seluruh energi Bulan 5–6 dari fitur tambahan ke 4 *bottleneck* utama MOV (pemahaman 58%→85%, sync 85%→98%, respons 60%→≥75%, mitra 50%→≥65%) melindungi nilai bisnis inti.
2. **Dampak terhadap Biaya (Terkendali dalam Rp1.500 juta):**
   - Sisa dana tersedia hingga BAC = $\text{BAC} - \text{AC} = 1.500 - 680 = \mathbf{Rp820\text{ juta}}$.
   - Dengan *de-scoping* fitur *Could-Have* & penyederhanaan *Should-Have* (menghemat ±Rp170 jt pekerjaan sisa: menunda konektor API *real-time* eksternal → pakai *adapter batch* CSV; menyederhanakan *rule-based matching* & tiket keberatan), sisa nilai kerja yang harus diselesaikan turun dari Rp960 jt menjadi **Rp790 jt** (CPI target pemulihan ~0,96–1,00 — realistis dicapai!).
3. **Dampak terhadap Jadwal (Tenggat Bulan 8 Pra-PPDB Terselamatkan):** Pemangkasan integrasi eksternal yang memakan waktu mengembalikan SPI menuju ≥0,95 pada Bulan 6 sehingga pilot 6 SMK + 3 Kampus tetap *Go-Live* akhir Bulan 7/awal Bulan 8.
4. **Dampak terhadap Stakeholder:** Sponsor mungkin awalnya kecewa CR AI ditunda, namun menerima saat ditunjukkan *Executive Status Report* objektif (EVM, risiko meleset PPDB, dan risiko bias 3T) disertai komitmen *Roadmap* Fase 2; sekolah & calon siswa justru langsung merasakan katalog yang jauh lebih mudah dipahami dan sinkronisasi 3T yang stabil.

### *Revised Iteration Plan* (Bulan 5–8 / Minggu 17–32)

| Periode | Fokus Revisi Utama | Fitur yang Dipertahankan (*Protected Core*) | Fitur yang Ditunda ke Fase 2 (*De-scoped*) | Target Keluar (*Exit Criteria*) |
| :--- | :--- | :--- | :--- | :--- |
| **Bulan 5 (Mgg 17–20): Stabilization & LLC Sprint** | Perbaikan total UX Katalog, *Chunked Idempotent Sync* + CSV Relay, *Micro-survey* 3 mnt, & input UMKM 60 dtk | Katalog visual bahasa sederhana; Offline PWA + `Persistent Storage` + CSV/JSON; Portal mitra ringan | Integrasi API *real-time* Dapodik/BPJS/OSS (diganti *batch* CSV); CR-01 (AI, rekomendasi prodi otomatis, pembiayaan) | Pemahaman ≥85%; Sync ≥98%; Mitra aktif ≥65%; CPI kumulatif pulih ≥0,88 |
| **Bulan 6 (Mgg 21–24): Iterasi 3 Terfokus & SG-3** | Dashboard Kesenjangan SKKNI, Pelacakan Usaha 12 bln, Simulator Insentif *Human-in-the-Loop*, & *Small-Sample Guard* | Semua kontrol privasi UU PDP, *minor masking*, `n<30` *suppressor*, & *audit trail* pejabat | *Automated job matching* kompleks (diganti filter kompetensi sederhana); multi-bahasa daerah | Lolos SG-3; Respons pilot ≥75%; seluruh fitur *Must-Have* selesai |
| **Bulan 7 (Mgg 25–28): UAT, Pentest & Provisioning** | Uji penetrasi UU PDP, *Vendor Exit Drill*, UAT 9 institusi pilot, & *field provisioning* HP Android 3 provinsi | Pelatihan operator & uji Mode Pesawat di 6 SMK + 3 Kampus | — | 0 bug kritikal; 9 BAST UAT ditandatangani; lolos SG-4 |
| **Bulan 8 (Mgg 29–32): Go-Live Pra-PPDB & Closure** | Peluncuran katalog publik untuk calon siswa PPDB, serah terima operasional, *Closure Report*, & mulai *Hypercare* | *Runbook*, repositori terbuka, *Knowledge Transfer* tuntas | — | Diterima Sponsor akhir Bl. 8; total AC ≤ Rp1.500 juta |

---

## Ringkasan Artefak Soal 9
- **Artefak 9.1:** Executive Status Report & Perhitungan EVM Lengkap (CV, SV, CPI, SPI, TCPI, EAC 3 Skenario, VAC) — Bagian 9a–9b.
- **Artefak 9.2:** Analisis Kegagalan Asumsi & Rencana Korektif LLC — Bagian 9c.
- **Artefak 9.3:** Change Request Evaluation (CCB) CR-01 & Revised Iteration Plan Bulan 5–8 — Bagian 9d–9e.

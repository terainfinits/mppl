# INTEGRATED PROJECT MANAGEMENT PLAN (IPMP) — VOKASILINK INDONESIA (VARIAN G)

> **Acuan Konseptual:** Jack T. Marchewka, *Information Technology Project Management*, 5th Edition; PMI *PMBOK® Guide*, 5th Edition.
> **Konsistensi Artefak:** Seluruh 10 soal & 50 subsoal terintegrasi penuh dengan file jadwal ProjectLibre `VokasiLink_Schedule_ProjectLibre.pod` (serta `.xml`) dan prototipe aplikasi *offline-first* `app/`.

## Daftar Isi
0. [Ringkasan Eksekutif, Tabel Konsistensi & Asumsi](#dokumen-perencanaan-proyek-terintegrasi-integrated-project-management-plan)
1. [Soal 1 — MOV dan Project Initiation (10%)](#soal-1--measurable-organizational-value-mov-dan-project-initiation)
2. [Soal 2 — Business Case dan Analisis Alternatif (10%)](#soal-2--business-case-dan-analisis-alternatif)
3. [Soal 3 — Stakeholder Management dan Governance (10%)](#soal-3--stakeholder-management-dan-tata-kelola-governance)
4. [Soal 4 — Integrasi PLC, SDLC, dan LLC (15%)](#soal-4--integrasi-plc-sdlc-dan-llc)
5. [Soal 5 — Scope Management dan Arsitektur Sistem (10%)](#soal-5--scope-management-dan-arsitektur-sistem)
6. [Soal 6 — WBS, Jadwal, dan Anggaran (10%)](#soal-6--work-breakdown-structure-wbs-jadwal-dan-anggaran)
7. [Soal 7 — Manajemen Tim Proyek dan Komunikasi (10%)](#soal-7--manajemen-tim-proyek-dan-komunikasi)
8. [Soal 8 — Manajemen Risiko, Kualitas, dan Pengadaan (10%)](#soal-8--manajemen-risiko-kualitas-dan-pengadaan)
9. [Soal 9 — Pengendalian Proyek (EVM) dan Perubahan (10%)](#soal-9--pengendalian-proyek-evm-dan-manajemen-perubahan-change-control)
10. [Soal 10 — Penutupan Proyek dan Evaluasi Manfaat (5%)](#soal-10--penutupan-proyek-project-closure-dan-evaluasi-manfaat-benefits-realization)

---
# Dokumen Perencanaan Proyek Terintegrasi (*Integrated Project Management Plan*)
## Platform Ekosistem Pendidikan Vokasi — **VokasiLink Indonesia** (Varian G)

**Acuan Konseptual:**
1. Jack T. Marchewka, *Information Technology Project Management*, 5th Edition (PLC, SDLC, LLC, MOV, Business Case, Project Charter, EVM, Closure & Value Evaluation).
2. Project Management Institute (PMI), *A Guide to the Project Management Body of Knowledge (PMBOK® Guide)*, 5th Edition (10 Knowledge Areas).
3. Regulasi & Standar Konteks Indonesia: UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), SKKNI / KKNI, KBJI (Klasifikasi Baku Jabatan Indonesia), serta kalender PPDB SMK dan SNBP/SNBT Vokasi.
4. Dokumen Pendamping Perancangan Teknis: **DPPL / Software Design Document (IEEE 1016)** — `DPPL_SDD_VokasiLink.md` / `VokasiLink_DPPL_SDD_Varian_G.docx`.

---

## Kontrol Dokumen (*Document Control*) & Lembar Pengesahan

### 1. Identitas & Riwayat Revisi Dokumen
| Atribut | Keterangan |
| :--- | :--- |
| **Kode Dokumen** | `VLK-IPMP-2026-VG` |
| **Versi / Status** | **Versi 2.0 — Final Baseline (Siap Sidang / Project Board)** |
| **Tanggal Pembaruan** | 15 Desember 2026 |
| **Pemilik Dokumen** | Project Manager — Konsorsium VokasiLink Indonesia |
| **Distribusi** | Executive Sponsor, Project Board, Pejabat Penentu Insentif (KPA), Tim Inti TI & Data, DPO, Perwakilan SMK/Kampus Pilot |

| Versi | Tanggal | Ringkasan Perubahan | Penyusun |
| :---: | :---: | :--- | :--- |
| `1.0` | Des 2026 | Penyusunan awal IPMP terintegrasi (Soal 1–10), jadwal ProjectLibre `.pod/.xml`, dan prototipe PWA `app/`. | Tim Proyek VokasiLink |
| `1.1` | Des 2026 | Penambahan analisis urgensi ekonomi kasar (*back-of-the-envelope*) vs BAC Rp1,5 M dan penyelarasan CBA 5 tahun. | Tim Proyek VokasiLink |
| `2.0` | Des 2026 | Penambahan *Document Control*, *Project Charter* formal standar Marchewka (Bab 1), perbaikan tautan relatif, serta integrasi referensi silang ke dokumen **DPPL / Software Design Document (IEEE 1016)**. | Project Manager |

### 2. Lembar Persetujuan (*Sign-Off*)
| Peran Tata Kelola | Nama / Jabatan | Status | Tanggal |
| :--- | :--- | :---: | :---: |
| **Executive Sponsor (Ketua Board)** | Direktur Eksekutif Konsorsium / Ditjen Vokasi | Menunggu Pengesahan | ____ / ____ / 2026 |
| **Project Manager (Penyusun)** | Project Manager VokasiLink Indonesia | Diserahkan | 15 / 12 / 2026 |
| **Senior User Representative** | Perwakilan MKKS SMK, Forum Vokasi & Disdik 3 Provinsi | Menunggu Review | ____ / ____ / 2026 |
| **Senior Supplier & DPO** | Solution Architect / Tech Lead & Data Protection Officer | Disetujui Teknis | 15 / 12 / 2026 |

---

## Ringkasan Eksekutif & Tabel Kunci Konsistensi Lintas Soal

Proyek **VokasiLink Indonesia** diinisiasi oleh konsorsium fiktif pemerintah pusat dan daerah untuk menghubungkan ekosistem **60 SMK, 12 Perguruan Tinggi Vokasi (D1–D4), 180 perusahaan, asosiasi industri, UMKM, inkubator bisnis, dan lembaga pembiayaan** yang melayani sekitar **18.000 lulusan per tahun** di **Jawa Timur, Sulawesi Selatan, dan Nusa Tenggara Timur (NTT)** pada lima sektor prioritas (*manufaktur, pengolahan pangan, maritim, pariwisata, dan layanan digital*).

Masalah inti yang dihadapi ekosistem bukan sekadar "belum adanya portal web", melainkan **asimetri informasi dan ketiadaan umpan balik berbasis hasil**: sekolah/kampus membuka jurusan berdasarkan popularitas atau kapasitas guru, calon siswa/keluarga sulit membandingkan prospek kerja nyata dan biaya, UMKM jarang mengiklankan lowongan formal, *tracer study* tidak konsisten (respons 55%), dan pemerintah membutuhkan dasar bukti yang akuntabel untuk mengarahkan insentif tanpa menelantarkan daerah tertinggal (3T).

### Urgensi Proyek: Perbandingan Biaya Proyek vs Dampak Ekonomi Kasar

Mengapa investasi proyek TI **Rp1,5 miliar** tidak boleh ditunda? Dengan cakupan ekosistem **18.000 lulusan per tahun** dan tingkat kebekerjaan awal 62% (artinya sekitar **38% atau ~6.840 lulusan** belum bekerja/berusaha), perhitungan kasar (*back-of-the-envelope*) yang **sangat konservatif** menunjukkan nilai ekonomi yang jauh melampaui biaya proyek:

| Parameter Perhitungan Kasar | Nilai | Keterangan Konservatif |
| :--- | :---: | :--- |
| **Dana Proyek TI (BAC — sekali bangun)** | **Rp1,5 Miliar** | Investasi 8 bulan (termasuk kontingensi 10%) |
| **Lulusan Menganggur yang Terserap (5% saja)** | **900 lulusan** | `5% × 18.000 lulusan` — jauh lebih konservatif dari target MOV (+8 poin persentase: 62% → 70%) |
| **Asumsi Gaji Bulanan Minimal** | **Rp2,0 Juta / bulan** | Lebih rendah dari median baseline (Rp3,2 jt) dan mendekati UMR terendah wilayah pilot (NTT Rp2,186 jt) |
| **Nilai Ekonomi yang Tercipta per Bulan** | **Rp1,8 Miliar / bulan** | `900 lulusan × Rp2.000.000/bulan` |
| **Perbandingan terhadap Dana Proyek (1 Bulan)** | **120% BAC (+Rp300 Juta)** | **Hanya dalam 1 bulan kerja, nilai ekonomi yang tercipta (Rp1,8 M) sudah mengembalikan seluruh biaya proyek (Rp1,5 M)** |

> **Makna Urgensi:** Cukup 5% lulusan menganggur (900 orang) berhasil memperoleh pekerjaan dengan gaji minimal Rp2 juta/bulan, dalam **1 bulan pertama saja** sudah tercipta nilai ekonomi **Rp1,8 miliar** (setara **Rp21,6 miliar/tahun** jika bertahan 12 bulan). Sebaliknya, setiap 1 bulan penundaan proyek berarti ekosistem kehilangan potensi nilai ekonomi rumah tangga miliaran rupiah. *(Catatan akuntabilitas: angka Rp1,8 miliar/bulan ini merupakan nilai ekonomi sosial/pendapatan rumah tangga lulusan yang tetap dipisahkan dari arus kas fiskal pemerintah dalam analisis CBA Soal 2c.)*

Untuk menjamin **konsistensi penuh lintas Soal 1 hingga Soal 10**, seluruh parameter kunci berikut dikunci dan dijadikan referensi tunggal di seluruh dokumen serta diimplementasikan langsung pada prototipe aplikasi VokasiLink Indonesia:

| Parameter Proyek | Nilai Terkunci (Single Source of Truth) | Referensi Lintas Soal |
| :--- | :--- | :--- |
| **Pendekatan Solusi Terpilih** | **Alternatif 3 — Kustomisasi Open Source** (Platform inti Rp950 jt/6 bln + Modul Offline-First PWA 3T, Integrasi/Keamanan UU PDP, Pilot & Pelatihan Rp400 jt + *Contingency Reserve* Rp150 jt) | Soal 2, Soal 5, Soal 6, Soal 8 |
| **Anggaran Total TI (BAC)** | **Rp1.500 juta** (*Cost Baseline* Rp1.350 jt + *Contingency Reserve* Rp150 jt = 10% BAC). **Terpisah** dari anggaran intervensi pendidikan (alat praktik, beasiswa, pelatihan pengajar). | Mandat, Soal 2, Soal 6, Soal 9 |
| **Durasi & Siklus Hidup** | **8 Bulan (32 Minggu)** — PLC Marchewka 5 Fase terintegrasi dengan *Hybrid Iterative-Incremental SDLC* (3 Iterasi) & *Learning Life Cycle (LLC)* + 4 *Stage Gates* | Mandat, Soal 4, Soal 6 |
| **Tim Inti Proyek** | **Maksimal 8 Personel Inti** (+ dukungan penasihat *subject-matter* eksternal paruh waktu tanpa melampaui batas personel inti) | Mandat, Soal 6, Soal 7 |
| **Cakupan Pilot (Bulan 1–8)** | **6 SMK + 3 Kampus Vokasi** merata di 3 wilayah: Jawa Timur (2 SMK, 1 Kampus), Sulawesi Selatan (2 SMK, 1 Kampus), NTT (2 SMK, 1 Kampus — area konektivitas terbatas/3T) | Mandat, Soal 4, Soal 5, Soal 6, Soal 9 |
| **Target MOV Utama (Pilot T+6/12 bln)** | Respons tracer `≥80%` (baseline `55%`); Bekerja/berusaha `≥70%` (`62%`); Kesesuaian kerja `≥58%` (`48%`); Median waktu kerja `≤4 bln` (`5 bln`); Usaha bertahan 12 bln `≥48%` (`40%`); Median pendapatan `≥Rp3,5 jt` (`Rp3,2 jt`); Mitra aktif `≥65%` (`35%`) | Soal 1, Soal 2, Soal 5, Soal 9, Soal 10 |
| **Patokan EVM Bulan 4** | `BAC = Rp1.500 jt`, `PV = Rp750 jt` (50% BAC), `EV = Rp540 jt`, `AC = Rp680 jt` → `CPI = 0,794`, `SPI = 0,720`, `CV = -Rp140 jt`, `SV = -Rp210 jt` | Soal 6, Soal 9 |
| **Prinsip Tata Kelola Mutlak** | (1) Sistem **tidak boleh otomatis menentukan penerima anggaran** (wajib keputusan pejabat berwenang / *human-in-the-loop*); (2) **Perlindungan data anak** SMK (<18 th) sesuai UU PDP; (3) **Anti-peringkat menyesatkan** dari sampel kecil (`n < 30`) | Mandat, Soal 3, Soal 5, Soal 8, Soal 9 |
| **Arsitektur Klien 3T** | **Offline-First Progressive Web App (PWA)** di HP Android berbasis **IndexedDB + Persistent Storage** + **Dual-Mode Sync** (REST API Idempoten saat mendapat sinyal + Ekspor/Impor CSV & JSON *Sneakernet Relay*) | Soal 5, Soal 8, Soal 9, Aplikasi Demo |

---

## Asumsi Perencanaan, Sumber Data & Trade-Off Strategis

### 1. Asumsi Utama Perencanaan
1. **Kalender Operasional & PPDB**: Proyek dimulai **Bulan 1 (Oktober)** dan ditargetkan diterima pada akhir **Bulan 8 (Mei)** sehingga *katalog program & prospek kerja pilot* siap digunakan sebelum puncak penerimaan peserta didik baru (PPDB SMK Mei–Juni dan seleksi Vokasi Tinggi Maret–Juli).
2. **Skala Kohort Pilot vs Skala Penuh**: 6 SMK dan 3 Kampus pilot mewakili ±**2.400 lulusan/tahun** (~13,3% dari 18.000 lulusan konsorsium). Skala penuh ke 60 SMK & 12 Kampus berlangsung bertahap pasca-proyek (Tahun 2: 50% jejaring / 9.000 lulusan; Tahun 3–5: 100% jejaring / 18.000 lulusan).
3. **Ketersediaan Data Administratif**: Karena akses API langsung ke sistem pemerintah (Dapodik, PDDikti, BPJS Ketenagakerjaan, OSS/NIB, Sakernas) **belum dijamin** pada awal proyek, arsitektur dibangun bertahap (*API-ready* dengan mekanisme impor *batch* CSV/JSON terstandar & rekonsiliasi manual teraudit pada fase pilot).
4. **Pemisahan Anggaran**: Anggaran intervensi pendidikan (diasumsikan Rp15 miliar/tahun di tingkat konsorsium untuk peralatan praktik, pelatihan instruktur, beasiswa, dan inkubasi) sepenuhnya berada di luar BAC TI Rp1,5 miliar dan dianalisis terpisah dalam *Business Case*.
5. **Tingkat Diskonto & Inflasi**: Analisis finansial 5 tahun menggunakan *social/public discount rate* **8% per tahun** (acuan suku bunga acuan/obligasi negara) dan seluruh perbandingan pendapatan lulusan dievaluasi dengan mempertimbangkan koreksi inflasi/UMR regional.

### 2. Kebutuhan Sumber Data Inti
- **Data Sekolah & Kampus**: Profil program keahlian/prodi, daya tampung, biaya riil pendidikan, jumlah guru/dosen bersertifikat industri, daftar mitra aktif, data kelulusan (pseudonim).
- **Data Lulusan (*Tracer Study* Longitudinal)**: Status kebekerjaan/wirausaha pada 3, 6, 12, dan 24 bulan, kesesuaian kompetensi, waktu tunggu kerja pertama, penghasilan bulanan, keberlangsungan usaha 12 bulan, dan kode sektor/wilayah.
- **Data Industri, UMKM & Inkubator**: Proyeksi kebutuhan kompetensi (SKKNI/KBJI), lowongan kerja/magang (termasuk saluran input ringan untuk UMKM non-formal), dan status inkubasi/pendanaan usaha baru.
- **Data Konteks Makro & Pembanding**: UMR/UMP Jawa Timur, Sulawesi Selatan, dan NTT; Tingkat Pengangguran Terbuka (TPT) per provinsi (BPS/Sakernas); serta sampel pembanding sekolah/kampus non-pilot untuk evaluasi kuasi-eksperimental.

### 3. Ringkasan Trade-Off Utama
1. **Cakupan Fitur vs Jadwal Pra-PPDB & Kualitas Data**: Alih-alih membangun semua usulan fitur sponsor sekaligus (termasuk prediksi AI/rekomendasi otomatis di Bulan 4), proyek memprioritaskan *fondasi data valid, katalog yang dipahami calon siswa, dan tracer offline-first yang andal*.
2. **Transparansi Publik vs Resistensi Sekolah & Privasi**: Keterbukaan prospek kerja bagi calon siswa diseimbangkan dengan *embargo verifikasi 14 hari* bagi sekolah/kampus, penyembunyian peringkat otomatis pada sampel kecil (`n < 30`), dan pseudonimisasi data anak.
3. **Kecepatan Deployment (SaaS) vs Kedaulatan Data & Dukungan Offline 3T**: Memilih Kustomisasi Open Source (6 bulan inti + 2 bulan integrasi/pilot) dibanding SaaS (3 bulan) mengorbankan kecepatan awal 3 bulan demi mendukung mode *offline-first* Android di NTT/Sulsel, kepatuhan penuh UU PDP, dan terbebas dari *vendor lock-in*.


---

# Soal 1 — Measurable Organizational Value (MOV) dan Project Initiation

**Bobot:** 10% | **PMBOK Knowledge Areas:** Integration Management, Stakeholder Management  
**Acuan Marchewka:** Bab 1 (*The Nature of IT Projects*), Bab 2 (*Conceptualizing and Initializing the IT Project — MOV & Project Charter*)

> **Konteks Masalah:** Sponsor menganggap keberhasilan proyek cukup diukur dari selesainya portal tepat waktu dalam 8 bulan. Dalam kerangka Marchewka, penyelesaian tepat waktu dan sesuai anggaran hanyalah *project management success* (tingkat operasional proyek), **bukan** *organizational value* (MOV). Portal yang selesai tepat waktu namun tidak dipahami calon siswa, memiliki respons *tracer* rendah (55%), atau tidak memperbaiki kesesuaian kompetensi tetap merupakan kegagalan bisnis.

---

## 1a. Prioritas Dampak Organisasi (*Impact Areas* Marchewka)

Dalam metodologi Marchewka, perumusan MOV diawali dengan menentukan **area dampak yang diinginkan** dan memeringkat prioritasnya sesuai mandat ekosistem VokasiLink Indonesia (pendidikan kejuruan publik berorientasi kebekerjaan dan daya dorong ekonomi daerah):

| Peringkat Prioritas | Area Dampak (Marchewka) | Rasional Prioritas dalam Konteks VokasiLink Indonesia | Indikator Representatif |
| :---: | :--- | :--- | :--- |
| **1 (Utama)** | **Social & Customer Impact** *(Dampak Sosial & Penerima Manfaat Utama)* | Mandat eksplisit menyatakan informasi utama ditujukan kepada **calon peserta didik, keluarga, lulusan, sekolah, dan kampus**, serta menjaga akses pendidikan daerah tertinggal (NTT, Sulsel, Jatim). Tanpa keputusan pilihan jurusan yang lebih baik dan kebekerjaan nyata lulusan, tujuan konsorsium gagal. | Peningkatan tingkat bekerja/berusaha, kesesuaian kompetensi, pemahaman calon siswa/ortu, dan partisipasi wilayah 3T. |
| **2 (Tinggi)** | **Strategic Impact** *(Dampak Strategis Kebijakan)* | Konsorsium ingin memutus pola pembukaan jurusan berbasis popularitas menjadi berbasis kebutuhan pasar kerja & daya dorong ekonomi regional (manufaktur, pangan, maritim, pariwisata, digital) melalui penyelarasan kurikulum dan alokasi insentif berbasis bukti. | Kenaikan proporsi program dengan mitra aktif, penyelarasan kompetensi SKKNI, dan rasio alokasi insentif berbasis bukti. |
| **3 (Menengah-Tinggi)** | **Operational Impact** *(Dampak Operasional Ekosistem)* | Mengatasi fragmentasi data lulusan, rendahnya respons *tracer study* (55%), rendahnya visibilitas lowongan UMKM informal, serta hambatan konektivitas terbatas melalui pengumpulan data *offline-first* yang terstandar. | Peningkatan respons *tracer* 6 bulan, keberhasilan sinkronisasi data 3T, kecepatan validasi katalog program. |
| **4 (Pendukung)** | **Financial Impact** *(Dampak Finansial & Nilai Ekonomi)* | Sebagai konsorsium publik, proyek tidak bertujuan mencari laba komersial, melainkan efisiensi belanja insentif pemerintah serta peningkatan nilai tambah ekonomi rumah tangga lulusan (pendapatan bulanan & keberlanjutan usaha baru). | Penghematan survei manual, efektivitas realokasi insentif, dan kenaikan pendapatan/ketahanan usaha lulusan. |

---

## 1b. Rumusan *Measurable Organizational Value* (MOV)

Sesuai kriteria Marchewka, MOV harus **terukur (*measurable*), disepakati (*agreed upon*), bernilai (*provides value*), dan dapat diverifikasi (*verifiable*)**, serta membedakan karakteristik **SMK** (jenjang menengah, banyak lulusan berusia <18 tahun saat lulus, dominan operator/teknisi/wirausaha mikro/studi lanjut) dan **Pendidikan Tinggi Vokasi D1–D4** (kompetensi teknis lanjutan/penyelia/terapan dan wirausaha rintisan skala lebih tinggi).

### Pernyataan MOV Resmi VokasiLink Indonesia

> **"Mewujudkan ekosistem informasi dan umpan balik pendidikan vokasi yang terpercaya, inklusif hingga wilayah berkonektivitas terbatas, dan dimanfaatkan secara nyata oleh sekolah, kampus, calon peserta didik, serta pembuat kebijakan — sehingga pada kohort pilot (6 SMK & 3 Kampus di Jawa Timur, Sulawesi Selatan, dan NTT) tercapai peningkatan respons *tracer study* 6 bulan dari 55% menjadi ≥80%, peningkatan proporsi lulusan bekerja/berusaha dari 62% menjadi ≥70% (SMK ≥68%; D1–D4 ≥74%), peningkatan kesesuaian kompetensi dari 48% menjadi ≥58% (SMK ≥55%; D1–D4 ≥64%), pemangkasan median waktu tunggu kerja pertama dari 5 bulan menjadi ≤4 bulan, peningkatan ketahanan usaha baru 12 bulan dari 40% menjadi ≥48%, peningkatan median pendapatan lulusan bekerja dari Rp3,2 juta menjadi ≥Rp3,5 juta (SMK ≥Rp3,1 jt; D1–D4 ≥Rp4,2 jt), serta peningkatan program bermitra aktif dari 35% menjadi ≥65% dalam horizon 6–12 bulan pasca-kelulusan kohort pilot (serta eskalasi ke 60 SMK & 12 Kampus dalam 24–36 bulan)."**

### Uji Kriteria MOV (Marchewka)
1. **Terukur (*Measurable*):** Setiap dimensi memiliki angka baseline, target numerik, denominator eksplisit, dan jendela waktu (akhir bulan 8 untuk kesiapan platform/mitra, T+6 bulan untuk kebekerjaan, T+12 bulan untuk ketahanan usaha).
2. **Disepakati (*Agreed Upon*):** Disahkan dalam *Project Charter* oleh Project Board yang mewakili Kemendikbudristek/Pemda (Sponsor), perwakilan SMK & Kampus Vokasi, Asosiasi Industri/UMKM, dan Inkubator.
3. **Bernilai (*Valuable*):** Menggeser definisi sukses dari sekadar "portal jadi tepat waktu" menjadi manfaat nyata bagi calon siswa (keputusan pendidikan berbasis prospek), lulusan (kerja lebih cepat & relevan), industri (pasokan talenta sesuai), dan pemerintah (insentif tepat sasaran).
4. **Dapat Diverifikasi (*Verifiable*):** Seluruh metrik diverifikasi melalui data kohort longitudinal terpseudonimisasi, audit sampling telepon/lapangan untuk non-responden, serta triangulasi data kemitraan/administratif.

---

## 1c. Matriks Indikator MOV, Denominator, Baseline, Target, Waktu & Penanggung Jawab

| Dimensi MOV | Indikator Kinerja | Definisi Operasional & Denominator | Baseline Simulasi | Target Pilot (T+6 / T+12 bln) | Target Skala Penuh (T+24–36 bln) | Waktu Pengukuran | Penanggung Jawab Pengukuran |
| :--- | :--- | :--- | :---: | :---: | :---: | :--- | :--- |
| **Kualitas Data & Inklusi (Prasyarat)** | **Respons *Tracer Study* 6 Bulan** | Jumlah lulusan kohort yang melengkapi *tracer* T+6 ÷ **Seluruh lulusan terdaftar dalam kohort** (bukan hanya yang punya HP/email aktif) | 55% | **≥80%** *(SMK ≥78%, D1–D4 ≥84%)* | ≥85% | T+6 bln pasca-lulus (juga dipantau T+3, T+12, T+24) | Operator SMK/Kampus & Tim Data Konsorsium |
| **Kebekerjaan** | **Bekerja atau Berusaha Aktif** | Jumlah responden yang berstatus *bekerja formal, bekerja informal, wirausaha aktif, atau keduanya* (eksklusif, tanpa hitung ganda) ÷ **Total responden *tracer* T+6** (dilaporkan pula estimasi terboboti *non-response*) | 62% | **≥70%** *(SMK ≥68%, D1–D4 ≥74%)* | ≥75% | T+6 bln & T+12 bln | Tim Evaluasi Manfaat Konsorsium |
| **Kualitas Kerja** | **Kesesuaian Kompetensi dengan Pekerjaan** | Jumlah lulusan bekerja yang tugas utamanya selaras dengan peta kompetensi SKKNI/KKNI program (skala ≥3 dari 4, diverifikasi KBJI) ÷ **Responden yang bekerja** | 48% | **≥58%** *(SMK ≥55%, D1–D4 ≥64%)* | ≥65% | T+6 bln & T+12 bln | Pokja Kurikulum & Asosiasi Industri |
| **Kecepatan Penyerapan** | **Median Waktu Memperoleh Pekerjaan Pertama** | Nilai tengah (median, bulan) dari tanggal kelulusan hingga mulai pekerjaan pertama yang dibayar/produktif; dihitung pada **lulusan bekerja** | 5 bulan | **≤4,0 bulan** *(SMK ≤4,2 bln, D1–D4 ≤3,5 bln)* | ≤3,5 bulan | T+6 bln & T+12 bln | Tim Data Konsorsium |
| **Usaha Aktif & Ketahanan** | **Usaha Baru Bertahan 12 Bulan** | Jumlah usaha rintisan lulusan yang masih bertransaksi/beroperasi aktif pada T+12 ÷ **Total usaha baru yang terpantau/terdaftar pada T+3/T+6** | 40% | **≥48%** *(SMK ≥45%, D1–D4 ≥52%)* | ≥55% | T+12 bln & T+24 bln | Inkubator Bisnis & Lembaga Pembiayaan |
| **Daya Dorong Ekonomi** | **Median Pendapatan Bulanan Lulusan Bekerja** | Nilai tengah pendapatan bersih bulanan (upah + laba bersih usaha utama) dalam Rupiah nominal & **riil (disesuaikan rasio terhadap UMR kabupaten/kota)**; denominator: **lulusan bekerja/berusaha yang melaporkan pendapatan** | Rp3,2 juta | **≥Rp3,5 juta** *(SMK ≥Rp3,1 jt; D1–D4 ≥Rp4,2 jt; rasio ≥1,08× UMR)* | ≥Rp3,9 juta (riil) | T+6 bln, T+12 bln, T+24 bln | Ekonom Ketenagakerjaan & Pemda |
| **Ekosistem Kemitraan** | **Program dengan Mitra Aktif** | Jumlah program keahlian SMK/prodi D1–D4 yang memiliki minimal 1 aktivitas nyata dalam 12 bulan (magang terstruktur, sinkronisasi kurikulum, rekrutmen, atau kelas industri — bukan sekadar MoU kertas) ÷ **Total program/prodi** | 35% | **≥65%** (akhir Bulan 8 / T+6) | ≥75% | Bulan 8 (Go-Live Pilot) & Tahunan | Koordinator Kemitraan Industri/UMKM |

> **Catatan Pemisahan SMK vs Vokasi Tinggi (D1–D4):** Semua agregat konsorsium **wajib disertai disagregasi jenjang (SMK vs D1–D4) dan wilayah (Jatim, Sulsel, NTT)** karena lulusan SMK sebagian melanjutkan kuliah (*studi lanjut*) dan menghadapi UMR daerah yang jauh berbeda (misalnya UMR Surabaya vs NTT), sehingga angka gabungan tunggal dapat menutupi ketimpangan regional.

---

## 1d. Rancangan Pengukuran Kohort Berulang (3, 6, 12, dan 24 Bulan)

Pengukuran dilakukan secara **longitudinal berbasis panel kohort** (*Cohort ID* pseudonim tunggal yang melacak lulusan yang sama pada T+3, T+6, T+12, dan T+24 bulan):

### 1. Strategi Penanganan Non-Respons (*Non-Response Bias Mitigation*)
- **Multi-Kanal & Beban Survei Rendah (*Micro-Survey* ≤3 menit):**
  - *Gelombang 1 (Hari 1–7):* Tautan ringan mobile-web / WhatsApp bot / SMS singkat (~8 pertanyaan inti).
  - *Gelombang 2 (Hari 8–14):* Pengingat melalui guru wali kelas / pembimbing akademik / jaringan alumni (kepercayaan tinggi).
  - *Gelombang 3 (Hari 15–30 — Khusus Wilayah 3T/Tanpa Sinyal):* Enumerator/operator SMK menggunakan **aplikasi offline-first VokasiLink PWA di HP Android** saat kunjungan desa/kecamatan atau via *batch* CSV sekolah.
- **Koreksi Statistik Non-Respons:**
  - Dilakukan **Sub-sampel Tindak Lanjut Intensif** (*Intensive Follow-Up Subsample*) pada 15% non-responden acak melalui kunjungan/telepon untuk mengukur apakah non-responden berbeda secara sistematis dari responden awal.
  - Menggunakan **Inverse Probability Weighting (IPW)** berdasarkan karakteristik administratif yang diketahui untuk 100% kohort (wilayah, jurusan, jenis kelamin, nilai kelulusan, status beasiswa/KIP) serta melaporkan **Lee Bounds** (rentang batas atas–bawah) apabila tingkat respons <75%.

### 2. Klasifikasi Status Eksklusif (Anti-Penghitungan Ganda & Penanganan Kasus Khusus)
Agar tidak terjadi penghitungan ganda (*double-counting*) antara pekerja-wirausaha dan agar pekerjaan informal serta kerja sambil studi terpotret akurat, setiap responden dicatat dalam **2 variabel: (a) Status Utama Mutually Exclusive (sum = 100%)** dan **(b) Indikator Aktivitas Sekunder (multi-label)**:

| Kode Status Utama (Mutually Exclusive) | Kriteria Operasional | Penghitungan pada KPI "Bekerja/Berusaha Aktif" |
| :--- | :--- | :--- |
| `S1` — **Bekerja Formal** | Bekerja ≥15 jam/minggu dengan perjanjian kerja tertulis / slip gaji / terdaftar BPJS TK | Dihitung **1×** (Pekerja) |
| `S2` — **Bekerja Informal** | Bekerja di UMKM, pekerja lepas (*freelance*), nelayan/tani pengolahan, atau pekerja keluarga berbayar ≥15 jam/minggu tanpa kontrak formal — *ditangkap melalui pertanyaan aktivitas konkret ("apakah minggu lalu melakukan pekerjaan menghasilkan uang?"), bukan istilah "pegawai"* | Dihitung **1×** (Pekerja — dipisah sub-indikator formal vs informal) |
| `S3` — **Wirausaha Aktif** | Menjalankan usaha sendiri/kelompok dengan transaksi riil dalam 30 hari terakhir (dicatat *business_id* untuk dilacak ketahanan T+12) | Dihitung **1×** (Wirausaha) |
| `S4` — **Bekerja sekaligus Wirausaha** | Memenuhi kriteria bekerja (`S1/S2`) **DAN** menjalankan usaha (`S3`) secara bersamaan | Dihitung **tepat 1×** pada indikator gabungan "Bekerja/Berusaha Aktif" (anti *double-counting*!), namun dicatat terpisah pada sub-indikator pekerja dan sub-indikator *cohort* usaha baru |
| `S5` — **Kerja Sambil Studi** | Terdaftar aktif di pendidikan lanjutan (mis. lulusan SMK masuk D3/D4) **DAN** bekerja/berusaha ≥15 jam/minggu | Dilaporkan **terpisah** dalam statistik resmi (dihitung dalam *ekonomi produktif*, dengan sensitivitas terpisah apakah dimasukkan ke denominator pencari kerja penuh waktu) |
| `S6` — **Studi Lanjut Penuh Waktu** | Melanjutkan pendidikan tanpa bekerja (khususnya signifikan pada SMK) | **Dikeluarkan** dari denominator "pencari kerja" (dilaporkan sebagai jalur transisi positif tersendiri, bukan pengangguran) |
| `S7` — **Mencari Kerja / Belum Bekerja** | Tidak bekerja, tidak berusaha, tidak studi penuh waktu | Dihitung **0** pada KPI bekerja/berusaha |

---

## 1e. Membedakan Kontribusi Platform & Intervensi dari Perubahan Ekonomi Eksternal

Perubahan makroekonomi (pertumbuhan PDB regional, panen/musim pariwisata, kenaikan UMR, atau masuknya pabrik baru di Jawa Timur/Sulawesi Selatan) dapat menaikkan kebekerjaan lulusan **meskipun platform tidak berkontribusi apa pun**. Oleh karena itu, VokasiLink menerapkan rancangan **Evaluasi Dampak Kuasi-Eksperimental Bertingkat**:

1. **Kelompok Pembanding (*Difference-in-Differences* — DiD):**
   - Membandingkan perubahan indikator (sebelum vs sesudah proyek) pada **9 institusi pilot (6 SMK + 3 Kampus)** melawan **kelompok pembanding (*comparison group*)** yang terdiri atas **9–12 SMK/Kampus non-pilot** dari jaringan konsorsium (sisa 54 SMK & 9 Kampus) yang dipadankan (*Propensity Score Matching*) berdasarkan provinsi, klaster sektor, ukuran sekolah, dan baseline kebekerjaan.
   - Persamaan atribusi:
     $$\Delta_{\text{DiD}} = \left(\bar{Y}_{\text{pilot, pasca}} - \bar{Y}_{\text{pilot, pra}}\right) - \left(\bar{Y}_{\text{pembanding, pasca}} - \bar{Y}_{\text{pembanding, pra}}\right)$$
   - Tren makroekonomi daerah (kenaikan UMR, musim pariwisata, inflasi) yang memengaruhi kedua kelompok secara paralel akan otomatis tereliminasi.
2. **Pemisahan Kontribusi "Platform Informasi" vs "Intervensi Kebijakan/Anggaran":**
   - Melakukan **Analisis Kontribusi (*Contribution Analysis*)** dengan melacak jalur mekanisme perantara (*intermediate behavioral metrics*):
     - *Jalur Platform Saja:* Apakah calon siswa yang membuka katalog memilih prodi berprospek tinggi lebih sering daripada yang tidak? Apakah lulusan yang melamar lewat portal mitra mendapat kerja lebih cepat daripada yang tidak memakai portal?
     - *Jalur Intervensi Kebijakan:* Membandingkan program di sekolah pilot yang **hanya menggunakan platform** vs yang **menerima paket intervensi tambahan** (alat praktik, pelatihan pengajar, atau inkubasi) menggunakan data penerima intervensi yang dicatat terpisah.
3. **Kontrol Indikator Makro & Musiman:**
   - Seluruh laporan pendapatan dinormalisasi menggunakan **rasio terhadap UMR kabupaten/kota** dan **IHK regional**, serta dibandingkan pada bulan kalender yang sama (menghindari bias musiman sektor maritim dan pariwisata).

---

## Project Charter Formal — VokasiLink Indonesia (Standar Marchewka Bab 2 & 4)

Sebagai dokumen otorisasi resmi proyek (*Project Charter*) sesuai kerangka Jack T. Marchewka, berikut adalah ringkasan mandat yang mengikat Sponsor, Project Board, dan Project Manager sejak Fase 1 (*Conceptualize & Initialize*):

| Elemen Project Charter | Penetapan Resmi Proyek VokasiLink Indonesia |
| :--- | :--- |
| **Nama & Kode Proyek** | Platform Ekosistem Pendidikan Vokasi — **VokasiLink Indonesia** (`VLK-2026-PILOT-VG`) |
| **Sponsor & Pemilik Manfaat** | Konsorsium Pemerintah Pusat (Ditjen Vokasi/Bappenas) & Pemda Jawa Timur, Sulawesi Selatan, dan NTT |
| **Project Manager & Otoritas** | **Project Manager (PM)** berwenang penuh mengelola eksekusi harian, tim inti maks. 8 orang, jadwal WBS, dan pencairan *Contingency Reserve* ≤Rp50 juta. Perubahan scope, jadwal >2 minggu, atau biaya >Rp50 juta wajib disetujui **CCB / Project Board**. PM **tidak berwenang** menetapkan penerima insentif pendidikan (kewenangan mutlak Pejabat/KPA). |
| **Pernyataan MOV Ringkas** | Pada kohort pilot (6 SMK & 3 Kampus di Jatim, Sulsel, NTT), menaikkan respons *tracer* 6 bln `55% → ≥80%`, kebekerjaan/wirausaha `62% → ≥70%`, kesesuaian kompetensi `48% → ≥58%`, mempercepat waktu tunggu kerja `5 → ≤4 bln`, ketahanan usaha 12 bln `40% → ≥48%`, median pendapatan `Rp3,2 jt → ≥Rp3,5 jt`, dan mitra aktif `35% → ≥65%`. |
| **Pendekatan & Ruang Lingkup Utama (*In-Scope*)** | **Alternatif 3 (Kustomisasi Open Source)** dengan arsitektur *Hub-and-Spoke* terpseudonim & **Offline-First PWA Android** untuk 6 SMK + 3 Kampus pilot: Katalog Program pra-PPDB, *Tracer Study* 3/6/12/24 bln (anti hitung ganda), Portal Mitra/UMKM 60 dtk, Dashboard Kesenjangan (SKKNI/KBJI, *k-anonymity*), Pelacakan Usaha, Simulator Insentif (*Human-in-the-Loop*), dan *Batch Adapter* administratif. |
| **Batasan Luar Lingkup (*Out-of-Scope*)** | Otomatisasi penetapan penerima anggaran tanpa pejabat; fitur prediksi AI/rekomendasi otomatis prodi (Fase 2); integrasi transaksi kredit perbankan langsung; *rollout* penuh 60 SMK & 12 Kampus dalam 8 bulan; serta anggaran intervensi pendidikan (alat praktik, beasiswa, pelatihan guru). |
| **Durasi & Tonggak Utama (*Milestones*)** | **8 Bulan (32 Minggu: Okt–Mei)** — `M1` Charter (Mgg 2), `M2/SG-1` Arsitektur & ADR (Mgg 8), `M3/SG-2` EVM & Pilot Bl. 4 (Mgg 16), `M4/SG-3` Sync ≥98% & Analitik (Mgg 24), `M5/SG-4` Go-Live Pra-PPDB (Mgg 30), `M6` Serah Terima & Closure (Mgg 32). |
| **Plafon Anggaran & SDM** | **BAC Rp1.500 juta** (*Cost Baseline* Rp1.350 jt + *Contingency Reserve* Rp150 jt), terpisah dari anggaran intervensi pendidikan. **Tim Inti: maks. 8 personel** (+ vendor *open-source* berbasis *milestone* & penasihat paruh waktu). |
| **Asumsi & Risiko Kunci** | Akses API pemerintah belum dijamin di awal (dimitigasi *Dual-Mode Batch* CSV/JSON); konektivitas terbatas di NTT/Sulsel (dimitigasi PWA *offline-first*); data siswa SMK <18 th tunduk penuh pada UU PDP No. 27/2022; risiko resistensi sekolah dimitigasi embargo 14 hari & *small-sample guard* (`n < 30`). |
| **Otorisasi / Pengesahan** | **Disetujui oleh:** Executive Sponsor (Ketua Project Board) & Perwakilan 3 Pemda — **Diterima oleh:** Project Manager VokasiLink Indonesia. |

---

## Ringkasan Artefak Soal 1
- **Artefak 1.1:** Pernyataan MOV Terintegrasi (SMK & Vokasi Tinggi) & *Project Charter* Formal — Bagian 1b & Charter.
- **Artefak 1.2:** Matriks Pengukuran Indikator MOV, Denominator, Baseline, Target & Penanggung Jawab — Bagian 1c.
- **Artefak 1.3:** Rancangan Evaluasi Manfaat Longitudinal Kohort (3/6/12/24 bln) & Desain Kuasi-Eksperimental DiD — Bagian 1d–1e.


---

# Soal 2 — Business Case dan Analisis Alternatif

**Bobot:** 10% | **PMBOK Knowledge Areas:** Integration, Cost, Procurement, Risk Management  
**Acuan Marchewka:** Bab 3 (*Developing the Project Charter and Baseline Plan — Developing the Business Case, Financial & Scoring Models*)

> **Alternatif yang Diberikan dalam Kasus:**
> 1. **Alternatif 1 — Bangun Sendiri (*Custom Build*):** Rp1.400 juta / 8 bulan *(plus kebutuhan kontingensi & operasional)*
> 2. **Alternatif 2 — SaaS (*Software-as-a-Service*):** Rp450 juta / 3 bulan + Rp240 juta/tahun *(plus konfigurasi/pilot lokal)*
> 3. **Alternatif 3 — Kustomisasi *Open Source*:** Rp950 juta / 6 bulan *(core platform, dilengkapi paket offline-first 3T, integrasi UU PDP, pilot & kontingensi dalam plafon Rp1.500 juta / 8 bulan)*
> 4. **Alternatif 4 — Digitalisasi Bertahap:** Rp700 juta / 5 bulan *(fase awal parsial, diikuti fase lanjutan Tahun 1–2)*

---

## 2a. Kriteria Evaluasi Berbasis MOV, Interoperabilitas, Akses & Keberlanjutan

Sesuai panduan Marchewka dalam menyusun *Business Case*, kriteria penilaian diturunkan langsung dari **MOV (Soal 1)**, **mandat konektivitas terbatas**, dan **kendala tata kelola/privasi**:

| Kode | Kriteria Evaluasi | Bobot | Definisi & Rasional Penilaian |
| :---: | :--- | :---: | :--- |
| **K1** | **Kesesuaian dengan MOV & Kebutuhan Fungsional Inti** | **25%** | Kemampuan menyeluruh memenuhi katalog prospek kerja, *tracer* longitudinal 3/6/12/24 bln (anti hitung ganda), portal mitra/UMKM, dan analitik kesenjangan kompetensi sebelum siklus PPDB. |
| **K2** | **Interoperabilitas, Portabilitas Data & Risiko *Vendor Lock-in*** | **20%** | Keterbukaan skema data, dukungan standar API & ekspor *batch* (CSV/JSON/SQL), kemudahan integrasi Dapodik/PDDikti/SKKNI, serta kemudahan *vendor exit*. |
| **K3** | **Aksesibilitas Wilayah 3T & Dukungan *Offline-First*** | **15%** | Kemampuan operasional penuh pada sekolah/wilayah berkonektivitas terbatas (NTT, Sulsel) melalui aplikasi klien ringan (*offline-first PWA*, penyimpanan permanen lokal, dan sinkronisasi *dual-mode* API/CSV). |
| **K4** | **Privasi Data Anak (UU PDP) & Kontrol Tata Kelola** | **15%** | Kemampuan menerapkan pseudonimisasi kohort, *masking* data siswa SMK (<18 th), RBAC ketat, *small-sample guard* (`n < 30`), dan pemisahan keputusan pejabat (*human-in-the-loop*). |
| **K5** | **Keberlanjutan Finansial & TCO 5 Tahun** | **15%** | Efisiensi *Total Cost of Ownership* (CapEx + OpEx 5 tahun) serta ketersediaan *buffer* kontingensi dalam batas plafon proyek Rp1,5 miliar. |
| **K6** | **Kelayakan Jadwal (≤8 Bulan Pra-PPDB) & Risiko Eksekusi** | **10%** | Realisme penyelesaian pilot 6 SMK + 3 Kampus sebelum siklus penerimaan peserta didik baru dengan maksimal 8 personel inti. |
| | **Total Bobot** | **100%** | |

---

## 2b. *Weighted Scoring Model* (Decision Matrix)

Skala penilaian **0–100** per kriteria (100 = sangat memenuhi, 0 = tidak memenuhi).

| Kriteria | Bobot | Alt 1: Bangun Sendiri (Rp1,4M/8 bln) | Alt 2: SaaS (Rp450jt/3 bln + Rp240jt/th) | **Alt 3: Kustomisasi Open Source (Rp950jt/6 bln + paket pilot/kontingensi)** | Alt 4: Digitalisasi Bertahap (Rp700jt/5 bln) |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **K1. Kesesuaian MOV & Fungsional Inti** | 25% | 88 (22,00) | 65 (16,25) | **90 (22,50)** | 68 (17,00) |
| **K2. Interoperabilitas & Portabilitas** | 20% | 90 (18,00) | 50 (10,00) | **92 (18,40)** | 70 (14,00) |
| **K3. Akses 3T & *Offline-First*** | 15% | 90 (13,50) | 45 (6,75) | **92 (13,80)** | 72 (10,80) |
| **K4. Privasi UU PDP & Tata Kelola** | 15% | 92 (13,80) | 55 (8,25) | **90 (13,50)** | 75 (11,25) |
| **K5. Keberlanjutan & TCO 5 Tahun** | 15% | 60 (9,00) | 62 (9,30) | **84 (12,60)** | 80 (12,00) |
| **K6. Kelayakan Jadwal ≤8 Bln** | 10% | 55 (5,50) | 92 (9,20) | **86 (8,60)** | 82 (8,20) |
| **TOTAL SKOR TERBOBOT** | **100%** | **81,80** | **59,75** | **89,40 *(TERTINGGI)*** | **73,25** |
| **Peringkat** | | **#2** | **#4** | **#1 (DIREKOMENDASIKAN)** | **#3** |

### Analisis Ringkas Perbandingan Alternatif
- **Alt 1 (Bangun Sendiri — 81,80):** Fleksibel secara teknis, tetapi biaya inti Rp1,4 miliar menyisakan ruang kontingensi hanya Rp100 juta (6,7%) dan sangat rentan molor melampaui tenggat 8 bulan pra-PPDB dengan tim inti maksimal 8 orang.
- **Alt 2 (SaaS — 59,75):** Tercepat *go-live* (3 bulan), namun fatal pada kriteria strategis: *SaaS generik* umumnya tidak mendukung arsitektur *offline-first* kustom untuk desa 3T NTT, berisiko *vendor lock-in* tinggi (biaya langganan berulang Rp240 jt/th + biaya kustomisasi tinggi), dan menuntut kompromi kedaulatan/privasi data anak.
- **Alt 3 (Kustomisasi Open Source — 89,40):** Titik optimal (*sweet spot*). Memanfaatkan fondasi *open-source* teruji untuk portal, analitik, dan manajemen kohort (Rp950 juta/6 bulan), sehingga 2 bulan sisanya + sisa anggaran Rp550 juta dapat difokuskan secara terukur pada **modul *offline-first* PWA, keamanan UU PDP, integrasi data, pilot 6 SMK + 3 Kampus, pelatihan (Rp400 jt)**, serta ***contingency reserve* 10% (Rp150 jt)** → **Total BAC tepat Rp1.500 juta dalam 8 bulan**. Bebas lisensi per-kursi saat *scale-up* ke 60 SMK & 12 Kampus!
- **Alt 4 (Digitalisasi Bertahap — 73,25):** Murah di awal (Rp700 jt/5 bln), tetapi gagal menghadirkan integrasi penuh katalog-mitra-*tracer* sebelum siklus PPDB, berisiko menurunkan antusiasme sponsor dan memerlukan belanja fase lanjutan yang hampir menyamai Alternatif 3.

---

## 2c. Analisis Biaya dan Manfaat 5 Tahun (*Cost–Benefit Analysis*)

Untuk menjaga disiplin akuntabilitas publik sesuai instruksi soal, analisis finansial 5 tahun untuk **Alternatif 3 (Kustomisasi Open Source)** **memisahkan secara ketat tiga pos yang berbeda**:
1. **Arus Kas Pemerintah — Pos Proyek & Operasional TI (CapEx & OpEx TI + Penghematan Administrasi Langsung + Efisiensi Alokasi Kebijakan)**;
2. **Anggaran Intervensi Pendidikan** (Rp15.000 juta/tahun — alat praktik, pelatihan guru, beasiswa, inkubasi) dicatat **terpisah di luar arus kas TI**;
3. **Manfaat Ekonomi Lulusan (*Social/Economic Return*)** yang dinikmati langsung oleh lulusan/rumah tangga, **tidak dicampur sebagai pendapatan kas pemerintah**.

### Asumsi Pemodelan Finansial (Alternatif 3, Tingkat Diskonto $r = 8\%$)
- **Investasi Proyek TI (Tahun 0 / 8 Bulan, BAC):** Rp1.500 juta (Kustomisasi Inti Open-Source Rp950 jt + Modul Offline-First/Integrasi/Keamanan/Pilot/Pelatihan Rp400 jt + *Contingency Reserve* Rp150 jt).
- **OpEx TI Tahun 1–5:** Tahun 1 Rp260 juta (masa transisi pilot → awal eskalasi); Tahun 2–5 Rp280 juta/tahun (server/cloud nasional, keamanan, pemeliharaan kode, dukungan lapangan 3 wilayah untuk 60 SMK & 12 Kampus).
- **Pos A1 — Penghematan Fiskal Langsung TI (*Direct Fiscal Savings*):** Penghapusan biaya survei *tracer* kertas/manual di 60 SMK & 12 kampus serta otomasi pelaporan administratif konsorsium (Th 1: Rp220 jt; Th 2: Rp460 jt; Th 3: Rp680 jt; Th 4: Rp720 jt; Th 5: Rp760 jt).
- **Pos A2 — Nilai Efisiensi Alokasi Intervensi (*Allocative Efficiency Gain*):** Menghindari salah sasaran belanja intervensi pendidikan (1% pada Th 1 hingga 6% pada Th 5 dari anggaran intervensi Rp15.000 jt/th → Rp150 jt s.d. Rp900 jt/th).
- **Pos B — Anggaran Intervensi Pendidikan (TERPISAH / Memo):** Rp15.000 juta/tahun (bukan biaya TI, namun prasyarat sinergi dampak).
- **Pos C — Manfaat Ekonomi Lulusan (TERPISAH dari Kas Pemerintah):** Cakupan kohort meningkat dari 2.400 lulusan (Th 1 pilot) → 9.000 lulusan (Th 2) → 18.000 lulusan/tahun (Th 3–5). Dengan faktor atribusi bersih platform konservatif **25%** (setara percepatan waktu tunggu kerja + premi kesesuaian kompetensi neto **Rp350.000/lulusan tercakup/tahun**), diperoleh nilai ekonomi rumah tangga lulusan Rp840 jt (Th 1) hingga Rp6.300 jt/tahun (Th 3–5).

### Tabel Arus Kas & Manfaat 5 Tahun (dalam Rp Juta, Diskonto $r = 8\%$)

| Komponen (Rp Juta) | Th 0 (8 bln) | Th 1 | Th 2 | Th 3 | Th 4 | Th 5 | Total Nominal | Total PV (8%) |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| *Faktor Diskonto* $1/(1+0{,}08)^t$ | 1,0000 | 0,9259 | 0,8573 | 0,7938 | 0,7350 | 0,6806 | — | — |
| **1. Biaya TI Pemerintah (CapEx + OpEx)** | **(1.500)** | **(260)** | **(280)** | **(280)** | **(280)** | **(280)** | **(2.880)** | **(2.599,44)** |
| **2a. Penghematan Fiskal Langsung TI** | 0 | 220 | 460 | 680 | 720 | 760 | 2.840 | 2.184,35 |
| **2b. Efisiensi Alokasi Insentif (1–6%)** | 0 | 150 | 450 | 750 | 825 | 900 | 3.075 | 2.338,99 |
| **Arus Kas Bersih Pemerintah (2a + 2b − 1)** | **(1.500)** | **+110** | **+630** | **+1.150** | **+1.265** | **+1.380** | **+3.035** | **+1.923,90** |
| *Arus Kas Kumulatif Pemerintah (Nominal)* | *(1.500)* | *(1.390)* | *(760)* | *+390* | *+1.655* | *+3.035* | — | — |
| **3. [TERPISAH] Manfaat Ekonomi Lulusan** | 0 | 840 | 3.150 | 6.300 | 6.300 | 6.300 | 22.890 | 17.397,90 |
| **4. [MEMO TERPISAH] Anggaran Intervensi Pendidikan** | 0 | 15.000 | 15.000 | 15.000 | 15.000 | 15.000 | 75.000 | *(Di luar kas TI)* |

### Ringkasan Indikator Kelayakan Finansial (Alternatif 3)
1. **Perspektif Penghematan Administrasi TI Murni (Pos 2a saja vs Biaya TI):**
   - $\text{NPV}_{\text{fiskal murni}} = \text{Rp2.184,35 jt} - \text{Rp2.599,44 jt} = \mathbf{-Rp415,09\text{ juta}}$.
   - *Interpretasi Kritis:* Proyek informasi publik **tidak dapat dibenarkan hanya dari penghematan kertas/admin TI**; nilai sesungguhnya muncul ketika data benar-benar dipakai memperbaiki kualitas alokasi kebijakan dan kebekerjaan lulusan!
2. **Perspektif Pemerintah Terintegrasi (Penghematan Fiskal + Efisiensi Alokasi Insentif vs Biaya TI):**
   - $\text{NPV}_{\text{pemerintah}} = \mathbf{+Rp1.923,90\text{ juta}}$ (positif kuat)
   - $\text{BCR}_{\text{pemerintah}} = 4.523,34 / 2.599,44 = \mathbf{1,74\times}$
   - $\text{ROI}_{\text{PV pemerintah}} = \mathbf{+74,0\%}$
   - ***Payback Period* (Nominal):** $2 + (760 / 1.150) = \mathbf{2,66\text{ tahun}}$ (~2 tahun 8 bulan pasca-Go-Live).
3. **Perspektif Ekonomi Sosial Total (Pemerintah + Manfaat Ekonomi Lulusan vs Biaya TI):**
   - $\text{NPV}_{\text{sosial}} = \mathbf{+Rp19.321,80\text{ juta}}$; $\text{BCR}_{\text{sosial}} = \mathbf{8,43\times}$ (menegaskan dampak ekonomi regional yang sangat tinggi meski memakai asumsi atribusi konservatif 25%).

> **Uji Kewajaran Urgensi (*Back-of-the-Envelope Check*):** Sebagai perbandingan intuitif terhadap biaya proyek **Rp1,5 miliar** (BAC), apabila VokasiLink membantu hanya **5%** dari **18.000 lulusan/tahun** yang sebelumnya menganggur (**900 lulusan**) mendapatkan pekerjaan dengan gaji konservatif **Rp2 juta/bulan**, maka nilai ekonomi yang dihasilkan mencapai **$5\% \times 18.000 \times \text{Rp2 juta} = \text{Rp1,8 miliar/bulan}$**. Artinya, **hanya dalam 1 bulan pertama bekerja**, nilai ekonomi rumah tangga lulusan (**Rp1,8 miliar**) sudah melampaui seluruh biaya proyek (**Rp1,5 miliar**, surplus +Rp300 juta). Sesuai disiplin akuntabilitas di atas, angka ini diklasifikasikan pada **Pos 3 (Manfaat Ekonomi Lulusan)** dan tidak dicampur ke arus kas fiskal pemerintah.

---

## 2d. Analisis Sensitivitas (*Sensitivity Analysis*)

Menguji ketahanan keputusan **Alternatif 3** terhadap tiga ketidakpastian utama proyek (*respons tracer*, *tingkat adopsi sekolah/mitra*, dan *lonjakan biaya integrasi*):

| Skenario Uji Sensitivitas | Perubahan Parameter | PV Biaya TI (Rp Jt) | NPV Pemerintah (F+A, Rp Jt) | BCR Pemerintah | NPV Sosial Total (Rp Jt) | Status Kelayakan |
| :--- | :--- | :---: | :---: | :---: | :---: | :--- |
| **1. Base Case (Rencana)** | Respons ≥80%, adopsi sesuai target, biaya sesuai BAC | 2.599,4 | **+1.923,9** | **1,74** | +19.321,8 | Sangat Layak |
| **2. Respons *Tracer* Rendah** | Respons stagnan di 62% → kualitas data & manfaat turun −35% | 2.599,4 | **+340,7** | **1,13** | +11.649,4 | Layak Marginal (Risiko Tinggi) |
| **3. Adopsi Sekolah/Mitra Rendah** | Adopsi sekolah/industri −40% → manfaat turun −40% | 2.599,4 | **+114,6** | **1,04** | +10.553,3 | Nyaris Impas (Kritis!) |
| **4. Lonjakan Biaya Integrasi** | CapEx +30% (+Rp450 jt) & OpEx +20% (akses API sulit) | 3.269,3 | **+1.254,0** | **1,38** | +18.651,9 | Tetap Layak |
| **5. Skenario Pesimis Gabungan** | Adopsi −40%, CapEx +25%, OpEx +15% sekaligus | 3.139,4 | **−425,4** | **0,86** | +10.013,4 | **Tidak Layak secara Fiskal** |

**Temuan Kunci Sensitivitas:** Proyek **jauh lebih sensitif terhadap faktor adopsi & respons *tracer*** dibandingkan pembengkakan biaya integrasi teknis. Kenaikan biaya +30% masih menyisakan BCR Pemerintah `1,38`, sedangkan kegagalan adopsi (−40%) langsung meruntuhkan BCR ke `1,04`. Hal ini menjadi dasar kuat mengapa di **Soal 3, 4, dan 9**, investasi pada *change management*, *offline-first UX*, dan pemahaman calon siswa diprioritaskan di atas fitur teknis canggih seperti AI.

---

## 2e. Rekomendasi Alternatif dan Kondisi Pembalik Pilihan (*Tipping Conditions*)

### Rekomendasi Resmi
Pilih **Alternatif 3 — Kustomisasi *Open Source*** (Rp950 juta/6 bulan platform inti + Rp400 juta modul *offline-first* 3T, integrasi data, keamanan UU PDP, pilot & pelatihan + Rp150 juta *contingency reserve* = **BAC Rp1.500 juta / 8 bulan**) karena meraih skor tertinggi (**89,40**), memberikan NPV Pemerintah positif (+Rp1,92 M) dengan *payback* 2,66 tahun, bebas *vendor lock-in*, dan sepenuhnya mendukung kondisi daerah 3T.

### Kondisi yang Mengubah Pilihan (*Decision Triggers*)
1. **Beralih ke Alternatif 4 (Digitalisasi Bertahap — Rp700 jt/5 bln)** apabila: (a) anggaran TI dipangkas di bawah Rp1,1 miliar, **atau** (b) pada Stage Gate 1 (akhir Bulan 2) lebih dari 50% sekolah/Pemda menolak komitmen berbagi data sehingga ruang lingkup harus diperkecil menjadi katalog program + *tracer* dasar dahulu.
2. **Beralih ke Alternatif 2 (SaaS — Rp450 jt/3 bln + Rp240 jt/th)** *hanya* apabila: (a) sponsor memaksakan tenggat ekstrem ≤3 bulan tanpa toleransi, **dan** (b) vendor SaaS secara kontraktual menyediakan modul *offline-first* lokal, lokalisasi server Indonesia (kepatuhan UU PDP), serta klausul kepemilikan & ekspor penuh data tanpa penalti.
3. **Menunda/Menghentikan Proyek (*No-Go / Hold*)** apabila: hasil simulasi *tipping point* menunjukkan adopsi sekolah/mitra pilot diproyeksikan tetap di bawah 50% dan respons *tracer* di bawah 60% meski setelah intervensi UX/lapangan (sebagaimana dievaluasi ulang pada Bulan 4 di Soal 9).

---

## Ringkasan Artefak Soal 2
- **Artefak 2.1:** Business Case & Kriteria Evaluasi Berbasis MOV — Bagian 2a & 2e.
- **Artefak 2.2:** Weighted Scoring Model / Decision Matrix 4 Alternatif — Bagian 2b.
- **Artefak 2.3:** Analisis Finansial 5 Tahun (CBA, NPV, BCR, ROI, Payback Terpisah) & Analisis Sensitivitas — Bagian 2c–2d.


---

# Soal 3 — Stakeholder Management dan Tata Kelola (Governance)

**Bobot:** 10% | **PMBOK Knowledge Areas:** Stakeholder, Communications, Integration Management  
**Acuan Marchewka:** Bab 2 (*Project Governance & Charter*), Bab 9 (*Stakeholder & Communication Management*)

> **Konflik Utama dalam Kasus:** Sekolah/kampus menolak publikasi hasil rendah karena takut reputasi dan anggaran turun; industri & UMKM enggan membuka data kebutuhan tenaga kerja karena kerahasiaan strategi bisnis; sementara pemerintah pusat dan daerah (Jatim, Sulsel, NTT) memiliki prioritas sektoral dan politik yang berbeda. Di saat yang sama, mandat melarang sistem menentukan penerima anggaran secara otomatis tanpa keputusan pejabat berwenang.

---

## 3a. Stakeholder Register dan *Power–Interest Matrix*

### Stakeholder Register Konsorsium VokasiLink Indonesia

| ID | Kelompok Stakeholder | Peran dalam Ekosistem | Kepentingan Utama | Potensi Resistensi / Konflik | Power | Interest | Kuadran |
| :---: | :--- | :--- | :--- | :--- | :---: | :---: | :--- |
| **S01** | **Sponsor Konsorsium (Pemerintah Pusat — Ditjen Vokasi/Bappenas)** | Penyandang dana TI & penentu kebijakan nasional | Akuntabilitas, efektivitas insentif, *deliverable* sebelum PPDB | Ingin semua fitur segera jadi (*scope creep*, mis. AI di Bl. 4) | **Tinggi** | **Tinggi** | **Manage Closely** |
| **S02** | **Pemerintah Daerah (Disdik/Disnaker Jatim, Sulsel, NTT)** | Regulator wilayah & pemilik anggaran daerah | Pemerataan wilayah 3T (NTT), penyerapan tenaga kerja lokal | Prioritas antar-daerah berbeda (Jatim manufaktur vs NTT maritim/pariwisata) | **Tinggi** | **Tinggi** | **Manage Closely** |
| **S03** | **Pimpinan & Operator 60 SMK (Pilot: 6 SMK)** | Pemasok data program/lulusan & pengguna utama | Reputasi sekolah, alokasi alat praktik, beban admin rendah | **Menolak publikasi indikator rendah**; takut "pemeringkatan" mematikan pendaftar | **Sedang-Tinggi** | **Tinggi** | **Manage Closely** |
| **S04** | **Pimpinan & Pengelola 12 Kampus Vokasi (Pilot: 3 Kampus)** | Pemasok data D1–D4 & pengguna analitik | Akreditasi, serapan lulusan, kemitraan industri | Perbedaan kalender akademik & standar data dengan SMK | **Sedang-Tinggi** | **Tinggi** | **Manage Closely** |
| **S05** | **Perusahaan Besar (180 Mitra) & Asosiasi Industri** | Pemasok standar kompetensi, lowongan, magang | Talenta siap kerja, kurangi biaya *re-training* | **Enggan membuka proyeksi tenaga kerja rinci** (rahasia dagang/kompetitor) | **Tinggi** | **Sedang** | **Keep Satisfied** |
| **S06** | **UMKM Regional (Pangan, Maritim, Pariwisata, Digital)** | Penyerap kerja informal & magang lokal | Tenaga kerja praktis, proses rekrutmen tanpa birokrasi | Tidak terbiasa portal formal; keterbatasan literasi digital & sinyal | **Rendah** | **Sedang** | **Keep Informed / Enable** |
| **S07** | **Calon Peserta Didik & Orang Tua/Keluarga** | **Konsumen Informasi Utama** | Informasi jujur prospek kerja, biaya riil, peluang usaha | Sulit memahami istilah statistik/teknis; akses terbatas di daerah 3T | **Rendah** | **Tinggi** | **Keep Informed (Co-Design)** |
| **S08** | **Lulusan SMK & Vokasi Tinggi (±18.000/th)** | Sumber data *tracer* & pengguna peluang kerja/usaha | Akses kerja/usaha nyata, privasi terjaga, survei singkat | *Survey fatigue* (non-respons 45%); khawatir kebocoran data pribadi | **Rendah** | **Tinggi** | **Keep Informed (Value-First)** |
| **S09** | **Inkubator Bisnis & Lembaga Pembiayaan** | Pendamping & penyandang modal usaha lulusan | Kualitas kelayakan usaha bertahan >12 bln, bukan kuantitas | Tidak mau diarahkan membiayai usaha tidak layak secara politis | **Sedang** | **Tinggi** | **Keep Satisfied / Partner** |
| **S10** | **Pejabat Penentu Insentif / Kuasa Pengguna Anggaran** | Pengambil keputusan resmi alokasi anggaran intervensi | Dasar hukum kuat, akuntabilitas audit (BPK/Inspektorat) | Menolak keputusan otomatis "kotak hitam" (*black-box*) | **Tinggi** | **Sedang** | **Keep Satisfied** |
| **S11** | **Tim TI & Pengelola Data (Internal + Vendor Open-Source)** | Pembangun & pemelihara sistem | Kejelasan scope, kualitas data, keamanan UU PDP | Terjepit tuntutan jadwal pra-PPDB & akses API pemerintah belum pasti | **Sedang** | **Tinggi** | **Manage Closely** |
| **S12** | **Pengelola Data Administratif Eksternal (Dapodik, PDDikti, BPJS, BPS)** | Pemilik sistem referensi administratif | Keamanan, kepatuhan regulasi berbagi data | Proses perizinan PKS/API lambat | **Tinggi** | **Rendah** | **Keep Satisfied** |

### *Power–Interest Matrix* (Visualisasi Pemetaan)

```mermaid
quadrantChart
    title Power-Interest Matrix Stakeholder VokasiLink Indonesia
    x-axis Low Interest --> High Interest
    y-axis Low Power --> High Power
    quadrant-1 Manage Closely
    quadrant-2 Keep Satisfied
    quadrant-3 Monitor / Enable
    quadrant-4 Keep Informed & Co-Design
    Sponsor Pusat (S01): [0.92, 0.94]
    Pemda 3 Provinsi (S02): [0.84, 0.86]
    SMK Pilot & Jejaring (S03): [0.86, 0.72]
    Kampus Vokasi (S04): [0.80, 0.70]
    Tim TI & Data (S11): [0.88, 0.56]
    Industri & Asosiasi (S05): [0.46, 0.80]
    Pejabat Insentif (S10): [0.44, 0.88]
    Pengelola Data Admin (S12): [0.22, 0.82]
    Inkubator & Pembiayaan (S09): [0.68, 0.48]
    Calon Siswa & Ortu (S07): [0.82, 0.25]
    Lulusan (S08): [0.76, 0.22]
    UMKM Lokal (S06): [0.40, 0.28]
```

---

## 3b. Strategi *Engagement* bagi Konsumen Informasi Utama & Mitra

Pendekatan *engagement* dirancang berbasis **pertukaran nilai (*value exchange*)** dan **mitigasi ketakutan spesifik**, bukan sekadar sosialisasi satu arah:

1. **Untuk SMK & Kampus (Mengatasi Ketakutan Publikasi Hasil Rendah):**
   - **Framing "Diagnostik & Peningkatan", Bukan "Peringkat Hukuman":** Platform menampilkan indikator secara kontekstual (disertai *baseline* kondisi wilayah/UMR dan tren perbaikan), **menghapus papan peringkat (*leaderboard*) sekolah**, serta menyembunyikan angka persentase bila sampel `n < 30`.
   - **Jendela Verifikasi Privat (*14-Day Embargo*):** Sebelum data kohort dipublikasikan ke katalog publik, sekolah/kampus mendapat akses privat 14 hari untuk mengaudit anomali dan menambahkan catatan konteks lokal.
   - **Insentif Positif Transparansi:** Akses prioritas pelatihan guru & pencocokan mitra industri diberikan kepada sekolah yang aktif memvalidasi data (bukan yang hanya melaporkan angka tinggi).
2. **Untuk Industri Besar & Asosiasi (Mengatasi Kerahasiaan Rencana Tenaga Kerja):**
   - **Agregasi & Anonimisasi Tingkat Klaster (*K-Anonymity*):** Industri tidak wajib mempublikasikan rencana rekrutmen per perusahaan secara terbuka; data proyeksi kebutuhan hanya ditampilkan secara **agregat sektor–provinsi** (minimal 5 perusahaan per sel agar tidak dapat dilacak pesaing).
   - **Timbal Balik Nyata:** Perusahaan pemasok data mendapat akses terkurasi ke profil kandidat magang/lulusan terverifikasi SKKNI tanpa biaya rekrutmen.
3. **Untuk UMKM (Mengatasi Informalitas & Konektivitas):**
   - Tidak memaksa UMKM mengisi formulir korporat panjang; disediakan **input lowongan ultra-ringan 60 detik** melalui enumerator sekolah/PWA *offline* atau WhatsApp terstruktur.
4. **Untuk Calon Peserta Didik & Keluarga (Konsumen Informasi Utama):**
   - **Co-Design & Uji Pemahaman (LLC):** Melibatkan siswa SMP/SMA dan orang tua di Jatim, Sulsel, dan NTT sejak Iterasi 1 untuk menyusun bahasa non-jargon, visualisasi perbandingan biaya vs waktu tunggu kerja, dan versi cetak/poster QR untuk sekolah tanpa internet.
5. **Untuk Lulusan:**
   - **Value-First *Tracer*:** Mengisi *tracer* 3 menit otomatis membuka akses rekomendasi lowongan/magang lokal, info pelatihan sertifikasi, dan tautan inkubator usaha; dilengkapi jaminan privasi opt-in.
6. **Untuk Pemerintah Daerah (Mengatasi Perbedaan Prioritas Wilayah):**
   - Menyediakan **Filter & Bobot Prioritas Daerah** pada *dashboard* analitik Pemda sehingga Jatim (manufaktur/digital), Sulsel (maritim/pangan), dan NTT (pariwisata/maritim/akses 3T) tetap memiliki tampilan kontekstual dalam satu standar data nasional.

---

## 3c. Struktur *Project Board*, Kewenangan, dan Matriks RACI

### Komposisi *Project Board* (Komite Pengarah Proyek)
1. **Ketua (*Executive Sponsor*):** Direktur Eksekutif Konsorsium / Pejabat Eselon II Pusat (pemilik *business case* & pengambil keputusan akhir *Stage Gate*).
2. **Perwakilan *Senior User* (3 kursi):** (a) Perwakilan MKKS SMK & Forum Pendidikan Tinggi Vokasi; (b) Perwakilan Asosiasi Industri/KADIN & UMKM; (c) Perwakilan Dinas Pendidikan/Naker Provinsi (bergilir/perwakilan 3 provinsi).
3. **Perwakilan *Senior Supplier* (1 kursi):** Lead Arsitek/Vendor Open-Source & Kepala Unit Pengelola Data TI.
4. **Penasihat Independen (*Non-Voting*):** Pakar Evaluasi Dampak/Statistik & Pejabat Perlindungan Data (*Data Protection Officer* — DPO).

### Matriks RACI Tata Kelola Inti

*(**R** = Responsible, **A** = Accountable, **C** = Consulted, **I** = Informed)*

| Keputusan / Aktivitas Tata Kelola | Executive Sponsor / Board | Pejabat Penentu Insentif | Project Manager (PM) | Tim Inti TI & Data | SMK / Kampus Pilot | Industri / UMKM & Inkubator | DPO / Komite Validasi |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Penetapan MOV, Project Charter & Stage Gate | **A** | C | **R** | C | C | C | C |
| Perubahan Scope, Jadwal >2 mgg, atau Dana >Rp50 jt (CCB) | **A** | I | **R** | C | C | I | C |
| Eksekusi Harian, WBS, Jadwal, & Kontingensi ≤Rp50 jt | I | I | **A / R** | **R** | C | I | I |
| Arsitektur Teknis, Offline-First PWA, & Kualitas Software | I | I | **A** | **R** | C | I | C |
| Audit Privasi UU PDP, Data Anak, & Validasi Publikasi | I | I | C | R | C | I | **A / R** |
| Pengisian & Verifikasi Data Program/Kohort Sekolah | I | I | I | C | **A / R** | I | C |
| Pengajuan Keberatan (*Appeal*) atas Indikator Publik | **A** *(eskalasi)* | I | C | C | **R** | C | **R** *(verifikasi)* |
| **Penetapan Penerima Anggaran & Insentif Pendidikan** | I | **A / R *(MUTLAK)*** | **— (Tidak Berwenang)** | **— (Hanya Data)** | I | C *(Inkubator)* | C *(Audit)* |

---

## 3d. Pengaturan Konflik Kepentingan, Validasi Informasi Publik & Mekanisme Keberatan

1. **Pengaturan Konflik Kepentingan (*Conflict of Interest*):**
   - Anggota Project Board yang terafiliasi dengan SMK/Kampus pilot atau lembaga inkubator tertentu **wajib menandatangani deklarasi konflik kepentingan** dan **dilarang ikut memvalidasi data institusinya sendiri** atau memberikan suara pada alokasi insentif bagi lembaganya.
   - Audit silang (*peer/independent verification*) dilakukan oleh Tim Data Konsorsium + sampling acak pihak ketiga.
2. **Protokol Validasi Informasi Publik (4 Lapisan sebelum Tayang):**
   - *Lapisan 1 — Validasi Otomatis Sistem:* Cek kelengkapan, rentang wajar (mis. pendapatan ekstrem/outlier), anti-duplikat `cohort_id`, dan deteksi anomali lonjakan mendadak.
   - *Lapisan 2 — Ambang Statistik Sampel:* Jika responden program `n < 30` atau respons `< 50%`, sistem **otomatis menahan pemeringkatan** dan hanya menampilkan label *"Data Sedang Dikumpulkan — Sampel Belum Memadai"*.
   - *Lapisan 3 — Embargo Review 14 Hari oleh Institusi:* Kepala SMK/Dekan Vokasi meninjau draf profil prospek lembaganya sebelum dibuka ke publik.
   - *Lapisan 4 — Pengesahan Komite Validasi Data & DPO:* Memastikan nol kebocoran PII siswa/anak sebelum status diubah ke `PUBLISHED`.
3. **Mekanisme Keberatan / Banding (*Objection & Appeal SLA*):**
   - Sekolah, kampus, atau mitra yang merasa data publiknya keliru/tidak adil dapat mengajukan **Tiket Keberatan Resmi** melalui portal (dengan bukti pendukung: SK kelulusan, kontrak kerja anonim, dll.).
   - **SLA:** Penandaan *"Dalam Peninjauan"* pada tampilan publik maksimal **2 hari kerja**; pemeriksaan Komite Validasi independen maksimal **10 hari kerja**; koreksi & publikasi berita acara audit maksimal **14 hari kerja**. Jika sengketa berlanjut, dieskalasi ke Project Board.

---

## 3e. Pemisahan Tegas Kewenangan: PM vs Project Board vs Pejabat Penentu Insentif

| Dimensi Kewenangan | **Project Manager (PM)** | **Project Board (Komite Pengarah)** | **Pejabat Penentu Insentif (KPA / Pejabat Berwenang)** |
| :--- | :--- | :--- | :--- |
| **Fokus Utama** | Eksekusi proyek TI (8 bulan, Rp1,5 M, tim 8 orang) untuk menghasilkan produk yang siap mewujudkan MOV | Pengarah strategis, penyelesaian konflik lintas institusi, persetujuan *Stage Gate* & *Change Request* besar | Kebijakan fiskal publik, pemerataan 3T, dan penetapan resmi penerima anggaran intervensi pendidikan |
| **Kewenangan Keputusan** | Mengelola WBS, jadwal, tim harian, vendor, risiko teknis, dan toleransi kontingensi kecil (≤Rp50 jt/peristiwa) | Menyetujui *Charter*, perubahan baseline biaya/jadwal/scope (CCB), penghentian proyek (*Kill*), dan serah terima akhir | **Pemegang otoritas hukum satu-satunya** untuk menyetujui, mengubah, atau menolak usulan penerima insentif/beasiswa/alat praktik |
| **Batas Larangan Mutlak** | **Dilarang** mengubah MOV, melampaui BAC Rp1,5 M tanpa persetujuan Board, atau mengintervensi penerima insentif | **Dilarang** melakukan *micromanagement* teknis harian tim atau mengintervensi data mentah hasil *tracer* | **Dilarang** memanipulasi angka mentah platform; setiap keputusan yang menyimpang dari simulasi sistem wajib mencatat **justifikasi kebijakan tertulis** di *audit trail* |
| **Peran Aplikasi VokasiLink** | Memastikan sistem stabil, akurat, dan transparan | Memantau metrik adopsi & realisasi MOV | Menggunakan VokasiLink sebatas ***Decision Support System (DSS)***; sistem **tidak boleh** mengesahkan pencairan anggaran secara otomatis |

---

## Ringkasan Artefak Soal 3
- **Artefak 3.1:** Stakeholder Register (12 Kelompok) & Power–Interest Matrix — Bagian 3a.
- **Artefak 3.2:** Stakeholder Engagement Plan berbasis *Value Exchange* — Bagian 3b.
- **Artefak 3.3:** Struktur Project Board, Matriks RACI, Mekanisme Keberatan & Pemisahan Kewenangan — Bagian 3c–3e.


---

# Soal 4 — Integrasi PLC, SDLC, dan LLC

**Bobot:** 15% *(Bobot Tertinggi)* | **PMBOK Knowledge Areas:** Integration, Scope, Quality, Risk Management  
**Acuan Marchewka:** Bab 1 & Bab 4 (*Project Life Cycle, Systems Development Life Cycle, and the Learning Cycles — Understand & Frame, Plan, Act, Reflect & Learn*)

> **Konteks Masalah:** Pada awal proyek, kebutuhan detail pengguna (terutama bagaimana orang tua/calon siswa memahami informasi prospek kerja serta pola input data di sekolah 3T) dan reliabilitas sumber data administratif **belum diketahui pasti**; sementara sponsor menuntut kemajuan terukur dan pilot siap sebelum siklus PPDB dalam 8 bulan.

---

## 4a. Perancangan PLC & Pemilihan Pendekatan SDLC dengan Argumentasi

### 1. Project Life Cycle (PLC — 5 Fase Marchewka)
1. **Fase 1 — Conceptualize and Initialize (Bulan 1 / Minggu 1–2):** Penyelarasan MOV, *Business Case*, penetapan Alternatif 3 (Open-Source), *Project Charter*, dan pembentukan Project Board.
2. **Fase 2 — Develop the Project Charter and Plan (Bulan 1–2 / Minggu 3–8):** Analisis kebutuhan awal, pemetaan SKKNI/KKNI, desain arsitektur *offline-first* & privasi UU PDP, WBS, jadwal, baseline biaya, dan *kick-off* pengadaan fondasi *open-source*.
3. **Fase 3 — Execute and Control the Project (Bulan 3–7 / Minggu 9–27):** Pembangunan produk dalam **3 Iterasi terstruktur**, di mana setiap iterasi memuat siklus **SDLC** sekaligus **Learning Life Cycle (LLC)**, dipantau lewat EVM dan *Stage Gate*.
4. **Fase 4 — Close Project (Bulan 7–8 / Minggu 28–32):** UAT menyeluruh, *provisioning* & pelatihan 6 SMK + 3 Kampus pilot pra-PPDB, serah terima operasional, *knowledge transfer*, dan *Project Closure Report*.
5. **Fase 5 — Evaluate Project Success (Pasca-Proyek: T+6, T+12, T+24 bulan):** *Post-Implementation Review (PIR)* dan evaluasi kohort longitudinal oleh pemilik manfaat (di luar anggaran 8 bulan proyek TI).

### 2. Pilihan SDLC: *Hybrid Iterative–Incremental SDLC* (bukan *Pure Waterfall* dan bukan *Pure Ad-Hoc Agile*)
- **Mengapa bukan *Pure Waterfall*?** Kebutuhan UX calon siswa, reliabilitas data sekolah, kesediaan mitra UMKM, dan kondisi sinyal di NTT tidak dapat dibekukan 100% di Bulan 1. *Waterfall* murni akan terlambat menemukan bahwa 42% calon siswa tidak paham tampilan katalog (seperti kejadian Bulan 4 di Soal 9!).
- **Mengapa bukan *Pure Unbounded Agile*?** Proyek konsorsium pemerintah memiliki kontrak pengadaan, plafon biaya ketat (Rp1,5 M), tenggat kalender PPDB tetap (8 bulan), kewajiban audit kepatuhan UU PDP, dan kebutuhan *Stage Gate* formal di hadapan Project Board.
- **Keunggulan *Hybrid Iterative–Incremental + LLC*:** Menggabungkan **kerangka tata kelola PLC + Stage Gate yang prediktif** (memenuhi kebutuhan kendali sponsor) dengan **eksekusi 3 iterasi inkremental** yang setiap iterasinya menjalankan siklus pembelajaran **LLC Marchewka** untuk memvalidasi asumsi berisiko tinggi lebih awal.

### Diagram Integrasi Tiga Siklus (PLC × SDLC × LLC)

```mermaid
flowchart TB
    subgraph PLC["PROJECT LIFE CYCLE (PLC — Marchewka 5 Fase, 8 Bulan + Pasca-Proyek)"]
        P1["Fase 1: Conceptualize & Initialize\n(Mgg 1–2)"]
        P2["Fase 2: Plan & Architecture\n(Mgg 3–8)"]
        SG1{{"STAGE GATE 1\nCharter, ADR & Data Readiness"}}
        P3["Fase 3: Execute & Control — 3 Iterasi SDLC + LLC\n(Mgg 9–27)"]
        SG4{{"STAGE GATE 4\nUAT & Go-Live Readiness"}}
        P4["Fase 4: Pilot Rollout & Close\n(Mgg 28–32)"]
        P5["Fase 5: Evaluate Success (Pasca-Proyek)\nT+6, T+12, T+24 bln Kohort"]
    end

    P1 --> P2 --> SG1 --> P3 --> SG4 --> P4 --> P5

    subgraph SDLC_LLC["DI DALAM FASE 3: INTEGRASI 3 ITERASI SDLC × LEARNING LIFE CYCLE (LLC)"]
        direction LR
        IT1["ITERASI 1 (Mgg 9–15)\nKatalog Program, Identitas Kohort & RBAC\n[A→D→C→T]\nLLC-1: Uji Pemahaman Siswa & Validasi Data"]
        SG2{{"SG-2\n(Akhir Bl. 4)\nEVM & Pilot Check"}}
        IT2["ITERASI 2 (Mgg 14–22)\nOffline-First Tracer PWA, Sync API/CSV & Portal Mitra\n[A→D→C→T]\nLLC-2: Uji Lapangan 3T NTT/Sulsel"]
        SG3{{"SG-3\n(Akhir Bl. 6)\nSync & Adoption Gate"}}
        IT3["ITERASI 3 (Mgg 20–27)\nAnalitik Kesenjangan, Pelacakan Usaha & Simulasi Insentif\n[A→D→C→T]\nLLC-3: Uji Kebijakan Pejabat & Small-Sample Guard"]

        IT1 --> SG2 --> IT2 --> SG3 --> IT3
    end

    P3 -.-> SDLC_LLC
```

---

## 4b. Rencana Tiga Iterasi (Hipotesis, Tujuan, Deliverable, Aktivitas SDLC & Acceptance Criteria)

| Dimensi | **Iterasi 1 (Mgg 9–15 / Bl. 3–4): Fondasi Data, Kohort & Katalog Program** | **Iterasi 2 (Mgg 14–22 / Bl. 4–6): *Offline-First Tracer*, Portal Mitra & Sync 3T** | **Iterasi 3 (Mgg 20–27 / Bl. 6–7): Analitik Kesenjangan, Usaha Baru & Simulasi Kebijakan** |
| :--- | :--- | :--- | :--- |
| **Hipotesis Utama yang Diuji** | *H1:* Sekolah/kampus bersedia memvalidasi profil program bila ada embargo 14 hari & tanpa peringkat hukuman; calon siswa memahami perbandingan prospek bila disajikan dengan bahasa non-teknis. | *H2:* Aplikasi web *offline-first* (PWA + IndexedDB) dengan jalur cadangan CSV menaikkan respons *tracer* di wilayah 3T ≥80% dan tingkat keberhasilan sinkronisasi ≥98%, serta input 60 detik menarik UMKM aktif. | *H3:* Dashboard kesenjangan kompetensi + simulasi insentif *human-in-the-loop* (dengan *guardrail* sampel `n < 30`) diterima pejabat & inkubator untuk mengarahkan intervensi secara akuntabel. |
| **Tujuan Iterasi** | Menghasilkan fondasi skema kohort pseudonim, keamanan UU PDP, dan Katalog Program & Prospek Kerja v1 siap uji publik. | Menghasilkan modul *Tracer Study* (3/6/12/24 bln) *offline-first* di Android, mesin sinkronisasi idempoten API+CSV, serta Portal Mitra/UMKM. | Menghasilkan dashboard kesenjangan kompetensi SKKNI, modul pelacakan usaha 12 bulan, simulasi alokasi insentif, dan integrasi *batch* data administratif. |
| **Deliverable Utama** | (1) Core Open-Source & Auth/RBAC; (2) Layanan Cohort ID Pseudonim & *Masking* Data Anak; (3) Katalog Program Pilot (6 SMK + 3 Kampus). | (1) Android PWA *Offline-First* (IndexedDB + Persistent Storage); (2) Sync API Idempoten + Ekspor/Impor CSV/JSON; (3) Portal Mitra & Input UMKM Ringan. | (1) Dashboard Kesenjangan Kompetensi & Analitik MOV; (2) Modul Pelacakan Usaha Baru & Inkubator; (3) Simulator Alokasi Insentif (*Approval Gate* Pejabat). |
| **Aktivitas SDLC (A/D/C/T)** | **A:** Finalisasi kamus data & pemetaan program; **D:** Wireframe katalog ramah ortu & skema DB; **C:** Kustomisasi open-source + API katalog; **T:** Uji keamanan RBAC, uji validasi data, & eksperimen pemahaman calon siswa. | **A:** Observasi sinyal & beban kerja operator NTT/Sulsel; **D:** Protokol sync idempoten, resolusi konflik & template CSV; **C:** Bangun Service Worker/Dexie PWA, Sync API, Portal Mitra; **T:** Uji Mode Pesawat 72 jam, uji duplikasi sync, uji lapangan 3 wilayah. | **A:** Aturan bobot simulasi kebijakan bersama Pemda & Inkubator; **D:** UI *audit trail* pejabat & *small-sample guard*; **C:** Modul analitik, pelacakan usaha, integrasi impor administratif; **T:** UAT lintas stakeholder, *penetration test*, uji portabilitas ekspor penuh. |
| **Acceptance Criteria** | ≥95% profil program pilot tervalidasi; 0 kebocoran PII siswa SMK pada uji RBAC; skor pemahaman awal calon siswa terukur (target ≥85% pasca-revisi UX). | 100% form berjalan tanpa sinyal (Mode Pesawat); **0 data hilang/duplikat** pada uji 100 transaksi sync; keberhasilan sync lapangan ≥98%; waktu isi *tracer* ≤3 menit; ekspor/impor CSV terverifikasi. | *Small-sample guard* aktif 100% pada `n < 30`; sistem **mustahil** mengubah status anggaran menjadi `APPROVED` tanpa otentikasi & catatan pejabat; seluruh 9 institusi pilot menandatangani UAT. |

---

## 4c. Penerapan *Learning Life Cycle* (LLC Marchewka) pada Setiap Iterasi

Marchewka mendefinisikan 4 langkah **LLC**: *(1) Understand and Frame the Problem → (2) Plan → (3) Act → (4) Reflect and Learn*.

| Langkah LLC | **Iterasi 1 (Katalog & Pemahaman)** | **Iterasi 2 (Offline Sync & Adopsi Mitra)** | **Iterasi 3 (Analitik & Kebijakan)** |
| :--- | :--- | :--- | :--- |
| **1. Understand & Frame** | Mengidentifikasi mengapa calon siswa/ortu salah memilih jurusan (jargon akademik, minim info biaya & peluang kerja) serta mengapa sekolah takut data dipublikasikan. | Mengidentifikasi akar non-respons *tracer* (45% hilang kontak, sinyal lemah di NTT/Sulsel) dan keengganan industri/UMKM membagikan lowongan. | Mengidentifikasi risiko salah tafsir angka dari sampel kecil (`n < 30`) dan kekhawatiran pejabat terhadap keputusan algoritmik. |
| **2. Plan** | Merancang 2 variasi tampilan katalog (Tabel Statistik vs Kartu Visual Sederhana Bahasa Sehari-hari) + protokol uji pemahaman pada 60 siswa/orang tua. | Merancang uji lapangan nyata di 2 SMK NTT & 1 SMK Sulsel: simulasi input *offline* 3 hari + perbandingan jalur API *in-app* vs *relay* CSV + skema input UMKM 60 detik. | Merancang sesi *tabletop simulation* alokasi insentif bersama pejabat Disdik/Pemda & inkubator menggunakan data pilot riil. |
| **3. Act** | Menjalankan uji coba katalog & embargo 14 hari pada 6 SMK + 3 Kampus pilot; mencatat waktu cari info, skor kuis pemahaman, dan log keberatan sekolah. | Menjalankan pengisian *tracer* oleh enumerator/alumni di lokasi tanpa sinyal dan uji unggah data mitra UMKM; merekam rasio gagal sync & titik *drop-off* survei. | Menjalankan simulasi alokasi anggaran dengan kasus prodi sampel kecil vs besar dan kasus daerah 3T vs kota besar (Jatim vs NTT). |
| **4. Reflect & Learn** | Mengevaluasi hasil: apabila skor pemahaman masih rendah (seperti **58% di Bulan 4 Soal 9**), tim segera mendesain ulang copywriting/infografis & menghilangkan istilah teknis sebelum Iterasi 2 selesai. | Mengevaluasi log kegagalan sync (mis. **85% di Bulan 4 Soal 9**): menemukan penyebab (*timeout* jaringan seluler lambat, *payload* terlalu besar) → menerapkan *chunked batch sync*, *auto-retry*, dan *fallback* CSV di Iterasi 2 revisi. | Mendokumentasikan batas kewenangan analitik, menyempurnakan penjelasan *confidence interval*, dan mengompilasi *Lessons Learned* untuk eskalasi ke 60 SMK & 12 Kampus. |

---

## 4d. Rancangan Eksperimen Validasi Pemahaman & Penggunaan Informasi

Untuk memastikan informasi benar-benar **dipahami dan dipakai** (bukan sekadar terbit di web), dirancang 3 eksperimen terkontrol ringan dalam Iterasi 1–3:

1. **Eksperimen 1 — A/B Test Pemahaman Calon Peserta Didik & Orang Tua ($N = 120$, 40/provinsi):**
   - *Desain:* Kelompok A melihat katalog berformat tabel indikator standar; Kelompok B melihat **Kartu Prospek Visual** (ikon prospek kerja, estimasi biaya total, rata-rata waktu tunggu kerja, kisah alumni lokal, dan peringatan visual sampel kecil).
   - *Pengukuran:* 5 soal skenario pengambilan keputusan (mis. *"Di antara dua jurusan ini, mana yang lebih cepat mendapat kerja di Sulsel dengan biaya di bawah RpX dan data sampel yang cukup?"*). Kriteria lulus: **≥85% peserta menjawab benar ≥4/5 soal**.
   - *Pengukuran Penggunaan Nyata:* Pelacakan anonim jumlah perbandingan program (*program comparison clicks*) & survei pasca-PPDB apakah katalog memengaruhi pilihan jurusan.
2. **Eksperimen 2 — Uji Aksi Sekolah & Kampus (*Decision-Use Walk-Through*):**
   - *Desain:* 9 tim manajemen SMK/Kampus pilot diberikan *Dashboard Kesenjangan Kompetensi* privat selama 2 minggu.
   - *Pengukuran:* Apakah minimal 7 dari 9 institusi menghasilkan minimal **1 rencana tindak lanjut konkret** (revisi modul praktik, pengajuan kemitraan UMKM baru, atau penyesuaian kuota) yang dicatat dalam rapat evaluasi kurikulum.
3. **Eksperimen 3 — Uji Saluran Pengisian *Tracer* Lulusan (SMS/WA vs PWA Offline Enumerator):**
   - *Desain:* Membandingkan tingkat respons & kelengkapan data antara pengiriman link mandiri vs pendekatan kombinasi + enumerator *offline* di wilayah 3T NTT.
   - *Pengukuran:* Tingkat respons ≥80%, waktu rata-rata pengisian ≤3 menit, dan akurasi rekonsiliasi data ≥98%.

---

## 4e. Stage Gate Criteria & Pemisahan Pembelajaran Proyek vs Evaluasi Kohort Jangka Panjang

### Matriks *Stage Gate* (Keputusan: **Go / Pivot / Hold / Kill**)

| Stage Gate | Waktu | Kriteria **GO (Lanjut)** | Kondisi **PIVOT (Ubah Pendekatan/Scope)** | Kondisi **HOLD (Tunda)** | Kondisi **KILL (Hentikan)** |
| :--- | :---: | :--- | :--- | :--- | :--- |
| **SG-1: Charter & Readiness** | Akhir Bl. 2 (Mgg 8) | Charter, MOV, ADR, & PKS data pilot 9 institusi ditandatangani; vendor open-source siap. | Akses API administratif tertunda → *pivot* ke jalur impor *batch* CSV terstandar. | Persetujuan DPO/UU PDP tertunda >2 mgg. | Sponsor & Pemda gagal menyepakati batas kewenangan/MOV. |
| **SG-2: Mid-Project & Pilot Check** | Akhir Bl. 4 (Mgg 16) | CPI & SPI ≥0,90; validasi program ≥95%; pemahaman ≥85%; respons ≥80%; sync ≥98%. | **Kasus Soal 9 terjadi di sini!** CPI 0,79 / SPI 0,72, pemahaman 58%, sync 85% → **PIVOT**: tolak CR AI, *de-scope* fitur sekunder, alihkan fokus LLC ke UX & sync reliability! | Konflik keberatan sekolah pilot belum selesai >3 mgg. | EAC melampaui batas dana >40% tanpa opsi *de-scope* atau adopsi <30%. |
| **SG-3: Field Sync & Adoption Gate** | Akhir Bl. 6 (Mgg 24) | Sync lapangan 3T ≥98%; pemahaman pasca-revisi ≥85%; mitra aktif ≥65%; respons pilot ≥75%. | Salah satu wilayah 3T masih kesulitan sync API → aktifkan penuh protokol *CSV Sneakernet Relay*. | Temuan kerentanan privasi data anak saat uji keamanan. | Kegagalan sistemik integritas data yang tidak dapat dipulihkan. |
| **SG-4: Operational Go-Live & Closure** | Akhir Bl. 8 (Mgg 32) | UAT ditandatangani 9 institusi; 0 bug kritikal; tim operasional siap; dokumentasi portabilitas lengkap. | Go-live dengan fitur *Could-Have* ditunda ke rilis 1.1 pasca-PPDB. | Pelatihan operator belum tuntas di >2 institusi pilot. | *(Tidak berlaku bila SG-3 lolos, kecuali force majeure).* |

### Pemisahan Tegas: Pembelajaran Proyek (*In-Project LLC*) vs Evaluasi Kohort Jangka Panjang (*Benefits Realization*)
- **Pembelajaran Proyek (Bulan 1–8, dikelola PM & Tim Inti):** Berfokus pada *leading indicators* yang dapat diamati dan diperbaiki cepat di dalam siklus proyek — validitas data program, skor pemahaman katalog (58%→85%), reliabilitas sync offline (85%→98%), adopsi mitra, dan kepatuhan privasi.
- **Evaluasi Kohort Jangka Panjang (Pasca-Proyek T+6, T+12, T+24 bulan, dikelola Pemilik Manfaat / Konsorsium):** Mengukur *lagging indicators* MOV — kebekerjaan lulusan, kesesuaian kompetensi, median waktu tunggu kerja, pendapatan, dan ketahanan usaha baru 12 bulan — karena efek keputusan pilihan jurusan dan intervensi kurikulum secara alami baru termanifestasi 6–24 bulan setelah proyek TI ditutup.

---

## Ringkasan Artefak Soal 4
- **Artefak 4.1:** Diagram Integrasi Tiga Siklus (PLC × Hybrid SDLC × LLC) — Bagian 4a.
- **Artefak 4.2:** Rencana 3 Iterasi lengkap (Hipotesis, Tujuan, Deliverable, A/D/C/T, Acceptance Criteria) — Bagian 4b.
- **Artefak 4.3:** Learning Plan (LLC 4 langkah + 3 Desain Eksperimen) & Matriks Stage Gate — Bagian 4c–4e.


---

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
| **FR-01 / FR-02** | Mitra aktif ≥65%; Kebekerjaan ≥70% | Obj-1 | Katalog Web Publik + Embargo 14 hr (ADR-04) | Iterasi 1 (WBS 2.2) | A/B Test pada 120 siswa/ortu: skor pemahaman ≥85%; 95% profil pilot tervalidasi. |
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


---

# Soal 6 — Work Breakdown Structure (WBS), Jadwal, dan Anggaran

**Bobot:** 10% | **PMBOK Knowledge Areas:** Scope, Time, Cost, Human Resource Management  
**Acuan Marchewka:** Bab 5 (*Work Breakdown Structure*), Bab 6 (*Project Schedule & Budget — CPM, Gantt, Cost Baseline*)

> **Kendala Utama:** Pilot (6 SMK + 3 Kampus di Jatim, Sulsel, NTT) harus siap sebelum siklus penerimaan peserta didik baru (PPDB SMK Mei–Juni; seleksi Kampus Vokasi Maret–Juli); kalender akademik SMK dan kampus berbeda; akses mitra/data administratif terbatas; durasi maksimal **8 bulan (32 minggu)**; anggaran maksimal **Rp1.500 juta (BAC)** dengan maksimal **8 personel inti**.  
> **File Jadwal Interaktif:** Seluruh WBS, durasi, dependensi, sumber daya, dan anggaran di bawah ini tersedia dalam file native **ProjectLibre** [VokasiLink_Schedule_ProjectLibre.pod](./VokasiLink_Schedule_ProjectLibre.pod) (serta versi standar pertukaran MS Project XML [VokasiLink_Schedule_ProjectLibre.xml](./VokasiLink_Schedule_ProjectLibre.xml)).

---

## 6a. Deliverable-Oriented WBS (100% Rule) dan *WBS Dictionary*

Struktur WBS mengikuti **100% Rule** (mencakup seluruh pekerjaan proyek *in-scope* termasuk manajemen proyek, keamanan/privasi, eksperimen LLC, pilot, dan serah terima; tidak mencakup *out-of-scope* seperti belanja alat praktik sekolah atau fitur AI Fase 2):

```text
0.0 Proyek Platform VokasiLink Indonesia (Pilot 6 SMK & 3 Kampus — Rp1.500 Juta / 32 Minggu)
├── 1.0 Inisiasi, Tata Kelola & Desain Arsitektur (Rp215 jt)
│   ├── 1.1 Inisiasi, Charter, Governance & MOV Alignment (A — Rp50 jt)
│   ├── 1.2 Analisis Kebutuhan, Pemetaan SKKNI/KKNI & Privasi UU PDP (B — Rp75 jt)
│   └── 1.3 Desain Arsitektur Hybrid Offline-First, Skema Kohort & ADR (C — Rp90 jt)
├── 2.0 Infrastruktur Open-Source & Iterasi 1: Fondasi Data & Katalog (Rp295 jt)
│   ├── 2.1 Pengadaan & Setup Platform Open-Source Inti + Server Cloud (D — Rp90 jt)
│   ├── 2.2 Iterasi 1: Katalog Program, Identitas Kohort & RBAC/Privasi Anak (E — Rp175 jt)
│   └── 2.3 Uji Eksperimen LLC-1 (Pemahaman Calon Siswa & Validasi Program) (F — Rp30 jt)
├── 3.0 Iterasi 2: Offline-First Tracer PWA, Sync 3T & Portal Mitra (Rp425 jt)
│   ├── 3.1 Modul Tracer Study Offline-First PWA, IndexedDB Outbox & Sync API/CSV (G — Rp210 jt)
│   ├── 3.2 Portal Mitra Industri/UMKM (Input 60 dtk) & Adapter Batch Administratif (H — Rp125 jt)
│   └── 3.3 Uji Lapangan & LLC-2 (Simulasi Offline 3T NTT/Sulsel & Uji Sinkronisasi) (I — Rp90 jt)
├── 4.0 Iterasi 3: Analitik Kebijakan, Pelacakan Usaha & Jaminan Kualitas (Rp250 jt)
│   ├── 4.1 Dashboard Kesenjangan Kompetensi, Pelacakan Usaha & Simulator Insentif (J — Rp175 jt)
│   └── 4.2 Pengujian Terpadu (UAT, Pentest UU PDP, Small-Sample Guard & Exit Drill) (K — Rp75 jt)
├── 5.0 Peluncuran Pilot Pra-PPDB, Transfer Pengetahuan & Penutupan (Rp165 jt)
│   ├── 5.1 Pelatihan Operator, Provisioning HP 6 SMK + 3 Kampus & Go-Live Pilot (L — Rp120 jt)
│   └── 5.2 Serah Terima Operasional, Knowledge Transfer & Closure Report (M — Rp45 jt)
└── 6.0 Cadangan Kontingensi Risiko Terkelola (Contingency Reserve — Rp150 jt / 10% BAC)
```

### *WBS Dictionary* Ringkas (Paket Kerja Utama)

| WBS | Kode | Deliverable Spesifik | Kriteria Penerimaan Ringkas | Owner | Biaya Langsung |
| :---: | :---: | :--- | :--- | :--- | :---: |
| **1.1** | A | *Project Charter*, MOV, Stakeholder Register, RACI, Project Board | Charter & MOV ditandatangani Sponsor & perwakilan 3 Pemda | PM | Rp50 jt |
| **1.2** | B | Spesifikasi Kebutuhan (RTM), Crosswalk SKKNI–KBJI, Analisis Dampak UU PDP | DPO menyetujui skema *minor masking*; 9 institusi menyepakati kamus data | BA + Data/Privacy | Rp75 jt |
| **1.3** | C | Dokumen ADR-01 s.d. ADR-04, Skema DB Relasional, Wireframe Katalog & PWA | Lulus **Stage Gate 1 (Mgg 8)**; skema portabel SQL diverifikasi | Tech Lead | Rp90 jt |
| **2.1** | D | Kontrak Vendor Open-Source, Repositori Git Konsorsium, Server Staging/Prod | *Independent build* berhasil; pipeline CI/CD & TLS aktif | Tech Lead + Backend | Rp90 jt |
| **2.2** | E | Katalog Program Pilot, Cohort ID HMAC-SHA256, RBAC 5 Peran, Embargo 14 hr | ≥95% profil 6 SMK + 3 Kampus tervalidasi; 0 kebocoran PII anak | Frontend + Backend + Vendor | Rp175 jt |
| **2.3** | F | Laporan A/B Test Pemahaman 120 Calon Siswa/Ortu & Backlog Perbaikan UX | Temuan pemahaman & rekomendasi revisi bahasa siap eksekusi | QA/UX + BA | Rp30 jt |
| **3.1** | G | Android PWA *Offline-First* (Dexie + Persistent Storage), Sync API Idempoten + CSV/JSON | Lulus uji Mode Pesawat, 0 duplikat pada 2× sync, CSV round-trip 100% | Frontend + Backend + Vendor | Rp210 jt |
| **3.2** | H | Portal Mitra Industri, Input UMKM 60 dtk, Adapter Impor *Batch* Dapodik/PDDikti | ≥65% prodi pilot punya mitra aktif; impor CSV administratif bebas error | Backend + Field Lead | Rp125 jt |
| **3.3** | I | Laporan Uji Lapangan 3T NTT/Sulsel, Optimasi Sync Reliability (→ ≥98%) & LLC-2 | Lulus **Stage Gate 3 (Mgg 24)**; sync lapangan ≥98%; waktu isi ≤3 mnt | QA/UX + Field Lead | Rp90 jt |
| **4.1** | J | Dashboard Kesenjangan (k-anonymity ≥5), Pelacakan Usaha 12 bln, Simulator Insentif | *Small-sample guard* `n<30` aktif; tombol persetujuan pejabat wajib *audit trail* | Data Analyst + Backend + Vendor | Rp175 jt |
| **4.2** | K | Berita Acara UAT 9 Institusi, Laporan *Pentest* Independen, *Vendor Exit Drill* | 0 *Critical/High bug*; tim internal berhasil *re-deploy* mandiri | QA/UX + Tech Lead | Rp75 jt |
| **5.1** | L | Pelatihan Operator, *Field Provisioning* HP Android, Go-Live Katalog Pra-PPDB | Lulus **Stage Gate 4 (Mgg 30)**; 9 institusi aktif & siap siklus PPDB | Field Lead + BA | Rp120 jt |
| **5.2** | M | *Runbook* Operasional, BAST Akhir, *Closure Report*, & *Lessons Learned Register* | Serah terima resmi ke pengelola layanan; *Hypercare* 30 hari dimulai | PM + Tech Lead | Rp45 jt |
| **6.0** | — | *Contingency Reserve* (10% BAC untuk mitigasi risiko aktif, mis. perbaikan Bl. 4) | Pencairan berbasis persetujuan PM (≤Rp50 jt) atau CCB (>Rp50 jt) | PM / CCB | Rp150 jt |
| | | **TOTAL BUDGET AT COMPLETION (BAC)** | | | **Rp1.500 jt** |

---

## 6b & 6c. Daftar Aktivitas, Dependensi, Perhitungan *Critical Path Method* (CPM) & *Float*

Proyek berlangsung **32 minggu (8 bulan, 4 minggu/bulan)** dimulai dari **Bulan 1 (Oktober)** hingga **Bulan 8 (Mei)** sebelum puncak PPDB SMK (Mei–Juni).

### Tabel Perhitungan CPM Lengkap (Satuan: Minggu)

| ID | WBS | Aktivitas | Durasi | Predecessor | ES | EF | LS | LF | Total Float (TF) | Free Float (FF) | Kritis? | Sumber Daya Utama |
| :---: | :---: | :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :--- |
| **A** | 1.1 | Inisiasi, Charter, Governance & MOV | 2 | — | 0 | 2 | 0 | 2 | **0** | 0 | **YA** | PM, BA |
| **B** | 1.2 | Analisis Kebutuhan, SKKNI & UU PDP | 3 | A | 2 | 5 | 2 | 5 | **0** | 0 | **YA** | BA, Data/Privacy |
| **C** | 1.3 | Desain Arsitektur Offline-First & ADR | 3 | B | 5 | 8 | 5 | 8 | **0** | 0 | **YA** | Tech Lead, Frontend, Backend |
| **D** | 2.1 | Pengadaan & Setup Core Open-Source | 3 | A | 2 | 5 | 5 | 8 | **3** | 3 | Tidak | PM, Tech Lead, Backend |
| **E** | 2.2 | Iterasi 1: Katalog, Kohort & RBAC | 5 | C, D | 8 | 13 | 8 | 13 | **0** | 0 | **YA** | Frontend, Backend, Vendor |
| **F** | 2.3 | Uji Eksperimen LLC-1 (Pemahaman Siswa) | 2 | E | 13 | 15 | 19 | 21 | **6** | 4 | Tidak | QA/UX, BA |
| **G** | 3.1 | Iterasi 2: Offline Tracer PWA & Sync | 6 | E | 13 | 19 | 13 | 19 | **0** | 0 | **YA** | Frontend, Backend, Vendor |
| **H** | 3.2 | Iterasi 2: Portal Mitra/UMKM & Batch | 5 | E | 13 | 18 | 14 | 19 | **1** | 1 | Tidak | Backend, Field Lead |
| **I** | 3.3 | Uji Lapangan 3T NTT/Sulsel & LLC-2 | 3 | F, G, H | 19 | 22 | 21 | 24 | **2** | 2 | Tidak | QA/UX, Field Lead |
| **J** | 4.1 | Iterasi 3: Analitik, Usaha & Insentif | 5 | G, H | 19 | 24 | 19 | 24 | **0** | 0 | **YA** | Data Analyst, Backend, Vendor |
| **K** | 4.2 | UAT Terpadu, Pentest & Exit Drill | 3 | I, J | 24 | 27 | 24 | 27 | **0** | 0 | **YA** | QA/UX, Tech Lead, Semua |
| **L** | 5.1 | Pelatihan, Provisioning & Go-Live Pilot | 3 | K | 27 | 30 | 27 | 30 | **0** | 0 | **YA** | Field Lead, BA, Operator |
| **M** | 5.2 | Handover Operasional & Penutupan | 2 | L | 30 | 32 | 30 | 32 | **0** | 0 | **YA** | PM, Tech Lead, Field Lead |

### Hasil Analisis Jalur Kritis (*Critical Path*) & Milestone Kunci
- **Jalur Kritis (*Critical Path*):** **`A → B → C → E → G → J → K → L → M`**
- **Durasi Jalur Kritis:** $2 + 3 + 3 + 5 + 6 + 5 + 3 + 3 + 2 = \mathbf{32\text{ minggu (8 bulan tepat)}}$.
- **Jalur Near-Critical (Waspada!):** Jalur melalui `H` (*Portal Mitra & Adapter Administratif*, TF = 1 minggu) dan `I` (*Uji Lapangan 3T*, TF = 2 minggu). Jika integrasi mitra atau uji 3T molor lebih dari 1–2 minggu, jalur tersebut langsung menjadi kritis dan mengancam tenggat PPDB!
- **Milestone Kunci:**
  - `M1` (Mgg 2 / Okt): Charter & MOV disahkan Board.
  - `M2` (Mgg 8 / Nov — **SG-1**): Arsitektur Offline-First, ADR & Lingkungan Open-Source siap.
  - `M3` (Mgg 16 / Jan — **SG-2**): Tinjauan Tengah Proyek (EVM Bulan 4 & Evaluasi Pilot Awal — *titik skenario Soal 9*).
  - `M4` (Mgg 24 / Mar — **SG-3**): Modul Analitik, Offline Sync ≥98% & Katalog Vokasi Tinggi siap menjelang seleksi SNBP/SNBT.
  - `M5` (Mgg 30 / Apr — **SG-4**): Go-Live Pilot 6 SMK + 3 Kampus siap penuh sebelum PPDB SMK (Mei–Juni).
  - `M6` (Mgg 32 / Mei): Penutupan Proyek & Serah Terima Operasional.

### Diagram Jaringan (*Activity-on-Node Network Diagram*)

```mermaid
flowchart LR
    A["A (2m)\nES:0 EF:2\nTF:0 ★"] --> B["B (3m)\nES:2 EF:5\nTF:0 ★"]
    A --> D["D (3m)\nES:2 EF:5\nTF:3"]
    B --> C["C (3m)\nES:5 EF:8\nTF:0 ★"]
    C --> E["E (5m)\nES:8 EF:13\nTF:0 ★"]
    D --> E
    E --> F["F (2m)\nES:13 EF:15\nTF:6"]
    E --> G["G (6m)\nES:13 EF:19\nTF:0 ★"]
    E --> H["H (5m)\nES:13 EF:18\nTF:1"]
    F --> I["I (3m)\nES:19 EF:22\nTF:2"]
    G --> I
    H --> I
    G --> J["J (5m)\nES:19 EF:24\nTF:0 ★"]
    H --> J
    I --> K["K (3m)\nES:24 EF:27\nTF:0 ★"]
    J --> K
    K --> L["L (3m)\nES:27 EF:30\nTF:0 ★"]
    L --> M["M (2m)\nES:30 EF:32\nTF:0 ★"]

    style A fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style B fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style C fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style E fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style G fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style J fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style K fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style L fill:#fee2e2,stroke:#dc2626,stroke-width:2px
    style M fill:#fee2e2,stroke:#dc2626,stroke-width:2px
```

---

## 6d. Gantt Chart Selaras Kalender Pendidikan & Keterbatasan Akses Mitra

Penjadwalan mempertimbangkan dua kendala kalender nyata di Indonesia:
1. **Perbedaan Kalender Akademik SMK vs Kampus Vokasi:** Penerimaan Kampus Vokasi (SNBP/SNBT) dimulai lebih awal (Februari–April), sehingga **Katalog Program v1 (E)** sudah selesai di **Mgg 13 (Desember/Januari)** agar kampus pilot dapat memanfaatkannya sejak awal sosialisasi; sementara puncak PPDB SMK berlangsung **Mei–Juni**, tepat setelah **Go-Live Pilot Mgg 30 (April akhir)**.
2. **Keterbatasan Akses Mitra & Jadwal Ujian Sekolah:** Wawancara/verifikasi mitra (`H`) dan uji lapangan 3T (`I`) ditempatkan pada **Januari–Maret** (menghindari libur akhir tahun Desember dan menghindari puncak Ujian Kompetensi Keahlian / UKK SMK di April).

```text
Aktivitas (Durasi)             | Bl1(Okt) | Bl2(Nov) | Bl3(Des) | Bl4(Jan) | Bl5(Feb) | Bl6(Mar) | Bl7(Apr) | Bl8(Mei) |
                               | 1 2 3 4  | 5 6 7 8  | 9 0 1 2  | 3 4 5 6  | 7 8 9 0  | 1 2 3 4  | 5 6 7 8  | 9 0 1 2  |
-------------------------------+----------+----------+----------+----------+----------+----------+----------+----------+
A. Charter & MOV (2m) ★        | ====     |          |          |          |          |          |          |          |
B. Analisis & UU PDP (3m) ★    |     ==== | ==       |          |          |          |          |          |          |
D. Setup Open-Source (3m)      |     ---- | --       |          |          |          |          |          |          |
C. Arsitektur & ADR (3m) ★     |          |   ====== |          |          |          |          |          |          |
   [SG-1: Akhir Bl. 2]         |          |        ◆ |          |          |          |          |          |          |
E. Iterasi 1: Katalog/RBAC ★   |          |          | ======== | ==       |          |          |          |          |
F. Eksperimen LLC-1 (2m)       |          |          |          |   ----   |          |          |          |          |
G. Iterasi 2: Offline PWA ★    |          |          |          |   ====== | ======   |          |          |          |
H. Iterasi 2: Portal Mitra     |          |          |          |   ------ | ----     |          |          |          |
   [SG-2: EVM Check Bl. 4]     |          |          |          |        ◆ |          |          |          |          |
I. Uji Lapangan 3T & LLC-2     |          |          |          |          |       -- | ----     |          |          |
J. Iterasi 3: Analitik/Ins ★   |          |          |          |          |       == | ======== |          |          |
   [SG-3: Sync/SNBT Ready]     |          |          |          |          |          |        ◆ |          |          |
K. UAT, Pentest & Exit ★       |          |          |          |          |          |          | ======   |          |
L. Training & Go-Live Pilot ★  |          |          |          |          |          |          |       == | ====     |
   [SG-4: Siap PPDB SMK!]      |          |          |          |          |          |          |          |    ◆     |
M. Handover & Penutupan ★      |          |          |          |          |          |          |          |     ==== |
-------------------------------+----------+----------+----------+----------+----------+----------+----------+----------+
Keterangan: [====] Jalur Kritis (TF=0) | [----] Non-Kritis (memiliki Float) | [◆] Stage Gate / Milestone
Kalender Eksternal:             [Rapat Awal]          [Libur Nataru] [Sosialisasi Kampus] [UKK SMK]   [Puncak PPDB SMK]
```

---

## 6e. *Cost Baseline* Bertahap (*Time-Phased Budget*), *Contingency Reserve* & Mekanisme Penyesuaian Scope

Anggaran bertahap dikalibrasi secara presisi sehingga:
- **Total Biaya Langsung (*Direct Cost Baseline*):** **Rp1.350 juta** (terdiri dari kontrak kustomisasi *open-source* Rp950 juta yang tersebar di WBS `2.1, 2.2, 3.1, 3.2, 4.1` + tim internal, integrasi, uji keamanan, uji lapangan 3T, dan pelatihan pilot Rp400 juta).
- ***Contingency Reserve* (10% BAC):** **Rp150 juta** (dialokasikan bertahap pada fase risiko tertinggi Bulan 2–8).
- **Total *Budget at Completion* (BAC):** **Rp1.500 juta**.
- **Planned Value (PV) Kumulatif Akhir Bulan 4 = Tepat Rp750 juta (50% BAC)** — **konsisten 100% dengan data EVM Soal 9!**

### Tabel *Time-Phased Cost Baseline* (dalam Rp Juta)

| Komponen Biaya (Rp Juta) | Bl. 1 | Bl. 2 | Bl. 3 | **Bl. 4** | Bl. 5 | Bl. 6 | Bl. 7 | Bl. 8 | **Total** |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| Biaya Aktivitas Langsung (WBS 1.1–5.2) | 160 | 145 | 140 | 245 | 220 | 200 | 115 | 125 | **1.350** |
| Alokasi *Contingency Reserve* (WBS 6.0) | 0 | 10 | 25 | 25 | 30 | 30 | 20 | 10 | **150** |
| **Planned Value (PV) Bulanan** | **160** | **155** | **165** | **270** | **250** | **230** | **135** | **135** | **1.500** |
| **PV Kumulatif (*S-Curve Baseline*)** | **160** | **315** | **480** | **750** | **1.000** | **1.230** | **1.365** | **1.500** | **100%** |

### Mekanisme Penyesuaian Scope Proporsional (Jika Biaya Melampaui Batas tanpa Mengorbankan MOV)
Apabila proyeksi biaya (EAC) mengancam plafon Rp1.500 juta (seperti yang nyata terjadi di **Bulan 4 pada Soal 9** dengan CPI 0,79), proyek menggunakan **Protokol Pemangkasan Bertingkat (*MoSCoW Value-Protection Trim*)**:
1. **Lapisan 1 (Pangkas Tanpa Dampak MOV):** Tunda fitur *Could-Have* — konektor API *real-time* sistem eksternal pemerintah diganti *adapter batch* CSV terstandar (hemat ~Rp90 jt & 3 minggu), dan tunda multi-bahasa daerah.
2. **Lapisan 2 (Sederhanakan Fitur *Should-Have*):** Modul pencocokan lowongan otomatis & sistem tiket keberatan *in-app* disederhanakan menjadi pencarian filter SKKNI + formulir keberatan terstruktur (hemat ~Rp80 jt).
3. **Lapisan 3 (*Protected Core — TIDAK BOLEH Dipangkas*):** Katalog ramah calon siswa, *Offline-First Tracer PWA* + Sync API/CSV, *Cohort ID* pseudonim + *minor masking*, *Small-Sample Guard* (`n<30`), dan *Human-in-the-Loop Gate* insentif — karena seluruhnya menopang langsung MOV dan kepatuhan hukum.

---

## Ringkasan Artefak Soal 6
- **Artefak 6.1:** Deliverable-Oriented WBS (100% Rule) & WBS Dictionary — Bagian 6a.
- **Artefak 6.2:** Daftar Aktivitas, CPM Table (ES/EF/LS/LF/TF/FF), Network Diagram & Gantt Chart — Bagian 6b–6d + file native ProjectLibre [VokasiLink_Schedule_ProjectLibre.pod](./VokasiLink_Schedule_ProjectLibre.pod) & [VokasiLink_Schedule_ProjectLibre.xml](./VokasiLink_Schedule_ProjectLibre.xml).
- **Artefak 6.3:** Time-Phased Cost Baseline (PV Bl. 4 = Rp750 jt, BAC = Rp1.500 jt), Contingency Reserve & Scope Trim Protocol — Bagian 6e.


---

# Soal 7 — Manajemen Tim Proyek dan Komunikasi

**Bobot:** 10% | **PMBOK Knowledge Areas:** Human Resource, Communications, Stakeholder Management  
**Acuan Marchewka:** Bab 8 (*Managing the Project Team — Team Composition, Skills & Conflict*) & Bab 9 (*Stakeholder & Communication Management*)

> **Konteks Masalah:** Proyek dibatasi **maksimal 8 personel inti** selama 8 bulan, namun Tim TI tidak menguasai seluruh konteks pendidikan vokasi, pasar kerja regional (Jatim, Sulsel, NTT), kewirausahaan/inkubasi, maupun regulasi perlindungan data anak. Oleh karena itu, struktur tim, kolaborasi keahlian eksternal, *Learning Life Cycle (LLC)* untuk menutup kesenjangan pengetahuan, komunikasi multi-segmen, dan transfer pengetahuan ke pengelola layanan pasca-proyek menjadi penentu keberhasilan MOV.

---

## 7a. Struktur Tim Inti (Maksimal 8 Personel), Kompetensi & Alokasi Waktu

Seluruh 8 personel inti direncanakan secara proporsional mengikuti beban WBS (Soal 6) sehingga total tenaga kerja efisien dalam batas BAC Rp1.500 juta:

| No | Peran Tim Inti | Kompetensi Kunci | Alokasi (% FTE) | Periode Aktif | Tanggung Jawab Utama (Terhubung WBS) |
| :---: | :--- | :--- | :---: | :---: | :--- |
| **1** | **Project Manager (PM)** | PMP/Marchewka PLC–EVM, tata kelola publik, manajemen vendor & konflik stakeholder | 100% FTE | Bulan 1–8 | Charter, WBS, EVM, CCB, koordinasi Project Board, manajemen risiko & penutupan (WBS 1.1, 5.2). |
| **2** | **Business Analyst & Vocational Domain Specialist** | Sistem pendidikan SMK/D1–D4, *tracer study*, pemetaan SKKNI/KKNI–KBJI, tata kelola PPDB | 100% FTE | Bulan 1–8 | Penurunan kebutuhan MOV, kamus data, klasifikasi status eksklusif anti hitung ganda, koordinasi 6 SMK + 3 Kampus (WBS 1.2, 2.3, 5.1). |
| **3** | **Solution Architect & Tech Lead** | Arsitektur *open-source*, *hybrid sync*, keamanan UU PDP, SQL/PostgreSQL/SQLite, *vendor supervision* | 100% FTE | Bulan 1–8 | ADR-01 s.d. ADR-04, *code review* vendor *open-source*, desain *Cohort ID* pseudonim, portabilitas & *exit readiness* (WBS 1.3, 2.1, 4.2). |
| **4** | **Frontend & Offline-First PWA Engineer** | React/TypeScript, Service Worker (Workbox), IndexedDB (Dexie.js), *Persistent Storage*, UI mobile ringan | 100% FTE | Bulan 2–8 | Aplikasi Android PWA *offline-first*, antrean *Outbox*, ekspor/impor CSV lokal, perbaikan UX katalog ramah ortu (WBS 2.2, 3.1). |
| **5** | **Backend & Data Integration Engineer** | Node.js/REST API, *idempotent sync*, ETL *batch* CSV/JSON, RBAC, integrasi data administratif | 100% FTE | Bulan 2–8 | Sync Gateway (`/api/sync/push`, `/pull`), resolusi konflik, Portal Mitra/UMKM, *adapter* Dapodik/PDDikti, *Human-in-the-Loop gate* (WBS 2.1, 3.1, 3.2, 4.1). |
| **6** | **Data Analyst & Privacy/Compliance Specialist** | Statistik kohort, koreksi non-respons (IPW/Lee bounds), *small-sample guard* (`n<30`), kepatuhan UU PDP | 80% FTE | Bulan 1–8 | Desain evaluasi kohort & DiD, aturan *masking* data anak, validasi kualitas data, dashboard kesenjangan & simulasi insentif (WBS 1.2, 4.1, 4.2). |
| **7** | **QA Engineer & UX Researcher** | Pengujian perangkat lunak, uji *offline*/Mode Pesawat, A/B testing pemahaman siswa/ortu, manajemen UAT | 80% FTE | Bulan 2–8 | Eksekusi 3 eksperimen LLC, uji lapangan 3T, uji *idempotency* & keamanan RBAC, pendampingan UAT 9 institusi (WBS 2.3, 3.3, 4.2). |
| **8** | **Field Implementation, Partner & Training Lead** | *Change management*, fasilitasi sekolah/Pemda/UMKM di Jatim–Sulsel–NTT, *field provisioning* HP Android | 100% FTE | Bulan 3–8 | Sosialisasi embargo 14 hari, *onboarding* 180 industri/UMKM lokal, *provisioning* & pelatihan operator 6 SMK + 3 Kampus, transfer operasional (WBS 3.2, 3.3, 5.1, 5.2). |

*(Total personel inti = **8 orang**, mematuhi 100% batas mandat proyek).*

---

## 7b. Pemetaan Kompetensi Internal vs Eksternal

| Domain Kompetensi | Status Kepemilikan | Sumber / Mekanisme Pengadaan | Rasional Strategis |
| :--- | :---: | :--- | :--- |
| Manajemen Proyek, Tata Kelola, Analisis Domain Vokasi, Arsitektur, Privasi & Analitik | **Internal (Tim Inti Konsorsium)** | 8 personel inti proyek | Menjaga kendali penuh atas MOV, arsitektur data, kepatuhan UU PDP, dan mencegah ketergantungan pada pihak luar (*vendor lock-in*). |
| Pengembangan Kustomisasi Modul *Open-Source* Skala Besar | **Eksternal Terkelola (Vendor Kustomisasi Open-Source)** | Kontrak *Fixed-Price Incentive / Milestone* (bagian dari Rp950 jt platform inti, Soal 8d) | Mempercepat konstruksi modul inti dalam 6 bulan tanpa melampaui batas 8 personel inti, dengan kepemilikan penuh kode sumber (*open license*). |
| Pakar Kurikulum SMK & Vokasi Tinggi (D1–D4) | **Eksternal Penasihat (*Advisory* Paruh Waktu)** | Penugasan dari MKKS SMK & Forum Politeknik/Vokasi (non-inti) | Memastikan pemetaan SKKNI/KKNI akurat lintas 5 sektor (manufaktur, pangan, maritim, pariwisata, digital). |
| Ekonom Ketenagakerjaan & Evaluator Dampak (DiD/IPW) | **Eksternal Penasihat (*Advisory* / Mitra Riset Universitas)** | Konsultasi paruh waktu (10–15 hari orang) pada Bl. 1–2 & Bl. 8/T+6 | Memvalidasi metodologi atribusi kuasi-eksperimental & koreksi bias seleksi non-respons. |
| Konsultan Hukum UU PDP & Auditor Keamanan Independen (*Pentest*) | **Eksternal Independen** | Paket uji penetrasi & *audit compliance* pada Bl. 7 (WBS 4.2) | Menjamin objektivitas perlindungan data anak (<18 th) dan kepatuhan regulasi sebelum Go-Live. |
| Praktisi Inkubator Bisnis & Asosiasi UMKM Lokal | **Eksternal Mitra Ekosistem** | Perwakilan inkubator & KADIN/HIPMI daerah (Jatim, Sulsel, NTT) | Merancang kriteria kelayakan usaha bertahan 12 bulan dan alur input lowongan UMKM 60 detik. |

---

## 7c. Identifikasi Kesenjangan Pengetahuan (*Knowledge Gaps*) & Remediasi via LLC

| Kesenjangan Pengetahuan Tim TI | Dampak Jika Tidak Diatasi | Strategi Penutupan via *Learning Life Cycle (LLC)* |
| :--- | :--- | :--- |
| **1. Perilaku & Literasi Informasi Calon Siswa/Ortu 3T** | Katalog penuh istilah statistik sehingga skor pemahaman jatuh (seperti temuan **58% di Bulan 4 Soal 9**). | **LLC-1 (Iterasi 1):** *Frame* masalah lewat wawancara 30 orang tua/siswa → *Plan* prototipe 2 versi bahasa sederhana → *Act* A/B test di 3 provinsi → *Reflect* standarkan kartu visual non-jargon. |
| **2. Realitas Operasional Sekolah & Sinyal di NTT/Sulsel** | Aplikasi gagal sinkronisasi (85% di Bulan 4), operator menolak karena membebani jam mengajar. | **LLC-2 (Iterasi 2):** *Immersion visit* 3 hari ke SMK NTT → uji lapangan Mode Pesawat & *Sneakernet CSV* → perbaiki mekanisme *chunked sync* & simplifikasi form ≤3 menit. |
| **3. Dinamika Pasar Kerja Informal & UMKM** | Lowongan UMKM tidak tercatat; lulusan pekerja informal salah terklasifikasi sebagai pengangguran. | **LLC-1/2:** Co-design bersama 15 pelaku UMKM lokal (pangan/maritim/pariwisata) → rancang pertanyaan aktivitas konkret & kanal input lowongan via enumerator/WA. |
| **4. Sensitivitas Politik Pemeringkatan & Insentif** | Sekolah memboikot data atau memanipulasi respons demi insentif. | **LLC-1 & LLC-3:** Simulasi *tabletop* bersama Kepala SMK, Disdik, & pejabat anggaran → hasilkan mekanisme embargo 14 hari, *small-sample guard*, dan *audit trail* pejabat. |
| **5. Standar Statistik Evaluasi Kohort & UU PDP Data Anak** | Kesimpulan salah akibat pergeseran komposisi responden atau pelanggaran hukum data anak. | **Coaching & Review Berkala:** Sesi *transfer knowledge* dari Ekonom Ketenagakerjaan & DPO eksternal kepada Data Analyst inti pada Bulan 1, 4, dan 7. |

---

## 7d. Rencana Komunikasi (*Communication Management Plan*)

| Kelompok Audiens | Informasi Utama yang Dibutuhkan | Kanal / Format | Frekuensi | Penanggung Jawab | Umpan Balik yang Diharapkan |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Project Board & Sponsor Pusat** | Status EVM (CPI/SPI), realisasi *milestone*, *Stage Gate*, risiko merah, evaluasi *Change Request* | *Executive Status Report* + Rapat Board (daring/luring) | Bulanan + *Ad-hoc* pada *Stage Gate* | Project Manager | Keputusan *Go/Pivot*, persetujuan CCB, penyelesaian hambatan lintas kementerian. |
| **Pemda (Disdik/Disnaker Jatim, Sulsel, NTT)** | Progres pilot wilayah masing-masing, kesenjangan sektor daerah, kesiapan data & pelatihan | *Regional Brief* (1–2 hal.) + Forum Koordinasi Daerah | Bulanan | PM & Field Implementation Lead | Dukungan surat edaran ke SMK, fasilitasi akses mitra & UMKM lokal. |
| **6 SMK & 3 Kampus Pilot (Pimpinan & Operator)** | Panduan validasi katalog, notifikasi embargo 14 hari, jadwal *provisioning* HP Android, tiket keberatan | Grup Koordinasi WA + Klinik Teknis Daring + Kunjungan Lapangan | Mingguan (selama pilot) | Field Lead & Business Analyst | Data program tervalidasi ≥95%, umpan balik UX, laporan kendala sinyal 3T. |
| **Calon Peserta Didik & Orang Tua** | Panduan visual membaca prospek kerja, biaya riil, penjelasan arti label sampel belum cukup | Portal Katalog Ringan + Poster/Leaflet QR di SMP/SMK + Sesi Sosialisasi PPDB | Jelang PPDB (Bl. 6–8) | QA/UX Researcher & Sekolah Pilot | Skor pemahaman ≥85% dan pemanfaatan nyata saat memilih jurusan. |
| **Lulusan Kohort** | Undangan *micro-survey* 3 menit, jaminan privasi, info lowongan/magang & inkubator | WhatsApp/SMS ringan + Aplikasi Offline Enumerator di 3T | T+3, T+6, T+12, T+24 bln | Operator Sekolah & Tim Data | Respons *tracer* ≥80%, kelengkapan data usaha & pekerjaan informal. |
| **Industri, Asosiasi, UMKM & Inkubator** | Ringkasan agregat talenta siap magang/kerja, panduan input lowongan 60 dtk, kebijakan anonimitas | Portal Mitra + *Industry Digest* Triwulanan + Kunjungan Asosiasi | Bulanan / Triwulanan | Field Lead & BA | Kenaikan mitra aktif ≥65%, validasi peta kompetensi SKKNI. |
| **Tim Inti & Vendor Open-Source** | Progres iterasi, *blocker* teknis, *issue log*, hasil uji kualitas/sync | *Daily Standup* (15 mnt) + *Sprint/Iteration Review & LLC Retro* | Harian & Dwi-mingguan | PM & Tech Lead | Eksekusi tepat waktu, resolusi *bug* cepat, dokumentasi terjaga. |

---

## 7e. Penyelesaian Konflik dan Transfer Pengetahuan ke Pengelola Layanan

### 1. Kerangka Penyelesaian Konflik (*Conflict Resolution* — Mengacu Thomas–Kilmann / Marchewka)
- **Konflik Prioritas Antar-Pemda (Jatim vs Sulsel vs NTT):** Pendekatan **Collaborating / Problem-Solving** — menetapkan standar inti data nasional yang seragam sambil menyediakan *view* dan bobot sektor regional yang fleksibel pada *dashboard* Pemda.
- **Konflik Transparansi Publik vs Reputasi Sekolah:** Pendekatan **Compromising & Collaborating Terstruktur** — menghapus peringkat sekolah, memberlakukan embargo 14 hari + *small-sample guard* (`n < 30`), dan menyediakan jalur banding resmi ber-SLA 14 hari kerja.
- **Konflik *Scope Creep* Sponsor vs Batasan Biaya/Jadwal (mis. CR AI Bulan 4):** Pendekatan **Data-Driven Confronting (Problem-Solving)** melalui forum resmi **Integrated Change Control (CCB)** — menunjukkan data objektif EVM (CPI 0,79), hasil pilot (pemahaman 58%), dan risiko bias algoritmik sehingga keputusan menunda ke Fase 2 bersifat objektif, bukan personal.
- **Konflik Internal Tim TI vs Domain/Vendor:** Eskalasi berjenjang (Tech Lead/BA → PM dalam 48 jam → Senior Supplier/Project Board bila menyangkut kontrak).

### 2. Rencana Transfer Pengetahuan (*Knowledge Transfer & Handover* ke Pengelola Layanan)
Dimulai sejak **Bulan 6** (bukan menumpuk di minggu terakhir Bulan 8!) menuju **Unit Pengelola Layanan VokasiLink (Operasional Permanen Konsorsium)**:
1. **Shadowing & Co-Operation (Bulan 6–7):** Staf pengelola layanan permanen (Admin Sistem, Analis Data, Helpdesk 3 Wilayah) bergabung dalam UAT, *provisioning* HP Android, dan pemantauan *Sync Monitor* secara *pair-working* bersama tim inti.
2. **Paket Dokumentasi Lengkap (Bulan 7–8):**
   - *Architecture & Runbook Operasional* (prosedur *backup/restore* DB, pemulihan gagal sync, penanganan insiden kebocoran data UU PDP dalam 3×24 jam).
   - *Codebase Open-Source* terdokumentasi di repositori milik Konsorsium + *CI/CD scripts* & panduan migrasi skema SQL.
   - *Playbook Operator Sekolah & Enumerator 3T* (buku saku cetak + video pendek 3 menit cara *install* PWA, input saat Mode Pesawat, dan *relay* CSV).
   - *Playbook Tata Kelola & Statistik* (SOP embargo 14 hari, SOP verifikasi keberatan, skrip hitung IPW & *small-sample guard*).
3. **Masa Stabilisasi (*Hypercare* 30 Hari Pasca-Go-Live):** Dukungan siaga (*on-call*) dari Tech Lead dan vendor selama puncak PPDB untuk menjamin transisi mulus tanpa gangguan layanan.

---

## Ringkasan Artefak Soal 7
- **Artefak 7.1:** Staffing Plan (8 Personel Inti & Alokasi FTE) dan Competency Matrix (Internal vs Eksternal + LLC Gap Closure) — Bagian 7a–7c.
- **Artefak 7.2:** Communication Management Plan Multi-Stakeholder — Bagian 7d.
- **Artefak 7.3:** Conflict Resolution Framework & Knowledge Transfer / Handover Plan — Bagian 7e.


---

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


---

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


---

# Soal 10 — Penutupan Proyek (*Project Closure*) dan Evaluasi Manfaat (*Benefits Realization*)

**Bobot:** 5% | **PMBOK Knowledge Areas:** Integration, Quality, Stakeholder Management  
**Acuan Marchewka:** Bab 12 (*Project Closure and Implementation — Administrative Closure, Operational Readiness, Post-Implementation Review & Evaluating Organizational Value*)

> **Konteks Hasil Akhir:** Sistem diterima secara resmi pada **akhir Bulan ke-8** (memenuhi tenggat pra-PPDB). Evaluasi kohort lulusan dilakukan pada **T+6 bulan pasca-kelulusan** dan ketahanan usaha dievaluasi pada **T+12 bulan**, menghasilkan capaian berikut:
> - Respons *tracer*: `55%` → **`75%`** (+20 pp)
> - Bekerja/berusaha (responden): `62%` → **`70%`** (+8 pp)
> - Kesesuaian kerja: `48%` → **`57%`** (+9 pp)
> - Median waktu kerja pertama: `5 bulan` → **`4 bulan`** (−1 bulan)
> - Usaha bertahan 12 bulan: `40%` → **`45%`** (+5 pp)
> - Median pendapatan: `Rp3,2 juta` → **`Rp3,4 juta`** (+6,25%)

---

## 10a. Evaluasi Hasil terhadap MOV Soal 1 (dengan Analisis Perubahan Respons & Komposisi Kohort)

### Matriks Evaluasi Capaian vs Baseline & Target MOV (Soal 1)

| Indikator MOV | Baseline | Target MOV Pilot (Soal 1) | Realisasi Evaluasi (T+6 / T+12) | Gap vs Target | Status Capaian |
| :--- | :---: | :---: | :---: | :---: | :--- |
| **Respons *tracer* 6 bulan** | 55% | ≥80% | **75%** (+20 pp) | −5 pp | **Hampir Tercapai (Kuat)** — lonjakan besar dari 55%, melampaui batas risiko kritis 70% |
| **Bekerja/berusaha (responden)** | 62% | ≥70% | **70%** (+8 pp) | **0 pp** | **TERCAPAI PENUH** |
| **Kesesuaian kompetensi kerja** | 48% | ≥58% | **57%** (+9 pp) | −1 pp | **Hampir Tercapai** (+9 pp signifikan secara praktis) |
| **Median waktu kerja pertama** | 5 bulan | ≤4,0 bulan | **4,0 bulan** (−1 bln) | **0 bln** | **TERCAPAI PENUH** |
| **Usaha bertahan 12 bulan** | 40% | ≥48% | **45%** (+5 pp) | −3 pp | **Tercapai Sebagian** — naik +5 pp namun masih perlu penguatan inkubasi |
| **Median pendapatan bulanan** | Rp3,2 jt | ≥Rp3,5 jt | **Rp3,4 jt** (+6,25%) | −Rp0,1 jt | **Tercapai Sebagian** — perlu koreksi inflasi/UMR & disagregasi SMK vs D1–D4 |

### Analisis Metodologis Kritis: Dampak Lonjakan Respons (`55% → 75%`) & Pergeseran Komposisi Kohort
Evaluasi yang matang **tidak boleh membaca kenaikan angka secara mentah**, karena lonjakan tingkat respons sebesar **+20 poin persentase** mengubah komposisi sampel responden secara signifikan:
1. **Efek Komposisi "Sulit Dijangkau" (*Hard-to-Reach Composition Shift*):**
   - Pada *baseline* (respons 55%), responden cenderung didominasi lulusan kota/formal yang mudah dihubungi dan lebih mungkin sudah bekerja (*positive selection bias*).
   - Berkat aplikasi *offline-first* di NTT/Sulsel, tambahan +20% responden yang berhasil terjaring hingga 75% kemungkinan besar mencakup lebih banyak **lulusan wilayah 3T, pekerja sektor informal, dan lulusan yang belum/baru bekerja**.
   - **Implikasi Penting:** Jika kohort tambahan tersebut secara rata-rata memiliki peluang kerja/pendapatan lebih rendah, maka fakta bahwa tingkat bekerja tetap naik **+8 pp (62%→70%)** dan kesesuaian naik **+9 pp (48%→57%)** berarti **dampak riil di lapangan kemungkinan besar lebih kuat** daripada selisih mentahnya! Sebaliknya, jika tambahan responden berasal dari kampus perkotaan yang lebih agresif menagih survei, angka mentah bisa sedikit melebih-lebihkan (*overstate*).
   - **Tindakan Verifikasi Wajib:** Membandingkan ulang metrik menggunakan **skor terboboti IPW** (Soal 1d) serta memisahkan hasil untuk **SMK vs D1–D4** dan **Jatim vs Sulsel vs NTT**.
2. **Koreksi Inflasi & UMR pada Pendapatan (`Rp3,2 jt → Rp3,4 jt`):**
   - Kenaikan nominal +6,25% dalam 12–18 bulan **mendekati rata-rata penyesuaian UMR/inflasi tahunan (~4–6%)**. Oleh karena itu, kenaikan **daya beli riil** masih tipis (~0–2% riil). Manfaat utama pada tahun pertama lebih nyata pada **kecepatan mendapat kerja (−1 bulan)** dan **kesesuaian bidang (+9 pp)** dibanding lonjakan upah awal.

---

## 10b. Pemisahan Tiga Tingkat Keberhasilan (Kerangka Evaluasi Marchewka)

Sesuai Marchewka (Bab 1 & Bab 12), keberhasilan proyek dievaluasi pada tiga tingkat yang berbeda dan tidak boleh dicampuradukkan:

| Tingkat Keberhasilan | Kriteria Penilaian | Status VokasiLink Indonesia | Bukti Nyata |
| :--- | :--- | :---: | :--- |
| **1. *Project Management Success*** *(Efisiensi Eksekusi Proyek — Bl. 1–8)* | Ketepatan waktu, biaya, dan ruang lingkup sesuai baseline revisi | **BERHASIL DENGAN PENYESUAIAN TERKENDALI** | Sistem diterima akhir Bulan 8 (tepat sebelum PPDB) dan berada dalam plafon Rp1.500 juta berkat *controlled de-scoping* & penolakan CR AI pada Bulan 4 (meski sempat tertekan CPI 0,79 / SPI 0,72 di Bl. 4). |
| **2. *Product Success*** *(Kualitas, Kepatuhan & Adopsi Sistem)* | Keandalan teknis, keamanan UU PDP, pemahaman pengguna, dan penggunaan nyata | **BERHASIL KUAT** | Validasi program ≥96%, sinkronisasi *offline-first* 3T stabil (≥98% pasca-revisi), skor pemahaman calon siswa pulih ≥85%, 0 insiden kebocoran data anak, dan respons *tracer* melonjak 55% → 75%. |
| **3. *Organizational Value* (Realisasi MOV — T+6/12 bln)** | Dampak nyata terhadap kebekerjaan, kualitas kerja, usaha bertahan, dan daya dorong ekonomi | **TERCAPAI SEBAGIAN–KUAT (PERLU PENGUATAN INTERVENSI)** | Kebekerjaan (70%) & median waktu kerja (4 bln) **mencapai target MOV**; kesesuaian (57%) nyaris mencapai target (58%); namun ketahanan usaha 12 bln (45% vs 48%) dan pendapatan riil (Rp3,4 jt vs Rp3,5 jt) membuktikan bahwa **platform informasi saja belum cukup** — harus disertai intervensi pendampingan inkubator & peningkatan kualitas kurikulum/alat praktik. |

---

## 10c. Transisi Tanggung Jawab: Tim Proyek vs Pemilik Manfaat (*Benefits Owners*)

Setelah serah terima akhir Bulan 8, Tim Proyek dibubarkan (*administrative closure*) dan tanggung jawab berpindah tegas ke pemilik permanen:

| Peran / Pihak | Tanggung Jawab Selama Proyek (Bl. 1–8) | Tanggung Jawab Pasca-Serah Terima (Operasional & Manfaat) |
| :--- | :--- | :--- |
| **Project Manager & Tim Inti Proyek** | Membangun sistem, UAT, pelatihan, *Hypercare* 30 hari, *Closure Report*, & *Lessons Learned* | **Berakhir pasca-BAST & Hypercare 30 hari** (kecuali partisipasi narasumber saat *Post-Implementation Review*). |
| **Unit Pengelola Layanan TI Konsorsium (*Service Owner*)** | *Shadowing* sejak Bulan 6, uji *Exit Drill* Bulan 7 | Operasional 24/7, *patching* keamanan, *backup*, pemeliharaan *open-source*, *helpdesk* 3 provinsi, dukungan *scale-up* ke 60 SMK & 12 Kampus (OpEx Rp260–280 jt/th). |
| **Pemilik Manfaat (*Benefits Owners* — Ditjen Vokasi, Disdik/Disnaker 3 Provinsi, Pimpinan SMK/Kampus)** | Menyepakati MOV, memvalidasi data, menandatangani UAT | **Bertanggung jawab penuh atas realisasi MOV jangka panjang (T+6, T+12, T+24 bln):** menjaga respons *tracer* ≥80%, menindaklanjuti kesenjangan kompetensi ke kurikulum/alat praktik, dan memantau *DiD* pilot vs non-pilot. |
| **Pejabat Penentu Insentif & Inkubator Bisnis** | Uji simulasi *tabletop* di Iterasi 3 | Memanfaatkan *dashboard* sebagai bahan pertimbangan kebijakan (tetap *human-in-the-loop*), menyalurkan intervensi pendampingan usaha, dan mencatat justifikasi keputusan di *audit trail*. |
| **Komite Validasi Data & DPO** | Menetapkan standar UU PDP & embargo 14 hari | Menjalankan audit acak 5% *call-back* tiap gelombang, memproses tiket keberatan (SLA 14 hr), dan mengawasi kepatuhan privasi data anak secara berkala. |

---

## 10d. *Operational Readiness*, *Post-Implementation Review* (PIR) & Pengukuran Berkelanjutan

### 1. *Operational Readiness Checklist* (Syarat Tutup Proyek Bulan 8)
- [x] **Teknis:** Server produksi stabil, enkripsi & *backup* harian otomatis teruji (*restore drill* berhasil), PWA *offline* ter-*provision* pada perangkat 6 SMK + 3 Kampus, 0 *Critical/High bug*.
- [x] **Tata Kelola & Legal:** SOP embargo 14 hari, SOP banding 14 hari kerja, kebijakan privasi UU PDP data anak, dan *audit trail* persetujuan pejabat aktif.
- [x] **Organisasi & SDM:** Tim pengelola layanan permanen ditunjuk resmi, 100% operator pilot lulus pelatihan *hands-on* (termasuk Mode Pesawat & *relay* CSV), *Helpdesk* regional aktif.
- [x] **Portabilitas & Kontrak:** Kode *open-source* di repositori Konsorsium, *Vendor Exit Drill* lulus, BAST & retensi 10% diikat masa *Hypercare* 30 hari.

### 2. *Post-Implementation Review* (PIR) & Pengukuran Berkelanjutan
- **PIR-1 (T+3 Bulan Pasca-Go-Live — Usai Siklus PPDB):** Mengaudit adopsi katalog saat PPDB, kestabilan *helpdesk*, akurasi data kohort gelombang T+3, serta kepatuhan SLA keberatan.
- **PIR-2 / *Benefits Realization Review* (T+6 & T+12 Bulan):** Mengukur 7 indikator MOV lengkap (menggunakan bobot IPW + analisis DiD terhadap sekolah pembanding non-pilot), meninjau apakah penghematan fiskal & efisiensi alokasi sesuai *Business Case* Soal 2, dan memutuskan kesiapan *scale-up* ke gelombang berikutnya.
- **Siklus Berkelanjutan Tahunan:** Pengukuran panel kohort T+3, T+6, T+12, T+24 bulan berjalan otomatis setiap angkatan lulusan; pembaruan peta kompetensi SKKNI–KBJI dilakukan setiap tahun bersama asosiasi industri.

---

## 10e. Rekomendasi Perbaikan Kebijakan, Strategi Perluasan Wilayah, Keterbatasan Atribusi & *Lessons Learned*

### 1. Rekomendasi Perbaikan Program & Insentif Pasca-Evaluasi
1. **Perkuat Pendampingan Usaha Pasca-T+6 (Menjawab Ketahanan Usaha 45% vs Target 48%):** Data menunjukkan banyak usaha rintisan gugur di bulan ke-6–12. Arahkan insentif ke **mentoring inkubator berjenjang, akses pasar UMKM, dan literasi keuangan mikro** — bukan sekadar hibah modal awal.
2. **Fokus Penyelarasan Kompetensi & Upah Riil (Menjawab Pendapatan Rp3,4 jt vs Target Rp3,5 jt):** Kenaikan kesesuaian (+9 pp) belum otomatis melonjakkan upah riil; arahkan anggaran pelatihan pengajar & peralatan praktik ke **sertifikasi kompetensi bernilai tambah tinggi** (otomasi manufaktur, rantai dingin maritim/pangan, layanan digital) sesuai data kesenjangan regional.
3. **Pertahankan Insentif Partisipasi Wilayah 3T (Menjawab Respons 75% vs Target 80%):** Berikan dukungan operasional kecil bagi enumerator/wali kelas di desa tanpa sinyal NTT/Sulsel untuk menjangkau 25% non-responden tersisa.

### 2. Pembelajaran untuk Perluasan Wilayah (*Scale-Up* 60 SMK & 12 Kampus)
- Lakukan ekspansi **bertahap dalam 2 gelombang** (Tahun 2: +24 SMK & +4 Kampus = 50% jejaring; Tahun 3: sisa 30 SMK & 5 Kampus = 100% jejaring) menggunakan model *Training-of-Trainers (ToT)* dari operator 9 institusi pilot sebagai mentor sebaya (*peer champions*).
- Terapkan sejak awal desain **Kartu Prospek Visual sederhana**, **PWA Offline-First + CSV Relay**, dan **embargo 14 hari** agar tidak mengulang kurva kesalahan Bulan 4.
- Setelah 2 siklus kohort penuh dengan respons ≥80% dan data mitra matang, baru evaluasi ulang proposal Fase 2 (termasuk analitik prediktif berbasis bukti dengan audit keadilan 3T).

### 3. Keterbatasan Atribusi Dampak (*Attribution Limitations*)
Laporan evaluasi wajib menyatakan secara jujur kepada pemangku kepentingan 4 keterbatasan atribusi:
1. **Bukan Eksperimen Acak Murni (*Non-RCT*):** Institusi pilot (6 SMK + 3 Kampus) mungkin memiliki motivasi kepemimpinan lebih tinggi dibanding rata-rata sekolah lain (*volunteer/selection bias*), sehingga efek *scale-up* penuh bisa sedikit lebih kecil dari hasil pilot.
2. **Efek Campuran Eksternal & Musiman:** Perubahan permintaan tenaga kerja lokal, proyek infrastruktur regional, atau fluktuasi musim pariwisata/maritim di Jatim, Sulsel, dan NTT dapat memengaruhi serapan kerja di luar kendali platform.
3. **Sisa 25% Non-Responden:** Meskipun respons naik signifikan menjadi 75%, nasib 25% lulusan yang belum merespons tetap mengandung ketidakpastian yang hanya dapat didekati lewat rentang *Lee bounds*/IPW.
4. **Efek Jeda Waktu (*Time Lag*):** Dampak perubahan pilihan jurusan calon siswa baru dan perbaikan kurikulum secara alami baru terukur penuh **3–4 tahun mendatang** saat angkatan baru tersebut lulus.

### 4. *Lessons Learned Register* Ringkas

| ID | Fase / Area | Pengalaman / Kejadian Nyata | Akar Penyebab | Rekomendasi untuk Proyek / Gelombang Berikutnya |
| :---: | :--- | :--- | :--- | :--- |
| **LL-01** | UX & Adopsi (Bl. 4) | Data program 96% valid tetapi pemahaman calon siswa hanya 58%. | Desain awal terlalu berorientasi tabel analis, bukan orang tua/siswa. | Lakukan *co-design* & uji pemahaman lapangan **sebelum** koding UI final di setiap modul publik. |
| **LL-02** | Konektivitas 3T (Bl. 4) | Kegagalan sync mencapai 15% pada uji awal daerah sinyal lemah. | *Payload* besar rentan putus koneksi & belum memakai *fallback* portabel. | Standarkan *chunked idempotent sync* + *Persistent Storage* + **Dual-Mode CSV Relay** sejak arsitektur awal. |
| **LL-03** | Governance & Scope (Bl. 4) | Permintaan fitur AI (+Rp350 jt, +3 bln) muncul saat CPI 0,79 / SPI 0,72. | Ekspektasi sponsor terpaku pada teknologi mutakhir, bukan kesiapan data. | Tegakkan CCB berbasis EVM & MOV; pisahkan tegas *MVP Pilot* vs *Roadmap* Fase 2 di dalam Charter awal. |
| **LL-04** | Stakeholder Sekolah | Sekolah kooperatif (validasi 96%) setelah embargo 14 hari & penghapusan *leaderboard*. | Ketakutan utama sekolah adalah stigmatisasi peringkat, bukan transparansi. | Jadikan *embargo review* dan *small-sample guard* (`n<30`) kebijakan permanen di seluruh 60 SMK & 12 Kampus. |
| **LL-05** | Evaluasi Manfaat (T+6/12) | Kenaikan respons +20 pp mengubah komposisi sampel; upah nominal tipis vs inflasi. | Platform informasi mempercepat *matching*, tetapi peningkatan kualitas kerja & usaha butuh intervensi nyata. | Selalu sandingkan angka mentah dengan koreksi IPW/UMR dan sinkronkan *dashboard* dengan program pendampingan inkubator. |

---

## Ringkasan Artefak Soal 10
- **Artefak 10.1:** Project Closure Report & Operational Readiness Checklist — Bagian 10b–10d.
- **Artefak 10.2:** Benefits Realization Review (Evaluasi MOV T+6/T+12 + Analisis Pergeseran Komposisi & Keterbatasan Atribusi) — Bagian 10a & 10e.
- **Artefak 10.3:** Lessons Learned Register & Rekomendasi Scale-Up — Bagian 10e.

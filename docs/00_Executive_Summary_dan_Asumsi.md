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

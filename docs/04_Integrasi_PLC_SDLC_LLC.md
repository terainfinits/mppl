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

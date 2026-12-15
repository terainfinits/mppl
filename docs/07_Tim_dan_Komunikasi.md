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

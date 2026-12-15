# Panduan Lokasi Jawaban Soal — VokasiLink Indonesia (Varian G)

Dokumen ini memetakan **seluruh 10 soal utama (50 subsoal a–e)** beserta artefak wajib pada [Varian_G_VokasiLink_Indonesia.docx](file:///d:/t3s5/mppl/minggu-16-mppl/Varian_G_VokasiLink_Indonesia.docx) ke lokasi tepatnya di folder `docs/`, file Word `.docx`, jadwal ProjectLibre `.pod`, slide presentasi `.pptx`, dan implementasi nyata di aplikasi `app/`.

---

## Ringkasan File Master Deliverable

| Jenis Deliverable | Lokasi File | Keterangan |
| :--- | :--- | :--- |
| **Dokumen Word Siap Kumpul (`.docx`)** | [VokasiLink_IPMP_Varian_G.docx](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_IPMP_Varian_G.docx) | Gabungan utuh Ringkasan Eksekutif + Soal 1–10 (540 paragraf, 57 tabel/callout) |
| **Dokumen Markdown Gabungan (`.md`)** | [VokasiLink_IPMP_Lengkap.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_IPMP_Lengkap.md) | Versi Markdown penuh lengkap dengan Daftar Isi & diagram Mermaid |
| **Slide Presentasi Sidang/Board (`.pptx`)** | [VokasiLink_Presentasi_Varian_G.pptx](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Presentasi_Varian_G.pptx) | 16 slide eksekutif 16:9 mencakup Soal 1–10 + Demo Aplikasi + Jadwal CPM |
| **Jadwal Native ProjectLibre (`.pod`)** | [VokasiLink_Schedule_ProjectLibre.pod](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.pod) | Format biner asli ProjectLibre 1.9.8 (32 minggu, 23 WBS, 9 resource, Rp1,5 M) |
| **Jadwal Pertukaran Terbuka (`.xml`)** | [VokasiLink_Schedule_ProjectLibre.xml](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.xml) | Format MSPDI XML (kompatibel MS Project & ProjectLibre) |
| **Ringkasan Eksekutif & Asumsi Lintas Soal** | [00_Executive_Summary_dan_Asumsi.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/00_Executive_Summary_dan_Asumsi.md) | Tabel kunci konsistensi angka lintas Soal 1–10, asumsi, sumber data & trade-off |
| **Skenario Demo 10 POV & Keamanan** | [SKENARIO_DEMO_LENGKAP.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/SKENARIO_DEMO_LENGKAP.md) | Panduan langkah demi langkah 10 skenario demo kelas + 7 uji keamanan/kualitas |
| **Panduan Teknis Koneksi HP Android** | [DEMO_GUIDE.md](file:///d:/t3s5/mppl/minggu-16-mppl/app/DEMO_GUIDE.md) | Setup server laptop + Mode A (HTTPS Tunnel) & Mode B (LAN Offline) + daftar PIN |

---

## Peta Lokasi Jawaban per Soal & Subsoal (50 / 50 Subsoal)

### Soal 1 — MOV dan Project Initiation (Bobot 10%)
- **File Modular:** [01_MOV_dan_Project_Initiation.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/01_MOV_dan_Project_Initiation.md) | **Slide PPT:** Slide 3
- **Subsoal:**
  - **1a** *(Prioritas 5 area dampak Marchewka)* → Bagian `## 1a. Prioritas Dampak Organisasi`
  - **1b** *(Rumusan MOV SMK & Vokasi Tinggi)* → Bagian `## 1b. Rumusan Measurable Organizational Value (MOV)`
  - **1c** *(Matriks indikator, denominator, baseline, target, waktu, owner)* → Bagian `## 1c. Matriks Indikator MOV`
  - **1d** *(Kohort 3/6/12/24 bln: nonrespons, informal, kerja sambil studi, anti hitung ganda)* → Bagian `## 1d. Rancangan Pengukuran Kohort Berulang` + Implementasi di [TracerForm.tsx](file:///d:/t3s5/mppl/minggu-16-mppl/app/client/src/components/TracerForm.tsx) (`S1–S7` eksklusif)
  - **1e** *(Membedakan kontribusi platform & intervensi dari ekonomi eksternal — DiD)* → Bagian `## 1e. Membedakan Kontribusi Platform & Intervensi`
- **Artefak Wajib:** MOV Statement (`1b`), Matriks Pengukuran (`1c`), Rancangan Evaluasi Manfaat (`1d–1e`).

---

### Soal 2 — Business Case dan Alternatif (Bobot 10%)
- **File Modular:** [02_Business_Case_dan_Alternatif.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/02_Business_Case_dan_Alternatif.md) | **Slide PPT:** Slide 4
- **Subsoal:**
  - **2a** *(Kriteria berbasis MOV, interoperabilitas, akses & keberlanjutan)* → Bagian `## 2a. Kriteria Evaluasi`
  - **2b** *(Weighted Scoring Model 4 alternatif)* → Bagian `## 2b. Weighted Scoring Model` *(Alt 3 Open Source skor tertinggi: **89,40**)*
  - **2c** *(CBA 5 tahun: pisah kas pemerintah, manfaat ekonomi lulusan & biaya intervensi)* → Bagian `## 2c. Analisis Biaya dan Manfaat 5 Tahun` *(NPV Gov +Rp1.923,9 jt, BCR 1,74×, Payback 2,66 th)*
  - **2d** *(Analisis sensitivitas: respons tracer, adopsi, biaya integrasi)* → Bagian `## 2d. Analisis Sensitivitas`
  - **2e** *(Rekomendasi Alternatif 3 & kondisi pembalik pilihan)* → Bagian `## 2e. Rekomendasi Alternatif dan Kondisi Pembalik Pilihan`
- **Artefak Wajib:** Business Case (`2a, 2e`), Decision Matrix (`2b`), Analisis Finansial & Sensitivitas (`2c–2d`).

---

### Soal 3 — Stakeholder dan Governance (Bobot 10%)
- **File Modular:** [03_Stakeholder_dan_Governance.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/03_Stakeholder_dan_Governance.md) | **Slide PPT:** Slide 5
- **Subsoal:**
  - **3a** *(Stakeholder Register 12 kelompok & Power–Interest Matrix)* → Bagian `## 3a. Stakeholder Register dan Power–Interest Matrix`
  - **3b** *(Engagement Plan konsumen informasi & mitra)* → Bagian `## 3b. Strategi Engagement`
  - **3c** *(Project Board, kewenangan & RACI)* → Bagian `## 3c. Struktur Project Board, Kewenangan, dan Matriks RACI`
  - **3d** *(Konflik kepentingan, validasi informasi publik & mekanisme keberatan SLA 14 hr)* → Bagian `## 3d. Pengaturan Konflik Kepentingan, Validasi & Keberatan`
  - **3e** *(Pemisahan kewenangan PM vs Board vs Pejabat Penentu Insentif)* → Bagian `## 3e. Pemisahan Tegas Kewenangan` + Implementasi *Human-in-the-Loop Gate* di [incentives.js](file:///d:/t3s5/mppl/minggu-16-mppl/app/server/routes/incentives.js)
- **Artefak Wajib:** Stakeholder Register & Engagement Plan (`3a–3b`), Governance & RACI (`3c–3e`).

---

### Soal 4 — Integrasi PLC, SDLC dan LLC (Bobot 15% — Tertinggi)
- **File Modular:** [04_Integrasi_PLC_SDLC_LLC.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/04_Integrasi_PLC_SDLC_LLC.md) | **Slide PPT:** Slide 6
- **Subsoal:**
  - **4a** *(PLC 5 fase Marchewka & pilihan Hybrid Iterative–Incremental SDLC + Diagram)* → Bagian `## 4a. Perancangan PLC & Pemilihan Pendekatan SDLC`
  - **4b** *(Rencana 3 Iterasi: hipotesis, tujuan, deliverable, A/D/C/T, acceptance criteria)* → Bagian `## 4b. Rencana Tiga Iterasi`
  - **4c** *(Penerapan Understand & Frame → Plan → Act → Reflect & Learn tiap iterasi)* → Bagian `## 4c. Penerapan Learning Life Cycle (LLC)`
  - **4d** *(3 Eksperimen uji pemahaman & penggunaan informasi)* → Bagian `## 4d. Rancangan Eksperimen Validasi`
  - **4e** *(Stage Gate Go/Pivot/Hold/Kill & beda pembelajaran proyek vs evaluasi kohort)* → Bagian `## 4e. Stage Gate Criteria`
- **Artefak Wajib:** Diagram Integrasi 3 Siklus (`4a`), Iteration Plan (`4b`), Learning Plan (`4c–4d`), Stage Gate (`4e`).

---

### Soal 5 — Scope dan Arsitektur (Bobot 10%)
- **File Modular:** [05_Scope_dan_Arsitektur.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/05_Scope_dan_Arsitektur.md) | **Slide PPT:** Slide 7 & Slide 13
- **Subsoal:**
  - **5a** *(Penurunan objectives & kebutuhan dari MOV)* → Bagian `## 5a. Penurunan Project Objectives`
  - **5b** *(Prioritisasi MoSCoW & In/Out of Scope)* → Bagian `## 5b. Prioritisasi MoSCoW`
  - **5c** *(ADR-01 s.d. ADR-04: terpusat/federatif, API/batch, online/offline PWA, dashboard RBAC)* → Bagian `## 5c. Perbandingan Arsitektur & ADR` + Implementasi penuh di `app/`
  - **5d** *(Cohort ID HMAC pseudonim, SKKNI/KBJI, kualitas data, privasi UU PDP & data anak)* → Bagian `## 5d. Identitas Kohort, Pemetaan Kompetensi & Privasi` + Implementasi di [privacy.js](file:///d:/t3s5/mppl/minggu-16-mppl/app/server/privacy.js) & [auth.js](file:///d:/t3s5/mppl/minggu-16-mppl/app/server/auth.js)
  - **5e** *(Trade-off biaya/jadwal/risiko & Requirements Traceability Matrix)* → Bagian `## 5e. Analisis Trade-Off & RTM`
- **Artefak Wajib:** Scope Statement (`5a–5b`), ADR & Diagram (`5c–5d`), RTM (`5e`).

---

### Soal 6 — WBS, Jadwal dan Anggaran (Bobot 10%)
- **File Modular:** [06_WBS_Jadwal_dan_Anggaran.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/06_WBS_Jadwal_dan_Anggaran.md) | **Slide PPT:** Slide 8
- **File ProjectLibre:** [VokasiLink_Schedule_ProjectLibre.pod](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.pod) & `.xml`
- **Subsoal:**
  - **6a** *(Deliverable-oriented WBS 100% Rule & WBS Dictionary)* → Bagian `## 6a. Deliverable-Oriented WBS`
  - **6b & 6c** *(Aktivitas, durasi, dependensi, milestone, SDM, perhitungan CPM & Float)* → Bagian `## 6b & 6c. Daftar Aktivitas, CPM & Float` *(Jalur kritis `A–B–C–E–G–J–K–L–M` = 32 mgg)*
  - **6d** *(Gantt Chart selaras kalender PPDB SMK & SNBT kampus)* → Bagian `## 6d. Gantt Chart` + file `.pod`
  - **6e** *(Time-Phased Cost Baseline PV Bl. 4 = Rp750 jt, BAC = Rp1.500 jt, Contingency Rp150 jt & Scope Trim)* → Bagian `## 6e. Cost Baseline & Contingency Reserve`
- **Artefak Wajib:** WBS & Dictionary (`6a`), Network Diagram & CPM (`6b–6c`), Gantt & Resource Allocation (`6d` + `.pod`), Cost Baseline (`6e`).

---

### Soal 7 — Tim dan Komunikasi (Bobot 10%)
- **File Modular:** [07_Tim_dan_Komunikasi.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/07_Tim_dan_Komunikasi.md) | **Slide PPT:** Slide 9
- **Subsoal:**
  - **7a** *(Tim inti maks. 8 orang, kompetensi & alokasi FTE)* → Bagian `## 7a. Struktur Tim Inti`
  - **7b** *(Kompetensi internal vs eksternal)* → Bagian `## 7b. Pemetaan Kompetensi Internal vs Eksternal`
  - **7c** *(Kesenjangan pengetahuan & remediasi via LLC)* → Bagian `## 7c. Identifikasi Kesenjangan Pengetahuan`
  - **7d** *(Communication Management Plan 7 segmen stakeholder)* → Bagian `## 7d. Rencana Komunikasi`
  - **7e** *(Penyelesaian konflik & Knowledge Transfer ke pengelola layanan)* → Bagian `## 7e. Penyelesaian Konflik dan Transfer Pengetahuan`
- **Artefak Wajib:** Staffing Plan (`7a`), Competency Matrix (`7b–7c`), Communication Plan (`7d–7e`).

---

### Soal 8 — Risiko, Kualitas dan Pengadaan (Bobot 10%)
- **File Modular:** [08_Risiko_Kualitas_dan_Pengadaan.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/08_Risiko_Kualitas_dan_Pengadaan.md) | **Slide PPT:** Slide 10
- **Subsoal:**
  - **8a** *(14 Risiko teknis & nonteknis + Probability–Impact Matrix)* → Bagian `## 8a. Risk Register dan Probability–Impact Matrix`
  - **8b** *(Klasifikasi risiko: pembelajaran vs kontrol teknis vs perubahan organisasi)* → Bagian `## 8b. Klasifikasi Risiko`
  - **8c** *(Quality Plan: software, data, & small-sample guard `n < 30` + Wilson 95% CI)* → Bagian `## 8c. Quality Management Plan` + Implementasi di [catalog.js](file:///d:/t3s5/mppl/minggu-16-mppl/app/server/routes/catalog.js)
  - **8d** *(Kriteria vendor, kontrak FFP-Milestone & T&M NTE, penerimaan BAST)* → Bagian `## 8d. Rencana Pengadaan`
  - **8e** *(Portabilitas data CSV/JSON/SQL, dokumentasi & Vendor Exit Drill)* → Bagian `## 8e. Portabilitas Data & Vendor Exit Strategy` + Implementasi di [transfer.js](file:///d:/t3s5/mppl/minggu-16-mppl/app/server/routes/transfer.js)
- **Artefak Wajib:** Risk Register & P-I Matrix (`8a–8b`), Quality Plan (`8c`), Procurement & Exit Plan (`8d–8e`).

---

### Soal 9 — Pengendalian dan Perubahan (Bobot 10%)
- **File Modular:** [09_Pengendalian_dan_Perubahan.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/09_Pengendalian_dan_Perubahan.md) | **Slide PPT:** Slide 11
- **Subsoal:**
  - **9a** *(EVM Bulan 4: CV −Rp140 jt, SV −Rp210 jt, CPI 0,794, SPI 0,720, TCPI 1,17, EAC 3 skenario, VAC)* → Bagian `## 9a. Perhitungan Earned Value Management (EVM)`
  - **9b** *(Interpretasi kinerja & hasil pilot Bl. 4 terhadap MOV)* → Bagian `## 9b. Interpretasi Kinerja Proyek dan Hasil Pilot`
  - **9c** *(Asumsi gagal & tindakan korektif LLC)* → Bagian `## 9c. Identifikasi Asumsi yang Gagal & Korektif LLC`
  - **9d** *(Evaluasi CCB CR-01 AI/rekomendasi otomatis/pembiayaan + risiko bias 3T)* → Bagian `## 9d. Evaluasi Perubahan (ICC)`
  - **9e** *(Rekomendasi: Tolak/Tunda CR-01 + Controlled De-scoping + Revised Iteration Plan Bl. 5–8)* → Bagian `## 9e. Rekomendasi Strategis & Revised Iteration Plan`
- **Artefak Wajib:** Status Report & EVM (`9a–9b`), Change Request Evaluation (`9d`), Revised Iteration Plan (`9c, 9e`).

---

### Soal 10 — Penutupan dan Evaluasi Manfaat (Bobot 5%)
- **File Modular:** [10_Penutupan_dan_Evaluasi_Manfaat.md](file:///d:/t3s5/mppl/minggu-16-mppl/docs/10_Penutupan_dan_Evaluasi_Manfaat.md) | **Slide PPT:** Slide 12
- **Subsoal:**
  - **10a** *(Evaluasi hasil T+6/T+12 terhadap MOV + efek pergeseran komposisi 55%→75%)* → Bagian `## 10a. Evaluasi Hasil terhadap MOV Soal 1`
  - **10b** *(Project Management Success vs Product Success vs Organizational Value)* → Bagian `## 10b. Pemisahan Tiga Tingkat Keberhasilan`
  - **10c** *(Transisi tanggung jawab Tim Proyek vs Benefits Owners)* → Bagian `## 10c. Transisi Tanggung Jawab`
  - **10d** *(Operational Readiness Checklist, PIR & pengukuran berkelanjutan)* → Bagian `## 10d. Operational Readiness & PIR`
  - **10e** *(Rekomendasi perbaikan insentif, scale-up 60 SMK/12 Kampus, keterbatasan atribusi & Lessons Learned)* → Bagian `## 10e. Rekomendasi, Keterbatasan Atribusi & Lessons Learned`
- **Artefak Wajib:** Closure Report (`10b–10d`), Benefits Realization Review (`10a, 10e`), Lessons Learned Register (`10e`).

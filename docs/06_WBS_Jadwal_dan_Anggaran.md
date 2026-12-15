# Soal 6 — Work Breakdown Structure (WBS), Jadwal, dan Anggaran

**Bobot:** 10% | **PMBOK Knowledge Areas:** Scope, Time, Cost, Human Resource Management  
**Acuan Marchewka:** Bab 5 (*Work Breakdown Structure*), Bab 6 (*Project Schedule & Budget — CPM, Gantt, Cost Baseline*)

> **Kendala Utama:** Pilot (6 SMK + 3 Kampus di Jatim, Sulsel, NTT) harus siap sebelum siklus penerimaan peserta didik baru (PPDB SMK Mei–Juni; seleksi Kampus Vokasi Maret–Juli); kalender akademik SMK dan kampus berbeda; akses mitra/data administratif terbatas; durasi maksimal **8 bulan (32 minggu)**; anggaran maksimal **Rp1.500 juta (BAC)** dengan maksimal **8 personel inti**.  
> **File Jadwal Interaktif:** Seluruh WBS, durasi, dependensi, sumber daya, dan anggaran di bawah ini tersedia dalam file native **ProjectLibre** [VokasiLink_Schedule_ProjectLibre.pod](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.pod) (serta versi standar pertukaran MS Project XML [VokasiLink_Schedule_ProjectLibre.xml](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.xml)).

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
- **Artefak 6.2:** Daftar Aktivitas, CPM Table (ES/EF/LS/LF/TF/FF), Network Diagram & Gantt Chart — Bagian 6b–6d + file native ProjectLibre [VokasiLink_Schedule_ProjectLibre.pod](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.pod) & [VokasiLink_Schedule_ProjectLibre.xml](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.xml).
- **Artefak 6.3:** Time-Phased Cost Baseline (PV Bl. 4 = Rp750 jt, BAC = Rp1.500 jt), Contingency Reserve & Scope Trim Protocol — Bagian 6e.

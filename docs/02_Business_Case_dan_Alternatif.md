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

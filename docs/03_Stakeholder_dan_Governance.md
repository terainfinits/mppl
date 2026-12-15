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

# Skenario Demo Lengkap Aplikasi VokasiLink Indonesia (10 Skenario Utama + Uji Keamanan)

Dokumen ini adalah panduan praktik langsung untuk mendemokan seluruh sudut pandang (*POV*), skenario konektivitas (*online*, *offline-sync*, *titip/sneakernet*), serta skenario keamanan & tata kelola di depan dosen.

> **Persiapan Cepat Sebelum Mulai:**
> 1. Jalankan server di PowerShell: `cd d:\t3s5\mppl\minggu-16-mppl\app` lalu `node server/index.js`.
> 2. Buka `http://localhost:3000` di Laptop Proyektor (dan hubungkan HP Android via **Mode A: HTTPS Tunnel** atau **Mode B: LAN Offline** — lihat detail di [DEMO_GUIDE.md](file:///d:/t3s5/mppl/minggu-16-mppl/app/DEMO_GUIDE.md)).
> 3. **PIN seluruh akun demo:** `123456` *(khusus `calon_siswa` tanpa PIN)*.

---

## Skenario 1 — Pejabat Pusat Akses (`pejabat_pusat`)
**Tujuan:** Menunjukkan peran Kuasa Pengguna Anggaran (KPA) Konsorsium Pusat sebagai pemantau MOV nasional, verifikator UMKM, dan **satu-satunya pemegang otoritas pengesahan insentif**.

1. Pada layar Login, klik kartu **`Pejabat Pusat (KPA)`** (`pejabat_pusat`, PIN `123456`).
2. Aplikasi otomatis membuka tab **Dashboard Pusat** (tab tersedia: `Dashboard Pusat`, `Katalog Prospek`, `Sync Center`).
3. Tunjukkan **6 Kartu KPI MOV Real-Time** (*auto-refresh* 5 detik) vs Baseline & Target, **QR Code** untuk scan HP Android, **Live Sync Activity Monitor**, dan **Disagregasi 3 Provinsi** (Jatim, Sulsel, NTT).
4. Gulir ke bawah ke panel **Simulasi Alokasi Insentif (*Human-in-the-Loop*)**:
   - Klik **`Uji Tolak Auto-Approve`** → tampil banner merah **`HTTP 403 DITOLAK OLEH GUARDRAIL TATA KELOLA`** (membuktikan sistem tidak otomatis menetapkan penerima anggaran).
   - Klik **`Tinjau & Putuskan (Pejabat Pusat)`** → Nama & NIP otomatis terisi dari token resmi → ketik justifikasi kebijakan (min. 10 karakter) → klik **`Sahkan Resmi`** → status berubah hijau **`DISAHKAN PEJABAT ✓`** lengkap dengan *audit trail* permanen.

---

## Skenario 2 — Pejabat Daerah Akses (`pejabat_ntt`)
**Tujuan:** Menunjukkan akses Pejabat Daerah (Disdik/Disnaker Prov. NTT) yang dapat memantau wilayah & memverifikasi UMKM lokal, namun **terkunci RBAC untuk tidak mengesahkan anggaran pusat**.

1. Klik **`Ganti POV`** di pojok kanan atas → klik kartu **`Pejabat Daerah (Pemda)`** (`pejabat_ntt`, PIN `123456`).
2. Di **Dashboard Pusat**, tunjukkan tabel **Disagregasi 3 Provinsi** (fokus baris **Nusa Tenggara Timur**) dan panel **Kebutuhan Industri & UMKM (*K-Anonymity* `< 5` mitra dirahasiakan)**.
3. Tunjukkan panel **Antrean Verifikasi Lowongan UMKM** — Pejabat Daerah dapat mengklik **`Verifikasi & Tayangkan ✓`** pada lowongan UMKM NTT yang masuk.
4. Gulir ke panel **Simulasi Alokasi Insentif** → tunjukkan label kuning **`Terkunci RBAC: Pengesahan anggaran pusat khusus akun Pejabat Pusat (KPA)`** → klik **`Uji Coba Akses (Harus 403)`** → server menolak tegas dengan **`HTTP 403 AKSES DITOLAK (RBAC)`**.

---

## Skenario 3 — Calon Siswa / Orang Tua Akses (`calon_siswa`)
**Tujuan:** Menunjukkan konsumen informasi utama mendapatkan tampilan ramah non-teknis (*read-only*) dan terlindungi dari peringkat menyesatkan sampel kecil (`n < 30`).

1. Klik **`Ganti POV`** → klik kartu **`Calon Siswa / Publik`** (`calon_siswa`, tanpa PIN).
2. Perhatikan bilah navigasi: **hanya 1 tab (`Katalog Prospek`) yang tersedia** — calon siswa sama sekali tidak bisa mengakses form input Tracer, form UMKM, Sync Center, atau Dashboard Pusat!
3. Filter wilayah **`Nusa Tenggara Timur (3T)`** dan bandingkan dengan **`Jawa Timur`**:
   - Klik **`+ Bandingkan`** pada 2 program berbeda (mis. `PRG-01` SMKN 1 Sidoarjo vs `PRG-07` SMKN 1 Labuan Bajo) → muncul panel perbandingan cepat biaya vs waktu tunggu kerja vs mitra aktif.
   - Sorot kartu **`PRG-08` (SMKN 2 Soe Pedalaman 3T)** → tampil kotak kuning **`Data Sampel Terbatas (n < 30) — Peringkat Disembunyikan`** untuk mencegah kesimpulan menyesatkan (Soal 8c).

---

## Skenario 4 — Tracer Study Online (Normal / Bersinyal)
**Tujuan:** Menunjukkan alur pengisian *Tracer Study* cepat (≤3 menit) saat sinyal tersedia dengan validasi Roster & perlindungan data anak UU PDP.

1. Login sebagai **`Operator SMKN 2 Soe 3T`** (`op_smk_ntt`, PIN `123456`). Pastikan bilah atas berwarna teal (**`ONLINE — Terhubung ke Server`**).
2. Di tab **Tracer Study**:
   - Perhatikan pilihan sekolah **otomatis terkunci RBAC** ke `SMKN 2 Soe Pedalaman 3T (Pilot)`.
   - Klik chip hijau **`NISN-NTT-001`** → muncul badge **`Terverifikasi di Roster Sekolah (Offline OK)`** & preview **`Cohort Hash: VLK-2026-...`**.
   - Pilih kelompok usia **`< 18 Tahun (Anak / SMK)`** → muncul banner **Perlindungan Data Anak UU PDP**.
   - Pilih status **`S4 — Bekerja Sekaligus Wirausaha (1×)`** → klik **`Simpan ke Antrean Outbox`**.
3. Klik **`Buka Sync`** → tekan **`Sinkronkan Sekarang ke Server`**.
4. Lihat layar Proyektor (**Dashboard Pusat**): dalam ≤5 detik, **Live Sync Activity Monitor** mencatat `In-App API (+1 Masuk)` dan KPI NTT langsung bertambah!

---

## Skenario 5 — Tracer Online → Offline (Mode Pesawat) → Online (Sinkronisasi Mandiri)
**Tujuan:** Skenario inti pedalaman 3T — perangkat di-*provision* 1× saat ada sinyal, dibawa masuk desa tanpa sinyal (Mode Pesawat), lalu kembali ke area bersinyal untuk sinkronisasi.

1. **Fase Online (Provisioning di Kecamatan/Wi-Fi):** Login di HP Android sebagai **`op_smk_ntt`** (`PIN: 123456`). Klik badge **`IndexedDB Permanen`** di bilah atas untuk menunjukkan bahwa **Offline Signed Token (90 hari)** & **Roster** sudah tersimpan permanen di HP (tidak terhapus otomatis 7 hari!).
2. **Fase Offline (Masuk Desa 3T Tanpa Sinyal):**
   - **Nyalakan Mode Pesawat** di HP Android *(atau klik **`Simulasi Offline`** di bilah atas)* → bilah berubah oranye **`MODE OFFLINE`**.
   - *(Opsional bukti kuat)* Refresh / tutup lalu buka kembali aplikasi dari ikon *Home Screen* → aplikasi tetap terbuka penuh & **langsung masuk sebagai `op_smk_ntt` tanpa perlu login ulang!**
   - Buka **Tracer Study** → pilih **`NISN-NTT-002`**, isi status kerja/pendapatan → klik **`Simpan Offline ke IndexedDB HP`** → counter **`1 Antrean Offline`** muncul di bilah atas.
3. **Fase Kembali Online (Kembali ke Area Sinyal):**
   - **Matikan Mode Pesawat** *(atau matikan Simulasi Offline)* → bilah kembali hijau **`ONLINE`**.
   - Buka **Sync Center** → klik **`Sinkronkan Sekarang ke Server`** (atau aktifkan *Auto-Sync*).
   - Tunjukkan di layar Proyektor: **Live Sync Activity Monitor** langsung menampilkan perangkat HP tersebut dan KPI MOV langsung ter-update!

---

## Skenario 6 — Tracer Titip Offline (*Sneakernet Relay* ke Satu Orang)
**Tujuan:** Skenario pedalaman ekstrem saat HP petugas desa tidak keluar ke kota sehingga data dititipkan lewat file `.csv` / `.vokasilink.json` ke 1 HP koordinator atau langsung ke Admin Server.

1. **Di HP Petugas Desa (Masih Mode Pesawat / Offline, akun `op_smk_ntt`):**
   - Input data Tracer baru menggunakan **`NISN-NTT-003`** → simpan offline ke IndexedDB.
   - Buka **Sync Center** → di kotak **Jalur 2 (CSV / JSON Relay)** klik **`Ekspor Paket .JSON`** atau **`Ekspor .CSV Offline`** → file otomatis terunduh ke HP saat Mode Pesawat.
   - Kirim file ke **HP Kurir/Koordinator** (via Bluetooth/Nearby Share) atau pindahkan ke Laptop Server.
2. **Di HP Kurir/Koordinator (Login `op_smk_ntt` atau `pejabat_pusat`):**
   - Boleh masih dalam keadaan **Offline**: buka **Sync Center** → pilih **`Tampung di HP Ini (Offline OK)`** → klik **`Pilih File .CSV atau .vokasilink.json`** → data dari HP petugas desa masuk ke antrean HP Kurir!
   - Saat HP Kurir tiba di area bersinyal → klik **`Sinkronkan Sekarang ke Server`**.
   - *(Alternatif 1 HP + 1 Laptop)*: Di **Dashboard Pusat** laptop (akun `pejabat_pusat`), klik **`Impor CSV/JSON Relay di Server`** → pilih file ekspor tersebut.
3. **Hasil di Proyektor:** **Live Sync Monitor** menampilkan baris berlabel **`JSON Relay` / `CSV Relay`** dengan `+1 Masuk`. Jika file yang sama diunggah ulang atau HP petugas nanti ikut menekan Sync saat ke kota, server menolak duplikat (**`0 masuk, 1 duplikat dicegah`**).

---

## Skenario 7 — UMKM Online (Alur Verifikasi `PENDING → VERIFIED`)
**Tujuan:** Membuktikan UMKM dapat menginput lowongan dengan mudah (60 detik), tetapi **tidak bisa langsung tayang tanpa verifikasi** (mencegah lowongan palsu dari orang random).

1. Login sebagai **`Mitra UMKM / Industri`** (`umkm_soe`, PIN `123456`). Perhatikan tab yang tampil hanya `Mitra / UMKM`, `Katalog Prospek`, `Sync Center` (tidak bisa input Tracer!).
2. Di tab **Mitra / UMKM**, baca banner kuning **Alur Anti-Lowongan Palsu**, isi posisi (mis. *Operator Pengemasan Jagung*, 4 orang), opsional centang ***K-Anonymity*** → klik **Simpan**.
3. Buka **Sync Center** → klik **`Sinkronkan Sekarang ke Server`** → status di daftar lokal tampil kuning: **`TERSINKRON • MENUNGGU VERIFIKASI`**.
4. Di Laptop Proyektor (akun `pejabat_pusat`, `pejabat_ntt`, atau `op_smk_ntt`), buka panel **Antrean Verifikasi Lowongan UMKM** di **Dashboard Pusat**:
   - Lowongan UMKM baru muncul di urutan teratas berlabel **`MENUNGGU VERIFIKASI`** (belum masuk ke tabel kebutuhan industri).
   - Klik **`Verifikasi & Tayangkan ✓`** → status berubah hijau **`TERVERIFIKASI ✓`** dengan nama verifikator, dan slot kebutuhan langsung masuk ke tabel **Kebutuhan Industri & UMKM**!

---

## Skenario 8 — UMKM Online → Offline → Online
**Tujuan:** Simulasi pendataan UMKM di desa tanpa sinyal (misal enumerator atau pemilik UMKM mencatat lowongan saat offline lalu sinkronisasi di kota).

1. Saat **Online**, login dulu sebagai **`umkm_soe`** (`PIN: 123456`) agar *Offline Signed Token* 90 hari tersimpan di HP.
2. **Nyalakan Mode Pesawat** → buka tab **Mitra / UMKM** → isi 1 lowongan baru (mis. *Asisten Tenun & Pemasaran*, 2 orang) → klik **`Simpan Lowongan Offline ke HP`**.
3. **Matikan Mode Pesawat** → buka **Sync Center** → klik **`Sinkronkan Sekarang ke Server`** → lowongan naik ke server dengan status **`MENUNGGU VERIFIKASI`** dan langsung muncul di antrean verifikasi Dashboard Pusat!

---

## Skenario 9 — UMKM Titip Offline (*Sneakernet Relay* `.vokasilink.json`)
**Tujuan:** Pemilik UMKM / petugas desa yang tidak punya sinyal mengekspor data lowongan UMKM dalam paket `.vokasilink.json` dan menitipkannya ke koordinator/kurir.

1. Di HP UMKM (masih **Mode Pesawat**, akun `umkm_soe`), setelah menyimpan lowongan offline, buka **Sync Center** → klik **`Ekspor Paket .JSON`** *(gunakan `.JSON` karena paket JSON membawa sekaligus `tracer_records` dan `partner_vacancies`)*.
2. Transfer file `.vokasilink.json` ke HP Kurir atau Laptop Server.
3. Di Laptop Server (**Dashboard Pusat**, akun `pejabat_pusat`), klik **`Impor CSV/JSON Relay di Server`** → pilih file `.vokasilink.json` tersebut.
4. Lowongan UMKM masuk melalui jalur **`JSON Relay`** ke panel **Antrean Verifikasi Lowongan UMKM** (tetap aman berstatus `MENUNGGU VERIFIKASI` hingga disetujui!).

---

## Skenario 10 — Skenario Tambahan Kritis (Keamanan, Kualitas Data & ProjectLibre)

Skenario-skenario ini adalah **senjata pamungkas saat sesi tanya-jawab dosen MPPL**:

| Kode | Skenario Uji | Langkah Singkat Saat Demo | Bukti yang Tampil di Layar |
| :---: | :--- | :--- | :--- |
| **10A** | **Tolak NISN Palsu (Anti-Impersonation)** | Login `op_smk_ntt` → di **Tracer Study** klik chip merah **`Uji NISN Palsu (NISN-PALSU-999)`** → tombol simpan biasa langsung terkunci → klik link `[Demo Keamanan] Paksa kirim ke antrean` → Sync di **Sync Center**. | Di klien langsung muncul peringatan merah; saat dipaksa kirim ke server, Outbox menampilkan **`DITOLAK SERVER ✗: NISN/NIM tidak terdaftar pada Roster Kohort resmi`**. |
| **10B** | **Anti Brute-Force Server (5× Salah PIN)** | Di layar Login, pilih `op_smk_jtm`, masukkan PIN salah (`000000`) **5× berturut-turut**. | Percobaan 1–4 menampilkan sisa percobaan (`4×, 3×, 2×, 1×`); percobaan ke-5 langsung diblokir **`HTTP 429 AKUN DIKUNCI SEMENTARA (15 menit)`** meski setelahnya dimasukkan PIN benar! |
| **10C** | **Kunci Layar Lokal Offline (HP Hilang di 3T)** | Saat sedang **Mode Pesawat** (sudah login `op_smk_ntt`), klik **`Kunci Lokal`** di header → coba salah PIN 1× (tampil `Sisa 4/5`) → masukkan `123456` untuk membuka 100% offline *(atau salah 5× untuk membuktikan *Offline Token* langsung terhapus otomatis!)*. | Verifikasi berjalan 100% tanpa internet; setelah 5× gagal lokal, token 90 hari dihapus otomatis dari IndexedDB. |
| **10D** | **Resolusi Konflik Versi (Offline vs Server)** | Di **Sync Center** (saat online), pada salah satu record Tracer berstatus `TERSINKRON ✓`, klik **`Uji Konflik`** → lalu klik **`Sinkronkan Sekarang`**. | Muncul kartu perbandingan sisi-ke-sisi (**Versi Lokal HP** vs **Versi Server Pusat**) dengan tombol sadar: **`Pertahankan Versi HP`** atau **`Gunakan Versi Server`**. |
| **10E** | **Uji Anti-Duplikat (*Idempotency*)** | Di **Sync Center**, setelah data tersinkron, klik **`Uji Kirim Ulang (Anti-Duplikat)`**. | Banner hijau: **`0 baru masuk, X duplikat dicegah (idempoten)`** — data tidak pernah dobel meski sinyal putus-nyambung. |
| **10F** | **Portabilitas Data (*Zero Vendor Lock-In*)** | Di **Dashboard Pusat**, klik **`Ekspor Terbuka (.CSV)`** dan **`Ekspor Terbuka (.JSON)`**. | Mengunduh seluruh data terpseudonimisasi dalam format terbuka standar (menjawab Soal 8e). |
| **10G** | **Jadwal Native ProjectLibre (`.pod`)** | Klik ganda [VokasiLink_Schedule_ProjectLibre.pod](file:///d:/t3s5/mppl/minggu-16-mppl/docs/VokasiLink_Schedule_ProjectLibre.pod) di desktop **ProjectLibre**. | Tampil Gantt Chart, WBS, Network Diagram, Jalur Kritis **32 minggu (`A–B–C–E–G–J–K–L–M`)**, 9 sumber daya, dan Total Cost tepat **Rp1.500.000.000**. |

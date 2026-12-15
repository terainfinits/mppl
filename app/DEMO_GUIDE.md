# Panduan Demo Langsung — VokasiLink Indonesia (Server Laptop + HP Android)

Dokumen ini memandu Anda menjalankan simulasi langsung **Server Pusat (Laptop)** dan **Klien Offline-First (HP Android)** di hadapan dosen penguji, termasuk dua opsi jaringan (ruangan ada internet maupun ruangan tanpa internet sama sekali).

---

## 1. Menyalakan Server Pusat di Laptop (1 Perintah)

Buka terminal **PowerShell** (atau Command Prompt) di folder `d:\t3s5\mppl\minggu-16-mppl\app`:

```powershell
cd d:\t3s5\mppl\minggu-16-mppl\app
node server/index.js
```

*(Catatan: jika PowerShell memblokir perintah `npm`, selalu gunakan `node server/index.js` atau `npm.cmd start`.)*

Terminal akan langsung menampilkan:
```text
==============================================================
  VokasiLink Indonesia — Offline-First Sync Server & Dashboard
==============================================================
  Local (Laptop):   http://localhost:3000
  LAN (Wi-Fi):      http://192.168.x.x:3000
  Database:         SQLite (node:sqlite) — data/vokasilink.db
==============================================================
```

Buka **`http://localhost:3000`** di browser Laptop (Chrome/Edge), lalu login sebagai **`pejabat_pusat`** (PIN: `123456`) untuk menampilkan **Dashboard Pusat** di proyektor lengkap dengan **QR Code** untuk HP Android.

---

## 2. Menghubungkan HP Android (Pilih Salah Satu Mode Sesuai Kondisi Ruangan)

> **Catatan Teknis Penting tentang Chrome Android & PWA:**
> Chrome Android mewajibkan **HTTPS (*Secure Context*)** agar **Service Worker** (*Offline Mode Pesawat*) dan tombol **Install Aplikasi ke Layar Utama (PWA)** berjalan otomatis pada alamat selain `localhost`. Di bawah ini tersedia **2 mode siap pakai** sesuai ketersediaan internet di ruang demo.

### MODE A — Ruangan Ada Internet / Tethering (PALING MULUS — Zero Setting di HP Android!)
Menggunakan **Cloudflare Quick Tunnel (`cloudflared`)** gratis tanpa perlu daftar akun. Server tetap berjalan langsung di laptop Anda, tetapi diakses HP lewat HTTPS resmi sehingga **Service Worker + Install PWA + Mode Pesawat bekerja 100% native**!

1. Pastikan `node server/index.js` sudah berjalan di Terminal 1 (port `3000`).
2. Di Terminal 2, jalankan:
   ```powershell
   winget install --id Cloudflare.cloudflared -e   # hanya 1x jika belum terpasang
   cloudflared tunnel --url http://localhost:3000
   ```
3. Salin URL HTTPS yang muncul (misalnya `https://random-words-here.trycloudflare.com`).
4. Buka URL HTTPS tersebut di browser Laptop Anda → login `pejabat_pusat` → QR Code pada Dashboard Pusat otomatis berubah ke URL HTTPS tersebut!
5. **Scan QR Code** dari HP Android (Chrome) → tap **"Install Aplikasi ke Layar Utama"** (atau menu `⋮ → Tambahkan ke layar utama / Install app`).
6. Begitu terpasang, Anda bisa **langsung menyalakan Mode Pesawat** di HP Android, tutup Chrome, lalu buka ikon **VokasiLink** dari layar utama HP → aplikasi terbuka penuh **tanpa sinyal 0 KB**!

---

### MODE B — Ruangan Murni Offline / Tanpa Internet (Hotspot Laptop / Wi-Fi LAN Lokal)
Gunakan mode ini jika ruang kelas tidak memiliki internet sama sekali (hanya mengandalkan Hotspot HP/Laptop atau Wi-Fi lokal):

1. Nyalakan **Mobile Hotspot** di Laptop (atau sambungkan Laptop & HP Android ke Wi-Fi lokal yang sama).
2. Pastikan Windows Firewall mengizinkan Node.js pada port `3000` (saat popup Windows Firewall muncul pertama kali, centang *Private/Public networks* → **Allow**).
3. Lihat alamat LAN pada terminal server atau pada QR Code Dashboard Pusat (mis. `http://192.168.137.1:3000`).
4. **Satu kali pengaturan 10 detik di Chrome HP Android** agar Service Worker & PWA aktif di IP LAN HTTP:
   - Buka Chrome di HP Android, ketik di bilah alamat: `chrome://flags`
   - Cari **`Insecure origins treated as secure`**
   - Ubah ke **Enabled**, lalu masukkan persis URL IP laptop: `http://192.168.137.1:3000`
   - Tap tombol **Relaunch** di kanan bawah.
5. Scan **QR Code** dari layar laptop → HP Android langsung membuka VokasiLink dengan **Service Worker & IndexedDB Persistent Storage aktif penuh**!
   *(Catatan: bahkan tanpa flag Chrome pun, penyimpanan **IndexedDB** dan **tombol Simulasi Offline + Ekspor CSV** tetap bekerja 100% pada halaman yang sudah terbuka; flag hanya diperlukan agar reload halaman saat Mode Pesawat & Install PWA juga bekerja di HTTP non-HTTPS).*

---

## 2B. Daftar Akun Demo RBAC (5 POV + Offline Signed Token 90 Hari — PIN: `123456`)

Saat membuka aplikasi pertama kali, Anda akan melihat layar **Login & Pilih Cepat 6 Akun Demo**:
- Klik kartu **`calon_siswa`** → langsung masuk tanpa PIN (*read-only*).
- Klik kartu peran berhak istimewa lainnya → hanya mengisi kolom `username` dan memfokuskan kolom **PIN** (wajib ketik manual `123456`, tidak *auto-login* demi keamanan).
- Login 1× saat ada sinyal otomatis mengunduh **Offline Signed Token HMAC-SHA256 (berlaku 90 hari)** & **Roster Kohort resmi** ke IndexedDB HP; dilengkapi proteksi **Anti Brute-Force 5× salah PIN → lockout server 15 menit (`HTTP 429`)** dan **Kunci Layar Lokal Offline (5× salah PIN saat offline → token lokal otomatis dihapus)**.

| Username | PIN | Peran (POV) | Tab yang Tersedia | Hak Akses & Skenario Demo |
| :--- | :---: | :--- | :--- | :--- |
| `calon_siswa` | *(tanpa PIN)* | **Calon Siswa / Orang Tua** | `Katalog` | Hanya melihat & membandingkan Katalog Prospek Kerja (*read-only*, lihat *Guard Sampel `< 30`*). |
| `op_smk_ntt` | `123456` | **Operator SMKN 2 Soe 3T** | `Tracer`, `Katalog`, `Sync` | Form **Tracer** terkunci khusus `SMK-NTT-02` + **Roster Offline** (`NISN-NTT-001`..`005` sah; `NISN-PALSU-999` ditolak!), Sync Offline & Ekspor CSV/JSON. |
| `op_smk_jtm` | `123456` | **Operator SMKN 1 Sidoarjo** | `Tracer`, `Katalog`, `Sync` | Form **Tracer** terkunci khusus `SMK-JTM-01` (`NISN-JTM-001`..`003`), Sync Offline & Ekspor CSV/JSON. |
| `umkm_soe` | `123456` | **Mitra UMKM Soe** | `UMKM`, `Katalog`, `Sync` | Input lowongan UMKM (masuk status **`MENUNGGU VERIFIKASI`**, tidak bisa *self-approve*), Sync Offline & Ekspor CSV/JSON. |
| `pejabat_ntt` | `123456` | **Pejabat Daerah NTT** | `Server`, `Katalog`, `Sync` | Pantau **Dashboard Pusat**, verifikasi (`Setujui`/`Tolak`) UMKM; tombol pengesahan anggaran pusat **terkunci (`HTTP 403`)**. |
| `pejabat_pusat` | `123456` | **Pejabat Pusat (KPA)** | `Server`, `Katalog`, `Sync` | Akses penuh **Dashboard Pusat**, verifikasi UMKM, cabut token HP hilang, dan **satu-satunya peran yang dapat mengesahkan insentif** (wajib NIP + justifikasi tertulis; *auto-approve* tetap ditolak `HTTP 403`). |

---

## 3. Naskah Demo Langsung 10 Menit di Depan Dosen

### Tahap 1 — Menunjukkan Server & Baseline MOV (1 Menit)
- Di Laptop, login sebagai **`pejabat_pusat`** (PIN `123456`) pada tab **Dashboard Pusat**: tunjukkan bahwa database SQLite (`vokasilink.db`) sudah memuat data kohort pilot **6 SMK + 3 Kampus di Jawa Timur, Sulawesi Selatan, dan NTT** (data simulasi awal ~307/443 lulusan, sedangkan roster verifikasi live demo berisi 12 NISN/NIM aktif).
- Sorot 4 metrik kunci awal: **Respons Tracer**, **Bekerja/Berusaha**, **Live Sync Activity Monitor**, dan **Guard Sampel Kecil (`n < 30` pada 3 program NTT)**.

### Tahap 2 — Provisioning Sekali & Cek Penyimpanan Permanen di HP Android (1,5 Menit)
- Scan **QR Code** dari HP Android → login sebagai **`op_smk_ntt`** (PIN `123456`) saat masih **ONLINE** agar Offline Signed Token 90 hari + Roster `SMK-NTT-02` tersimpan di HP.
- Buka tab **Sync** (di layar HP ada di bilah navigasi bawah ikon panah melingkar; di layar laptop bertuliskan **Sync Center**).
- Di bagian **Identitas Perangkat**, ubah Device ID menjadi misal `ANDR-NTT-SOE-DEMO` (Wilayah: Nusa Tenggara Timur) lalu klik **Simpan Identitas HP**.
  *(Catatan: tombol ini menyimpan nama perangkat secara lokal di HP; nama baru akan tampil di **Live Sync Activity Monitor** server begitu minimal 1 data dikirim saat sinkronisasi).*
- Tunjukkan badge **`IndexedDB Permanen`** di bilah atas → jelaskan kepada dosen bahwa **mitos batas hapus otomatis 7 hari hanya berlaku untuk Safari/iOS tab non-PWA**, sedangkan di **Chrome Android + PWA (`navigator.storage.persist()`)**, data lokal disimpan permanen berminggu-minggu dan tetap aman meski HP di-restart.

### Tahap 3 — Simulasi Pedalaman 3T Tanpa Sinyal (Mode Pesawat Sungguhan!) (2,5 Menit)
- **Nyalakan MODE PESAWAT (Airplane Mode)** di HP Android Anda (atau tekan tombol **"Simulasi Offline"** untuk pengujian cepat).
- Bilah atas HP otomatis berubah oranye: **`MODE OFFLINE (Tanpa Sinyal / Mode Pesawat)`**.
- *(Opsional wow-factor)* Tutup aplikasi / tekan Refresh halaman saat Mode Pesawat → aplikasi **tetap terbuka mulus 100%** dari Service Worker Cache!
- Buka tab **Tracer**:
  - Uji dulu memasukkan NISN palsu (mis. `NISN-PALSU-999`) → sistem langsung **menolak offline** karena tidak cocok dengan Roster `SMK-NTT-02`.
  - Masukkan NISN sah (mis. **`NISN-NTT-002`** atau **`NISN-NTT-003`**), program **`PRG-08` (`SMKN 2 Soe`)**, kelompok usia **`< 18 Tahun (Anak / SMK)`** → tunjukkan banner **Perlindungan Data Anak UU PDP** & **Cohort ID Pseudonim (`VLK-2026-...`)**.
  - Pilih status **`S4 — Bekerja Sekaligus Wirausaha (1× Anti Hitung Ganda)`**.
  - Klik **Simpan Offline ke IndexedDB HP** → data langsung tersimpan 0 ms ke antrean lokal (**1 Antrean Offline**).
- Buka tab **Sync** → klik **Ekspor .CSV Offline** saat masih Mode Pesawat → tunjukkan bahwa file `.csv` langsung terunduh ke HP sebagai jalur cadangan *Sneakernet Relay* (titip ke 1 orang/kurir ke kota) jika HP ini tidak sempat mendapat sinyal!

### Tahap 4 — Kembali ke Area Sinyal & Live Sync Real-Time (2 Menit)
- **Matikan Mode Pesawat** di HP Android (sambungkan kembali ke Wi-Fi/internet).
- Bilah atas HP otomatis berubah hijau/teal: **`ONLINE — Terhubung ke Server`**.
- Di tab **Sync**, tekan **"Sinkronkan Sekarang ke Server"**.
- **Arahkan pandangan dosen ke layar proyektor (Laptop Server):**
  - Dalam ≤5 detik, **Live Sync Activity Monitor** otomatis memunculkan baris baru dari **`ANDR-NTT-SOE-DEMO (op_smk_ntt)` — Nusa Tenggara Timur — `In-App API` — `+1`**!
  - Angka KPI MOV (**Respons Tracer**, **Data Anak UU PDP Disamarkan**, dan kolom **Sync Live NTT**) langsung bertambah secara *real-time*!
- Klik **"Uji Kirim Ulang (Anti-Duplikat)"** di HP → tunjukkan di layar bahwa server mengembalikan **`+0 (1 dup)`** (*Idempotent* berbasis `client_uuid`)!

### Tahap 5 — Demo Alur UMKM, Konflik, CSV Relay, Small-Sample Guard & Governance (3 Menit)
1. **Input & Verifikasi UMKM (Anti-Spam):** Login sebagai **`umkm_soe`** (PIN `123456`) → buka tab **UMKM** → input 1 lowongan lokal (mis. *Koperasi Olahan Jagung Soe*, 3 orang) → sinkronkan. Tunjukkan di Laptop (`pejabat_pusat` atau `pejabat_ntt`) bahwa lowongan masuk status **`MENUNGGU VERIFIKASI`** dan belum tampil publik sampai pejabat menekan **`Setujui`**.
2. **Resolusi Konflik Versi:** Kembali ke `op_smk_ntt` → pada salah satu record tersinkron di tab **Sync**, klik **"Uji Konflik"** lalu klik **"Sinkronkan Sekarang"** → tampilkan antarmuka perbandingan **Versi HP vs Versi Server** dan pilih resolusi secara sadar.
3. **Sneakernet CSV Relay:** Di Laptop Server (tab **Server** atau **Sync**), klik **"Impor CSV/JSON Relay di Server"** dan pilih file `.csv` yang tadi diekspor saat Mode Pesawat → server menerima via jalur `CSV Relay` dan tetap mencegah duplikat dengan UUID!
4. **Katalog Ramah Calon Siswa & Small-Sample Guard (`n < 30`):** Buka tab **Katalog** (atau login `calon_siswa`) → bandingkan 2 program dan tunjukkan **`PRG-08 (SMKN 2 Soe, n < 30)`** yang peringkatnya otomatis ditahan demi mencegah kesimpulan menyesatkan.
5. **Guardrail Tata Kelola (*Human-in-the-Loop*):** Di bagian bawah **Dashboard Pusat** (`pejabat_pusat`), klik **"Uji Tolak Auto-Approve"** → server memblokir dengan **`HTTP 403 DITOLAK OLEH GUARDRAIL TATA KELOLA`**. Lalu klik **"Tinjau & Putuskan (Pejabat)"**, isi Nama + NIP + Justifikasi tertulis → status berubah menjadi **`DISAHKAN PEJABAT ✓`** dengan jejak audit permanen!

---

## 4. Reset Data Demo Sebelum Presentasi

Jika Anda ingin mengembalikan database server ke kondisi awal bersih sebelum hari demo:
1. Hentikan server (`Ctrl + C`).
2. Hapus file `d:\t3s5\mppl\minggu-16-mppl\app\server\data\vokasilink.db` (beserta `-wal`/`-shm` jika ada).
3. Jalankan ulang `node server/index.js` — database dan seluruh data simulasi pilot akan otomatis dibuat ulang secara bersih!

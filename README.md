# Pengumpulan UAS Pemrograman Web Dasar

## Identitas Mahasiswa

- Nama: Riziki Ramadhan Irianda P.
- NIM: 2405101050
- Kelas: 5D
- Program Studi: Teknik Informatika
- Mata Kuliah: Pemrograman Web Dasar
- Tahun Akademik: 2026/2027

## Deskripsi Aplikasi

**AromaCraft** adalah aplikasi web toko parfum online dengan fitur racik parfum sendiri
(*custom blend*). Pengunjung dapat melihat katalog parfum beserta notes aromanya, memilih
ukuran botol (30 ml, 50 ml, 100 ml), atau meracik parfum dengan memilih top, middle, dan
base notes lalu menuliskan nama pada botol. Pelanggan yang sudah mendaftar dapat memasukkan
produk ke keranjang, melakukan checkout (alamat, kurir, dan jenis kemasan), membayar dengan
Transfer BCA atau QRIS, mengirim bukti pembayaran, dan melacak status pesanan sampai nomor
resi.

Admin mengelola produk, stok, pesanan, dan pengguna dari dasbor yang menampilkan ringkasan
penjualan, grafik omzet, status pesanan, dan stok yang menipis. Seluruh data (produk, akun,
pesanan, riwayat stok) disimpan di database MySQL melalui API PHP.

## Teknologi yang Digunakan

- Frontend: HTML5, CSS3, JavaScript (tanpa framework, aplikasi satu halaman dengan routing hash), SVG inline, Google Fonts (Fraunces dan Source Sans 3), `qrcode.js` untuk membuat kode QR
- Backend: PHP Native (`api.php` dengan ekstensi `mysqli`, respons JSON)
- Database: MySQL / MariaDB
- Tools: XAMPP (Apache, MySQL/MariaDB, phpMyAdmin), Git dan GitHub,

## Fitur yang Diimplementasikan

**Pengunjung dan pelanggan**

1. Registrasi dan login pelanggan.
2. Katalog parfum dengan pencarian, filter aroma dan gender, serta pengurutan harga.
3. Halaman detail produk dengan piramida notes (top, middle, base), pilihan ukuran, dan stok per ukuran.
4. Racik parfum kustom: pilih notes, ukuran, dan teks nama pada botol.
5. Fragrance Quiz untuk rekomendasi aroma.
6. Favorit (ikon hati) pada kartu produk.
7. Keranjang belanja dan checkout dengan pilihan alamat, kurir (JNE, J&T, SiCepat), dan kemasan.
8. Pembayaran bertahap: pilih metode, lakukan pembayaran, konfirmasi, baru kirim bukti bayar.
9. Pembayaran QRIS dengan kode QR yang dibuat otomatis sesuai nominal pesanan, hitung mundur batas bayar, dan unduh QR (PNG).
10. Pembayaran Transfer BCA dengan tombol salin rekening dan nominal.
11. Riwayat pesanan, pelacak status, nomor resi, dan konfirmasi pesanan diterima.
12. Dasbor pelanggan: ringkasan pesanan, poin dan level, aroma favorit, parfum favorit, dan rekomendasi.
13. Profil dan pengelolaan alamat pengiriman.

**Admin**

14. Dasbor: kartu ringkasan, grafik omzet 7/30/90 hari, status pesanan, parfum terlaris, stok menipis, target omzet bulanan, pola penjualan per hari, dan aktivitas terbaru.
15. Kelola produk (tambah, ubah, nonaktifkan, hapus) beserta foto dan kategori aroma.
16. Kelola stok per ukuran dengan riwayat perubahan stok.
17. Kelola transaksi: verifikasi atau tolak pembayaran, proses, kemas, dan kirim dengan input nomor resi.
18. Kelola pengguna (aktifkan atau nonaktifkan akun).
19. Laporan penjualan per periode dengan ringkasan yang dapat disalin sebagai CSV.

**Lainnya**

20. Penyimpanan data ke MySQL melalui `api.php`.
21. Pengganti wallpaper (pilihan tema atau gambar sendiri) dan tampilan terang/gelap mengikuti pengaturan perangkat.
22. Tampilan responsif untuk desktop dan ponsel.

> Catatan: pemeriksaan login dan hak akses masih dilakukan di sisi browser dan kata sandi
> disimpan apa adanya, sehingga aplikasi ini ditujukan untuk pembelajaran di `localhost`.
> Kode QRIS memakai data merchant contoh (format QR benar dan dapat dipindai, tetapi belum
> menerima pembayaran sungguhan). Untuk QRIS asli, isi `QRIS_STATIC` di `script.js`
> dengan kode QRIS statis toko. Pembayaran diverifikasi manual oleh admin.

## Struktur Folder

```
aromacraft/
├── index.html            # halaman utama (kerangka aplikasi)
├── style.css             # seluruh gaya tampilan
├── script.js             # logika aplikasi (tampilan, keranjang, pembayaran, dasbor)
├── qrcode.js             # pembuat kode QR (dipakai untuk QRIS)
├── api.php               # penghubung ke MySQL (baca dan simpan data, JSON)
├── config.php            # pengaturan koneksi database
├── README.md
├── database/
│   └── database.sql      # struktur tabel dan data awal
├── images/
│   ├── banner.svg        # ilustrasi banner dasbor
│   └── p1.jpg ... p8.jpg # foto produk bawaan
└── screenshots/          # tangkapan layar hasil implementasi
```

## Cara Instalasi dan Menjalankan Aplikasi

1. Clone repository GitHub.
   ```bash
   git clone [URL-repository-GitHub]
   ```
2. Pindahkan folder aplikasi ke direktori web server, misalnya `C:\xampp\htdocs\aromacraft`
   (XAMPP) atau sesuaikan dengan konfigurasi server yang digunakan.
3. Jalankan web server dan database server: buka XAMPP Control Panel, lalu **Start** pada
   **Apache** dan **MySQL**.
4. Buat database sesuai konfigurasi aplikasi: buka `http://localhost/phpmyadmin`, pilih
   **New**, beri nama `aromacraft` dengan collation `utf8mb4_unicode_ci`. (File SQL juga
   membuat database ini otomatis jika belum ada.)
5. Import file `database/database.sql` menggunakan phpMyAdmin: pilih tab **Import**,
   pilih file tersebut, lalu klik **Go**.
6. Sesuaikan konfigurasi koneksi database di `config.php`:
   ```php
   define('DB_HOST', 'localhost');
   define('DB_USER', 'root');
   define('DB_PASS', '');
   define('DB_NAME', 'aromacraft');
   ```
7. Jalankan aplikasi melalui browser di `http://localhost/aromacraft/`.

Untuk memastikan koneksi database benar, buka `http://localhost/aromacraft/api.php?a=load`.
Jika muncul data JSON, aplikasi sudah tersambung. Jangan membuka `index.html` dengan klik dua
kali (alamat `file://`), karena data akan memakai penyimpanan browser, bukan MySQL.

**Akun untuk mencoba**

| Peran     | Email             | Kata sandi |
|-----------|-------------------|------------|
| Admin     | admin@gmail.com   | admin123   |
| Pelanggan | rizki@gmail.com   | rizki123   |

## Database

- DBMS: MySQL / MariaDB
- Versi Database: [isi versi di komputer Anda, mis. MariaDB 10.4.x bawaan XAMPP] (kompatibel dengan MySQL 5.7+ dan MariaDB 10.4+)
- Nama Database: `aromacraft`
- File Database: `database/database.sql`

Tabel yang digunakan:

| Tabel           | Isi                                                                 |
|-----------------|---------------------------------------------------------------------|
| `families`      | Kategori aroma (Woody, Floral, Citrus, Custom Blend)                |
| `products`      | Data parfum: nama, notes, gender, konsentrasi, harga dan stok per ukuran, foto |
| `users`         | Akun admin dan pelanggan, alamat, keranjang                         |
| `orders`        | Pesanan: item, ongkir, kemasan, total, status, metode, bukti, resi  |
| `stock_history` | Riwayat perubahan stok                                              |

## Screenshot Hasil Implementasi

Seluruh screenshot hasil implementasi aplikasi
tersedia di folder `screenshots/`.

| No | Halaman | File |
|----|---------|------|
| 1 | Beranda | `screenshots/01-beranda.png` |
| 2 | Katalog parfum | `screenshots/02-katalog.png` |
| 3 | Detail produk | `screenshots/03-detail-produk.png` |
| 4 | Racik parfum | `screenshots/04-racik-parfum.png` |
| 5 | Fragrance Quiz | `screenshots/05-fragrance-quiz.png` |
| 6 | Login | `screenshots/06-login.png` |
| 7 | Dasbor pelanggan | `screenshots/07-dasbor-pelanggan.png` |
| 8 | Keranjang | `screenshots/08-keranjang.png` |
| 9 | Pembayaran | `screenshots/09-pembayaran.png` |
| 10 | Pembayaran QRIS | `screenshots/10-pembayaran-qris.png` |
| 11 | Riwayat pesanan | `screenshots/11-riwayat-pesanan.png` |
| 12 | Dasbor admin | `screenshots/12-admin-dashboard.png` |
| 13 | Kelola produk | `screenshots/13-admin-produk.png` |
| 14 | Kelola stok | `screenshots/14-admin-stok.png` |
| 15 | Kelola transaksi | `screenshots/15-admin-transaksi.png` |
| 16 | Kelola pengguna | `screenshots/16-admin-pengguna.png` |
| 17 | Laporan penjualan | `screenshots/17-admin-laporan.png` |

![Dasbor admin](screenshots/12-admin-dashboard.png)

## Referensi

- MDN Web Docs (HTML, CSS, JavaScript): https://developer.mozilla.org
- PHP Manual, ekstensi MySQLi: https://www.php.net/manual/en/book.mysqli.php
- qrcode-generator (Kazuhiko Arase, lisensi MIT), dasar dari `qrcode.js`: https://github.com/kazuhikoarase/qrcode-generator
- EMVCo, QR Code Specification for Payment Systems (Merchant-Presented Mode), acuan format teks QRIS: https://www.emvco.com
- Google Fonts, Fraunces dan Source Sans 3: https://fonts.google.com

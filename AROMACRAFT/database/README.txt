AROMACRAFT - PHP + MySQL (XAMPP / Laragon / WAMP)
=================================================

ISI PAKET
  index.html, style.css, script.js   -> tampilan & logika toko
  api.php                            -> penghubung ke MySQL
  config.php                         -> pengaturan koneksi database
  database.sql                       -> struktur tabel + data awal
  images/                            -> foto produk bawaan (p1.jpg - p8.jpg)

CARA PASANG
  1. Jalankan XAMPP, nyalakan Apache dan MySQL.
  2. Salin folder ini ke  C:\xampp\htdocs\aromacraft
  3. Buka http://localhost/phpmyadmin -> tab "Import" -> pilih database.sql -> Go.
     (database "aromacraft" dibuat otomatis)
  4. Jika MySQL Anda memakai password, ubah config.php (DB_USER / DB_PASS).
  5. Buka http://localhost/aromacraft/

AKUN CONTOH
  Admin     : admin@aromacraft.id / admin123
  Pelanggan : rizky@mail.com / rizky123

TABEL DATABASE
  families, products, users, orders, stock_history

PEMECAHAN MASALAH
  - Buka http://localhost/aromacraft/api.php?a=load
    Jika muncul data JSON, koneksi database benar.
    Jika muncul {"ok":false,"error":...}, baca pesannya (biasanya database belum
    diimpor atau password di config.php salah).
  - Jangan membuka index.html dengan klik dua kali (alamat file://). Harus lewat
    http://localhost/... agar tersambung ke MySQL. Jika dibuka langsung, aplikasi
    memakai localStorage browser sebagai cadangan.
  - Data dibaca dari MySQL saat halaman dibuka. Jika admin dan pelanggan memakai
    browser berbeda, tekan F5 untuk melihat perubahan terbaru.
  - Untuk mengosongkan data: import ulang database.sql.

CATATAN KEAMANAN
  Ini dibuat untuk belajar / localhost. Login masih dicek di sisi browser dan
  kata sandi disimpan apa adanya. Sebelum dipakai di internet, pindahkan proses
  login dan pemeriksaan hak akses ke PHP dan simpan kata sandi dengan
  password_hash().

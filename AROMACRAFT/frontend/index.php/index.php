<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>AromaCraft – Toko Parfum &amp; Custom Fragrance</title>
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap" rel="stylesheet" media="print" onload="this.media='all'">
<link rel="stylesheet" href="style.css">
</head>
<body>
<img class="pgbg" src="img/wallpaper-halaman.jpg" alt="" aria-hidden="true">
<header><div class="nav" id="nav"></div></header>
<main id="app"></main>
<div id="toast" role="status"></div>

<button class="wp-btn" id="wp-btn" type="button" aria-expanded="false" aria-controls="wp-panel">🎨 Wallpaper</button>
<div class="wp-panel" id="wp-panel" hidden>
    <b>Ganti wallpaper</b>
    <div class="wp-sw" id="wp-sw"></div>
    <div class="wp-act">
        <label class="btn g s" for="wp-file">Unggah gambar</label>
        <input type="file" id="wp-file" accept="image/*" hidden>
        <button class="btn g s" id="wp-reset" type="button">Default</button>
    </div>
    <small class="mut" id="wp-msg">Berlaku untuk banner dasbor, hero, dan latar halaman.</small>
</div>
<script src="qrcode.js"></script>
<script src="script.js"></script>
</body>
</html>
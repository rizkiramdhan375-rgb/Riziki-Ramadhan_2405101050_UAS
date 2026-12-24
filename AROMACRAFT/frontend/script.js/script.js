// ===== Konfigurasi, helper & state =====
const K = 'aromacraft_v1';

const rp = n => 'Rp' + Number(n).toLocaleString('id-ID');

const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
}[c]));

// ===== Ikon" garis (SVG) =====
const ICONS = {
    dash: '<rect x="3" y="3" width="7" height="9"/><rect x="14" y="3" width="7" height="5"/><rect x="14" y="12" width="7" height="9"/><rect x="3" y="16" width="7" height="5"/>',
    bottle: '<path d="M10 2h4v3h-4zM8 5h8v4l1 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9l1-2z"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.5-4 3-6 6.5-6s6 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 7M18 14c2 .6 3.3 2.5 3.5 6"/>',
    chart: '<path d="M3 20h18M6 16v-4M11 16V8M16 16v-6M21 16V5"/>',
    home: '<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4zM3 7l9 4 9-4M12 11v10"/>',
    cart: '<circle cx="9" cy="20" r="1.5"/><circle cx="18" cy="20" r="1.5"/><path d="M2 3h3l2.5 12h11L21 7H6"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c.7-4.5 4-7 8-7s7.3 2.5 8 7"/>',
    bag: '<path d="M5 8h14l-1 13H6zM9 8V6a3 3 0 0 1 6 0v2"/>',
    cash: '<rect x="3" y="6" width="18" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/>',
    trend: '<path d="M3 17l6-6 4 4 8-9M15 6h6v6"/>',
    alert: '<path d="M12 3l10 18H2zM12 10v5M12 18v.5"/>',
    heart: '<path d="M12 21s-8-5.5-8-11a4.5 4.5 0 0 1 8-2.8A4.5 4.5 0 0 1 20 10c0 5.5-8 11-8 11z"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    bank: '<path d="M3 10l9-6 9 6M5 10v8M9 10v8M15 10v8M19 10v8M3 20h18"/>',
    phone: '<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'
};
const ic = (n, s = 18) => `<svg class="i" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const DAY = 864e5;

const fmt = t => new Date(t).toLocaleString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
});
const $ = id => document.getElementById(id);

const val = id => ($(id)?.value || '').trim();
const SZ = [30, 50, 100];
const COUR = [['JNE Fragile', 18000, '2–3 hari'], ['J&T Express', 15000, '2–4 hari'], ['SiCepat BEST', 16000, '2–3 hari']];
const PACK = [['Bubble wrap + dus tebal', 5000], ['Kayu pelindung (ekstra aman)', 15000]];
const CPRICE = {
    30: 220000,
    50: 330000,
    100: 520000
};
const NT = {
    t: ['Bergamot', 'Lemon', 'Jeruk Bali', 'Pir', 'Kardamom'],
    m: ['Mawar', 'Jasmine', 'Cedar', 'Neroli', 'Peony'],
    b: ['Oud', 'Amber', 'White Musk', 'Vanilla', 'Sandalwood']
};

// ===== Data awal & penyimpanan (MySQL via api.php) =====

function seed() {
    const now = Date.now();
    const P = [
        [
            'Nocturne Oud', 'Woody', 'Pria', 'EDP', 'Bergamot, Kardamom', 'Cedar, Violet Leaf', 'Oud, Amber', 189000,
            [12, 8, 3]
        ],
        [
            'Velvet Peony', 'Floral', 'Wanita', 'EDP', 'Pir, Lychee', 'Peony, Mawar', 'Musk, Vanilla', 175000,
            [15, 10, 6]
        ],
        [
            'Citrus Aurora', 'Citrus', 'Unisex', 'EDT', 'Jeruk Bali, Lemon', 'Neroli, Jahe', 'White Musk, Cedar', 149000,
            [20, 14, 9]
        ],
        [
            'Sandal Reverie', 'Woody', 'Unisex', 'Parfum', 'Pink Pepper', 'Sandalwood, Iris', 'Tonka, Ambroxan', 229000,
            [7, 5, 2]
        ],
        [
            'Jasmine Hour', 'Floral', 'Wanita', 'EDT', 'Mandarin', 'Jasmine, Melati', 'Cashmere Wood', 159000,
            [11, 9, 4]
        ],
        [
            'Yuzu Breeze', 'Citrus', 'Pria', 'EDT', 'Yuzu, Mint', 'Teh Hijau', 'Vetiver', 139000,
            [18, 12, 8]
        ],
        [
            'Teak and Tobacco', 'Woody', 'Pria', 'Parfum', 'Rum, Kayu Manis', 'Daun Tembakau', 'Teak, Kulit', 249000,
            [6, 4, 1]
        ],
        [
            'Rose Atelier', 'Floral', 'Unisex', 'EDP', 'Raspberry', 'Mawar Damask', 'Patchouli', 185000,
            [9, 7, 5]
        ]
    ].map((a, i) => ({
        id: 'p' + (i + 1),
        name: a[0],
        fam: a[1],
        gen: a[2],
        conc: a[3],
        t: a[4],
        m: a[5],
        b: a[6],
        price: {
            30: a[7],
            50: Math.round(a[7] * 1.55 / 1000) * 1000,
            100: Math.round(a[7] * 2.5 / 1000) * 1000
        },
        stock: {
            30: a[8][0],
            50: a[8][1],
            100: a[8][2]
        },
        active: true,
        desc: 'Racikan ' + a[3] + ' dengan karakter ' + a[1].toLowerCase() + ', cocok untuk ' + a[2].toLowerCase() + '. Dikemas aman untuk pengiriman cairan.'
    }));
    const users = [{
            id: 'u0',
            name: 'Oner',
            email: 'admin@gmail.com',
            phone: '081200000000',
            pw: 'admin123',
            role: 'admin',
            active: true,
            addrs: [],
            main: '',
            cart: []
        }, {
            id: 'u1',
            name: 'Rizky Ramadhan',
            email: 'rizki@gmail.com',
            phone: '081377778888',
            pw: 'rizki123',
            role: 'user',
            active: true,
            addrs: [{
                    id: 'a1',
                    label: 'Rumah',
                    text: 'Jl. Melati No. 5, Madiun, Jawa Timur 63111'
                }],
            main: 'a1',
            cart: []
        }];
    const orders = [
        [0, 'p1', 50, 1],
        [1, 'p2', 30, 2],
        [2, 'p3', 100, 1],
        [4, 'p6', 50, 1],
        [6, 'p4', 30, 2]
    ].map(([d, pid, s, q], i) => {
        const p = P.find(x => x.id == pid);
        const sub = p.price[s] * q;
        return {
            id: 's' + i,
            uid: 'u1',
            items: [{
                    pid,
                    name: p.name,
                    size: s,
                    qty: q,
                    price: p.price[s],
                    label: ''
                }],
            sub,
            ship: 15000,
            pack: 5000,
            total: sub + 20000,
            courier: 'J&T Express',
            addr: users[1].addrs[0].text,
            status: 'Selesai',
            method: 'QRIS',
            proof: 'bukti.jpg',
            created: now - d * DAY - 36e5,
            exp: now - d * DAY,
            paidAt: now - d * DAY - 30 * 6e4,
            resi: 'JT00' + i + '123456',
            note: ''
        };
    });
    return {
        fams: ['Woody', 'Floral', 'Citrus', 'Custom Blend'],
        P,
        users,
        orders,
        hist: [],
        sess: null
    };
}
// Data disimpan di MySQL lewat api.php. Jika api.php tidak bisa dijangkau
// (misalnya file dibuka langsung tanpa server), dipakai localStorage + data contoh.
const API = 'api.php';
const SESS_KEY = 'aromacraft_sess';
let useApi = false;

let DB = null;

// Dimuat tanpa memblokir halaman; menyerah setelah 8 detik lalu memakai cadangan lokal
async function loadDb() {
    try {
        const r = await fetch(API + '?a=load', { signal: AbortSignal.timeout(8000) });
        const d = await r.json();
        if (r.ok && Array.isArray(d.P)) {
            useApi = true;
            d.sess = localStorage.getItem(SESS_KEY) || null;
            return d;
        }
        console.warn('api.php gagal:', d.error);
    }
    catch (e) {
        console.warn('api.php tidak bisa dibaca, memakai localStorage.', e);
    }
    try {
        const s = localStorage.getItem(K);
        if (s)
            return JSON.parse(s);
    }
    catch (e) {
    }
    return seed();
}

// Kirim seluruh data ke MySQL; permintaan dijalankan satu per satu
let sending = false;
let dirty = false;

function pushDb() {
    if (sending) {
        dirty = true;
        return;
    }
    sending = true;
    dirty = false;
    const { sess, ...data } = DB;
    fetch(API + '?a=save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    })
        .then(r => r.json())
        .then(r => { if (!r.ok) throw new Error(r.error); })
        .catch(() => toast('Gagal menyimpan ke database'))
        .finally(() => {
            sending = false;
            if (dirty)
                pushDb();
        });
}

function save() {
    try {
        localStorage.setItem(SESS_KEY, DB.sess || '');
        if (!useApi)
            localStorage.setItem(K, JSON.stringify(DB));
    }
    catch (e) {
    }
    if (useApi)
        pushDb();
}

const me = () => DB.users.find(u => u.id === DB.sess);

const prod = id => DB.P.find(p => p.id === id);

const totStock = p => SZ.reduce((a, s) => a + (p.stock[s] || 0), 0);

const minP = p => Math.min(...SZ.map(s => p.price[s]));
const S = {
    q: '',
    fam: '',
    gen: '',
    sort: '',
    st: '',
    E: null,
    from: '',
    to: '',
    grp: 'd',
    csv: ''
};
let tt;

function toast(m) {
    const t = $('toast');
    t.textContent = m;
    t.classList.add('on');
    clearTimeout(tt);
    tt = setTimeout(() => t.classList.remove('on'), 2600);
}

const go = h => {
    if (location.hash === '#' + h)
        route();
    else
        location.hash = h;
};

const st = s => `<span class="st ${esc(s)}">${esc(s)}</span>`;
const PAIDS = ['Diproses', 'Dikemas', 'Dikirim', 'Selesai'];

function expire() {
    let c = 0;
    DB.orders.forEach(o => {
        if (o.status === 'Menunggu Pembayaran' && Date.now() > o.exp) {
            o.status = 'Kedaluwarsa';
            c++;
        }
    });
    if (c)
        save();
}

// ===== Autentikasi & profil =====

function daftar() {
    const n = val('rn');
    const e = val('re').toLowerCase();
    const h = val('rh');
    const p = $('rp').value;
    let m = '';
    if (n.length < 3)
        m = 'Nama minimal 3 karakter.';
    else if (!/^\S+@\S+\.\S+$/.test(e))
        m = 'Format email tidak valid.';
    else if (!/^08\d{8,11}$/.test(h))
        m = 'Nomor WhatsApp harus diawali 08 dan 10–13 digit.';
    else if (p.length < 6)
        m = 'Kata sandi minimal 6 karakter.';
    else if (DB.users.some(u => u.email === e))
        m = 'Email sudah terdaftar.';
    if (m) {
        $('er').textContent = m;
        return;
    }
    const u = {
        id: uid(),
        name: n,
        email: e,
        phone: h,
        pw: p,
        role: 'user',
        active: true,
        addrs: [],
        main: '',
        cart: []
    };
    DB.users.push(u);
    DB.sess = u.id;
    save();
    toast('Akun berhasil dibuat');
    go('katalog');
}

function masuk() {
    const u = DB.users.find(x => x.email === val('le').toLowerCase() && x.pw === $('lp').value);
    if (!u) {
        $('er').textContent = 'Email atau kata sandi salah.';
        return;
    }
    if (!u.active) {
        $('er').textContent = 'Akun dinonaktifkan. Hubungi admin.';
        return;
    }
    DB.sess = u.id;
    save();
    toast('Selamat datang, ' + u.name);
    go(u.role === 'admin' ? 'admin' : 'akun');
}

function lupa() {
    const u = DB.users.find(x => x.email === val('le').toLowerCase());
    toast(u ? 'Tautan reset dikirim ke ' + u.email + ' (simulasi)' : 'Isi email yang terdaftar dulu');
}

function keluar() {
    DB.sess = null;
    save();
    toast('Anda sudah keluar');
}

function simpanProfil() {
    const n = val('pn');
    const h = val('ph');
    if (n.length < 3 || !/^08\d{8,11}$/.test(h)) {
        $('er').textContent = 'Nama minimal 3 karakter dan nomor harus valid.';
        return;
    }
    Object.assign(me(), {
        name: n,
        phone: h
    });
    save();
    toast('Profil disimpan');
    route();
}

function tambahAlamat() {
    const l = val('al');
    const t = val('at');
    if (!l || t.length < 10) {
        $('er3').textContent = 'Isi label dan alamat lengkap (min. 10 karakter).';
        return;
    }
    const u = me();
    const a = {
        id: uid(),
        label: l,
        text: t
    };
    u.addrs.push(a);
    if (!u.main)
        u.main = a.id;
    save();
    route();
}

function utamaAlamat(id) {
    me().main = id;
    save();
    route();
}

function hapusAlamat(id) {
    const u = me();
    u.addrs = u.addrs.filter(a => a.id !== id);
    if (u.main === id)
        u.main = u.addrs[0]?.id || '';
    save();
    route();
}

function gantiPw() {
    const u = me();
    if ($('po').value !== u.pw) {
        $('er2').textContent = 'Kata sandi lama salah.';
        return;
    }
    if ($('pb').value.length < 6) {
        $('er2').textContent = 'Kata sandi baru minimal 6 karakter.';
        return;
    }
    u.pw = $('pb').value;
    save();
    toast('Kata sandi diganti');
    route();
}

// ===== Keranjang & pesanan =====

function needUser() {
    const u = me();
    if (!u) {
        toast('Masuk dulu untuk berbelanja');
        go('login');
        return null;
    }
    if (u.role === 'admin') {
        toast('Akun admin tidak dapat berbelanja');
        return null;
    }
    return u;
}

function addCart(pid) {
    const u = needUser();
    if (!u)
        return;
    const p = prod(pid);
    const s = +document.querySelector('input[name=sz]:checked')?.value;
    const q = Math.max(1, +val('qt') || 1);
    const lb = val('lb').slice(0, 20);
    const ex = u.cart.find(c => c.pid === pid && c.size === s && c.label === lb);
    const have = (ex?.qty || 0) + q;
    if (have > p.stock[s]) {
        $('er').textContent = 'Stok ukuran ' + s + 'ml tinggal ' + p.stock[s] + '.';
        return;
    }
    if (ex)
        ex.qty = have;
    else
        u.cart.push({
            pid,
            name: p.name,
            size: s,
            qty: q,
            price: p.price[s],
            label: lb
        });
    save();
    toast('Masuk keranjang');
    go('keranjang');
}

function addCustom() {
    const u = needUser();
    if (!u)
        return;
    const t = $('ct').value;
    const m = $('cm').value;
    const b = $('cb').value;
    const s = +$('cs').value;
    u.cart.push({
        pid: 'custom',
        name: 'Racikan Kustom (' + t + ' / ' + m + ' / ' + b + ')',
        size: s,
        qty: 1,
        price: CPRICE[s],
        label: val('cl').slice(0, 20)
    });
    save();
    toast('Racikan masuk keranjang');
    go('keranjang');
}

function qty(i, d) {
    const c = me().cart[i];
    const p = prod(c.pid);
    const n = c.qty + d;
    if (n < 1)
        return;
    if (p && n > p.stock[c.size]) {
        toast('Stok tidak cukup');
        return;
    }
    c.qty = n;
    save();
    route();
}

function hapusCart(i) {
    me().cart.splice(i, 1);
    save();
    route();
}

const calc = (items, ci, pi) => {
    const sub = items.reduce((a, c) => a + c.price * c.qty, 0);
    return {
        sub,
        ship: COUR[ci][1],
        pack: PACK[pi][1],
        total: sub + COUR[ci][1] + PACK[pi][1]
    };
};

function buat() {
    const u = me();
    const a = u.addrs.find(x => x.id === val('ad'));
    const ci = +document.querySelector('input[name=ek]:checked')?.value;
    const pi = +document.querySelector('input[name=pk]:checked')?.value;
    if (!a) {
        $('er').textContent = 'Pilih alamat pengiriman.';
        return;
    }
    for (const c of u.cart) {
        const p = prod(c.pid);
        if (p && c.qty > p.stock[c.size]) {
            $('er').textContent = c.name + ' ' + c.size + 'ml stok tidak cukup.';
            return;
        }
    }
    const k = calc(u.cart, ci, pi);
    const o = {
        id: 'o' + uid(),
        uid: u.id,
        items: u.cart.map(c => ({ ...c })),
        ...k,
        courier: COUR[ci][0],
        addr: a.text,
        status: 'Menunggu Pembayaran',
        method: '',
        proof: '',
        created: Date.now(),
        exp: Date.now() + 36e5,
        paidAt: null,
        resi: '',
        note: ''
    };
    DB.orders.unshift(o);
    u.cart = [];
    save();
    go('bayar' + o.id);
}

// ===== Pembayaran: metode -> bayar -> kirim bukti =====

// Tempel string QRIS statis milik toko Anda (dari bank / penyedia QRIS) di sini.
// Jika diisi, QR yang tampil menjadi QRIS dinamis asli dengan nominal pesanan.
// Jika kosong, dipakai data merchant contoh (bentuk QR benar, tetapi belum bisa menerima uang sungguhan).
const QRIS_STATIC = '';
const PAY = [
    ['Transfer BCA', '1234567890 a.n. AromaCraft', 'bank'],
    ['QRIS', 'Scan di aplikasi bank atau e-wallet (GoPay, OVO, DANA, ShopeePay, dll.)', 'phone']
];
let payOk = false;
let cdTimer;

const tlv = (id, v) => id + String(v.length).padStart(2, '0') + v;

// CRC16-CCITT (poly 0x1021, awal 0xFFFF) sesuai standar EMVCo / QRIS
const crc16 = s => {
    let c = 0xFFFF;
    for (let i = 0; i < s.length; i++) {
        c ^= s.charCodeAt(i) << 8;
        for (let j = 0; j < 8; j++)
            c = (c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xFFFF;
    }
    return c.toString(16).toUpperCase().padStart(4, '0');
};

// Susun teks QRIS dinamis (EMVCo MPM) berisi nominal pesanan
function qrisPayload(o) {
    const amt = String(Math.round(o.total));
    let body;
    if (QRIS_STATIC) {
        const base = QRIS_STATIC.slice(0, -8).replace('010211', '010212');
        const i = base.indexOf('5802ID');
        body = base.slice(0, i) + tlv('54', amt) + base.slice(i);
    }
    else {
        body = tlv('00', '01') + tlv('01', '12')
            + tlv('26', tlv('00', 'ID.CO.AROMACRAFT.WWW') + tlv('01', '936009999999999999') + tlv('02', 'ID1020000000001') + tlv('03', 'UMI'))
            + tlv('51', tlv('00', 'ID.CO.QRIS.WWW') + tlv('02', 'ID1020000000001') + tlv('03', 'UMI'))
            + tlv('52', '5977') + tlv('53', '360') + tlv('54', amt) + tlv('58', 'ID')
            + tlv('59', 'AROMACRAFT') + tlv('60', 'MADIUN') + tlv('61', '63111')
            + tlv('62', tlv('01', o.id.slice(0, 25)));
    }
    return body + '6304' + crc16(body + '6304');
}

// Gambar QR (SVG) hitam di atas putih, lengkap dengan area kosong di tepi
function qrSvg(text) {
    const m = qrMatrix(text);
    const n = m.length;
    const q = 4;
    let d = '';
    m.forEach((row, y) => row.forEach((on, x) => {
        if (on)
            d += `M${x + q} ${y + q}h1v1h-1z`;
    }));
    return `<svg class="qr" width="300" height="300" viewBox="0 0 ${n + 2 * q} ${n + 2 * q}" shape-rendering="crispEdges" role="img" aria-label="Kode QRIS"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`;
}

const STEPS = {
    'QRIS': ['Buka aplikasi bank atau e-wallet, lalu pilih <b>Scan / Bayar</b>.', 'Arahkan kamera ke kode QR di atas.', 'Pastikan nama <b>AROMACRAFT</b> dan nominal sesuai, lalu konfirmasi pembayaran.', 'Simpan bukti pembayaran (tangkapan layar), lalu klik <b>Saya sudah membayar</b>.'],
    'Transfer BCA': ['Buka m-BCA / KlikBCA / ATM, pilih <b>Transfer antar rekening</b>.', 'Masukkan rekening <b>1234567890</b> a.n. AromaCraft.', 'Isi nominal <b>persis</b> sesuai total pesanan.', 'Simpan bukti transfer, lalu klik <b>Saya sudah transfer</b>.']
};

function setStep(n) {
    [1, 2, 3].forEach(i => $('stp' + i)?.classList.toggle('on', i <= n));
}

// Tahap 2: tampilkan cara bayar sesuai metode yang dipilih (bukti belum bisa dikirim)
function pilihMetode(id, m) {
    const o = DB.orders.find(x => x.id === id);
    payOk = false;
    $('pf').disabled = true;
    $('pbtn').disabled = true;
    $('pproof').classList.add('locked');
    $('plock').textContent = 'Selesaikan pembayaran dulu, lalu klik tombol konfirmasi di atas.';
    const qr = m === 'QRIS';
    $('pm').innerHTML = `<h3>2. Lakukan pembayaran</h3>
${qr ? `<div class="qrbox">${qrSvg(qrisPayload(o))}<div><b>Scan untuk membayar</b><div class="amt">${rp(o.total)}</div><div class="mut">Berlaku: <b id="cd">--:--</b></div><button class="btn g s" type="button" onclick="unduhQR('${o.id}')">${ic('download', 15)} Unduh QR</button></div></div>`
        : `<div class="rek"><small class="mut">Rekening BCA</small><div class="amt">1234567890</div><small class="mut">a.n. AromaCraft</small><div class="row" style="margin-top:8px"><button class="btn g s" type="button" onclick="salin('1234567890')">Salin rekening</button><button class="btn g s" type="button" onclick="salin('${Math.round(o.total)}')">Salin nominal ${rp(o.total)}</button></div><div class="mut" style="margin-top:6px">Berlaku: <b id="cd">--:--</b></div></div>`}
<ol class="pst">${STEPS[m].map(s => `<li>${s}</li>`).join('')}</ol>
<button class="btn a" type="button" id="pdone" onclick="sudahBayar()">${qr ? 'Saya sudah membayar' : 'Saya sudah transfer'}</button>`;
    setStep(2);
    clearInterval(cdTimer);
    const tick = () => {
        const el = $('cd');
        if (!el) {
            clearInterval(cdTimer);
            return;
        }
        const s = Math.max(0, Math.floor((o.exp - Date.now()) / 1000));
        el.textContent = [Math.floor(s / 3600), Math.floor(s % 3600 / 60), s % 60].map(n => String(n).padStart(2, '0')).join(':');
        if (!s) {
            clearInterval(cdTimer);
            el.textContent = 'Waktu habis';
            $('pdone').disabled = true;
        }
    };
    tick();
    cdTimer = setInterval(tick, 1000);
}

// Tahap 3: setelah pembayaran dikonfirmasi, baru bukti bisa dikirim
function sudahBayar() {
    payOk = true;
    $('pf').disabled = false;
    $('pbtn').disabled = false;
    $('pproof').classList.remove('locked');
    $('plock').textContent = 'Unggah tangkapan layar / foto bukti pembayaran Anda.';
    $('pdone').disabled = true;
    $('pdone').innerHTML = ic('check', 15) + ' Pembayaran dikonfirmasi';
    setStep(3);
    $('pproof').scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function salin(t) {
    try {
        navigator.clipboard.writeText(t).then(() => toast('Disalin: ' + t));
    }
    catch (e) {
        toast('Salin manual: ' + t);
    }
}

// Unduh QR sebagai gambar PNG
function unduhQR(id) {
    const svg = document.querySelector('#pm svg.qr');
    const img = new Image();
    img.onload = () => {
        const c = document.createElement('canvas');
        c.width = c.height = 600;
        const x = c.getContext('2d');
        x.fillStyle = '#fff';
        x.fillRect(0, 0, 600, 600);
        x.drawImage(img, 0, 0, 600, 600);
        const a = document.createElement('a');
        a.download = 'QRIS-' + id + '.png';
        a.href = c.toDataURL('image/png');
        a.click();
    };
    img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(svg));
}


function bayar(id) {
    const o = DB.orders.find(x => x.id === id);
    const f = $('pf').files[0];
    const m = document.querySelector('input[name=mt]:checked');
    if (!m) {
        $('er').textContent = 'Pilih metode pembayaran.';
        return;
    }
    if (!payOk) {
        $('er').textContent = 'Selesaikan pembayaran dan konfirmasi dulu.';
        return;
    }
    if (!f) {
        $('er').textContent = 'Unggah bukti bayar terlebih dulu.';
        return;
    }
    Object.assign(o, {
        method: m.value,
        proof: f.name,
        status: 'Menunggu Verifikasi',
        note: ''
    });
    clearInterval(cdTimer);
    save();
    toast('Bukti bayar terkirim');
    go('transaksi' + id);
}

function batal(id) {
    const o = DB.orders.find(x => x.id === id);
    if (o.status !== 'Menunggu Pembayaran')
        return;
    o.status = 'Dibatalkan';
    save();
    toast('Pesanan dibatalkan');
    go('transaksi' + id);
}

function diterima(id) {
    DB.orders.find(x => x.id === id).status = 'Selesai';
    save();
    toast('Terima kasih! Pesanan selesai');
    route();
}

function reorder(id) {
    const u = me();
    const o = DB.orders.find(x => x.id === id);
    let n = 0;
    o.items.forEach(i => {
        const p = prod(i.pid);
        if (i.pid === 'custom' || (p && p.active && p.stock[i.size] >= i.qty)) {
            u.cart.push({
                ...i,
                price: p ? p.price[i.size] : i.price
            });
            n++;
        }
    });
    save();
    toast(n ? n + ' item masuk keranjang' : 'Item tidak tersedia / stok habis');
    if (n)
        go('keranjang');
}

// ===== Aksi admin =====

function terima(id) {
    const o = DB.orders.find(x => x.id === id);
    for (const i of o.items) {
        const p = prod(i.pid);
        if (p && i.qty > p.stock[i.size]) {
            toast('Stok ' + i.name + ' ' + i.size + 'ml tidak cukup');
            return;
        }
    }
    o.items.forEach(i => {
        const p = prod(i.pid);
        if (p) {
            p.stock[i.size] -= i.qty;
            DB.hist.unshift({
                t: Date.now(),
                pid: p.id,
                size: i.size,
                d: -i.qty,
                n: 'Pesanan ' + o.id
            });
        }
    });
    o.status = 'Diproses';
    o.paidAt = Date.now();
    save();
    toast('Pembayaran diterima, stok dikurangi');
    route();
}

function tolak(id) {
    const o = DB.orders.find(x => x.id === id);
    o.status = 'Ditolak';
    o.note = val('r' + id) || 'Bukti bayar tidak valid.';
    save();
    toast('Pembayaran ditolak');
    route();
}

function kemas(id) {
    DB.orders.find(x => x.id === id).status = 'Dikemas';
    save();
    route();
}

function kirim(id) {
    const r = val('k' + id);
    if (!r) {
        toast('Isi nomor resi dulu');
        return;
    }
    const o = DB.orders.find(x => x.id === id);
    o.resi = r;
    o.status = 'Dikirim';
    save();
    toast('Resi tersimpan, status Dikirim');
    route();
}

// Foto produk dari form admin: undefined = tidak berubah, '' = dihapus, selain itu = data gambar baru
let fotoBaru;

function pilihFoto(input) {
    const f = input.files[0];
    if (!f)
        return;
    resizeImage(f, data => {
        if (!data) {
            $('er').textContent = 'Gambar tidak bisa dibaca.';
            return;
        }
        fotoBaru = data;
        $('aprev').innerHTML = `<img class="art-img" src="${data}" alt="" style="width:90px;height:90px;border-radius:10px">`;
    }, 600);
}

function hapusFoto() {
    fotoBaru = '';
    $('aprev').innerHTML = '';
    $('aimg').value = '';
}

function simpanProduk() {
    const e = S.E;
    const d = {
        name: val('an'),
        fam: $('af').value,
        gen: $('ag').value,
        conc: $('ac').value,
        t: val('at1'),
        m: val('am'),
        b: val('ab'),
        desc: val('ad'),
        price: {},
    };
    SZ.forEach(s => d.price[s] = +val('ap' + s));
    if (fotoBaru !== undefined)
        d.img = fotoBaru;
    fotoBaru = undefined;
    if (!d.name || SZ.some(s => !(d.price[s] > 0))) {
        $('er').textContent = 'Nama dan harga semua ukuran wajib diisi.';
        return;
    }
    if (e && e !== 'new')
        Object.assign(prod(e), d);
    else
        DB.P.push({
            id: 'p' + uid(),
            active: true,
            stock: {
                30: 0,
                50: 0,
                100: 0
            },
            ...d
        });
    S.E = null;
    save();
    toast('Produk disimpan');
    route();
}

function togProduk(id) {
    const p = prod(id);
    p.active = !p.active;
    save();
    route();
}

function hapusProduk(id) {
    if (DB.orders.some(o => o.items.some(i => i.pid === id))) {
        toast('Produk punya transaksi, nonaktifkan saja');
        return;
    }
    DB.P = DB.P.filter(p => p.id !== id);
    save();
    route();
}

function tambahFam() {
    const n = val('fn');
    if (!n || DB.fams.includes(n))
        return;
    DB.fams.push(n);
    save();
    route();
}

function hapusFam(f) {
    if (DB.P.some(p => p.fam === f)) {
        toast('Kategori masih dipakai produk');
        return;
    }
    DB.fams = DB.fams.filter(x => x !== f);
    save();
    route();
}

function tambahStok(pid, s) {
    const n = +val('s' + pid + s);
    if (!(n > 0)) {
        toast('Isi jumlah tambahan');
        return;
    }
    prod(pid).stock[s] += n;
    DB.hist.unshift({
        t: Date.now(),
        pid,
        size: s,
        d: n,
        n: 'Penambahan stok'
    });
    save();
    toast('Stok ditambah');
    route();
}

function togUser(id) {
    const u = DB.users.find(x => x.id === id);
    u.active = !u.active;
    save();
    route();
}

// ===== Tampilan (views) =====

// ===== Ilustrasi botol (SVG) =====
// Warna dari nama aroma (family), bentuk botol dari id produk.
const hue = s => [...String(s)].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
const BOTTLES = ['bottle-round', 'bottle-tall', 'bottle-flat'];
// Foto bawaan: images/<id>.jpg. Foto dari admin (p.img) didahulukan; p.img = '' berarti sengaja tanpa foto.
const DEFAULT_IMG = Object.fromEntries(['p1', 'p2', 'p3', 'p4', 'p5', 'p6', 'p7', 'p8'].map(id => [id, `images/${id}.jpg`]));
const fotoOf = p => p.img === undefined ? DEFAULT_IMG[p.id] : p.img;
const artSvg = p => `<svg class="art" style="--h:${hue(p.fam)}" viewBox="0 0 120 120" role="img" aria-label="Botol ${esc(p.name)}"><use href="#${BOTTLES[hue(p.id) % 3]}"/></svg>`;
// Jika file foto tidak ditemukan, otomatis diganti ilustrasi botol
const imgGagal = (el, id) => { const p = prod(id); if (p) el.outerHTML = artSvg(p); };
const art = p => fotoOf(p)
    ? `<img class="art-img" src="${esc(fotoOf(p))}" alt="${esc(p.name)}" loading="lazy" onerror="imgGagal(this,'${esc(p.id)}')">`
    : artSvg(p);
const WALL = '<img class="wall" src="images/banner.svg" alt="" aria-hidden="true">';

const isFav = id => (me()?.fav || []).includes(id);

// Simpan / hapus produk dari daftar favorit pelanggan
function toggleFav(id, btn) {
    const u = needUser();
    if (!u)
        return;
    u.fav = u.fav || [];
    const i = u.fav.indexOf(id);
    if (i >= 0)
        u.fav.splice(i, 1);
    else
        u.fav.push(id);
    save();
    btn.classList.toggle('on', i < 0);
    toast(i < 0 ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit');
}

const card = p => `<div class="pc"><a class="card prod" href="#produk${p.id}"><div class="vial">${art(p)}</div><span><span class="chip">${esc(p.fam)}</span><span class="chip">${esc(p.gen)}</span></span><b>${esc(p.name)}</b><small>${esc(p.conc)} · ${esc(p.t.split(',')[0])}, ${esc(p.m.split(',')[0])}</small><div class="pr"><span>mulai ${rp(minP(p))}</span><em class="${totStock(p) ? 'ok' : 'no'}">${totStock(p) ? 'Tersedia' : 'Habis'}</em></div></a><button type="button" class="fav ${isFav(p.id) ? 'on' : ''}" onclick="toggleFav('${p.id}', this)" aria-label="Simpan ke favorit">${ic('heart', 17)}</button></div>`;
const V = {};


V.beranda = () => {
    const best = DB.P.filter(p => p.active).map(p => ({
        p,
        n: DB.orders.filter(o => PAIDS.includes(o.status)).reduce((a, o) => a + o.items.filter(i => i.pid === p.id).reduce((x, i) => x + i.qty, 0), 0)
    })).sort((a, b) => b.n - a.n).slice(0, 4).map(x => x.p);

    const famDesc = {
        'Woody': 'Hangat, membumi, dengan karakter kayu cendana & oud.',
        'Floral': 'Lembut, romantis, dari kelopak mawar hingga melati.',
        'Citrus': 'Segar, bersih, membangkitkan energi sepanjang hari.',
        'Custom Blend': 'Rancang komposisi top, middle, dan base notes Anda.'
    };

    return `
    <section class="hero">
        ${WALL}
        <div>
            <span class="eyebrow">Botanical &amp; Bespoke Perfumery</span>
            <h1>Aroma yang menyatu <em>alami</em> dengan karakter Anda.</h1>
            <p>Setiap botol diracik dengan transparansi penuh atas komposisi notes dan konsentrasi esens, atau ciptakan formulasi personal dengan label nama Anda sendiri.</p>
            <div class="row">
                <a class="btn" href="#katalog">Jelajahi Koleksi</a>
                <a class="btn g" href="#racik">Racik Aroma Kustom</a>
            </div>
        </div>
        <div class="hero-visual" aria-hidden="true">
            <div class="arch-frame">
                <svg width="130" height="130" viewBox="0 0 120 120" style="--c1:#b87d4b;--c2:#2c3e35">
                    <use href="#bottle-tall"/>
                </svg>
            </div>
        </div>
    </section>

    <div class="sec-head">
        <h2>Koleksi Terfavorit</h2>
        <a href="#katalog">Lihat semua parfum →</a>
    </div>
    <div class="grid">${best.map(card).join('')}</div>

    <div class="sec-head">
        <h2>Eksplorasi Karakter Aroma</h2>
    </div>
    <div class="grid">
        ${DB.fams.map(f => `
            <a class="fam-card" href="#katalog" onclick="S.fam='${esc(f)}'">
                <div>
                    <b style="font:700 22px 'Cormorant Garamond',serif">${esc(f)}</b>
                    <p style="margin:6px 0 0;font-size:13.5px;opacity:.85">${esc(famDesc[f] || 'Koleksi parfum pilihan dengan karakter khas.')}</p>
                </div>
                <small style="font-weight:600">${f === 'Custom Blend' ? 'Mulai meracik →' : DB.P.filter(p => p.fam === f && p.active).length + ' varian tersedia →'}</small>
            </a>
        `).join('')}
    </div>

    <div class="quiz-banner">
        <div>
            <h3>Belum menemukan aroma yang tepat?</h3>
            <p>Jawab 3 pertanyaan singkat seputar suasana dan preferensi Anda untuk mendapatkan rekomendasi racikan yang paling selaras.</p>
        </div>
        <a class="btn a" href="#kuis">Mulai Fragrance Quiz</a>
    </div>

    <div class="pillar-grid">
        <div class="pillar">
            <b>Komposisi Transparan</b>
            <span class="mut">Informasi konsentrasi EDP, EDT, hingga Extrait beserta piramida notes lengkap tanpa rahasia.</span>
        </div>
        <div class="pillar">
            <b>Kemasan Aman Cairan</b>
            <span class="mut">Opsi perlindungan ekstra untuk botol kaca dan pelacakan nomor resi secara langsung.</span>
        </div>
        <div class="pillar">
            <b>Arsip &amp; Re-order Mudah</b>
            <span class="mut">Formula favorit maupun racikan kustom Anda tersimpan rapi untuk dipesan ulang kapan saja.</span>
        </div>
    </div>`;
};

V.katalog = () => {
    const q = S.q.toLowerCase();
    let L = DB.P.filter(p => p.active && (!S.fam || p.fam === S.fam) && (!S.gen || p.gen === S.gen) && (!q || [p.name, p.t, p.m, p.b, p.fam].join(' ').toLowerCase().includes(q)));
    if (S.sort)
        L.sort((a, b) => (minP(a) - minP(b)) * (S.sort === 'asc' ? 1 : -1));
    return `<h1 style="font-size:40px">Katalog parfum</h1>
<div class="row" style="margin-bottom:14px"><input style="max-width:260px" placeholder="Cari nama, notes, atau kategori" value="${esc(S.q)}" oninput="S.q=this.value;clearTimeout(window.dt);window.dt=setTimeout(()=>{route();const i=document.querySelector('main input');i.focus();i.setSelectionRange(99,99)},250)" aria-label="Cari">
 <select style="max-width:170px" onchange="S.fam=this.value;route()" aria-label="Aroma">
<option value="">Semua aroma</option>${DB.fams.map(f => `<option ${S.fam === f ? 'selected' : ''}>${esc(f)}</option>`).join('')}</select>
 <select style="max-width:150px" onchange="S.gen=this.value;route()" aria-label="Gender">
<option value="">Semua gender</option>${['Pria', 'Wanita', 'Unisex'].map(f => `<option ${S.gen === f ? 'selected' : ''}>${f}</option>`).join('')}</select>
 <select style="max-width:170px" onchange="S.sort=this.value;route()" aria-label="Urutkan">
<option value="">Urutkan harga</option>
<option value="asc" ${S.sort === 'asc' ? 'selected' : ''}>Termurah</option><option value="desc" ${S.sort === 'desc' ? 'selected' : ''}>Termahal</option></select></div>
 ${S.fam === 'Custom Blend' ? '<div class="card" style="margin-bottom:14px"><b>Custom Blend:</b> pilih sendiri top, middle, dan base notes. <a class="btn s" href="#racik">Mulai racik</a></div>' : ''}
 ${L.length ? `<div class="grid">${L.map(card).join('')}</div>` : '<div class="card">Tidak ada parfum yang cocok. Coba kata kunci lain atau reset filter.</div>'}`;
};

V.produk = id => {
    const p = prod(id);
    if (!p || !p.active)
        return '<div class="card">Produk tidak ditemukan.</div>';
    const u = me();
    const first = SZ.find(s => p.stock[s] > 0);
    return `<div class="cols"><div class="card"><div class="vial" style="height:170px">${art(p)}</div><span class="chip">${esc(p.fam)}</span><span class="chip">${esc(p.gen)}</span><span class="chip">${esc(p.conc)}</span><h1 style="font-size:40px;margin:8px 0">${esc(p.name)}</h1><p>${esc(p.desc)}</p><h3>Pyramid notes</h3><div class="pyr"><div><small>Top notes</small>${esc(p.t)}</div><div><small>Middle notes</small>${esc(p.m)}</div><div><small>Base notes</small>${esc(p.b)}</div></div></div>
 <div class="card"><h3>Pilih ukuran</h3>${SZ.map(s => `<label class="opt"><input type="radio" name="sz" value="${s}" ${s === first ? 'checked' : ''} ${p.stock[s] ? '' : 'disabled'}><span><b>${s} ml</b> · ${rp(p.price[s])}<br><small class="${p.stock[s] ? 'ok' : 'no'}">${p.stock[s] ? 'Stok ' + p.stock[s] : 'Habis'}</small></span></label>`).join('')}
 
<label for="qt">Jumlah</label><input id="qt" type="number" min="1" value="1" style="max-width:100px">
<label for="lb">Nama di label botol (opsional, maks. 20 karakter)</label><input id="lb" maxlength="20" placeholder="Contoh: Untuk Ibu">
<div class="err" id="er">
</div>
 ${u && u.role === 'admin' ? '<p class="mut">Akun admin tidak dapat berbelanja.</p>' : `<button class="btn" ${first ? '' : 'disabled'} onclick="addCart('${p.id}')">Add to Cart</button>${u ? '' : '<p class="mut">Anda perlu <a href="#login" style="color:var(--pri)">masuk</a> untuk berbelanja.</p>'}`}</div></div>`;
};

V.racik = () => {
    const o = k => NT[k].map(x => `<option>${x}</option>`).join('');
    return `<h1 style="font-size:40px">Racik aromamu</h1>
<div class="card" style="max-width:520px">
<label for="ct">Top note</label><select id="ct">${o('t')}</select><label for="cm">Middle note</label><select id="cm">${o('m')}</select><label for="cb">Base note</label><select id="cb">${o('b')}</select><label for="cs">Ukuran botol</label><select id="cs">${SZ.map(s => `<option value="${s}">${s} ml – ${rp(CPRICE[s])}</option>`).join('')}</select>
<label for="cl">Nama di label (maks. 20 karakter)</label><input id="cl" maxlength="20">
<p class="mut">Racikan dibuat sesuai pesanan, jadi tidak memakai stok katalog.</p><button class="btn" style="margin-top:6px" onclick="addCustom()">Tambah racikan ke keranjang</button>
</div>`;
};

V.kuis = () => `<h1 style="font-size:40px">Fragrance Quiz</h1>
<div class="card" style="max-width:520px">
<label for="q1">Suasana favorit</label><select id="q1">
<option value="Citrus">Pantai dan udara segar</option>
<option value="Woody">Hutan dan kayu hangat</option>
<option value="Floral">Taman bunga</option>
</select>
<label for="q2">Parfum untuk</label><select id="q2">
<option value="">Siapa saja</option>
<option>Pria</option>
<option>Wanita</option>
<option>Unisex</option>
</select>
<label for="q3">Intensitas</label><select id="q3">
<option value="EDT">Ringan untuk harian</option>
<option value="EDP">Pekat dan tahan lama</option>
</select><button class="btn" style="margin-top:12px" onclick="hasilKuis()">Lihat rekomendasi</button>
</div>
<div id="hk">
</div>`;
window.hasilKuis = () => {
    const a = $('q1').value;
    const g = $('q2').value;
    const c = $('q3').value;
    const L = DB.P.filter(p => p.active && totStock(p)).map(p => ({
        p,
        s: (p.fam === a) * 3 + (g && (p.gen === g || p.gen === 'Unisex')) * 2 + (c === 'EDT' ? p.conc === 'EDT' : p.conc !== 'EDT') * 1
    })).sort((x, y) => y.s - x.s).slice(0, 3);
    $('hk').innerHTML = '<h2>Cocok untuk Anda</h2><div class="grid">' + L.map(x => card(x.p)).join('') + '</div>';
};

V.keranjang = () => {
    const u = me();
    if (!u)
        return V.login();
    const sub = u.cart.reduce((a, c) => a + c.price * c.qty, 0);
    return `<h1 style="font-size:40px">Keranjang</h1>${u.cart.length ? `<div class="card tw"><table><tr><th>Item</th><th>Harga</th><th>Jumlah</th><th></th></tr>${u.cart.map((c, i) => `<tr><td>${esc(c.name)}<br><small class="mut">${c.size} ml${c.label ? ' · label: ' + esc(c.label) : ''}</small></td><td>${rp(c.price)}</td><td class="row"><button class="btn g s" onclick="qty(${i},-1)" aria-label="Kurangi">−</button>${c.qty}<button class="btn g s" onclick="qty(${i},1)" aria-label="Tambah">+</button></td><td><button class="btn d s" onclick="hapusCart(${i})">Hapus</button></td></tr>`).join('')}</table></div><p class="tot">Subtotal ${rp(sub)}</p><a class="btn" href="#checkout">Lanjut checkout</a>` : '<div class="card">Keranjang masih kosong. <a href="#katalog" style="color:var(--pri)">Pilih parfum</a> atau <a href="#racik" style="color:var(--pri)">racik sendiri</a>.</div>'}`;
};

V.checkout = () => {
    const u = me();
    if (!u)
        return V.login();
    if (!u.cart.length)
        return V.keranjang();
    return `<h1 style="font-size:40px">Checkout</h1>
<div class="cols">
<div class="card">
<label for="ad">Alamat pengiriman</label>${u.addrs.length ? `<select id="ad" onchange="hit()">${u.addrs.map(a => `<option value="${a.id}" ${u.main === a.id ? 'selected' : ''}>${esc(a.label)} – ${esc(a.text)}</option>`).join('')}</select>` : '<p class="no">Belum ada alamat. <a href="#profil" style="color:var(--pri)">Tambah alamat di profil</a>.</p><input type="hidden" id="ad">'}<h3 style="margin-top:14px">Ekspedisi</h3>${COUR.map((c, i) => `<label class="opt"><input type="radio" name="ek" value="${i}" ${i ? '' : 'checked'} onchange="hit()"><span><b>${c[0]}</b> · ${rp(c[1])}<br><small class="mut">Estimasi ${c[2]}</small></span></label>`).join('')}<h3 style="margin-top:14px">Proteksi kemasan</h3>${PACK.map((c, i) => `<label class="opt"><input type="radio" name="pk" value="${i}" ${i ? '' : 'checked'} onchange="hit()"><span><b>${c[0]}</b> · ${rp(c[1])}</span></label>`).join('')}</div>
 
<div class="card">
<h3>Ringkasan biaya</h3>
<div id="rb">
</div>
<div class="err" id="er">
</div><button class="btn" onclick="buat()">Buat pesanan</button>
</div>
</div>`;
};
window.hit = () => {
    const u = me();
    const k = calc(u.cart, +document.querySelector('input[name=ek]:checked').value, +document.querySelector('input[name=pk]:checked').value);
    $('rb').innerHTML = `<table style="min-width:0">${u.cart.map(c => `<tr><td>${esc(c.name)} ${c.size}ml ×${c.qty}</td><td>${rp(c.price * c.qty)}</td></tr>`).join('')}<tr><td>Ongkir</td><td>${rp(k.ship)}</td></tr><tr><td>Kemasan</td><td>${rp(k.pack)}</td></tr><tr><td><b>Total</b></td><td class="tot">${rp(k.total)}</td></tr></table>`;
};

const itemsT = o => `<table style="min-width:0">${o.items.map(i => `<tr><td>${esc(i.name)} ${i.size}ml ×${i.qty}${i.label ? '<br><small class="mut">Label: ' + esc(i.label) + '</small>' : ''}</td><td>${rp(i.price * i.qty)}</td></tr>`).join('')}<tr><td>Ongkir (${esc(o.courier)})</td><td>${rp(o.ship)}</td></tr><tr><td>Kemasan</td><td>${rp(o.pack)}</td></tr><tr><td><b>Total</b></td><td><b>${rp(o.total)}</b></td></tr></table>`;


V.riwayat = () => {
    const u = me();
    if (!u)
        return V.login();
    const L = DB.orders.filter(o => o.uid === u.id && (!S.st || o.status === S.st));
    return `<h1 style="font-size:40px">Riwayat transaksi</h1><select style="max-width:240px;margin-bottom:14px" onchange="S.st=this.value;route()" aria-label="Filter status">
<option value="">Semua status</option>${['Menunggu Pembayaran', 'Menunggu Verifikasi', 'Diproses', 'Dikemas', 'Dikirim', 'Selesai', 'Ditolak', 'Dibatalkan', 'Kedaluwarsa'].map(s => `<option ${S.st === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
 ${L.length ? `<div class="card tw">
<table>
<tr><th>Tanggal</th><th>Item</th><th>Total</th><th>Status</th><th></th></tr>${L.map(o => `<tr><td>${fmt(o.created)}</td><td>${o.items.map(i => esc(i.name)).join(', ')}</td><td>${rp(o.total)}</td><td>${st(o.status)}</td><td class="row"><a class="btn g s" href="#transaksi${o.id}">Detail</a><button class="btn g s" onclick="reorder('${o.id}')">Pesan lagi</button></td></tr>`).join('')}</table></div>` : '<div class="card">Belum ada transaksi. <a href="#katalog" style="color:var(--pri)">Jelajahi katalog</a>.</div>'}`;
};

V.bayar = id => {
    const o = DB.orders.find(x => x.id === id);
    const u = me();
    if (!o || !u || o.uid !== u.id)
        return '<div class="card">Pesanan tidak ditemukan.</div>';
    if (!['Menunggu Pembayaran', 'Ditolak'].includes(o.status))
        return V.transaksi(id);
    payOk = false;
    clearInterval(cdTimer);
    return `<h1 style="font-size:40px">Konfirmasi dan pembayaran</h1>
<div class="cols">
<div class="card">
<h3>Rincian pesanan</h3>${itemsT(o)}<p class="mut">Dikirim ke: ${esc(o.addr)}<br>Bayar sebelum <b>${fmt(o.exp)}</b>.</p>${o.status === 'Ditolak' ? `<p class="no"><b>Pembayaran ditolak:</b> ${esc(o.note)} Unggah bukti yang benar.</p>` : ''}</div>
<div class="card">
<div class="pstep"><span class="on" id="stp1">1 Pilih metode</span><span id="stp2">2 Bayar</span><span id="stp3">3 Kirim bukti</span></div>
<h3>1. Pilih metode pembayaran</h3>${PAY.map(m => `<label class="opt"><input type="radio" name="mt" value="${m[0]}" onchange="pilihMetode('${o.id}', this.value)"><span><b>${ic(m[2])} ${m[0]}</b><br><small class="mut">${m[1]}</small></span></label>`).join('')}
<div id="pm"></div>
<div id="pproof" class="locked"><h3>3. Kirim bukti pembayaran</h3><p class="mut" id="plock">Pilih metode dan selesaikan pembayaran terlebih dulu.</p>
<label for="pf">Bukti bayar (gambar)</label><input id="pf" type="file" accept="image/*" disabled>
<div class="err" id="er"></div>
<div class="row"><button class="btn" id="pbtn" disabled onclick="bayar('${o.id}')">Kirim bukti bayar</button><button class="btn g" onclick="batal('${o.id}')">Batalkan pesanan</button></div></div></div></div>`;
};

V.transaksi = id => {
    const o = DB.orders.find(x => x.id === id);
    const u = me();
    if (!o || !u || (o.uid !== u.id && u.role !== 'admin'))
        return '<div class="card">Transaksi tidak ditemukan.</div>';
    return `<h1 style="font-size:40px">Detail transaksi</h1><div class="cols"><div class="card"><p>${st(o.status)} <span class="mut">${fmt(o.created)}</span></p>${itemsT(o)}<p class="mut">Alamat: ${esc(o.addr)}<br>Pembayaran: ${o.method ? esc(o.method) + ' – ' + esc(o.proof) : 'Belum dibayar'}</p>${o.status === 'Menunggu Pembayaran' ? `<div class="row"><a class="btn" href="#bayar${o.id}">Bayar sekarang</a><button class="btn g" onclick="batal('${o.id}')">Batalkan</button></div>` : ''}</div>
 <div class="card"><h3>Pelacakan</h3>${['Menunggu Verifikasi', 'Diproses', 'Dikemas', 'Dikirim', 'Selesai'].map((s, i, a) => {
        const cur = a.indexOf(o.status);
        const done = PAIDS.includes(o.status) || o.status === 'Menunggu Verifikasi' ? i <= cur : false;
        return `<div style="padding:4px 0;color:${done ? 'var(--ok)' : 'var(--mut)'}">${done ? ic('check', 14) : '–'} ${s}</div>`;
    }).join('')}${o.resi ? `<p>Nomor resi (${esc(o.courier)}): <b>${esc(o.resi)}</b></p>` : ''}${o.note ? `<p class="mut">Catatan: ${esc(o.note)}</p>` : ''}<div class="row">${o.status === 'Dikirim' && o.uid === u.id ? `<button class="btn" onclick="diterima('${o.id}')">Pesanan diterima</button>` : ''}${o.uid === u.id ? `<button class="btn g" onclick="reorder('${o.id}')">Pesan lagi</button>` : ''}</div></div></div>`;
};

V.profil = () => {
    const u = me();
    if (!u)
        return V.login();
    return `<h1 style="font-size:40px">Profil</h1>
<div class="cols">
<div class="card">
<h3>Data diri</h3>
<label for="pn">Nama</label><input id="pn" value="${esc(u.name)}"><label for="ph">Nomor WhatsApp</label><input id="ph" value="${esc(u.phone)}"><label>Email</label><input value="${esc(u.email)}" disabled>
<div class="err" id="er">
</div><button class="btn" onclick="simpanProfil()">Simpan profil</button>
<h3 style="margin-top:20px">Ganti kata sandi</h3>
<label for="po">Kata sandi lama</label><input id="po" type="password">
<label for="pb">Kata sandi baru</label><input id="pb" type="password">
<div class="err" id="er2">
</div><button class="btn" onclick="gantiPw()">Ganti kata sandi</button>
</div>
 
<div class="card">
<h3>Alamat pengiriman</h3>${u.addrs.map(a => `<div class="opt" style="justify-content:space-between"><span><b>${esc(a.label)}</b> ${u.main === a.id ? '<span class="chip">Utama</span>' : ''}<br><small class="mut">${esc(a.text)}</small></span><span class="row">${u.main === a.id ? '' : `<button class="btn g s" onclick="utamaAlamat('${a.id}')">Jadikan utama</button>`}<button class="btn d s" onclick="hapusAlamat('${a.id}')">Hapus</button></span></div>`).join('') || '<p class="mut">Belum ada alamat.</p>'}<label for="al">Label</label><input id="al" placeholder="Rumah, Kantor">
<label for="at">Alamat lengkap</label><textarea id="at" rows="3"></textarea>
<div class="err" id="er3">
</div><button class="btn" onclick="tambahAlamat()">Tambah alamat</button>
</div>
</div>`;
};

V.login = () => `<div class="card" style="max-width:420px;margin:auto">
<h3>Masuk</h3>
<label for="le">Email</label><input id="le" type="email">
<label for="lp">Kata sandi</label><input id="lp" type="password" onkeydown="if(event.key==='Enter')masuk()">
<div class="err" id="er">
</div>
<div class="row"><button class="btn" onclick="masuk()">Masuk</button><button class="btn g" onclick="lupa()">Lupa password</button>
</div>
<p class="mut">Belum punya akun? <a href="#daftar" style="color:var(--pri)">Daftar</a></p>
</div>`;

V.daftar = () => `<div class="card" style="max-width:420px;margin:auto">
<h3>Buat akun</h3>
<label for="rn">Nama lengkap</label><input id="rn">
<label for="re">Email</label><input id="re" type="email">
<label for="rh">Nomor WhatsApp</label><input id="rh" inputmode="numeric" placeholder="081234567890">
<label for="rp">Kata sandi</label><input id="rp" type="password">
<div class="err" id="er">
</div><button class="btn" onclick="daftar()">Daftar</button>
<p class="mut">Sudah punya akun? <a href="#login" style="color:var(--pri)">Masuk</a></p>
</div>`;

// ===== Tampilan admin =====
const AT = [
    ['admin', 'Dashboard'],
    ['aproduk', 'Produk'],
    ['astok', 'Stok'],
    ['atransaksi', 'Transaksi'],
    ['apengguna', 'Pengguna'],
    ['alaporan', 'Laporan']
];
const AI = {
    admin: ic('dash'),
    aproduk: ic('bottle'),
    astok: ic('flask'),
    atransaksi: ic('receipt'),
    apengguna: ic('users'),
    alaporan: ic('chart')
};

const ASUB = {
    aproduk: 'Kelola katalog, harga, kategori, dan foto parfum',
    astok: 'Pantau dan tambah stok setiap ukuran botol',
    atransaksi: 'Verifikasi pembayaran dan proses pengiriman pesanan',
    apengguna: 'Daftar akun dan status pengguna toko',
    alaporan: 'Rekap penjualan, parfum terlaris, dan ekspor data'
};
const badge = n => n ? `<span class="nb">${n}</span>` : '';
const initial = n => esc((n || '?').trim()[0] || '?').toUpperCase();

// Kerangka halaman admin: profil, menu berikon + lencana, dan judul halaman
const AW = (k, h) => {
    const u = me();
    const t = (AT.find(x => x[0] === k) || [])[1] || '';
    const cnt = {
        atransaksi: DB.orders.filter(o => o.status === 'Menunggu Verifikasi').length,
        astok: DB.P.filter(p => p.active && SZ.some(s => p.stock[s] <= 5)).length
    };
    const head = k === 'admin' ? '' : `<div class="ph"><div class="crumb">Admin › ${t}</div><h1>${AI[k]} ${t}</h1><p>${ASUB[k] || ''}</p></div>`;
    return `<div class="shell"><nav class="side adm" aria-label="Menu admin">
<div class="who"><span class="av">${initial(u.name)}</span><div><b>${esc(u.name)}</b><small>Administrator</small></div></div>
<div class="ttl">Menu</div>
${AT.map(a => `<a href="#${a[0]}" class="${a[0] === k ? 'on' : ''}"><span class="mi">${AI[a[0]]}</span><span class="mt">${a[1]}</span>${badge(cnt[a[0]])}</a>`).join('')}
<div class="ttl">Pintasan</div>
<a href="#katalog"><span class="mi">${ic('bag')}</span><span class="mt">Lihat toko</span></a>
</nav><section>${head}${h}</section></div>`;
};

const paid = () => DB.orders.filter(o => PAIDS.includes(o.status) && o.paidAt);

const pn = (id, s) => (prod(id)?.name || 'Racikan') + ' ' + s + 'ml';

// ===== Dasbor admin =====

// Ringkas angka rupiah: 1250000 -> "1,3jt", 45000 -> "45rb"
const short = v => v >= 1e6 ? (v / 1e6).toFixed(1).replace('.', ',').replace(',0', '') + 'jt' : v >= 1e3 ? Math.round(v / 1e3) + 'rb' : String(Math.round(v));

// Garis kecil (sparkline) untuk kartu ringkasan
const spark = (vals, color) => {
    const w = 110;
    const h = 34;
    const mx = Math.max(1, ...vals);
    const d = vals.map((v, i) => (i ? 'L' : 'M') + (i * w / Math.max(1, vals.length - 1)).toFixed(1) + ' ' + (h - 3 - v / mx * (h - 8)).toFixed(1)).join(' ');
    return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d} L${w} ${h} L0 ${h}Z" fill="${color}" opacity=".16"/><path d="${d}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
};

// Gambar kecil produk (foto atau ilustrasi botol)
const thumb = id => `<span class="th">${prod(id) ? art(prod(id)) : ic('flask')}</span>`;

// Grafik area omzet: sumbu Y "bulat", garis bantu, dan tooltip di setiap titik
const areaChart = days => {
    const W = 640;
    const H = 230;
    const L = 46;
    const R = 14;
    const T = 12;
    const B = 28;
    const raw = Math.max(1, ...days.map(d => d.v));
    const mag = 10 ** Math.floor(Math.log10(raw));
    const mx = Math.ceil(raw / mag) * mag;
    const X = i => L + i * (W - L - R) / Math.max(1, days.length - 1);
    const Y = v => T + (1 - v / mx) * (H - T - B);
    const line = days.map((d, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(d.v).toFixed(1)).join(' ');
    const grid = [0, .25, .5, .75, 1].map(f => `<line x1="${L}" x2="${W - R}" y1="${Y(mx * f)}" y2="${Y(mx * f)}" stroke="var(--line)" stroke-dasharray="${f ? '4 4' : '0'}"/><text x="${L - 8}" y="${Y(mx * f) + 4}" text-anchor="end" font-size="11" fill="var(--mut)">${short(mx * f)}</text>`).join('');
    const step = Math.ceil(days.length / 7);
    const xl = days.map((d, i) => i % step === 0 || i === days.length - 1 ? `<text x="${X(i)}" y="${H - 8}" text-anchor="middle" font-size="11" fill="var(--mut)">${d.l}</text>` : '').join('');
    const dots = days.map((d, i) => `<circle class="pt ${days.length > 14 ? 's' : ''}" cx="${X(i).toFixed(1)}" cy="${Y(d.v).toFixed(1)}" r="${days.length > 14 ? 6 : 4.5}"><title>${d.t}: ${rp(d.v)}</title></circle>`).join('');
    return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Grafik omzet" style="width:100%;height:auto"><defs><linearGradient id="ga2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--pri)" stop-opacity=".35"/><stop offset="1" stop-color="var(--pri)" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${line} L${X(days.length - 1)} ${Y(0)} L${X(0)} ${Y(0)}Z" fill="url(#ga2)"/><path d="${line}" fill="none" stroke="var(--pri)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}${xl}</svg>`;
};

// Daftar batang horizontal sederhana
const bars = (rows, colors) => {
    const m = Math.max(1, ...rows.map(r => r[1]));
    return rows.length ? rows.map((r, i) => `<div class="bi"><span>${esc(r[0])}</span><b>${r[2]}</b><div class="bar"><i style="width:${Math.max(3, Math.round(r[1] / m * 100))}%;background:${colors[i % colors.length]}"></i></div></div>`).join('') : '<p class="mut">Belum ada data penjualan.</p>';
};

// Simpan target omzet bulanan (per browser admin)
function setTarget() {
    try {
        localStorage.setItem('aromacraft_target', String(Math.max(0, +val('tgt') || 0)));
    }
    catch (e) {
    }
    toast('Target disimpan');
    route();
}

V.admin = () => {
    const now = new Date();
    const d0 = new Date().setHours(0, 0, 0, 0);
    const m0 = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
    const pm0 = new Date(now.getFullYear(), now.getMonth() - 1, 1).getTime();
    const P = paid();
    const sum = a => a.reduce((x, o) => x + o.total, 0);
    const inR = (a, b) => P.filter(o => o.paidAt >= a && o.paidAt < b);
    const dl = (a, b) => b ? Math.round((a - b) / b * 100) : (a ? 100 : 0);
    const tag = (v, t) => `<em class="dl ${v >= 0 ? 'ok' : 'no'}">${v >= 0 ? '+' : '−'}${Math.abs(v)}% ${t}</em>`;
    const un = id => DB.users.find(u => u.id === id)?.name || '-';
    const daily = n => [...Array(n)].map((_, i) => {
        const a = d0 - (n - 1 - i) * DAY;
        const dt = new Date(a);
        return {
            l: n <= 7 ? dt.toLocaleDateString('id-ID', { weekday: 'short' }) : dt.getDate() + '/' + (dt.getMonth() + 1),
            t: dt.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }),
            v: sum(inR(a, a + DAY))
        };
    });

    // Ringkasan angka utama
    const today = sum(inR(d0, d0 + DAY));
    const yest = sum(inR(d0 - DAY, d0));
    const mon = sum(inR(m0, Infinity));
    const pmon = sum(inR(pm0, m0));
    const todo = DB.orders.filter(o => o.status === 'Menunggu Verifikasi').length;
    const proc = DB.orders.filter(o => ['Diproses', 'Dikemas'].includes(o.status)).length;
    const low = [];
    DB.P.filter(p => p.active).forEach(p => SZ.forEach(s => {
        if (p.stock[s] <= 5)
            low.push({ p, s, n: p.stock[s] });
    }));
    low.sort((a, b) => a.n - b.n);
    const aov = P.length ? Math.round(sum(P) / P.length) : 0;
    const custs = DB.users.filter(u => u.role === 'user');
    const botol = P.reduce((a, o) => a + o.items.reduce((x, i) => x + i.qty, 0), 0);

    // Grafik omzet (7 / 30 / 90 hari)
    const rng = S.rng || 7;
    const days = daily(rng);
    const rTot = days.reduce((a, d) => a + d.v, 0);
    const best = days.reduce((a, d) => d.v > a.v ? d : a, days[0]);

    // Status pesanan (donat)
    const G = [
        ['Menunggu', ['Menunggu Pembayaran', 'Menunggu Verifikasi'], '#c9a24b'],
        ['Diproses', ['Diproses', 'Dikemas'], '#5f7f8a'],
        ['Dikirim', ['Dikirim'], '#8a6a4a'],
        ['Selesai', ['Selesai'], '#4f6b4a'],
        ['Batal', ['Ditolak', 'Dibatalkan', 'Kedaluwarsa'], '#b0432f']
    ].map(g => ({ n: g[0], c: g[2], v: DB.orders.filter(o => g[1].includes(o.status)).length }));
    const tot = G.reduce((a, g) => a + g.v, 0) || 1;
    let acc = 0;
    const cg = G.map(g => {
        const a = acc / tot * 100;
        acc += g.v;
        return g.c + ' ' + a + '% ' + acc / tot * 100 + '%';
    }).join(',');

    // Penjualan per produk, kategori, dan ukuran
    const byP = {};
    const byF = {};
    const byS = {};
    P.forEach(o => o.items.forEach(i => {
        const r = i.price * i.qty;
        const k = i.pid + '|' + i.name;
        byP[k] = byP[k] || { pid: i.pid, name: i.name, q: 0, r: 0 };
        byP[k].q += i.qty;
        byP[k].r += r;
        const f = prod(i.pid)?.fam || 'Custom Blend';
        byF[f] = (byF[f] || 0) + r;
        byS[i.size] = (byS[i.size] || 0) + i.qty;
    }));
    const top = Object.values(byP).sort((a, b) => b.q - a.q || b.r - a.r).slice(0, 5);
    const topM = top[0] ? top[0].q : 1;
    const COL = ['#4f6b4a', '#c9a24b', '#4f6b4a', '#5f7f8a', '#b0432f'];
    const sal = now.getHours() < 11 ? 'Selamat pagi' : now.getHours() < 15 ? 'Selamat siang' : now.getHours() < 19 ? 'Selamat sore' : 'Selamat malam';

    // Fitur tambahan: target bulanan, antrean tindakan, pola mingguan, aktivitas
    let tgt = 5000000;
    try {
        tgt = +localStorage.getItem('aromacraft_target') || tgt;
    }
    catch (e) {
    }
    const pct = Math.min(100, Math.round(mon / tgt * 100));
    const queue = DB.orders.filter(o => ['Menunggu Verifikasi', 'Diproses', 'Dikemas'].includes(o.status)).slice(0, 5);
    const NEXT = { 'Menunggu Verifikasi': 'Verifikasi', 'Diproses': 'Kemas', 'Dikemas': 'Kirim' };
    const wk = [0, 0, 0, 0, 0, 0, 0];
    P.forEach(o => wk[(new Date(o.paidAt).getDay() + 6) % 7] += o.total);
    const wkMax = Math.max(1, ...wk);
    const WD = ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];
    const ago = t => {
        const m = Math.max(1, Math.round((Date.now() - t) / 6e4));
        return m < 60 ? m + ' menit lalu' : m < 1440 ? Math.round(m / 60) + ' jam lalu' : Math.round(m / 1440) + ' hari lalu';
    };
    const feed = [
        ...DB.orders.map(o => ({ t: o.created, i: 'box', x: `Pesanan ${rp(o.total)} dari ${esc(un(o.uid))}` })),
        ...(DB.hist || []).map(h => ({ t: h.t, i: 'flask', x: `Stok ${esc(prod(h.pid)?.name || h.pid)} ${h.size} ml ${h.d > 0 ? '+' : ''}${h.d}` }))
    ].sort((a, b) => b.t - a.t).slice(0, 7);

    return AW('admin', `<div class="dh">${WALL}<div><small>${now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</small>
<h2>${sal}, ${esc(me().name.split(' ')[0])}</h2>
<p>${todo ? `Ada <b>${todo} pembayaran</b> menunggu verifikasi.` : 'Tidak ada pembayaran yang menunggu verifikasi.'} ${proc ? proc + ' pesanan siap diproses.' : ''}</p>
<div class="chips"><span>Hari ini <b>${rp(today)}</b></span><span>${DB.orders.length} total pesanan</span><span>${DB.P.filter(p => p.active).length} parfum aktif</span></div></div>
<div class="row"><a class="btn a" href="#atransaksi">Proses pesanan</a><a class="btn" style="background:#ffffff26" href="#astok">Cek stok</a><a class="btn" style="background:#ffffff26" href="#aproduk">Kelola produk</a></div></div>

<div class="kpi">
<div class="card k" style="--c:#4f6b4a"><span class="ic" style="--c:#4f6b4a">${ic('cash')}</span><span>Penjualan hari ini</span><b>${rp(today)}</b>${tag(dl(today, yest), 'vs kemarin')}${spark(daily(7).map(d => d.v), '#4f6b4a')}</div>
<div class="card k" style="--c:#5f7f8a"><span class="ic" style="--c:#5f7f8a">${ic('trend')}</span><span>Penjualan bulan ini</span><b>${rp(mon)}</b>${tag(dl(mon, pmon), 'vs bulan lalu')}${spark(daily(30).map(d => d.v), '#5f7f8a')}</div>
<div class="card k" style="--c:#c9a24b"><span class="ic" style="--c:#c9a24b">${ic('box')}</span><span>Perlu ditangani</span><b>${todo + proc}</b><em class="mut">${todo} verifikasi · ${proc} diproses</em></div>
<div class="card k" style="--c:#b0432f"><span class="ic" style="--c:#b0432f">${ic('alert')}</span><span>Stok menipis</span><b>${low.length}</b><em class="mut">varian ≤ 5 botol</em></div>
</div>

<div class="mini">
<div class="card"><span class="mut">Rata-rata pesanan</span><b>${rp(aov)}</b></div>
<div class="card"><span class="mut">Pelanggan</span><b>${custs.length}</b></div>
<div class="card"><span class="mut">Pesanan terbayar</span><b>${P.length}</b></div>
<div class="card"><span class="mut">Botol terjual</span><b>${botol}</b></div>
</div>

<div class="dg">
<div class="card"><div class="row" style="justify-content:space-between"><h3>Omzet ${rng} hari terakhir</h3>
<div class="seg">${[7, 30, 90].map(n => `<button type="button" class="${rng === n ? 'on' : ''}" onclick="S.rng=${n};route()">${n} hari</button>`).join('')}</div></div>
<div class="sumrow"><span>Total <b>${rp(rTot)}</b></span><span>Rata-rata/hari <b>${rp(Math.round(rTot / rng))}</b></span><span>Hari terbaik <b>${rTot ? best.t : '-'}</b></span></div>
${areaChart(days)}</div>
<div class="card"><h3>Status pesanan</h3><div class="row" style="flex-wrap:nowrap">
<div class="donut" style="background:conic-gradient(${cg})" role="img" aria-label="Diagram status pesanan"><span><b>${DB.orders.length}</b><small>pesanan</small></span></div>
<div class="lg">${G.map(g => `<div><i style="background:${g.c}"></i>${g.n}<b>${g.v}</b></div>`).join('')}</div></div></div>
</div>

<div class="dg2">
<div class="card"><h3>Parfum terlaris</h3>${top.length ? top.map((t, i) => `<div class="lrow">${thumb(t.pid)}<div class="grow"><b>${i + 1}. ${esc(t.name)}</b><div class="bar"><i style="width:${Math.round(t.q / topM * 100)}%"></i></div></div><div class="rt"><b>${t.q} botol</b><small class="mut">${rp(t.r)}</small></div></div>`).join('') : '<p class="mut">Belum ada penjualan.</p>'}</div>
<div class="card"><div class="row" style="justify-content:space-between"><h3>Stok menipis</h3><a class="btn g s" href="#astok">Kelola stok</a></div>${low.length ? low.slice(0, 6).map(l => `<div class="lrow">${thumb(l.p.id)}<div class="grow"><b>${esc(l.p.name)}</b><small class="mut">Ukuran ${l.s} ml</small></div><span class="pill ${l.n <= 2 ? 'no' : 'warn'}">${l.n === 0 ? 'Habis' : 'Sisa ' + l.n}</span></div>`).join('') : '<p class="mut">Semua stok aman.</p>'}</div>
</div>

<div class="dg2">
<div class="card"><h3>Omzet per kategori aroma</h3>${bars(Object.entries(byF).sort((a, b) => b[1] - a[1]).map(([f, v]) => [f, v, rp(v)]), COL)}</div>
<div class="card"><h3>Ukuran favorit</h3>${bars(SZ.map(s => [s + ' ml', byS[s] || 0, (byS[s] || 0) + ' botol']), COL.slice(1))}</div>
</div>

<div class="dg2">
<div class="card"><div class="row" style="justify-content:space-between"><h3>Perlu tindakan</h3><a class="btn g s" href="#atransaksi">Semua pesanan</a></div>${queue.length ? queue.map(o => `<div class="lrow">${thumb(o.items[0].pid)}<div class="grow"><b>${esc(un(o.uid))}</b><small class="mut">${esc(o.items.map(i => i.name).join(', '))} · ${rp(o.total)}</small></div><a class="btn s" href="#atransaksi">${NEXT[o.status]}</a></div>`).join('') : '<p class="mut">Tidak ada pesanan yang menunggu.</p>'}</div>
<div class="card"><h3>Target omzet bulan ini</h3><div class="goal"><div class="ring" style="--p:${pct}"><b>${pct}%</b></div><div><span class="mut">Tercapai</span><div class="big">${rp(mon)}</div><span class="mut">dari target ${rp(tgt)}</span><div class="row" style="margin-top:10px"><input id="tgt" type="number" min="0" step="100000" value="${tgt}" style="width:150px" aria-label="Target omzet"><button class="btn g s" type="button" onclick="setTarget()">Simpan</button></div></div></div></div>
</div>
<div class="dg2">
<div class="card"><h3>Pola penjualan per hari</h3><div class="wk">${wk.map((v, i) => `<div><i style="height:${Math.max(3, Math.round(v / wkMax * 100))}%" title="${WD[i]}: ${rp(v)}"></i><span>${WD[i]}</span></div>`).join('')}</div></div>
<div class="card"><h3>Aktivitas terbaru</h3>${feed.length ? feed.map(f => `<div class="lrow"><span class="fi">${ic(f.i, 16)}</span><div class="grow">${f.x}<small class="mut">${ago(f.t)}</small></div></div>`).join('') : '<p class="mut">Belum ada aktivitas.</p>'}</div>
</div>
<div class="card" style="margin-top:14px"><div class="row" style="justify-content:space-between"><h3>Stok per produk</h3><a class="btn g s" href="#astok">Kelola stok</a></div><div class="stk">${DB.P.filter(p => p.active).map(p => `<div class="sk">${thumb(p.id)}<div class="grow"><b>${esc(p.name)}</b>${SZ.map(z => `<div class="sb"><span>${z} ml</span><div class="bar"><i style="width:${Math.min(100, p.stock[z] / 20 * 100)}%;background:${p.stock[z] <= 2 ? '#b0432f' : p.stock[z] <= 5 ? '#c9a24b' : '#4f6b4a'}"></i></div><em>${p.stock[z]}</em></div>`).join('')}</div></div>`).join('')}</div></div>
<div class="card tw" style="margin-top:14px"><div class="row" style="justify-content:space-between"><h3>Pesanan terbaru</h3><a class="btn g s" href="#atransaksi">Lihat semua</a></div>
<table><tr><th>Pelanggan</th><th>Item</th><th>Total</th><th>Status</th></tr>${DB.orders.slice(0, 6).map(o => `<tr><td>${esc(un(o.uid))}<br><small class="mut">${fmt(o.created)}</small></td><td>${o.items.map(i => esc(i.name) + ' ' + i.size + 'ml ×' + i.qty).join(', ')}</td><td><b>${rp(o.total)}</b></td><td>${st(o.status)}</td></tr>`).join('') || '<tr><td colspan="4" class="mut">Belum ada pesanan.</td></tr>'}</table></div>`);
};

V.aproduk = () => {
    fotoBaru = undefined;
    const e = S.E;
    const p = e && e !== 'new' ? prod(e) : {
        name: '',
        fam: DB.fams[0],
        gen: 'Unisex',
        conc: 'EDP',
        t: '',
        m: '',
        b: '',
        desc: '',
        price: {
            30: '',
            50: '',
            100: ''
        }
    };
    const sel = (id, a, v) => `<select id="${id}">${a.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('')}</select>`;
    return AW('aproduk', `${e ? `<div class="card" style="margin-bottom:14px"><h3>${e === 'new' ? 'Tambah parfum' : 'Ubah parfum'}</h3><div class="cols"><div><label for="an">Nama</label><input id="an" value="${esc(p.name)}"><label for="af">Aroma family</label>${sel('af', DB.fams, p.fam)}<label for="ag">Gender</label>${sel('ag', ['Pria', 'Wanita', 'Unisex'], p.gen)}<label for="ac">Konsentrasi</label>${sel('ac', ['EDT', 'EDP', 'Parfum'], p.conc)}</div><div><label for="at1">Top notes</label><input id="at1" value="${esc(p.t)}"><label for="am">Middle notes</label><input id="am" value="${esc(p.m)}"><label for="ab">Base notes</label><input id="ab" value="${esc(p.b)}"><div class="row">${SZ.map(s => `<div style="flex:1"><label for="ap${s}">Harga ${s}ml</label><input id="ap${s}" type="number" value="${p.price[s]}"></div>`).join('')}</div></div></div><label for="ad">Deskripsi</label><textarea id="ad" rows="2">${esc(p.desc)}</textarea>
<label for="aimg">Foto produk (opsional)</label>
<div class="row"><input type="file" id="aimg" accept="image/*" onchange="pilihFoto(this)" style="max-width:260px"><button class="btn g s" type="button" onclick="hapusFoto()">Hapus foto</button></div>
<div id="aprev" style="margin-top:8px">${fotoOf(p) ? `<img class="art-img" src="${esc(fotoOf(p))}" alt="" style="width:90px;height:90px;border-radius:10px">` : ''}</div>
<div class="err" id="er">
</div>
<div class="row"><button class="btn" onclick="simpanProduk()">Simpan</button><button class="btn g" onclick="S.E=null;route()">Batal</button>
</div>
</div>` : `<button class="btn" onclick="S.E='new';route()" style="margin-bottom:14px">Tambah parfum</button>`}
 
<div class="card tw">
<table>
<tr><th>Parfum</th><th>Kategori</th><th>Harga 30/50/100</th><th>Status</th><th></th></tr>${DB.P.map(p => `<tr><td>${esc(p.name)}<br><small class="mut">${esc(p.conc)} · ${esc(p.gen)}</small></td><td>${esc(p.fam)}</td><td>${SZ.map(s => rp(p.price[s])).join('<br>')}</td><td>${p.active ? '<em class="ok">Aktif</em>' : '<em class="no">Nonaktif</em>'}</td><td class="row"><button class="btn g s" onclick="S.E='${p.id}';route()">Ubah</button><button class="btn g s" onclick="togProduk('${p.id}')">${p.active ? 'Nonaktifkan' : 'Aktifkan'}</button><button class="btn d s" onclick="hapusProduk('${p.id}')">Hapus</button></td></tr>`).join('')}</table></div>
 <h2>Kategori aroma</h2><div class="card"><div style="margin-bottom:12px">${DB.fams.map(f => `<span class="chip">${esc(f)} <a href="#aproduk" onclick="hapusFam('${esc(f)}')" aria-label="Hapus ${esc(f)}">×</a></span>`).join('')}</div>
<div class="row"><input id="fn" placeholder="Kategori baru" style="max-width:240px"><button class="btn" onclick="tambahFam()">Tambah kategori</button>
</div>
</div>`);
};

V.astok = () => AW('astok', `<div class="card tw"><table><tr><th>Parfum</th>${SZ.map(s => `<th>${s} ml</th>`).join('')}</tr>${DB.P.map(p => `<tr><td>${esc(p.name)}</td>${SZ.map(s => `<td><b class="${p.stock[s] <= 5 ? 'no' : 'ok'}">${p.stock[s]}</b><div class="row" style="margin-top:4px;flex-wrap:nowrap"><input id="s${p.id}${s}" type="number" min="1" style="width:70px;padding:4px 8px" aria-label="Tambah stok ${esc(p.name)} ${s}ml"><button class="btn g s" onclick="tambahStok('${p.id}',${s})">+</button></div></td>`).join('')}</tr>`).join('')}</table>
</div>
<h2>Histori stok</h2>
<div class="card tw">
<table>
<tr><th>Waktu</th><th>Item</th><th>Perubahan</th><th>Keterangan</th></tr>${DB.hist.slice(0, 20).map(h => `<tr><td>${fmt(h.t)}</td><td>${esc(pn(h.pid, h.size))}</td><td><b class="${h.d < 0 ? 'no' : 'ok'}">${h.d > 0 ? '+' : ''}${h.d}</b></td><td>${esc(h.n)}</td></tr>`).join('') || '<tr><td colspan="4">Belum ada perubahan stok.</td></tr>'}</table></div>`);

V.atransaksi = () => {
    const L = DB.orders.filter(o => !S.st || o.status === S.st);
    const un = id => DB.users.find(u => u.id === id)?.name || '-';
    return AW('atransaksi', `<select style="max-width:240px;margin-bottom:14px" onchange="S.st=this.value;route()" aria-label="Filter status">
<option value="">Semua status</option>${['Menunggu Verifikasi', 'Diproses', 'Dikemas', 'Dikirim', 'Selesai', 'Menunggu Pembayaran', 'Ditolak', 'Dibatalkan', 'Kedaluwarsa'].map(s => `<option ${S.st === s ? 'selected' : ''}>${s}</option>`).join('')}</select>
<div class="card tw">
<table>
<tr><th>Pesanan</th><th>Bayar</th><th>Status</th><th>Tindakan</th></tr>${L.map(o => `<tr><td>${o.items.map(i => esc(i.name) + ' ' + i.size + 'ml ×' + i.qty).join('<br>')}<br><small class="mut">${esc(un(o.uid))} · ${rp(o.total)} · ${esc(o.courier)}<br>${esc(o.addr)}</small></td><td>${o.method ? esc(o.method) + '<br><small class="mut">' + esc(o.proof) + '</small>' : '-'}</td><td>${st(o.status)}${o.resi ? `<br><small class="mut">Resi ${esc(o.resi)}</small>` : ''}${o.note ? `<br><small class="mut">${esc(o.note)}</small>` : ''}</td><td>${o.status === 'Menunggu Verifikasi' ? `<div class="row"><button class="btn s" onclick="terima('${o.id}')">Terima</button><input id="r${o.id}" placeholder="Alasan tolak" style="width:130px"><button class="btn d s" onclick="tolak('${o.id}')">Tolak</button></div>` : o.status === 'Diproses' ? `<button class="btn s" onclick="kemas('${o.id}')">Tandai dikemas</button>` : o.status === 'Dikemas' ? `<div class="row"><input id="k${o.id}" placeholder="Nomor resi" style="width:150px"><button class="btn s" onclick="kirim('${o.id}')">Kirim</button></div>` : '-'}</td></tr>`).join('') || '<tr><td colspan="4">Belum ada transaksi.</td></tr>'}</table></div>`);
};

V.apengguna = () => AW('apengguna', `<div class="card tw">
<table>
<tr><th>Pelanggan</th><th>Kontak</th><th>Alamat utama</th><th>Pesanan</th><th>Status</th><th></th></tr>${DB.users.filter(u => u.role !== 'admin').map(u => `<tr><td>${esc(u.name)}</td><td>${esc(u.email)}<br><small class="mut">${esc(u.phone)}</small></td><td><small>${esc(u.addrs.find(a => a.id === u.main)?.text || '-')}</small></td><td>${DB.orders.filter(o => o.uid === u.id).length}</td><td>${u.active ? '<em class="ok">Aktif</em>' : '<em class="no">Nonaktif</em>'}</td><td><button class="btn g s" onclick="togUser('${u.id}')">${u.active ? 'Nonaktifkan' : 'Aktifkan'}</button></td></tr>`).join('')}</table></div>`);

V.alaporan = () => {
    const d = t => new Date(t).toISOString().slice(0, 10);
    S.from = S.from || d(Date.now() - 30 * DAY);
    S.to = S.to || d(Date.now());
    const a = new Date(S.from).setHours(0, 0, 0, 0);
    const b = new Date(S.to).setHours(23, 59, 59, 999);
    const L = paid().filter(o => o.paidAt >= a && o.paidAt <= b);
    const g = {};
    const by = {};
    L.forEach(o => {
        const k = d(o.paidAt).slice(0, S.grp === 'm' ? 7 : 10);
        g[k] = g[k] || {
            n: 0,
            t: 0
        };
        g[k].n++;
        g[k].t += o.total;
        o.items.forEach(i => {
            by[i.name] = (by[i.name] || 0) + i.qty;
        });
    });
    const top = Object.entries(by).sort((x, y) => y[1] - x[1]);
    const ks = Object.keys(g).sort();
    S.csv = 'Periode,Pesanan,Omzet\n' + ks.map(k => k + ',' + g[k].n + ',' + g[k].t).join('\n');
    return AW('alaporan', `<div class="row" style="margin-bottom:14px">
<label style="margin:0">Dari <input type="date" id="df" value="${S.from}"></label><label style="margin:0">Sampai <input type="date" id="dt" value="${S.to}"></label><label style="margin:0">Per <select id="gp"><option value="d" ${S.grp === 'd' ? 'selected' : ''}>Hari</option><option value="m" ${S.grp === 'm' ? 'selected' : ''}>Bulan</option>
</select></label><button class="btn" onclick="S.from=val('df');S.to=val('dt');S.grp=$('gp').value;route()">Terapkan</button><button class="btn g" onclick="salinCsv()">Salin CSV</button><button class="btn g" onclick="window.print()">Cetak</button>
</div>
 
<div class="stat">
<div class="card"><b>${rp(L.reduce((x, o) => x + o.total, 0))}</b><span>Total omzet</span></div><div class="card"><b>${L.length}</b><span>Pesanan berbayar</span></div><div class="card"><b style="font-size:22px">${esc(top[0] ? top[0][0] : '-')}</b><span>Parfum terlaris</span></div></div>
 <h2>Omzet per ${S.grp === 'm' ? 'bulan' : 'hari'}</h2><div class="card tw"><table><tr><th>Periode</th><th>Pesanan</th><th>Omzet</th></tr>${ks.map(k => `<tr><td>${k}</td><td>${g[k].n}</td><td>${rp(g[k].t)}</td></tr>`).join('') || '<tr><td colspan="3">Tidak ada penjualan pada periode ini.</td></tr>'}</table>
</div>
 
<h2>Parfum terlaris</h2>
<div class="card tw">
<table>
<tr><th>Parfum</th><th>Terjual</th></tr>${top.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v}</td></tr>`).join('') || '<tr><td colspan="2">Kosong.</td></tr>'}</table></div>`);
};
window.salinCsv = () => {
    const f = () => {
        const t = document.createElement('textarea');
        t.value = S.csv;
        document.body.appendChild(t);
        t.select();
        try {
            document.execCommand('copy');
            toast('CSV disalin');
        }
        catch (e) {
            toast('Gagal menyalin');
        }
        t.remove();
    };
    try {
        navigator.clipboard.writeText(S.csv).then(() => toast('CSV disalin'), f);
    }
    catch (e) {
        f();
    }
};
const CT = [['akun', 'Ringkasan', ic('home')], ['riwayat', 'Pesanan saya', ic('box')], ['keranjang', 'Keranjang', ic('cart')], ['profil', 'Profil &amp; alamat', ic('user')]];

// Kerangka halaman akun pelanggan: profil, menu berikon + lencana, tombol belanja
const CW = (k, h) => {
    const u = me();
    const mine = DB.orders.filter(o => o.uid === u.id);
    const cnt = {
        riwayat: mine.filter(o => ['Menunggu Pembayaran', 'Menunggu Verifikasi', 'Diproses', 'Dikemas', 'Dikirim'].includes(o.status)).length,
        keranjang: u.cart.length
    };
    return `<div class="shell"><nav class="side usr" aria-label="Menu akun">
<div class="who"><span class="av">${initial(u.name)}</span><div><b>${esc(u.name)}</b><small>${esc(u.email)}</small></div></div>
<div class="ttl">Akun saya</div>
${CT.map(a => `<a href="#${a[0]}" class="${a[0] === k ? 'on' : ''}"><span class="mi">${a[2]}</span><span class="mt">${a[1]}</span>${badge(cnt[a[0]])}</a>`).join('')}
<a class="btn a shop" href="#katalog">${ic('bag')} Belanja lagi</a>
</nav><section>${h}</section></div>`;
};

V.akun = () => {
    const u = me();
    const mine = DB.orders.filter(o => o.uid === u.id);
    const act = mine.filter(o => ['Menunggu Verifikasi', 'Diproses', 'Dikemas', 'Dikirim'].includes(o.status));
    const unp = mine.filter(o => o.status === 'Menunggu Pembayaran');
    const spent = mine.filter(o => PAIDS.includes(o.status)).reduce((a, o) => a + o.total, 0);
    const last = mine[0];
    const buy = new Set(mine.flatMap(o => o.items.map(i => i.pid)));
    const lp = last && prod(last.items[0].pid);
    const rec = DB.P.filter(p => p.active && totStock(p) && !buy.has(p.id) && (!lp || p.fam === lp.fam || p.gen === lp.gen)).slice(0, 3);
    const steps = ['Menunggu Verifikasi', 'Diproses', 'Dikemas', 'Dikirim', 'Selesai'];
    const fav = (u.fav || []).map(prod).filter(Boolean);
    const pts = Math.floor(spent / 10000);
    const LV = [['Perunggu', 0], ['Perak', 150], ['Emas', 400]];
    const li = LV.reduce((a, l, i) => pts >= l[1] ? i : a, 0);
    const nx = LV[li + 1];
    const fc = {};
    mine.filter(o => PAIDS.includes(o.status)).forEach(o => o.items.forEach(i => {
        const f = prod(i.pid)?.fam;
        if (f)
            fc[f] = (fc[f] || 0) + i.qty;
    }));
    const topFam = Object.entries(fc).sort((a, b) => b[1] - a[1])[0];
    const bought = [...buy].map(prod).filter(Boolean).slice(0, 4);
    return CW('akun', `<div class="dh">${WALL}<div><small>Dasbor pelanggan</small><h2>Halo, ${esc(u.name.split(' ')[0])}</h2><p>${unp.length ? `Ada <b>${unp.length} pesanan</b> yang belum dibayar.` : act.length ? `${act.length} pesanan sedang dalam proses.` : 'Belum ada pesanan aktif. Yuk temukan aroma barumu.'}</p>
</div>
<div class="row"><a class="btn a" href="#katalog">Belanja</a><a class="btn" style="background:#ffffff26" href="#kuis">Fragrance Quiz</a>
</div>
</div>
 ${unp.map(o => `<div class="card row" style="border-color:var(--acc);margin-bottom:12px;justify-content:space-between"><span style="flex:1">Bayar ${rp(o.total)} sebelum ${fmt(o.exp)}</span><a class="btn s" href="#bayar${o.id}">Bayar sekarang</a></div>`).join('')}
 
<div class="kpi">
<div class="card k"><span class="ic" style="--c:#5f7f8a">${ic('box')}</span><span>Pesanan aktif</span><b>${act.length}</b>
</div>
<div class="card k"><span class="ic" style="--c:#8a6a4a">${ic('receipt')}</span><span>Total pesanan</span><b>${mine.length}</b>
</div>
<div class="card k"><span class="ic" style="--c:#4f6b4a">${ic('cash')}</span><span>Total belanja</span><b>${rp(spent)}</b>
</div>
<div class="card k"><span class="ic" style="--c:#c9a24b">${ic('cart')}</span><span>Di keranjang</span><b>${u.cart.length}</b>
</div>
</div>
 
<div class="card">
<div class="row" style="justify-content:space-between">
<h3>Pesanan terakhir</h3>${last ? `<a class="btn g s" href="#transaksi${last.id}">Detail</a>` : ''}</div>${last ? `<p>${last.items.map(i => esc(i.name) + ' ' + i.size + 'ml ×' + i.qty).join(', ')} · <b>${rp(last.total)}</b> ${st(last.status)}</p><div class="trk">${steps.map((s, i) => {
        const c = steps.indexOf(last.status);
        return `<div class="${c >= i ? 'on' : ''}"><i></i><small>${s.replace('Menunggu ', '')}</small></div>`;
    }).join('')}</div>${last.resi ? `<p class="mut">Resi ${esc(last.courier)}: <b>${esc(last.resi)}</b></p>` : ''}` : '<p class="mut">Belum ada transaksi.</p>'}</div>
<div class="dg2">
<div class="card"><h3>Poin AromaCraft</h3><div class="row" style="align-items:baseline;gap:8px"><span class="big">${pts}</span><span class="mut">poin · level ${LV[li][0]}</span></div><div class="bar" style="margin:8px 0"><i style="width:${nx ? Math.min(100, Math.round((pts - LV[li][1]) / (nx[1] - LV[li][1]) * 100)) : 100}%"></i></div><small class="mut">${nx ? (nx[1] - pts) + ' poin lagi menuju level ' + nx[0] + '. ' : 'Level tertinggi tercapai. '}Setiap belanja Rp10.000 mendapat 1 poin.</small></div>
<div class="card"><h3>Aroma favoritmu</h3>${topFam ? `<p>Kamu paling sering membeli aroma <b>${esc(topFam[0])}</b> (${topFam[1]} botol).</p><div class="row">${bought.map(p => thumb(p.id)).join('')}</div>` : '<p class="mut">Belum ada data. Coba <a href="#kuis" style="color:var(--pri)">Fragrance Quiz</a> untuk menemukan aroma yang cocok.</p>'}</div>
</div>
<h2>Parfum favorit</h2>${fav.length ? `<div class="grid">${fav.map(card).join('')}</div>` : '<div class="card mut">Tekan ikon hati pada produk di katalog untuk menyimpannya di sini.</div>'}
 <h2>Rekomendasi untukmu</h2>${rec.length ? `<div class="grid">${rec.map(card).join('')}</div>` : '<div class="card">Jelajahi <a href="#katalog" style="color:var(--pri)">katalog</a> untuk rekomendasi.</div>'}`);
};
['riwayat', 'profil', 'keranjang'].forEach(k => {
    const f = V[k];
    V[k] = a => {
        const h = f(a);
        return me() ? CW(k, h) : h;
    };
});

// ===== Router =====

function route() {
    if (!DB)
        return;
    expire();
    const h = location.hash.slice(1) || 'beranda';
    const u = me();
    const m = h.match(/^(produk|bayar|transaksi)(.+)$/);
    const name = m ? m[1] : h;
    const id = m ? m[2] : null;
    const isA = ['admin', 'aproduk', 'astok', 'atransaksi', 'apengguna', 'alaporan'].includes(name);
    let page = V[name] ? name : 'beranda';
    if ((['akun', 'bayar', 'riwayat', 'transaksi', 'profil', 'keranjang', 'checkout'].includes(name) || isA) && !u)
        page = 'login';
    else if (isA && u.role !== 'admin') {
        page = 'beranda';
        toast('Halaman khusus admin');
    }
    else if (u && (page === 'login' || page === 'daftar'))
        page = 'beranda';
    if (name === 'akun' && u && u.role === 'admin')
        page = 'admin';
    const cn = u && u.cart ? u.cart.length : 0;
    document.body.dataset.role = u ? u.role : '';
    $('nav').innerHTML = u && u.role === 'admin' ? `<a class="brand" href="#admin">Aroma<i>Craft</i> <small class="mut" style="font:500 13px sans-serif">Admin</small></a><a class="l" href="#katalog">Lihat toko</a><span class="mut">${esc(u.name)}</span><a class="btn s" href="#beranda" onclick="keluar()">Keluar</a>` : `<a class="brand" href="#beranda">Aroma<i>Craft</i></a><a class="l ${name === 'katalog' ? 'on' : ''}" href="#katalog">Katalog</a><a class="l" href="#racik">Racik</a><a class="l" href="#kuis">Quiz</a>${u ? `<a class="l" href="#keranjang">Keranjang${cn ? ' (' + cn + ')' : ''}</a><a class="l ${['akun', 'riwayat', 'profil'].includes(name) ? 'on' : ''}" href="#akun">Dasbor</a><a class="l" href="#beranda" onclick="keluar()">Keluar</a>` : `<a class="l" href="#login">Masuk</a><a class="btn s" href="#daftar">Daftar</a>`}`;
    $('app').innerHTML = V[page](id);
    if (page === 'checkout')
        hit();
    window.scrollTo(0, 0);
}
window.addEventListener('hashchange', route);
$('app').innerHTML = '<p class="mut">Memuat data…</p>';
loadDb().then(d => {
    DB = d;
    route();
    if (!useApi && location.protocol !== 'file:')
        toast('Database tidak tersambung, memakai data contoh');
});

// ===== Wallpaper (dapat diganti) =====
// Pilihan disimpan di localStorage: { id: 'emas' } atau { img: 'data:image/jpeg;base64,...' }
const WP_KEY = 'aromacraft_wp';
const WALLPAPERS = [
    { id: 'linen', name: 'Linen', css: 'linear-gradient(135deg, #efe9de, #e2d7c5)', def: true },
    { id: 'hutan', name: 'Hutan', css: 'linear-gradient(120deg, #1e2d26, #2c3e35 60%, #52796f)' },
    { id: 'amber', name: 'Amber', css: 'linear-gradient(120deg, #4a2e18, #8c5327 60%, #b87d4b)' },
    { id: 'tanah', name: 'Tanah Liat', css: 'linear-gradient(120deg, #3d2c2e, #6b4e4e 60%, #a27b75)' },
    { id: 'sage', name: 'Sage', css: 'linear-gradient(120deg, #2b3a32, #4f6d5d 60%, #84a98c)' },
    { id: 'malam', name: 'Arang', css: 'linear-gradient(120deg, #161917, #28302c 60%, #46534d)' }
];

function loadWp() {
    try {
        return JSON.parse(localStorage.getItem(WP_KEY)) || {};
    }
    catch (e) {
        return {};
    }
}

function saveWp(w) {
    try {
        localStorage.setItem(WP_KEY, JSON.stringify(w));
        return true;
    }
    catch (e) {
        return false;
    }
}

function applyWp(w) {
    const root = document.documentElement.style;
    root.removeProperty('--wp-banner');
    root.removeProperty('--wp-img');
    delete document.body.dataset.wp;
    if (w.img) {
        document.body.dataset.wp = 'custom';
        root.setProperty('--wp-img', `url("${w.img}")`);
    }
    else {
        const p = WALLPAPERS.find(x => x.id === w.id);
        if (p && !p.def)
            {
            root.setProperty('--wp-banner', p.css);
            document.body.dataset.wp = 'dark';
        }
    }
    document.querySelectorAll('#wp-sw button').forEach(b => b.classList.toggle('on', !w.img && b.dataset.id === (w.id || 'linen')));
}

// Kecilkan gambar (default maks 1600px) agar muat di localStorage
function resizeImage(file, done, max = 1600) {
    const fr = new FileReader();
    fr.onload = () => {
        const im = new Image();
        im.onload = () => {
            const k = Math.min(1, max / Math.max(im.width, im.height));
            const cv = document.createElement('canvas');
            cv.width = Math.round(im.width * k);
            cv.height = Math.round(im.height * k);
            cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height);
            done(cv.toDataURL('image/jpeg', 0.8));
        };
        im.onerror = () => done(null);
        im.src = fr.result;
    };
    fr.readAsDataURL(file);
}

function initWallpaper() {
    const panel = $('wp-panel');
    const btn = $('wp-btn');
    const msg = $('wp-msg');
    const defaultMsg = msg.textContent;
    $('wp-sw').innerHTML = WALLPAPERS.map(p => `<button type="button" data-id="${p.id}" style="background:${p.css}" aria-label="Wallpaper ${p.name}">${p.name}</button>`).join('');
    $('wp-sw').onclick = e => {
        const b = e.target.closest('button');
        if (!b)
            return;
        const w = { id: b.dataset.id };
        applyWp(w);
        saveWp(w);
        msg.textContent = defaultMsg;
    };
    $('wp-file').onchange = e => {
        const f = e.target.files[0];
        if (!f)
            return;
        resizeImage(f, data => {
            if (!data) {
                msg.textContent = 'Gambar tidak bisa dibaca.';
                return;
            }
            applyWp({ img: data });
            msg.textContent = saveWp({ img: data }) ? 'Wallpaper diganti.' : 'Dipakai sementara (gambar terlalu besar untuk disimpan).';
        });
        e.target.value = '';
    };
    $('wp-reset').onclick = () => {
        applyWp({});
        saveWp({});
        msg.textContent = defaultMsg;
    };
    btn.onclick = () => {
        panel.hidden = !panel.hidden;
        btn.setAttribute('aria-expanded', String(!panel.hidden));
    };
    document.addEventListener('click', e => {
        if (!panel.hidden && !panel.contains(e.target) && e.target !== btn) {
            panel.hidden = true;
            btn.setAttribute('aria-expanded', 'false');
        }
    });
    applyWp(loadWp());
}

initWallpaper();

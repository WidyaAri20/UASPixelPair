/* ============================================================
    PixelPair — script.js
    JavaScript utama: Auth & Security, Cart, Katalog, Pemesanan, Riwayat
   ============================================================ */

'use strict';

/* ========================
    DATA PRODUK MASTER
   ======================== */
const PRODUK_DATA = {
    'iphone-15': {
        nama: 'iPhone 15 Pro Max 256GB', harga: 22490000, gambar: 'gambar/Iphone 15 Pro.jpeg',
        kategori: 'smartphone', brand: 'apple', sku: 'PP-IP15PM-256', rating: 5, jumlahUlasan: 312,
        badge: 'HOT', deskripsiSingkat: 'iPhone 15 Pro Max menghadirkan chip A17 Pro, kamera 48MP dengan zoom optik 5x, dan bodi titanium yang ringan namun kokoh.',
        deskripsiPanjang: 'Dirancang untuk para profesional dan pecinta teknologi, iPhone 15 Pro Max dilengkapi layar Super Retina XDR 6.7" dengan ProMotion 120Hz yang membuat setiap gerakan terasa sangat halus. Chip A17 Pro berbasis 3nm memberikan performa grafis kelas konsol, ideal untuk gaming maupun editing video 4K ProRes langsung dari genggaman. Sistem kamera Pro mencakup lensa utama 48MP, ultrawide, dan telephoto 5x optical zoom — sempurna untuk fotografi malam hari maupun potret jarak jauh. Konektor USB-C mempercepat transfer data hingga 10x lebih cepat dibanding model sebelumnya.',
        spek: { 'Layar':'6.7" Super Retina XDR, 120Hz', 'Chipset':'Apple A17 Pro', 'RAM':'8GB', 'Penyimpanan':'256GB', 'Kamera Utama':'48MP + 12MP + 12MP', 'Baterai':'4441 mAh', 'Sistem Operasi':'iOS 17', 'Material':'Titanium Grade 5' }
    },
    'rog-g14': {
        nama: 'ASUS ROG Zephyrus G14 2024', harga: 27490000, gambar: 'gambar/ASUS ROG Zephyrus G14 2024.jpg',
        kategori: 'laptop', brand: 'asus', sku: 'PP-ROGG14-24', rating: 5, jumlahUlasan: 189,
        badge: 'BARU', deskripsiSingkat: 'Laptop gaming ultra-portable dengan AMD Ryzen 9 dan RTX 4060, dibungkus desain AniMe Matrix yang khas ROG.',
        deskripsiPanjang: 'ASUS ROG Zephyrus G14 2024 membawa kekuatan gaming kelas atas ke dalam bodi setipis 16mm. Ditenagai prosesor AMD Ryzen 9 generasi terbaru berpadu GPU NVIDIA RTX 4060, laptop ini sanggup menjalankan game AAA maupun rendering berat tanpa kompromi. Layar 14" QHD+ 165Hz dengan color gamut 100% DCI-P3 memberikan visual yang tajam dan akurat, baik untuk gaming maupun pekerjaan kreatif. Sistem pendingin ROG Intelligent Cooling memastikan performa tetap stabil meski digunakan dalam sesi panjang. Desain AniMe Matrix di punggung laptop bisa dikustomisasi menampilkan animasi maupun teks pribadi.',
        spek: { 'Layar':'14" QHD+ 165Hz, 100% DCI-P3', 'Prosesor':'AMD Ryzen 9 8945HS', 'GPU':'NVIDIA RTX 4060 8GB', 'RAM':'16GB DDR5', 'Penyimpanan':'1TB NVMe SSD', 'Baterai':'73WHrs', 'Sistem Operasi':'Windows 11 Home', 'Berat':'1.7 kg' }
    },
    'sony-wh': {
        nama: 'Sony WH-1000XM5 Headphone', harga: 4290000, gambar: 'gambar/Sony-WH1000XM5-2.png',
        kategori: 'audio', brand: 'sony', sku: 'PP-SNWH1XM5', rating: 5, jumlahUlasan: 421,
        badge: 'DISKON', deskripsiSingkat: 'Headphone flagship Sony dengan noise cancelling terbaik di kelasnya dan kualitas suara Hi-Res Audio.',
        deskripsiPanjang: 'Sony WH-1000XM5 menyempurnakan teknologi peredam bising aktif (ANC) dengan delapan mikrofon dan dua prosesor khusus yang bekerja sama meredam suara sekitar secara presisi. Driver 30mm baru menghadirkan reproduksi suara yang jernih di seluruh rentang frekuensi, didukung Sony LDAC untuk streaming audio kualitas Hi-Res secara nirkabel. Desain ringan dengan bantalan telinga lembut membuatnya nyaman dipakai sepanjang hari, sementara baterai tahan hingga 30 jam dengan fitur fast-charging 3 menit untuk pemakaian 3 jam. Cocok untuk perjalanan, kerja fokus, maupun menikmati musik dengan detail maksimal.',
        spek: { 'Tipe':'Over-ear, Wireless', 'Driver':'30mm', 'Noise Cancelling':'Dual Processor ANC', 'Baterai':'Hingga 30 jam', 'Konektivitas':'Bluetooth 5.2, LDAC', 'Berat':'250g', 'Fast Charging':'3 menit = 3 jam', 'Garansi':'1 Tahun Resmi' }
    },
    'applewatch': {
        nama: 'Apple Watch Series 9 GPS 45mm', harga: 7490000, gambar: 'gambar/Apple Watch Series 9 GPS 45mm.webp',
        kategori: 'wearable', brand: 'apple', sku: 'PP-AWS9-45', rating: 4.5, jumlahUlasan: 98,
        badge: 'TERBATAS', deskripsiSingkat: 'Smartwatch terbaru Apple dengan chip S9, fitur Double Tap, dan layar yang 2x lebih terang dari seri sebelumnya.',
        deskripsiPanjang: 'Apple Watch Series 9 menghadirkan chip S9 SiP yang membuat Siri bisa diproses langsung di perangkat tanpa koneksi internet, serta gestur baru Double Tap untuk mengontrol jam tangan hanya dengan menyentuhkan jari telunjuk dan jempol. Layar Retina LTPO OLED kini bisa mencapai kecerahan 2000 nits, tetap jelas terbaca di bawah sinar matahari langsung. Fitur kesehatan lengkap meliputi pelacakan detak jantung, kadar oksigen darah, siklus menstruasi, dan deteksi jatuh otomatis. Material casing aluminium daur ulang membuatnya lebih ramah lingkungan tanpa mengurangi kekuatan.',
        spek: { 'Layar':'45mm LTPO OLED, 2000 nits', 'Chip':'Apple S9 SiP', 'Konektivitas':'GPS, Bluetooth 5.3, WiFi', 'Baterai':'Hingga 18 jam', 'Tahan Air':'50 meter (WR50)', 'Sensor':'Detak Jantung, SpO2, Kompas', 'Material':'Aluminium', 'Kompatibilitas':'iPhone XS atau lebih baru' }
    },
    'samsung-s24': {
        nama: 'Samsung Galaxy S24 Ultra', harga: 19990000, gambar: 'gambar/Samsung S24 Ultra.jpeg',
        kategori: 'smartphone', brand: 'samsung', sku: 'PP-SGS24U', rating: 5, jumlahUlasan: 276,
        badge: 'BESTSELLER', deskripsiSingkat: 'Flagship Samsung dengan S Pen terintegrasi, kamera 200MP, dan fitur AI Galaxy yang revolusioner.',
        deskripsiPanjang: 'Samsung Galaxy S24 Ultra membawa rangka titanium yang lebih kuat dan ringan, dipadu layar Dynamic AMOLED 2X 6.8" dengan kecerahan puncak 2600 nits untuk visibilitas optimal di segala kondisi cahaya. Kamera utama 200MP dengan AI ProVisual Engine menghasilkan foto detail tinggi bahkan saat zoom jauh, didukung Space Zoom hingga 100x. Fitur Galaxy AI memungkinkan terjemahan panggilan real-time, Circle to Search, dan Note Assist untuk merangkum catatan secara otomatis. S Pen terintegrasi di dalam bodi memberikan fleksibilitas menulis dan menggambar tanpa perlu aksesoris tambahan.',
        spek: { 'Layar':'6.8" Dynamic AMOLED 2X, 2600 nits', 'Chipset':'Snapdragon 8 Gen 3', 'RAM':'12GB', 'Penyimpanan':'256GB', 'Kamera Utama':'200MP + 50MP + 12MP + 10MP', 'Baterai':'5000 mAh', 'S Pen':'Terintegrasi', 'Sistem Operasi':'Android 14, One UI 6.1' }
    },
    'rog-strix': {
        nama: 'ASUS ROG Strix G513 Gaming', harga: 22990000, gambar: 'gambar/ASUS ROG Strix G513 Gaming.jpeg',
        kategori: 'gaming', brand: 'asus', sku: 'PP-ROGSTRIX513', rating: 5, jumlahUlasan: 144,
        badge: 'BARU', deskripsiSingkat: 'Laptop gaming bertenaga dengan layar refresh rate tinggi dan sistem pendingin ROG Intelligent Cooling.',
        deskripsiPanjang: 'ASUS ROG Strix G513 dirancang untuk gamer yang menginginkan performa maksimal tanpa kompromi pada portabilitas. Kombinasi prosesor AMD Ryzen kelas tinggi dengan GPU NVIDIA RTX seri terbaru memastikan frame rate tinggi dan stabil di berbagai judul game AAA maupun esport. Layar 15.6" dengan refresh rate hingga 144Hz membuat pergerakan visual terasa sangat responsif, ideal untuk game kompetitif. Keyboard RGB per-key dengan travel key yang nyaman mendukung sesi gaming maupun mengetik dalam waktu lama. Sistem pendingin dual-fan dengan teknologi Arc Flow memastikan suhu komponen tetap terkendali bahkan dalam beban kerja berat.',
        spek: { 'Layar':'15.6" FHD 144Hz', 'Prosesor':'AMD Ryzen 7 7735HS', 'GPU':'NVIDIA RTX 4050 6GB', 'RAM':'16GB DDR5', 'Penyimpanan':'512GB NVMe SSD', 'Keyboard':'RGB Per-Key Backlit', 'Sistem Operasi':'Windows 11 Home', 'Berat':'2.25 kg' }
    },
    'macbook-m2': {
        nama: 'MacBook Air M2 13" 256GB', harga: 17490000, gambar: 'gambar/Macbook Air.jpeg',
        kategori: 'laptop', brand: 'apple', sku: 'PP-MBAM2-256', rating: 5, jumlahUlasan: 534,
        badge: 'DISKON', deskripsiSingkat: 'Laptop tipis dan ringan bertenaga chip M2, baterai tahan hingga 18 jam tanpa kipas pendingin.',
        deskripsiPanjang: 'MacBook Air M2 menghadirkan performa luar biasa dalam bodi yang sangat tipis hanya 11.3mm, berkat chip Apple M2 8-core CPU dan hingga 10-core GPU yang efisien tanpa membutuhkan kipas pendingin sama sekali — sehingga benar-benar senyap saat digunakan. Layar Liquid Retina 13.6" mendukung 1 miliar warna dan kecerahan 500 nits, nyaman untuk bekerja maupun menikmati konten multimedia. Baterai mampu bertahan hingga 18 jam dalam satu kali pengisian, cocok untuk aktivitas sehari penuh tanpa perlu charger. Desain unibody aluminium daur ulang memberikan kesan premium sekaligus ringan dibawa kemana saja.',
        spek: { 'Layar':'13.6" Liquid Retina, 500 nits', 'Chip':'Apple M2 (8-core CPU, 10-core GPU)', 'RAM':'8GB Unified Memory', 'Penyimpanan':'256GB SSD', 'Baterai':'Hingga 18 jam', 'Berat':'1.24 kg', 'Port':'2x Thunderbolt/USB4, MagSafe 3', 'Sistem Operasi':'macOS Sonoma' }
    },
    'magic-mouse': {
        nama: 'Magic Mouse Apple', harga: 1290000, gambar: 'gambar/Magic Mouse Apple.jpg',
        kategori: 'aksesoris', brand: 'apple', sku: 'PP-MGCMOUSE', rating: 5, jumlahUlasan: 210,
        deskripsiSingkat: 'Mouse nirkabel Apple dengan permukaan multi-touch dan desain minimalis yang ikonik.',
        deskripsiPanjang: 'Magic Mouse menghadirkan pengalaman scrolling dan navigasi yang mulus berkat permukaan multi-touch yang mendukung gestur seperti swipe antar halaman dan zoom. Bentuknya yang rendah dan melengkung pas mengikuti lekukan tangan, membuatnya nyaman digenggam dalam waktu lama. Konektivitas Bluetooth memastikan koneksi stabil dengan Mac, iPad, maupun perangkat lain yang mendukung Bluetooth standar. Baterai internal dapat diisi ulang melalui port Lightning dan mampu bertahan hingga satu bulan penuh dengan satu kali pengisian.',
        spek: { 'Tipe':'Wireless, Multi-touch', 'Konektivitas':'Bluetooth', 'Baterai':'Rechargeable, hingga 1 bulan', 'Kompatibilitas':'macOS, iPadOS', 'Port Pengisian':'Lightning', 'Berat':'99g', 'Garansi':'1 Tahun Resmi', 'Warna':'White' }
    },
    'xiaomi-14': {
        nama: 'Xiaomi 14 Ultra 512GB', harga: 15490000, gambar: 'gambar/Xiaomi 14 Ultra 512GB.jpg',
        kategori: 'smartphone', brand: 'xiaomi', sku: 'PP-XM14U-512', rating: 4.5, jumlahUlasan: 167,
        badge: 'VALUE', deskripsiSingkat: 'Smartphone flagship dengan sistem kamera Leica quad-camera dan chip Snapdragon 8 Gen 3.',
        deskripsiPanjang: 'Xiaomi 14 Ultra hadir dengan kerja sama optik bersama Leica, menghasilkan sistem kamera quad 50MP yang mencakup lensa utama, ultrawide, telephoto, dan periscope zoom — masing-masing didesain untuk hasil foto profesional di berbagai kondisi. Chip Snapdragon 8 Gen 3 memberikan performa kelas atas untuk multitasking berat maupun gaming grafis tinggi. Layar AMOLED 6.73" dengan refresh rate 120Hz dan kecerahan hingga 3000 nits membuat tampilan tetap jernih meski di bawah terik matahari. Pengisian cepat 90W membuat baterai penuh hanya dalam waktu sekitar 30 menit.',
        spek: { 'Layar':'6.73" AMOLED 120Hz, 3000 nits', 'Chipset':'Snapdragon 8 Gen 3', 'RAM':'16GB', 'Penyimpanan':'512GB', 'Kamera Utama':'50MP Quad Leica', 'Baterai':'5300 mAh', 'Pengisian':'90W Wired, 80W Wireless', 'Sistem Operasi':'Android 14, HyperOS' }
    },
    'sony-spk': {
        nama: 'Sony SRS-XB43 Speaker', harga: 2290000, gambar: 'gambar/Sony SRS-XB43 Speaker.avif',
        kategori: 'audio', brand: 'sony', sku: 'PP-SNXB43', rating: 5, jumlahUlasan: 89,
        deskripsiSingkat: 'Speaker portabel tahan air dengan bass kuat (Extra Bass) dan lighting LED yang sinkron dengan musik.',
        deskripsiPanjang: 'Sony SRS-XB43 dirancang untuk pesta dan aktivitas outdoor dengan teknologi Extra Bass yang menghasilkan suara bass dalam dan menggelegar tanpa distorsi. Sertifikasi IP67 membuatnya tahan terhadap air dan debu, aman digunakan di kolam renang maupun pantai. Lampu LED Line Light di sekeliling speaker menyala mengikuti irama musik, menambah suasana pesta semakin hidup. Baterai tahan hingga 24 jam pemakaian terus-menerus, serta dapat dipasangkan dengan speaker Sony lain melalui fitur Party Connect untuk suara yang lebih besar.',
        spek: { 'Tipe':'Portable Wireless Speaker', 'Daya':'Extra Bass 2-way Speaker', 'Tahan Air/Debu':'IP67', 'Baterai':'Hingga 24 jam', 'Konektivitas':'Bluetooth 5.0, NFC', 'Fitur':'Party Connect, Party Light', 'Berat':'2.9 kg', 'Garansi':'1 Tahun Resmi' }
    },
    'thinkpad': {
        nama: 'Lenovo ThinkPad X1 Carbon G12', harga: 31990000, gambar: 'gambar/Lenovo ThinkPad X1 Carbon G12.jpeg',
        kategori: 'laptop', brand: 'lenovo', sku: 'PP-TPX1CG12', rating: 5, jumlahUlasan: 73,
        badge: 'BARU', deskripsiSingkat: 'Laptop bisnis premium dengan bodi carbon fiber super ringan dan keamanan kelas enterprise.',
        deskripsiPanjang: 'Lenovo ThinkPad X1 Carbon Gen 12 melanjutkan reputasi seri ThinkPad sebagai laptop bisnis paling tepercaya, dengan bodi carbon fiber yang hanya seberat 1.12 kg namun lolos uji ketahanan militer MIL-STD-810H. Prosesor Intel Core Ultra generasi terbaru memberikan efisiensi daya sekaligus performa AI on-device yang signifikan untuk produktivitas kantor. Layar 14" dengan opsi hingga 2.8K OLED menghasilkan warna akurat untuk presentasi maupun analisis data. Fitur keamanan seperti ThinkShutter (penutup kamera fisik), fingerprint reader, dan dTPM 2.0 menjadikannya pilihan utama bagi profesional yang mengutamakan privasi data.',
        spek: { 'Layar':'14" WUXGA / 2.8K OLED opsional', 'Prosesor':'Intel Core Ultra 7', 'RAM':'32GB LPDDR5x', 'Penyimpanan':'1TB NVMe SSD', 'Berat':'1.12 kg', 'Keamanan':'ThinkShutter, Fingerprint, dTPM 2.0', 'Ketahanan':'MIL-STD-810H', 'Sistem Operasi':'Windows 11 Pro' }
    },
    'airpods': {
        nama: 'AirPods Pro 2nd Generation', harga: 3990000, gambar: 'gambar/AirPods Pro 2nd Generation.jpeg',
        kategori: 'aksesoris', brand: 'apple', sku: 'PP-APP2GEN', rating: 5, jumlahUlasan: 388,
        badge: 'POPULER', deskripsiSingkat: 'Earbud premium Apple dengan Active Noise Cancellation 2x lebih baik dan Adaptive Audio.',
        deskripsiPanjang: 'AirPods Pro generasi kedua dibekali chip H2 yang meningkatkan kemampuan Active Noise Cancellation hingga dua kali lebih efektif dibanding generasi sebelumnya, sekaligus menghadirkan mode Transparency yang lebih natural. Fitur Adaptive Audio secara otomatis menyesuaikan tingkat peredam bising berdasarkan kondisi lingkungan sekitar pengguna secara real-time. Casing pengisian kini dilengkapi speaker bawaan untuk fitur Find My dan tahan debu/air dengan rating IP54, baik casing maupun earbud-nya. Kontrol sentuh pada tangkai memungkinkan pengaturan volume hanya dengan menggeser jari, menambah kemudahan penggunaan sehari-hari.',
        spek: { 'Tipe':'In-ear, True Wireless', 'Chip':'Apple H2', 'Noise Cancelling':'Active (2x lebih baik)', 'Baterai':'6 jam (ANC on), 30 jam dengan case', 'Tahan Air/Debu':'IP54', 'Konektivitas':'Bluetooth 5.3', 'Fitur':'Adaptive Audio, Find My, USB-C', 'Garansi':'1 Tahun Resmi' }
    },
};

/* =================================================
    KODE PROMO DENGAN VALIDASI MASA BERLAKU
   ================================================= */
const PROMOS = {
    PIXELNEW10:   { type: 'percent', value: 0.10, expiredAt: '2027-12-31' },
    HEMAT20:      { type: 'percent', value: 0.20, expiredAt: '2027-12-31' },
    GRATISONGKIR: { type: 'free',    value: 0,    expiredAt: '2027-12-31' },
    PIXELOLD50:   { type: 'percent', value: 0.50, expiredAt: '2025-01-01' },
    PROMO2024:    { type: 'percent', value: 0.15, expiredAt: '2024-12-31' }
};

function validatePromoCode(rawCode) {
    const kode = (rawCode || '').trim().toUpperCase();
    if (!kode) {
        return { valid: false, message: 'Masukkan kode promo terlebih dahulu' };
    }
    const promo = PROMOS[kode];
    if (!promo) {
        return { valid: false, message: '❌ Kode promo tidak valid' };
    }
    const expDate = new Date(promo.expiredAt + 'T23:59:59');
    if (new Date() > expDate) {
        return { valid: false, message: `⏰ Kode promo "${kode}" sudah kedaluwarsa (berakhir ${promo.expiredAt})` };
    }
    return { valid: true, promo, kode };
}

const fmt = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');

function showToast(msg, type = 'success', duration = 3200) {
    const existing = document.getElementById('pp-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.id = 'pp-toast';
    toast.setAttribute('role', 'status');
    toast.textContent = msg;

    const bgColor = type === 'error' ? '#EF4444' : 'var(--clr-surf)';
    const textColor = type === 'error' ? '#fff' : 'var(--txt)';
    const borderColor = type === 'error' ? '#EF4444' : 'var(--clr-cyan)';

    toast.style.cssText = `
        position:fixed; bottom:24px; left:50%; transform:translateX(-50%);
        background: ${bgColor};
        color: ${textColor};
        padding: 12px 20px; border-radius:12px;
        font-size:.85rem; font-weight:600; z-index:99999;
        border: 1px solid ${borderColor};
        box-shadow: var(--sh-md);
        animation:ppToastIn .25s ease;
        width: calc(100% - 32px);
        max-width: 420px;
        text-align: center;
        white-space: normal;
        box-sizing: border-box;
    `;

    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transition = 'opacity .3s';
        setTimeout(() => toast.remove(), 300);
    }, duration);
}

/* ========================================================
    SECURE STORAGE & INTEGRITY HELPER
   ======================================================== */
const SecureStore = {
    SECRET: 'PP#2026$Branova@IntegrityKey!',

    hash(str) {
        let h1 = 0xdeadbeef ^ str.length;
        let h2 = 0x41c6ce57 ^ str.length;
        for (let i = 0; i < str.length; i++) {
            const ch = str.charCodeAt(i);
            h1 = Math.imul(h1 ^ ch, 2654435761);
            h2 = Math.imul(h2 ^ ch, 1597334677);
        }
        h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
        h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
        return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(36);
    },

    sign(payloadStr) {
        return this.hash(this.SECRET + '::' + payloadStr + '::' + this.SECRET.split('').reverse().join(''));
    },

    pack(dataObj) {
        const json = JSON.stringify(dataObj);
        const encoded = btoa(encodeURIComponent(json));
        const sig = this.sign(encoded);
        return JSON.stringify({ v: 2, d: encoded, s: sig });
    },

    unpack(rawString) {
        if (!rawString) return null;
        try {
            const wrapper = JSON.parse(rawString);
            if (!wrapper || wrapper.v !== 2 || typeof wrapper.d !== 'string' || typeof wrapper.s !== 'string') {
                return { tampered: true };
            }
            if (this.sign(wrapper.d) !== wrapper.s) {
                return { tampered: true };
            }
            const json = decodeURIComponent(atob(wrapper.d));
            return { tampered: false, data: JSON.parse(json) };
        } catch {
            return { tampered: true };
        }
    }
};

/* ========================================================
    AUTH MODULE — Signed Token & Role Guard
   ======================================================== */
const Auth = {
    TOKEN_KEY: 'pp_session_token',
    AKUN_KEY:  'pp_accounts_store',

    checkSecurityIntegrity() {
        const tamperedKeys = ['role', 'pixelpair_role', 'pp_role', 'isAdmin', 'admin', 'pixelpair_auth'];
        for (const k of tamperedKeys) {
            const val = localStorage.getItem(k);
            if (val !== null) {
                localStorage.removeItem(k);
                if (k !== 'pixelpair_auth') {
                    this.forceRevoke('⚠️ Pelanggaran keamanan: manipulasi peran ("' + k + '") ditolak sistem!');
                    return false;
                }
            }
        }
        return true;
    },

    forceRevoke(reasonMsg) {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem('pixelpair_auth_email');
        localStorage.removeItem('pixelpair_auth_nama');
        Cart.clear();
        BuyNow.clear();
        localStorage.removeItem('pixelpair_form_pemesanan');
        if (reasonMsg) {
            alert(reasonMsg);
        }
        const page = window.location.pathname.split('/').pop() || 'index.html';
        if (page !== 'login.html') {
            window.location.replace('login.html');
        }
    },

    getSession() {
        if (!this.checkSecurityIntegrity()) return null;
        const raw = localStorage.getItem(this.TOKEN_KEY);
        if (!raw) return null;

        const unpacked = SecureStore.unpack(raw);
        if (!unpacked || unpacked.tampered) {
            this.forceRevoke('⚠️ Sesi tidak valid atau telah dimodifikasi di Local Storage. Silakan login kembali.');
            return null;
        }

        const session = unpacked.data;
        if (!session || session.role !== 'customer' || !session.email || (session.exp && Date.now() > session.exp)) {
            this.forceRevoke('⚠️ Otorisasi sesi atau peran tidak sah! Akses diblokir.');
            return null;
        }
        return session;
    },

    isLoggedIn() {
        return this.getSession() !== null;
    },

    getAkunDB() {
        const raw = localStorage.getItem(this.AKUN_KEY);
        if (!raw) return {};
        const unpacked = SecureStore.unpack(raw);
        if (!unpacked || unpacked.tampered) return {};
        return unpacked.data || {};
    },

    saveAkunDB(db) {
        localStorage.setItem(this.AKUN_KEY, SecureStore.pack(db));
    },

    isEmailRegistered(email) {
        const key = String(email || '').trim().toLowerCase();
        if (!key) return false;
        const db = this.getAkunDB();
        return Boolean(db[key]);
    },

    registerAccount({ nama, email, telepon, password }) {
        const db = this.getAkunDB();
        const key = email.trim().toLowerCase();
        db[key] = {
            nama,
            email: key,
            telepon,
            passHash: SecureStore.hash(key + '::' + password),
            role: 'customer'
        };
        this.saveAkunDB(db);
    },

    verifyCredentials(email, password) {
        const db = this.getAkunDB();
        const key = email.trim().toLowerCase();
        const user = db[key];
        if (!user) {
            return { ok: false, reason: 'not_found' };
        }
        const inputHash = SecureStore.hash(key + '::' + password);
        if (user.passHash !== inputHash) {
            return { ok: false, reason: 'wrong_password' };
        }
        return { ok: true, user };
    },

    login(email, nama) {
        const key = (email || '').trim().toLowerCase();
        const db = this.getAkunDB();
        const resolvedName = nama || (db[key] && db[key].nama) || (key ? key.split('@')[0] : 'Pelanggan');

        const payload = {
            sub: SecureStore.hash(key),
            email: key,
            nama: resolvedName,
            role: 'customer',
            iat: Date.now(),
            exp: Date.now() + 24 * 60 * 60 * 1000
        };
        localStorage.setItem(this.TOKEN_KEY, SecureStore.pack(payload));
    },

    logout() {
        localStorage.removeItem(this.TOKEN_KEY);
        localStorage.removeItem('pixelpair_auth_email');
        localStorage.removeItem('pixelpair_auth_nama');
        localStorage.removeItem('pixelpair_cart_guest');
        BuyNow.clear();
        localStorage.removeItem('pixelpair_form_pemesanan');
        sessionStorage.removeItem('pp_adding_more');
        this.updateUI();
        if (typeof Cart !== 'undefined' && Cart.updateBadge) {
            Cart.updateBadge();
        }
    },

    getEmail() {
        const s = this.getSession();
        return s ? s.email : '';
    },

    getNama() {
        const s = this.getSession();
        return s ? s.nama : 'Pengguna';
    },

    enforceProtectedRoute() {
        if (!this.isLoggedIn()) {
            const currentPage = window.location.pathname.split('/').pop() || 'index.html';
            sessionStorage.setItem('pp_redirect_after_login', currentPage);
            window.location.replace('login.html');
            return false;
        }
        return true;
    },

    requireLogin() {
        if (this.isLoggedIn()) return true;
        const currentPage = window.location.pathname.split('/').pop() || 'index.html';
        sessionStorage.setItem('pp_redirect_after_login', currentPage);
        const modal = document.getElementById('modal-login-required');
        if (modal) modal.style.display = 'flex';
        return false;
    },

    updateUI() {
        const session = this.getSession();
        const profileBtns = document.querySelectorAll('#nav-profile-btn, .profile-icon');

        if (!profileBtns.length) return;

        profileBtns.forEach((btn, idx) => {
            if (idx > 0) btn.style.display = 'none';
        });

        const profileBtn = profileBtns[0];

        if (session) {
            const firstName = String(session.nama || 'Pengguna').trim().split(/\s+/)[0];
            profileBtn.href = '#';
            profileBtn.title = `Akun: ${session.nama} (${session.email})`;
            profileBtn.style.cssText = 'display:inline-flex;align-items:center;width:auto;max-width:120px;padding:0 10px;gap:5px;font-size:.82rem;font-weight:700;border-color:var(--clr-cyan);color:var(--txt);cursor:pointer;';

            profileBtn.textContent = '';
            const iconSpan = document.createElement('span');
            iconSpan.textContent = '👤';
            const nameSpan = document.createElement('span');
            nameSpan.className = 'profile-account-name';
            nameSpan.style.cssText = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;';
            nameSpan.textContent = firstName;
            profileBtn.appendChild(iconSpan);
            profileBtn.appendChild(nameSpan);

            profileBtn.onclick = (e) => {
                e.preventDefault();
                showLogoutConfirmModal(session);
            };
        } else {
            profileBtn.href = 'login.html';
            profileBtn.title = 'Masuk / Daftar';
            profileBtn.removeAttribute('style');
            profileBtn.textContent = '👤';
            profileBtn.onclick = null;
        }
    }
};

/* ========================================================
    CART MODULE — Terpisah per Akun di LocalStorage
   ======================================================== */
const Cart = {
    getStorageKey() {
        const session = (typeof Auth !== 'undefined' && Auth.getSession) ? Auth.getSession() : null;
        if (session && session.email) {
            return 'pixelpair_cart_' + String(session.email).trim().toLowerCase();
        }
        return 'pixelpair_cart_guest';
    },

    get() {
        try {
            const raw = JSON.parse(localStorage.getItem(this.getStorageKey()));
            if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return {};
            const clean = {};
            for (const [id, qty] of Object.entries(raw)) {
                const n = parseInt(qty, 10);
                if (PRODUK_DATA[id] && !isNaN(n) && n >= 1) {
                    clean[id] = Math.min(99, n);
                }
            }
            return clean;
        } catch {
            return {};
        }
    },

    save(data) {
        localStorage.setItem(this.getStorageKey(), JSON.stringify(data));
        this.updateBadge();
    },

    add(id) {
        if (!Auth.requireLogin()) return;
        if (!PRODUK_DATA[id]) return;
        const cart = this.get();
        cart[id] = Math.min(99, (Number(cart[id]) || 0) + 1);
        this.save(cart);
        showToast('✅ ' + PRODUK_DATA[id].nama + ' ditambahkan ke keranjang!');
        updateAddingMoreBanner();
    },

    remove(id) {
        const cart = this.get();
        delete cart[id];
        this.save(cart);
    },

    updateQty(id, qty) {
        const q = parseInt(qty, 10);
        if (isNaN(q) || q < 1) return;
        const cart = this.get();
        cart[id] = Math.min(99, q);
        this.save(cart);
    },

    clear() {
        localStorage.removeItem(this.getStorageKey());
        this.updateBadge();
    },

    total() {
        const cart = this.get();
        return Object.entries(cart).reduce((s, [id, qty]) => {
            return s + (PRODUK_DATA[id] ? PRODUK_DATA[id].harga * Number(qty) : 0);
        }, 0);
    },

    count() {
        return Object.values(this.get()).reduce((s, q) => s + Number(q), 0);
    },

    updateBadge() {
        document.querySelectorAll('.cart-count').forEach(el => {
            el.textContent = this.count();
        });
    },
};

/* ======================================================
    BUY NOW MODULE — pembelian langsung satuan
   ====================================================== */
const BuyNow = {
    KEY: 'pixelpair_buynow',

    set(id, qty = 1) {
        const q = Math.max(1, Math.min(99, parseInt(qty, 10) || 1));
        sessionStorage.setItem(this.KEY, JSON.stringify({ id, qty: q }));
    },

    get() {
        try { return JSON.parse(sessionStorage.getItem(this.KEY)); }
        catch { return null; }
    },

    clear() {
        sessionStorage.removeItem(this.KEY);
    }
};

/* ======================================================
    RIWAYAT MODULE — Signed Storage
   ====================================================== */
const Riwayat = {
    KEY: 'pixelpair_riwayat_signed',

    get() {
        const raw = localStorage.getItem(this.KEY);
        if (!raw) return [];
        const unpacked = SecureStore.unpack(raw);
        if (!unpacked || unpacked.tampered) {
            showToast('⚠️ Data riwayat tidak valid atau dimodifikasi, direset demi keamanan.', 'error');
            localStorage.removeItem(this.KEY);
            return [];
        }
        return Array.isArray(unpacked.data) ? unpacked.data : [];
    },

    save(data) {
        localStorage.setItem(this.KEY, SecureStore.pack(data));
    },

    add(order) {
        const list = this.get();
        list.unshift(order);
        this.save(list);
    },

    generateId() {
        return 'PP-' + new Date().getFullYear() + '-' + String(Math.floor(Math.random() * 9000) + 1000);
    }
};

/* ========================================================
    MODALS: Login Required & Konfirmasi Logout
   ======================================================== */
function injectGlobalModals() {
    if (!document.getElementById('modal-login-required')) {
        const loginModalHTML = `
            <div id="modal-login-required" style="display:none">
                <div class="modal-box">
                    <div class="modal-icon">🔐</div>
                    <h2>Login Diperlukan</h2>
                    <p>Kamu harus login terlebih dahulu untuk menambahkan produk ke keranjang atau melakukan pembelian.</p>
                    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px">
                        <a href="login.html" class="btn btn-primary">Login Sekarang &rarr;</a>
                        <button type="button" class="btn btn-ghost" id="btn-modal-login-close">Nanti Saja</button>
                    </div>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', loginModalHTML);

        const modal = document.getElementById('modal-login-required');
        document.getElementById('btn-modal-login-close')?.addEventListener('click', () => {
            modal.style.display = 'none';
        });
        modal.addEventListener('click', e => {
            if (e.target === modal) modal.style.display = 'none';
        });
    }

    if (!document.getElementById('modal-logout-confirm')) {
        const logoutModalHTML = `
            <div id="modal-logout-confirm" style="display:none;position:fixed;inset:0;background:rgba(5,8,18,.78);backdrop-filter:blur(6px);z-index:99998;align-items:center;justify-content:center;padding:16px">
                <div class="modal-box">
                    <div class="modal-icon">👤</div>
                    <h2>Profil Akun</h2>
                    <p id="logout-account-info" style="font-weight:700;color:var(--txt);margin-bottom:6px"></p>
                    <p style="font-size:.85rem;color:var(--txt2)">Apakah kamu yakin ingin keluar (logout) dari akun ini? Isi keranjang belanjamu akan tetap tersimpan pada akun ini saat login kembali.</p>
                    <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-top:24px">
                        <button type="button" class="btn btn-primary" id="btn-confirm-logout" style="background:#EF4444;border-color:#EF4444">Ya, Keluar</button>
                        <button type="button" class="btn btn-ghost" id="btn-cancel-logout">Batal</button>
                    </div>
                </div>
            </div>`;
        document.body.insertAdjacentHTML('beforeend', logoutModalHTML);

        const logoutModal = document.getElementById('modal-logout-confirm');
        document.getElementById('btn-cancel-logout')?.addEventListener('click', () => {
            logoutModal.style.display = 'none';
        });
        logoutModal.addEventListener('click', e => {
            if (e.target === logoutModal) logoutModal.style.display = 'none';
        });
        document.getElementById('btn-confirm-logout')?.addEventListener('click', () => {
            Auth.logout();
            logoutModal.style.display = 'none';
            showToast('👋 Berhasil logout.');
            setTimeout(() => { window.location.href = 'index.html'; }, 700);
        });
    }
}

function showLogoutConfirmModal(session) {
    const modal = document.getElementById('modal-logout-confirm');
    const infoEl = document.getElementById('logout-account-info');
    if (infoEl && session) {
        infoEl.textContent = `${session.nama} (${session.email})`;
    }
    if (modal) modal.style.display = 'flex';
}

/* ========================================================
    BANNER KEMBALI KE PEMESANAN (UAT-11)
   ======================================================== */
function updateAddingMoreBanner() {
    if (sessionStorage.getItem('pp_adding_more') !== 'true') return;
    const toolbar = document.querySelector('.katalog-toolbar');
    if (!toolbar) return;

    let banner = document.getElementById('banner-kembali-pemesanan');
    if (!banner) {
        banner = document.createElement('div');
        banner.id = 'banner-kembali-pemesanan';
        banner.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:var(--clr-surf2);border:1px solid var(--clr-cyan);padding:12px 16px;border-radius:12px;margin-bottom:16px;';
        toolbar.parentNode.insertBefore(banner, toolbar);
    }

    const totalItem = Cart.count();
    banner.innerHTML = `
        <span style="font-size:.88rem;color:var(--txt)">🛍 Mode tambah produk pesanan aktif (<strong>${totalItem}</strong> item tersimpan)</span>
        <a href="pemesanan.html" id="btn-selesai-tambah" class="btn btn-primary btn-sm">Selesai &amp; Kembali ke Pemesanan →</a>
    `;
    banner.querySelector('#btn-selesai-tambah')?.addEventListener('click', () => {
        sessionStorage.removeItem('pp_adding_more');
    });
}

/* ========================================================
    HALAMAN: KERANJANG BELANJA (UAT-09 & UAT-10)
   ======================================================== */
function initKeranjang() {
    const listEl     = document.getElementById('keranjang-list');
    const countEl    = document.getElementById('cart-item-count');
    const itemsEl    = document.getElementById('ringkasan-items');
    const subEl      = document.getElementById('ringkasan-subtotal');
    const ongkirEl   = document.getElementById('ringkasan-ongkir');
    const diskonEl   = document.getElementById('ringkasan-diskon');
    const ppnEl      = document.getElementById('ringkasan-ppn');
    const totalEl    = document.getElementById('ringkasan-total');
    const promoInput = document.getElementById('promo-input-cart');

    if (!listEl) return;

    let diskon = 0;
    let freeOngkir = false;

    function render() {
        const cart = Cart.get();
        const ids = Object.keys(cart);

        countEl.textContent = ids.length + ' produk di keranjang';

        if (ids.length === 0) {
            diskon = 0;
            freeOngkir = false;
            listEl.innerHTML = `
                <div class="cart-empty">
                    <div style="font-size:3.5rem;margin-bottom:16px">🛒</div>
                    <h3>Keranjang Masih Kosong</h3>
                    <p style="color:var(--txt2);margin-bottom:24px">Yuk, pilih produk favoritmu dari katalog kami!</p>
                    <a href="katalog.html" class="btn btn-primary">Mulai Belanja →</a>
                </div>`;
            if (itemsEl) itemsEl.innerHTML = '';
            [subEl, ongkirEl, ppnEl, totalEl].forEach(el => { if (el) el.textContent = 'Rp 0'; });
            if (diskonEl) diskonEl.textContent = '— Rp 0';
            return;
        }

        listEl.innerHTML = ids.map(id => {
            const p = PRODUK_DATA[id];
            if (!p) return '';
            const qty = cart[id];
            return `
                <div class="keranjang-item" data-id="${id}">
                    <img src="${p.gambar}" alt="${p.nama}" class="keranjang-img" />
                    <div class="keranjang-detail">
                        <div>
                            <p class="keranjang-kategori">${p.kategori}</p>
                            <h3 class="keranjang-nama">${p.nama}</h3>
                        </div>
                        <p class="keranjang-harga">${fmt(p.harga)}</p>
                    </div>
                    <div class="keranjang-actions-right">
                        <button type="button" class="keranjang-hapus" data-id="${id}" title="Hapus">✕</button>
                        <div class="keranjang-qty-wrap">
                            <button type="button" class="qty-btn" data-act="minus" data-id="${id}">−</button>
                            <input type="number" class="qty-input" value="${qty}" min="1" max="99" inputmode="numeric" data-id="${id}" />
                            <button type="button" class="qty-btn" data-act="plus" data-id="${id}">+</button>
                        </div>
                    </div>
                </div>`;
        }).join('');

        const subtotal      = Cart.total();
        const nominalDiskon = Math.round(subtotal * diskon);
        const ongkir        = freeOngkir ? 0 : 25000;
        const afterDiskon   = subtotal - nominalDiskon;
        const ppn           = Math.round(afterDiskon * 0.11);
        const total         = afterDiskon + ongkir + ppn;

        if (subEl)    subEl.textContent    = fmt(subtotal);
        if (ongkirEl) ongkirEl.textContent = freeOngkir ? 'GRATIS 🎉' : fmt(ongkir);
        if (diskonEl) diskonEl.textContent = nominalDiskon > 0 ? '— ' + fmt(nominalDiskon) : '— Rp 0';
        if (ppnEl)    ppnEl.textContent    = fmt(ppn);
        if (totalEl)  totalEl.textContent  = fmt(total);

        if (itemsEl) {
            itemsEl.innerHTML = ids.map(id => {
                const p = PRODUK_DATA[id]; if (!p) return '';
                return `
                    <div class="hitung-row ringkasan-item-row">
                        <span class="nama-qty">${p.nama} &times;${cart[id]}</span>
                        <span class="harga-sub">${fmt(p.harga * cart[id])}</span>
                    </div>`;
            }).join('');
        }

        listEl.querySelectorAll('.qty-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.dataset.id;
                const c = Cart.get();
                if (btn.dataset.act === 'plus') {
                    c[id] = Math.min(99, (c[id] || 1) + 1);
                } else {
                    if ((c[id] || 1) <= 1) {
                        showToast('⚠️ Jumlah minimal pembelian adalah 1 unit', 'error');
                        c[id] = 1;
                    } else {
                        c[id] = (c[id] || 1) - 1;
                    }
                }
                Cart.save(c);
                render();
            });
        });

        listEl.querySelectorAll('.qty-input').forEach(inp => {
            inp.addEventListener('keydown', (e) => {
                if (['-', '+', 'e', 'E', '.', ','].includes(e.key)) {
                    e.preventDefault();
                }
            });
            inp.addEventListener('input', () => {
                inp.value = inp.value.replace(/\D/g, '');
            });
            inp.addEventListener('change', () => {
                const val = parseInt(inp.value, 10);
                if (isNaN(val) || val < 1) {
                    showToast('⚠️ Jumlah minimal pembelian adalah 1 unit', 'error');
                    Cart.updateQty(inp.dataset.id, 1);
                } else {
                    Cart.updateQty(inp.dataset.id, val);
                }
                render();
            });
        });

        listEl.querySelectorAll('.keranjang-hapus').forEach(btn => {
            btn.addEventListener('click', () => {
                Cart.remove(btn.dataset.id);
                showToast('🗑 Produk dihapus dari keranjang');
                render();
            });
        });
    }

    const btnPromo = document.querySelector('[data-action="apply-promo"]');
    if (btnPromo) {
        btnPromo.addEventListener('click', () => {
            const res = validatePromoCode(promoInput ? promoInput.value : '');
            if (!res.valid) {
                showToast(res.message, 'error');
                return;
            }
            if (res.promo.type === 'free') {
                freeOngkir = true;
                diskon = 0;
                showToast('🎉 Ongkos kirim GRATIS!');
            } else {
                diskon = res.promo.value;
                freeOngkir = false;
                showToast(`🎉 Diskon ${Math.round(diskon * 100)}% berhasil diterapkan!`);
            }
            render();
        });
    }

    document.querySelector('[data-action="hapus-semua"]')?.addEventListener('click', () => {
        if (Cart.count() === 0) return;
        if (!confirm('Kosongkan semua produk dari keranjang?')) return;
        Cart.clear();
        showToast('🗑 Keranjang dikosongkan');
        render();
    });

    document.getElementById('btn-lanjut-pemesanan')?.addEventListener('click', e => {
        if (!Auth.requireLogin()) { e.preventDefault(); return; }
        if (Cart.count() === 0) { e.preventDefault(); showToast('⚠️ Keranjang masih kosong', 'error'); return; }
        BuyNow.clear();
        sessionStorage.removeItem('pp_adding_more');
    });

    render();
}

/* ===========================================
    HALAMAN: KATALOG — Filter & Search (UAT-06 & UAT-07)
   =========================================== */
function initKatalog() {
    const grid = document.getElementById('galeri-produk');
    if (!grid) return;

    updateAddingMoreBanner();

    const cards       = Array.from(grid.querySelectorAll('.produk-card'));
    const countEl     = document.querySelector('.katalog-count strong');
    const searchInput = document.querySelector('.search-wrap input');

    function updateCount(visible) {
        if (countEl) countEl.textContent = visible;
    }

    function filterCards() {
        const elKat = document.querySelector('input[name="kategori"]:checked');
        const katVal = elKat ? elKat.value : 'semua';
        const q = searchInput ? searchInput.value.toLowerCase().trim() : '';

        let visible = 0;
        cards.forEach(card => {
            const kat = card.dataset.kategori || '';
            const elName = card.querySelector('.produk-name');
            const name = elName ? elName.textContent.toLowerCase() : '';

            const katMatch = katVal === 'semua' || kat === katVal;
            const searchMatch = q === '' || name.includes(q);

            const show = katMatch && searchMatch;
            card.style.display = show ? '' : 'none';
            if (show) visible++;
        });
        updateCount(visible);
    }

    document.querySelectorAll('input[name="kategori"]').forEach(r => r.addEventListener('change', filterCards));
    searchInput?.addEventListener('input', filterCards);

    document.querySelector('[data-action="reset-filter"]')?.addEventListener('click', () => {
        const semua = document.querySelector('input[name="kategori"][value="semua"]');
        if (semua) semua.checked = true;
        if (searchInput) searchInput.value = '';
        filterCards();
        showToast('Filter direset');
    });

    grid.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.dataset.id;
        if (btn.dataset.action === 'add-cart') {
            Cart.add(id);
        } else if (btn.dataset.action === 'beli') {
            if (!Auth.requireLogin()) return;
            if (sessionStorage.getItem('pp_adding_more') === 'true') {
                Cart.add(id);
                sessionStorage.removeItem('pp_adding_more');
                setTimeout(() => window.location.href = 'pemesanan.html', 600);
                return;
            }
            BuyNow.set(id, 1);
            showToast('🛍 Menuju halaman pemesanan...');
            setTimeout(() => window.location.href = 'pemesanan.html?mode=buynow', 700);
        }
    });

    updateCount(cards.length);
}

/* ===========================
    HALAMAN: DETAIL PRODUK (UAT-08)
   =========================== */
function initDetail() {
    const imgEl = document.getElementById('detail-img');
    if (!imgEl) return;

    const params = new URLSearchParams(window.location.search);
    const id     = params.get('id');
    const p      = PRODUK_DATA[id];

    if (!p) {
        document.querySelector('.detail-layout').innerHTML =
            `<div style="text-align:center;padding:60px 20px;grid-column:1/-1">
                <h2>Produk Tidak Ditemukan</h2>
                <p style="color:var(--txt2);margin:12px 0 24px">Produk yang kamu cari mungkin sudah tidak tersedia.</p>
                <a href="katalog.html" class="btn btn-primary">← Kembali ke Katalog</a>
            </div>`;
        return;
    }

    imgEl.src = p.gambar;
    imgEl.alt = p.nama;

    const set = (elId, val) => { const el = document.getElementById(elId); if (el) el.textContent = val; };
    set('detail-breadcrumb', p.nama);
    set('detail-kategori', p.kategori.charAt(0).toUpperCase() + p.kategori.slice(1));
    set('detail-nama', p.nama);
    set('detail-harga', fmt(p.harga));
    set('detail-sku', p.sku || '—');
    set('detail-meta-kat', p.kategori.charAt(0).toUpperCase() + p.kategori.slice(1));
    set('detail-meta-brand', p.brand.charAt(0).toUpperCase() + p.brand.slice(1));

    const badgeEl = document.getElementById('detail-badge');
    if (badgeEl) {
        if (p.badge) { badgeEl.textContent = p.badge; badgeEl.style.display = 'inline-block'; }
        else { badgeEl.style.display = 'none'; }
    }

    const ratingEl = document.getElementById('detail-rating');
    if (ratingEl) {
        const full = Math.round(p.rating || 5);
        ratingEl.innerHTML = '★'.repeat(full) + '☆'.repeat(5 - full) + ` <span>(${p.jumlahUlasan || 0} ulasan)</span>`;
    }

    set('detail-desc-short', p.deskripsiSingkat || '');
    set('detail-desc-extra', p.deskripsiPanjang || '');

    const spekTable = document.getElementById('detail-spek-table');
    if (spekTable && p.spek) {
        spekTable.innerHTML = Object.entries(p.spek).map(([k, v]) =>
            `<tr><td class="spek-key">${k}</td><td class="spek-val">${v}</td></tr>`
        ).join('');
    }

    const btnBaca  = document.getElementById('btn-baca-lagi');
    const descFull = document.getElementById('detail-desc-full');
    btnBaca?.addEventListener('click', () => {
        const isHidden = descFull.classList.contains('hidden');
        descFull.classList.toggle('hidden');
        btnBaca.textContent = isHidden ? 'Tutup ▴' : 'Baca Selengkapnya ▾';
    });

    document.getElementById('btn-detail-cart')?.addEventListener('click', () => {
        Cart.add(id);
    });
    document.getElementById('btn-detail-beli')?.addEventListener('click', () => {
        if (!Auth.requireLogin()) return;
        if (sessionStorage.getItem('pp_adding_more') === 'true') {
            Cart.add(id);
            sessionStorage.removeItem('pp_adding_more');
            setTimeout(() => window.location.href = 'pemesanan.html', 600);
            return;
        }
        BuyNow.set(id, 1);
        showToast('🛍 Menuju halaman pemesanan...');
        setTimeout(() => window.location.href = 'pemesanan.html?mode=buynow', 700);
    });
}

/* ========================================================
    HALAMAN: PEMESANAN (UAT-10, UAT-11, UAT-12, UAT-13, UAT-14, UAT-15)
   ======================================================== */
function initPemesanan() {
    const produkList = document.getElementById('pem-produk-list');
    if (!produkList) return;

    if (!Auth.enforceProtectedRoute()) return;

    const params   = new URLSearchParams(window.location.search);
    const isBuyNow = params.get('mode') === 'buynow' && BuyNow.get() !== null;

    function getOrderItems() {
        if (isBuyNow) {
            const bn = BuyNow.get();
            if (!bn || !PRODUK_DATA[bn.id]) return {};
            return { [bn.id]: bn.qty };
        }
        return Cart.get();
    }

    function setItemQty(id, newQty) {
        const q = Math.max(1, Math.min(99, parseInt(newQty, 10) || 1));
        if (isBuyNow) {
            BuyNow.set(id, q);
        } else {
            Cart.updateQty(id, q);
        }
    }

    function removeOrderItem(id) {
        if (isBuyNow) {
            BuyNow.clear();
        } else {
            Cart.remove(id);
        }
    }

    const hpInput = document.getElementById('pem-hp');
    if (hpInput) {
        hpInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').slice(0, 13);
        });
    }

    const kodeposInput = document.getElementById('pem-kodepos');
    if (kodeposInput) {
        kodeposInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').slice(0, 5);
        });
    }

    const linkTambah = document.getElementById('link-tambah-produk') || document.querySelector('.link-tambah');
    if (linkTambah) {
        linkTambah.addEventListener('click', (e) => {
            e.preventDefault();
            if (isBuyNow) {
                const bn = BuyNow.get();
                if (bn && PRODUK_DATA[bn.id]) {
                    const cart = Cart.get();
                    cart[bn.id] = Math.min(99, (Number(cart[bn.id]) || 0) + (Number(bn.qty) || 1));
                    Cart.save(cart);
                    BuyNow.clear();
                }
            }
            sessionStorage.setItem('pp_adding_more', 'true');
            window.location.href = 'katalog.html';
        });
    }

    function getOrderTotal() {
        const items = getOrderItems();
        return Object.entries(items).reduce((s, [id, qty]) => {
            return s + (PRODUK_DATA[id] ? PRODUK_DATA[id].harga * Number(qty) : 0);
        }, 0);
    }

    function getOrderCount() {
        return Object.values(getOrderItems()).reduce((s, q) => s + Number(q), 0);
    }

    const ongkirRadios = document.querySelectorAll('input[name="pengiriman"]');
    const ONGKIR_PRICE = { 'jne-reg': 25000, 'jne-yes': 55000, 'sicepat': 20000, 'jnt': 22000, 'gosend': 35000 };

    let diskon = 0;
    let freeOngkir = false;

    const FORM_KEY = 'pixelpair_form_pemesanan';
    const formFieldIds = ['pem-nama','pem-nama-belakang','pem-email','pem-hp','pem-alamat','pem-kota','pem-provinsi','pem-kodepos','pem-catatan'];

    function saveFormData() {
        const data = {};
        formFieldIds.forEach(id => {
            const el = document.getElementById(id);
            if (el) data[id] = el.value;
        });
        localStorage.setItem(FORM_KEY, JSON.stringify(data));
    }

    function restoreFormData() {
        try {
            const data = JSON.parse(localStorage.getItem(FORM_KEY)) || {};
            formFieldIds.forEach(id => {
                const el = document.getElementById(id);
                if (el && data[id]) el.value = data[id];
            });
            const emailEl = document.getElementById('pem-email');
            if (emailEl && !emailEl.value && Auth.getEmail()) {
                emailEl.value = Auth.getEmail();
            }
        } catch { /* ignore */ }
    }

    formFieldIds.forEach(id => {
        const el = document.getElementById(id);
        el?.addEventListener('input', saveFormData);
        el?.addEventListener('change', saveFormData);
    });
    restoreFormData();

    function renderProduk() {
        const items = getOrderItems();
        const ids   = Object.keys(items);

        if (ids.length === 0) {
            produkList.innerHTML = `<p style="color:var(--txt2);font-size:.9rem">Belum ada produk dipilih. <a href="katalog.html" style="color:var(--clr-cyan)">Pilih produk dulu →</a></p>`;
        } else {
            produkList.innerHTML = ids.map(id => {
                const p = PRODUK_DATA[id]; if (!p) return '';
                const qty = items[id];
                return `
                <div class="pem-item-row" data-id="${id}" style="display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid var(--clr-border)">
                    <img src="${p.gambar}" alt="${p.nama}" style="width:56px;height:56px;object-fit:contain;border-radius:8px;background:var(--clr-surf2)" />
                    <div style="flex:1;min-width:0">
                        <p style="font-size:.78rem;color:var(--txt2)">${p.kategori}</p>
                        <p style="font-weight:600;font-size:.92rem">${p.nama}</p>
                        <div class="keranjang-qty-wrap" style="margin-top:6px;display:inline-flex;align-items:center;gap:4px">
                            <button type="button" class="qty-btn pem-qty-btn" data-act="minus" data-id="${id}" aria-label="Kurangi jumlah">−</button>
                            <input type="number" class="qty-input pem-qty-input" value="${qty}" min="1" max="99" inputmode="numeric" data-id="${id}" style="width:44px;text-align:center" />
                            <button type="button" class="qty-btn pem-qty-btn" data-act="plus" data-id="${id}" aria-label="Tambah jumlah">+</button>
                        </div>
                    </div>
                    <div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">
                        <button type="button" class="keranjang-hapus pem-hapus-btn" data-id="${id}" title="Hapus produk">✕</button>
                        <strong>${fmt(p.harga * qty)}</strong>
                    </div>
                </div>`;
            }).join('');

            produkList.querySelectorAll('.pem-qty-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    const id = btn.dataset.id;
                    const curr = getOrderItems()[id] || 1;
                    if (btn.dataset.act === 'minus' && curr <= 1) {
                        showToast('⚠️ Jumlah minimal pembelian adalah 1 unit', 'error');
                        return;
                    }
                    const next = btn.dataset.act === 'plus' ? Math.min(99, curr + 1) : Math.max(1, curr - 1);
                    setItemQty(id, next);
                    Cart.updateBadge();
                    renderProduk();
                });
            });

            produkList.querySelectorAll('.pem-qty-input').forEach(inp => {
                inp.addEventListener('keydown', (e) => {
                    if (['-', '+', 'e', 'E', '.', ','].includes(e.key)) {
                        e.preventDefault();
                    }
                    if (e.key === 'Enter') {
                        e.preventDefault();
                        inp.blur();
                    }
                });
                inp.addEventListener('input', () => {
                    inp.value = inp.value.replace(/\D/g, '');
                });
                inp.addEventListener('change', () => {
                    const val = parseInt(inp.value, 10);
                    if (isNaN(val) || val < 1) {
                        showToast('⚠️ Jumlah minimal pembelian adalah 1 unit', 'error');
                        setItemQty(inp.dataset.id, 1);
                    } else {
                        setItemQty(inp.dataset.id, val);
                    }
                    Cart.updateBadge();
                    renderProduk();
                });
            });

            produkList.querySelectorAll('.pem-hapus-btn').forEach(btn => {
                btn.addEventListener('click', () => {
                    removeOrderItem(btn.dataset.id);
                    Cart.updateBadge();
                    showToast('🗑 Produk dihapus dari pesanan');
                    renderProduk();
                });
            });
        }
        kalkulasi();
    }

    function getOngkir() {
        if (getOrderCount() === 0) return 0;
        const sel = document.querySelector('input[name="pengiriman"]:checked');
        if (freeOngkir) return 0;
        return sel ? (ONGKIR_PRICE[sel.value] || 25000) : 25000;
    }

    function kalkulasi() {
        const subtotal      = getOrderTotal();
        const nominalDiskon = Math.round(subtotal * diskon);
        const afterDisk     = subtotal - nominalDiskon;
        const ongkir        = getOngkir();
        const ppn           = Math.round(afterDisk * 0.11);
        const total         = afterDisk + ongkir + ppn;

        const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
        set('pem-subtotal', fmt(subtotal));
        set('pem-ongkir',   (freeOngkir && subtotal > 0) ? 'GRATIS 🎉' : fmt(ongkir));
        set('pem-diskon',   nominalDiskon > 0 ? '— ' + fmt(nominalDiskon) : '— Rp 0');
        set('pem-ppn',      fmt(ppn));
        set('pem-total',    fmt(total));

        const items = getOrderItems();
        const ri    = document.getElementById('pem-ringkasan-items');
        if (ri) {
            ri.innerHTML = Object.entries(items).map(([id, qty]) => {
                const p = PRODUK_DATA[id]; if (!p) return '';
                return `
                    <div class="hitung-row ringkasan-item-row">
                        <span class="nama-qty">${p.nama} &times;${qty}</span>
                        <span class="harga-sub">${fmt(p.harga * qty)}</span>
                    </div>`;
            }).join('');
        }
    }

    ongkirRadios.forEach(r => r.addEventListener('change', kalkulasi));

    document.querySelector('[data-action="apply-promo"]')?.addEventListener('click', () => {
        const res = validatePromoCode(document.getElementById('pem-promo-input')?.value);
        if (!res.valid) {
            showToast(res.message, 'error');
            return;
        }
        if (res.promo.type === 'free') {
            freeOngkir = true;
            diskon = 0;
            showToast('🎉 Ongkos kirim GRATIS!');
        } else {
            diskon = res.promo.value;
            freeOngkir = false;
            showToast(`🎉 Diskon ${Math.round(diskon * 100)}% berhasil diterapkan!`);
        }
        kalkulasi();
    });

    const formCheckout = document.getElementById('form-checkout');
    if (formCheckout) {
        formCheckout.addEventListener('submit', (e) => {
            e.preventDefault();

            const elNama = document.getElementById('pem-nama');
            const nama = elNama ? elNama.value.trim() : '';

            const elNamaBelakang = document.getElementById('pem-nama-belakang');
            const namaBelakang = elNamaBelakang ? elNamaBelakang.value.trim() : '';

            const elEmail = document.getElementById('pem-email');
            const email = elEmail ? elEmail.value.trim() : '';

            const elHp = document.getElementById('pem-hp');
            const hp = elHp ? elHp.value.trim() : '';

            const elAlamat = document.getElementById('pem-alamat');
            const alamat = elAlamat ? elAlamat.value.trim() : '';

            const elKota = document.getElementById('pem-kota');
            const kota = elKota ? elKota.value.trim() : '';

            const elProvinsi = document.getElementById('pem-provinsi');
            const provinsi = elProvinsi ? elProvinsi.value.trim() : '';

            const elKodepos = document.getElementById('pem-kodepos');
            const kodepos = elKodepos ? elKodepos.value.trim() : '';

            if (!nama) { showToast('⚠️ Nama depan wajib diisi', 'error'); elNama?.focus(); return; }
            if (!namaBelakang) { showToast('⚠️ Nama belakang wajib diisi', 'error'); elNamaBelakang?.focus(); return; }
            if (!email || !email.includes('@')) { showToast('⚠️ Email tidak valid', 'error'); elEmail?.focus(); return; }

            if (!/^[0-9]{10,13}$/.test(hp)) {
                showToast('⚠️ Nomor HP harus berupa 10 sampai 13 digit angka!', 'error');
                elHp?.focus();
                return;
            }

            if (!alamat) { showToast('⚠️ Alamat pengiriman wajib diisi', 'error'); elAlamat?.focus(); return; }
            if (!kota) { showToast('⚠️ Kota wajib diisi', 'error'); elKota?.focus(); return; }
            if (!provinsi) { showToast('⚠️ Provinsi wajib dipilih', 'error'); elProvinsi?.focus(); return; }

            if (!/^[0-9]{5}$/.test(kodepos)) {
                showToast('⚠️ Kode pos harus berupa 5 digit angka!', 'error');
                elKodepos?.focus();
                return;
            }

            if (getOrderCount() === 0) { showToast('⚠️ Tidak ada produk untuk dipesan', 'error'); return; }

            const orderId = Riwayat.generateId();
            const items = getOrderItems();
            const produkOrdered = Object.entries(items).map(([id, qty]) => {
                const p = PRODUK_DATA[id]; return p ? `${p.nama} ×${qty}` : '';
            }).filter(Boolean).join('<br>');

            const elBayar = document.querySelector('input[name="bayar"]:checked');
            const bayar = elBayar ? elBayar.value : 'bca';
            const bayarLabel = {
                bca:'Bank BCA', mandiri:'Bank Mandiri', bni:'Bank BNI',
                gopay:'GoPay', ovo:'OVO', dana:'DANA', qris:'QRIS',
                cod:'COD', 'cicilan-6':'Cicilan 6 Bln', 'cicilan-12':'Cicilan 12 Bln', 'cicilan-24':'Cicilan 24 Bln'
            };

            const subtotal      = getOrderTotal();
            const nominalDiskon = Math.round(subtotal * diskon);
            const afterDisk     = subtotal - nominalDiskon;
            const ongkir        = getOngkir();
            const ppn           = Math.round(afterDisk * 0.11);
            const total         = afterDisk + ongkir + ppn;

            const now = new Date();
            const tanggal = now.toLocaleDateString('id-ID', { day:'2-digit', month:'short', year:'numeric' });

            Riwayat.add({
                id: orderId,
                tanggal: tanggal,
                nama: nama + ' ' + namaBelakang,
                hp: hp,
                alamat: alamat + ', ' + kota + ', ' + provinsi + ' (' + kodepos + ')',
                produk: produkOrdered,
                qty: getOrderCount(),
                bayar: bayarLabel[bayar] || bayar,
                total: total,
                status: 'proses'
            });

            if (isBuyNow) {
                BuyNow.clear();
            } else {
                Cart.clear();
            }
            sessionStorage.removeItem('pp_adding_more');
            localStorage.removeItem(FORM_KEY);

            const modal = document.getElementById('modal-konfirmasi');
            const orderEl = document.getElementById('modal-order-id');
            if (orderEl) orderEl.textContent = '#' + orderId;
            if (modal) {
                modal.style.display = 'flex';
                modal.addEventListener('click', e => { if (e.target === modal) modal.style.display = 'none'; });
            }
        });
    }
    renderProduk();
}

/* ========================================================
    HALAMAN: LOGIN — Masuk, Daftar & SSO Google (UAT-01 s/d UAT-05)
   ======================================================== */
function initLogin() {
    if (Auth.isLoggedIn()) {
        window.location.replace('index.html');
        return;
    }

    const formMasuk  = document.querySelector('.panel-masuk form');
    const formDaftar = document.querySelector('.panel-daftar form');
    const btnGoogle  = document.querySelector('.btn-google');
    if (!formMasuk && !formDaftar) return;

    function showAuthAlert(targetPanelSelector, message) {
        document.querySelectorAll('.auth-inline-alert').forEach(el => el.remove());
        const panel = document.querySelector(targetPanelSelector);
        if (!panel) return;
        const alertBox = document.createElement('div');
        alertBox.className = 'auth-inline-alert';
        alertBox.setAttribute('role', 'alert');
        alertBox.style.cssText = 'background:rgba(239,68,68,0.12);border:1px solid rgba(239,68,68,0.45);color:#FCA5A5;padding:10px 14px;border-radius:10px;font-size:.82rem;font-weight:600;margin-bottom:14px;line-height:1.45;';
        alertBox.textContent = message;
        const formEl = panel.querySelector('form');
        if (formEl) panel.insertBefore(alertBox, formEl);
    }

    const regPhoneInput = document.getElementById('reg-phone');
    if (regPhoneInput) {
        regPhoneInput.addEventListener('input', function() {
            this.value = this.value.replace(/\D/g, '').slice(0, 13);
        });
    }

    function afterLoginSuccess(email, nama) {
        Auth.login(email, nama);
        showToast('✅ Login berhasil! Selamat datang di PixelPair.');
        const redirectTo = sessionStorage.getItem('pp_redirect_after_login') || 'index.html';
        sessionStorage.removeItem('pp_redirect_after_login');
        setTimeout(() => { window.location.href = redirectTo; }, 700);
    }

    // Login dengan email & kata sandi (UAT-03 & UAT-04)
    formMasuk?.addEventListener('submit', e => {
        e.preventDefault();
        const emailInput = document.getElementById('login-email');
        const passInput  = document.getElementById('login-pass');
        const email = emailInput?.value.trim() || '';
        const pass  = passInput?.value.trim() || '';

        if (!email) {
            showToast('⚠️ Email wajib diisi', 'error');
            showAuthAlert('.panel-masuk', '⚠️ Masukkan alamat email terlebih dahulu.');
            emailInput?.focus();
            return;
        }
        if (!email.includes('@')) {
            showToast('⚠️ Format email tidak valid', 'error');
            showAuthAlert('.panel-masuk', '⚠️ Masukkan alamat email yang valid.');
            emailInput?.focus();
            return;
        }
        if (!pass) {
            showToast('⚠️ Password wajib diisi', 'error');
            showAuthAlert('.panel-masuk', '⚠️ Password wajib diisi.');
            passInput?.focus();
            return;
        }
        if (pass.length < 8) {
            showToast('⚠️ Password minimal 8 karakter', 'error');
            showAuthAlert('.panel-masuk', '⚠️ Password minimal 8 karakter.');
            passInput?.focus();
            return;
        }

        const check = Auth.verifyCredentials(email, pass);
        if (!check.ok) {
            if (check.reason === 'not_found') {
                const msg = '❌ Akun belum terdaftar! Silakan lengkapi pendaftaran di tab Daftar.';
                showToast(msg, 'error', 4500);
                const tabDaftar = document.getElementById('tab-daftar');
                const regEmail  = document.getElementById('reg-email');
                if (tabDaftar) tabDaftar.checked = true;
                if (regEmail) {
                    regEmail.value = email;
                    document.getElementById('reg-depan')?.focus();
                }
                showAuthAlert('.panel-daftar', `ℹ️ Email "${email}" belum terdaftar. Silakan lengkapi data di bawah untuk mendaftar.`);
            } else {
                showToast('❌ Email atau password salah!', 'error');
                showAuthAlert('.panel-masuk', '❌ Password yang kamu masukkan salah. Silakan coba lagi.');
            }
            return;
        }

        afterLoginSuccess(check.user.email, check.user.nama);
    });

    // Registrasi akun baru: validasi lengkap, cegah duplikat email & auto-login (UAT-01)
    formDaftar?.addEventListener('submit', e => {
        e.preventDefault();
        const depanInput   = document.getElementById('reg-depan');
        const belakangInput= document.getElementById('reg-belakang');
        const emailInput   = document.getElementById('reg-email');
        const passInput    = document.getElementById('reg-pass');
        const confirmInput = document.getElementById('reg-confirm');

        const depan    = depanInput?.value.trim() || '';
        const belakang = belakangInput?.value.trim() || '';
        const email    = emailInput?.value.trim() || '';
        const telepon  = regPhoneInput?.value.trim() || '';
        const pass     = passInput?.value.trim() || '';
        const confirm  = confirmInput?.value.trim() || '';
        const setuju   = document.querySelector('input[name="setuju"]')?.checked;

        if (!depan) { showToast('⚠️ Nama depan wajib diisi', 'error'); depanInput?.focus(); return; }
        if (!belakang) { showToast('⚠️ Nama belakang wajib diisi', 'error'); belakangInput?.focus(); return; }
        if (!email) { showToast('⚠️ Email wajib diisi', 'error'); emailInput?.focus(); return; }
        if (!email.includes('@')) { showToast('⚠️ Format email tidak valid', 'error'); emailInput?.focus(); return; }
        if (!telepon) { showToast('⚠️ Nomor telepon wajib diisi', 'error'); regPhoneInput?.focus(); return; }
        if (!/^[0-9]{10,13}$/.test(telepon)) {
            showToast('⚠️ Nomor telepon harus berupa 10 sampai 13 digit angka!', 'error');
            regPhoneInput?.focus();
            return;
        }
        if (!pass) { showToast('⚠️ Password wajib diisi', 'error'); passInput?.focus(); return; }
        if (pass.length < 8) { showToast('⚠️ Password minimal 8 karakter', 'error'); passInput?.focus(); return; }
        if (!confirm) { showToast('⚠️ Konfirmasi password wajib diisi', 'error'); confirmInput?.focus(); return; }
        if (pass !== confirm) { showToast('⚠️ Konfirmasi password tidak cocok', 'error'); confirmInput?.focus(); return; }
        if (!setuju) { showToast('⚠️ Harap setujui Syarat & Ketentuan', 'error'); return; }

        const namaLengkap = `${depan} ${belakang}`.trim();
        const normalizedEmail = email.toLowerCase();

        // Cek apakah email sudah terdaftar di database akun lokal
        if (Auth.isEmailRegistered(normalizedEmail)) {
            showToast('⚠️ Email sudah terdaftar! Silakan masuk melalui tab Masuk.', 'error', 4000);
            const tabMasuk = document.getElementById('tab-masuk');
            if (tabMasuk) tabMasuk.checked = true;
            const loginEmailInput = document.getElementById('login-email');
            if (loginEmailInput) loginEmailInput.value = email;
            showAuthAlert('.panel-masuk', `ℹ️ Email "${email}" sudah terdaftar. Silakan masukkan password untuk masuk.`);
            document.getElementById('login-pass')?.focus();
            return;
        }

        Auth.registerAccount({ nama: namaLengkap, email: normalizedEmail, telepon, password: pass });
        afterLoginSuccess(normalizedEmail, namaLengkap);
    });

    // Login dengan Google Simulasi 1-klik (UAT-05)
    btnGoogle?.addEventListener('click', e => {
        e.preventDefault();
        const googleEmail = 'pelanggan.google@gmail.com';
        const googleNama  = 'Pengguna Google';
        if (!Auth.isEmailRegistered(googleEmail)) {
            Auth.registerAccount({
                nama: googleNama,
                email: googleEmail,
                telepon: '081234567890',
                password: 'SSO_GOOGLE_VERIFIED'
            });
        }
        afterLoginSuccess(googleEmail, googleNama);
    });
}

/* ========================================================
    HALAMAN: RIWAYAT PESANAN
   ======================================================== */
function initRiwayat() {
    const tbody     = document.getElementById('riwayat-tbody');
    const cardsWrap = document.getElementById('riwayat-cards');
    if (!tbody) return;

    if (!Auth.enforceProtectedRoute()) return;

    const filter = document.getElementById('riwayat-filter');
    const search = document.getElementById('riwayat-search');

    const STATUS_LABEL = {
        proses:     '<span class="status-badge proses">Diproses</span>',
        dikirim:    '<span class="status-badge dikirim">Dikirim</span>',
        selesai:    '<span class="status-badge selesai">Selesai</span>',
        dibatalkan: '<span class="status-badge dibatalkan">Dibatalkan</span>',
    };

    function attachBatalHandlers(root) {
        root.querySelectorAll('.btn-batal-riwayat').forEach(btn => {
            btn.addEventListener('click', () => {
                if (!confirm(`Batalkan pesanan #${btn.dataset.id}?`)) return;
                const list = Riwayat.get();
                const idx  = list.findIndex(r => r.id === btn.dataset.id);
                if (idx > -1) {
                    list[idx].status = 'dibatalkan';
                    Riwayat.save(list);
                    showToast('✅ Pesanan dibatalkan');
                    render();
                }
            });
        });
    }

    function render() {
        const statusVal = filter?.value || 'semua';
        const q         = (search?.value || '').toLowerCase().trim();
        const data      = Riwayat.get();

        if (data.length === 0) {
            const emptyMsg = `Belum ada riwayat pesanan. <a href="katalog.html" style="color:var(--clr-cyan)">Mulai belanja →</a>`;
            tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--txt2)">${emptyMsg}</td></tr>`;
            if (cardsWrap) cardsWrap.innerHTML = `<div class="riwayat-empty">${emptyMsg}</div>`;
            return;
        }

        const filtered = data.filter(row => {
            const statusMatch = statusVal === 'semua' || row.status === statusVal;
            const searchMatch = q === '' || row.id.toLowerCase().includes(q) || row.produk.toLowerCase().includes(q);
            return statusMatch && searchMatch;
        });

        if (filtered.length === 0) {
            tbody.innerHTML = `<tr><td colspan="9" style="text-align:center;padding:40px;color:var(--txt2)">Tidak ada pesanan ditemukan</td></tr>`;
            if (cardsWrap) cardsWrap.innerHTML = `<div class="riwayat-empty">Tidak ada pesanan ditemukan</div>`;
            return;
        }

        tbody.innerHTML = filtered.map(row => {
            const bisaBatal = row.status === 'proses';
            return `
            <tr>
                <td><strong style="color:var(--clr-cyan);font-size:.85rem">#${row.id}</strong></td>
                <td style="color:var(--txt2);font-size:.83rem">${row.tanggal}</td>
                <td style="text-align:left; font-size:.8rem; max-width:220px; white-space:normal; word-break:break-word;">
                    <strong>${row.nama || '—'}</strong><br>
                    <span style="color:var(--txt3); font-size:.75rem;">${row.hp || ''}</span><br>
                    <span style="font-size:.75rem; color:var(--txt2); line-height:1.3; display:block; margin-top:2px;">${row.alamat || ''}</span>
                </td>
                <td style="text-align:left; font-size:.85rem; white-space:nowrap">${row.produk.split(', ').join('<br>')}</td>
                <td style="text-align:center">${row.qty}</td>
                <td style="font-size:.85rem">${row.bayar}</td>
                <td><strong>${fmt(row.total)}</strong></td>
                <td>${STATUS_LABEL[row.status] || row.status}</td>
                <td>${bisaBatal ? `<button class="btn-batal-riwayat" data-id="${row.id}">Batalkan</button>` : '—'}</td>
            </tr>`;
        }).join('');
        attachBatalHandlers(tbody);

        if (cardsWrap) {
            cardsWrap.innerHTML = filtered.map(row => {
                const bisaBatal = row.status === 'proses';
                return `
                <div class="riwayat-card">
                    <div class="riwayat-card-top">
                        <strong class="riwayat-card-id">#${row.id}</strong>
                        ${STATUS_LABEL[row.status] || row.status}
                    </div>
                    <p class="riwayat-card-produk">${row.produk.split(', ').join('<br>')}</p>
                    <p style="font-size:.75rem; color:var(--txt2); margin-bottom:10px; border-left:2px solid var(--clr-cyan); padding-left:6px; line-height:1.4; text-align:left;">
                        Penerima: <strong>${row.nama || '—'}</strong> (${row.hp || ''})<br>
                        Alamat: ${row.alamat || ''}
                    </p>
                    <div class="riwayat-card-meta">
                        <span>${row.tanggal}</span>
                        <span>•</span>
                        <span>Qty ${row.qty}</span>
                        <span>•</span>
                        <span>${row.bayar}</span>
                    </div>
                    <div class="riwayat-card-bottom">
                        <strong class="riwayat-card-total">${fmt(row.total)}</strong>
                        ${bisaBatal ? `<button class="btn-batal-riwayat" data-id="${row.id}">Batalkan</button>` : ''}
                    </div>
                </div>`;
            }).join('');
            attachBatalHandlers(cardsWrap);
        }
    }

    filter?.addEventListener('change', render);
    search?.addEventListener('input',  render);

    render();
}

/* =====================================================
    HALAMAN: INDEX — Produk Unggulan & Hero Slider
   ===================================================== */
function initIndex() {
    const grid = document.getElementById('galeri-unggulan');
    if (!grid) return;

    grid.addEventListener('click', e => {
        const btn = e.target.closest('[data-action]');
        if (!btn) return;
        const id = btn.dataset.id;
        if (btn.dataset.action === 'add-cart') {
            Cart.add(id);
        } else if (btn.dataset.action === 'beli') {
            if (!Auth.requireLogin()) return;
            BuyNow.set(id, 1);
            showToast('🛍 Menuju halaman pemesanan...');
            setTimeout(() => window.location.href = 'pemesanan.html?mode=buynow', 700);
        }
    });
}

function initThemeToggle() {
    const btn = document.getElementById('theme-toggle');
    const root = document.documentElement;
    let isDark = localStorage.getItem('pp_theme') !== 'light';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');

    if (!btn) return;

    const DARK_VARS  = {
        '--clr-bg':    '#0A0E1A', '--clr-surf':  '#111827', '--clr-surf2': '#1C2333',
        '--clr-border':'#2A3448', '--txt':       '#F1F5F9', '--txt2':      '#94A3B8',
        '--txt3':      '#4B5563', '--grad-card': 'linear-gradient(145deg,#1C2333,#111827)',
        '--sh-md':     '0 8px 24px rgba(0,0,0,.4)',
    };
    const LIGHT_VARS = {
        '--clr-bg':    '#F8FAFC', '--clr-surf':  '#FFFFFF', '--clr-surf2': '#F1F5F9',
        '--clr-border':'#E2E8F0', '--txt':       '#0F172A', '--txt2':      '#475569',
        '--txt3':      '#94A3B8', '--grad-card': 'linear-gradient(145deg,#F1F5F9,#FFFFFF)',
        '--sh-md':     '0 8px 24px rgba(0,0,0,.08)',
    };

    function applyTheme() {
        const vars = isDark ? DARK_VARS : LIGHT_VARS;
        root.setAttribute('data-theme', isDark ? 'dark' : 'light');
        Object.entries(vars).forEach(([k, v]) => root.style.setProperty(k, v));
        document.body.style.background = isDark ? '#0A0E1A' : '#F8FAFC';
        document.body.style.color      = isDark ? '#F1F5F9' : '#0F172A';

        const header = document.querySelector('header');
        if (header) {
            header.style.background = isDark ? 'rgba(10,14,26,.92)' : 'rgba(255,255,255,0.95)';
            header.style.borderBottomColor = isDark ? '#2A3448' : '#E2E8F0';
        }

        const sunEl  = btn.querySelector('.icon-sun');
        const moonEl = btn.querySelector('.icon-moon');
        if (sunEl)  sunEl.style.display  = isDark ? 'inline' : 'none';
        if (moonEl) moonEl.style.display = isDark ? 'none'   : 'inline';

        localStorage.setItem('pp_theme', isDark ? 'dark' : 'light');
    }

    btn.addEventListener('click', () => { isDark = !isDark; applyTheme(); });
    applyTheme();
}

function initNavDrawerAutoClose() {
    const navToggle = document.getElementById('nav-toggle');
    const header = document.getElementById('site-header');
    if (!navToggle) return;

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navToggle.checked = false;
        });
    });

    document.addEventListener('click', (e) => {
        if (navToggle.checked && header && !header.contains(e.target) && e.target !== navToggle) {
            navToggle.checked = false;
        }
    });
}

function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.slider-dot');
    const prevBtn = document.querySelector('.slider-prev');
    const nextBtn = document.querySelector('.slider-next');

    if (slides.length === 0) return;

    let currentIdx = 0;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        dots.forEach(d => d.classList.remove('active'));

        if (index >= slides.length) currentIdx = 0;
        else if (index < 0) currentIdx = slides.length - 1;
        else currentIdx = index;

        slides[currentIdx].classList.add('active');
        dots[currentIdx].classList.add('active');
    }

    function nextSlide() { showSlide(currentIdx + 1); }
    function prevSlide() { showSlide(currentIdx - 1); }

    function startAutoSlide() { slideInterval = setInterval(nextSlide, 5000); }
    function resetAutoSlide() { clearInterval(slideInterval); startAutoSlide(); }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            showSlide(idx);
            resetAutoSlide();
        });
    });

    startAutoSlide();
}

document.addEventListener('DOMContentLoaded', () => {
    Auth.checkSecurityIntegrity();
    injectGlobalModals();
    Cart.updateBadge();
    initThemeToggle();
    initNavDrawerAutoClose();
    Auth.updateUI();

    if (document.querySelector('.hero-slider-container')) initHeroSlider();
    if (document.getElementById('keranjang-list'))   initKeranjang();
    if (document.getElementById('galeri-produk'))    initKatalog();
    if (document.getElementById('detail-img'))       initDetail();
    if (document.getElementById('pem-produk-list'))  initPemesanan();
    if (document.getElementById('riwayat-tbody'))    initRiwayat();
    if (document.querySelector('.login-main'))       initLogin();
    if (document.getElementById('galeri-unggulan'))  initIndex();
});
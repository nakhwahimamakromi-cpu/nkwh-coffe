// ===== KONFIGURASI =====
// Ganti dengan nomor WhatsApp kedai (format 62, tanpa 0 / +)
const NOMOR_WA = "628219790831";

// ===== DATA MENU =====
const menu = [
    // ── KOPI ──
    { id: 1,  nama: "Americano",         ket: "Espresso + air panas / dingin",   harga: 18000, img: "img/americano.jpeg",    cat: "kopi" },
    { id: 2,  nama: "Caffe Latte",       ket: "Espresso dengan susu lembut",     harga: 22000, img: "img/latte.jpeg",        cat: "kopi" },
    { id: 3,  nama: "Cappuccino",        ket: "Foam tebal, rasa seimbang",       harga: 22000, img: "img/cappuccino.jpeg",   cat: "kopi" },
    { id: 4,  nama: "Caramel Macchiato", ket: "Manis karamel, susu, espresso",   harga: 26000, img: "img/macchiato.jpeg",    cat: "kopi" },
    { id: 5,  nama: "Vietnam Drip",      ket: "Diseduh pelan, kental dan pekat", harga: 17000, img: "img/vietnam-drip.jpeg", cat: "kopi" },
    { id: 11, nama: "Espresso",          ket: "Shot tunggal, bold & kuat",       harga: 15000, img: "img/espresso.jpeg",     cat: "kopi" },
    { id: 12, nama: "Mocha",             ket: "Espresso + cokelat + susu",       harga: 25000, img: "img/macchiato.jpeg",        cat: "kopi" },
    { id: 13, nama: "Affogato",          ket: "Espresso dituang ke es krim",     harga: 28000, img: "img/affogato.jpeg",     cat: "kopi" },

    // ── NON-KOPI ──
    { id: 6,  nama: "Matcha Latte",      ket: "Teh hijau + susu",               harga: 24000, img: "img/matcha.jpeg",       cat: "nonkopi" },
    { id: 7,  nama: "Chocolate Ice",     ket: "Cokelat dingin creamy",           harga: 20000, img: "img/chocolate.jpeg",    cat: "nonkopi" },
    { id: 14, nama: "Taro Latte",        ket: "Ubi ungu + susu, manis lembut",  harga: 23000, img: "img/taro.jpeg",         cat: "nonkopi" },
    { id: 15, nama: "Red Velvet",        ket: "Red velvet + cream cheese",      harga: 25000, img: "img/redvelvet.jpeg",    cat: "nonkopi" },
    { id: 16, nama: "Thai Tea",          ket: "Teh Thailand klasik + susu",     harga: 20000, img: "img/thaitea.jpeg",      cat: "nonkopi" },
    { id: 17, nama: "Lemon Tea",         ket: "Teh + lemon segar, panas/dingin",harga: 15000, img: "img/lemontea.jpeg",     cat: "nonkopi" },

    // ── MAKANAN ──
    { id: 8,  nama: "Croissant Butter",  ket: "Renyah di luar, lembut di dalam",harga: 18000, img: "img/croissant.jpeg",    cat: "makanan" },
    { id: 9,  nama: "French Fries",      ket: "Kentang goreng + saus",          harga: 15000, img: "img/fries.jpeg",        cat: "makanan" },
    { id: 10, nama: "Donat Gula",        ket: "Isi 3 buah",                     harga: 12000, img: "img/donat.jpeg",        cat: "makanan" },
    { id: 18, nama: "Roti Bakar",        ket: "Cokelat / keju / selai",         harga: 16000, img: "img/rotibakar.jpeg",    cat: "makanan" },
    { id: 19, nama: "Pisang Goreng",     ket: "Crispy + topping keju/cokelat",  harga: 14000, img: "img/pisanggoreng.jpg", cat: "makanan" },
    { id: 20, nama: "Nasi Goreng",       ket: "Nasi goreng spesial + telur",    harga: 22000, img: "img/nasigoreng.jpeg",   cat: "makanan" }
];

// ===== KERANJANG =====
const keranjang = {};
let filterAktif = "semua";

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

// ===== RENDER MENU =====
function tampilkanMenu(cat = "semua") {
    const filtered = cat === "semua" ? menu : menu.filter(m => m.cat === cat);
    const container = document.getElementById("menu");

    container.innerHTML = filtered.map((m, i) => `
        <div class="item" style="animation-delay: ${i * .05}s">
            <div class="item-img">
                <img src="${m.img}" alt="${m.nama}" loading="lazy"
                     onerror="this.remove();this.parentElement.textContent='☕'">
            </div>
            <div class="item-body">
                <h3>${m.nama}</h3>
                <small>${m.ket}</small>
                <div class="item-footer">
                    <span class="harga">${rupiah(m.harga)}</span>
                    <button class="btn-tambah" onclick="tambah(${m.id})">+ Tambah</button>
                </div>
            </div>
        </div>
    `).join("");
}

// ===== FILTER =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelector('.filter-btn.active').classList.remove('active');
        btn.classList.add('active');
        filterAktif = btn.dataset.cat;
        tampilkanMenu(filterAktif);
    });
});

// ===== KERANJANG =====
function tambah(id) {
    keranjang[id] = (keranjang[id] || 0) + 1;
    tampilkanKeranjang();
    updateBadge();
    // Otomatis buka keranjang saat tambah item
    if (!document.getElementById("keranjang").classList.contains("open")) {
        toggleCart();
    }
}

function kurang(id) {
    keranjang[id]--;
    if (keranjang[id] <= 0) delete keranjang[id];
    tampilkanKeranjang();
    updateBadge();
}

function hitungTotal() {
    return Object.entries(keranjang).reduce((sum, [id, qty]) => {
        const item = menu.find(m => m.id == id);
        return sum + item.harga * qty;
    }, 0);
}

function hitungItem() {
    return Object.values(keranjang).reduce((s, q) => s + q, 0);
}

function updateBadge() {
    const count = hitungItem();
    document.querySelectorAll('.badge').forEach(b => b.textContent = count);
}

function tampilkanKeranjang() {
    const wadah = document.getElementById("isiKeranjang");
    const ids = Object.keys(keranjang);

    if (ids.length === 0) {
        wadah.innerHTML = '<p class="kosong">Keranjang masih kosong 🛒</p>';
    } else {
        wadah.innerHTML = ids.map(id => {
            const item = menu.find(m => m.id == id);
            return `
                <div class="baris">
                    <span>${item.nama}</span>
                    <div class="qty">
                        <button type="button" onclick="kurang(${id})">−</button>
                        <span>${keranjang[id]}</span>
                        <button type="button" onclick="tambah(${id})">+</button>
                    </div>
                </div>`;
        }).join("");
    }

    document.getElementById("total").textContent = rupiah(hitungTotal());
    document.getElementById("tombolPesan").disabled = ids.length === 0;
}

// ===== TOGGLE CART =====
function toggleCart() {
    document.getElementById("keranjang").classList.toggle("open");
    document.getElementById("cartOverlay").classList.toggle("open");
    document.body.style.overflow =
        document.getElementById("keranjang").classList.contains("open") ? "hidden" : "";
}

// ===== NAVBAR SCROLL =====
window.addEventListener("scroll", () => {
    document.getElementById("navbar").classList.toggle("scrolled", window.scrollY > 50);
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener("click", (e) => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute("href"));
        if (target) {
            target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
    });
});

// ===== EVENT LISTENERS =====
document.getElementById("metode").addEventListener("change", (e) => {
    const alamat = document.getElementById("alamat");
    const antar = e.target.value === "Antar ke alamat";
    alamat.hidden = !antar;
    alamat.required = antar;
});

document.getElementById("formPesan").addEventListener("submit", (e) => {
    e.preventDefault();

    const nama    = document.getElementById("nama").value.trim();
    const hp      = document.getElementById("hp").value.trim();
    const metode  = document.getElementById("metode").value;
    const alamat  = document.getElementById("alamat").value.trim();
    const catatan = document.getElementById("catatan").value.trim();

    const daftar = Object.entries(keranjang).map(([id, qty]) => {
        const item = menu.find(m => m.id == id);
        return `- ${item.nama} x${qty} = ${rupiah(item.harga * qty)}`;
    }).join("\n");

    let pesan = `Halo Coffeeshop NKWH, saya mau pesan:\n\n${daftar}\n\n` +
                `Total: ${rupiah(hitungTotal())}\n\n` +
                `Nama: ${nama}\nNo. HP: ${hp}\nMetode: ${metode}`;
    if (metode === "Antar ke alamat") pesan += `\nAlamat: ${alamat}`;
    if (catatan) pesan += `\nCatatan: ${catatan}`;

    // Simpan pesanan ke localStorage
    const pesanan = {
        id: Date.now(),
        waktu: new Date().toLocaleString("id-ID"),
        nama,
        hp,
        metode,
        alamat: metode === "Antar ke alamat" ? alamat : "",
        catatan,
        items: Object.entries(keranjang).map(([id, qty]) => {
            const item = menu.find(m => m.id == id);
            return { nama: item.nama, qty, harga: item.harga, subtotal: item.harga * qty };
        }),
        total: hitungTotal(),
        status: "baru"
    };

    const daftarPesanan = JSON.parse(localStorage.getItem("pesanan_nkwh") || "[]");
    daftarPesanan.push(pesanan);
    localStorage.setItem("pesanan_nkwh", JSON.stringify(daftarPesanan));

    // Reset keranjang
    Object.keys(keranjang).forEach(k => delete keranjang[k]);
    tampilkanKeranjang();
    updateBadge();
    toggleCart();
    document.getElementById("formPesan").reset();
    document.getElementById("alamat").hidden = true;

    // Tampilkan notifikasi sukses
    showNotif("Pesanan berhasil dikirim! ✅");
});

// ===== NOTIFIKASI =====
function showNotif(msg) {
    const notif = document.createElement("div");
    notif.className = "notif";
    notif.textContent = msg;
    document.body.appendChild(notif);
    setTimeout(() => notif.classList.add("show"), 10);
    setTimeout(() => {
        notif.classList.remove("show");
        setTimeout(() => notif.remove(), 300);
    }, 3000);
}

// ===== INIT =====
document.getElementById("tahun").textContent = new Date().getFullYear();
tampilkanMenu();

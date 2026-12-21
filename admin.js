// ===== DATA MENU (sama dengan script.js) =====
const menu = [
    { id: 1,  nama: "Americano",         harga: 18000, img: "img/americano.jpg",    cat: "kopi" },
    { id: 2,  nama: "Caffe Latte",       harga: 22000, img: "img/latte.jpg",        cat: "kopi" },
    { id: 3,  nama: "Cappuccino",        harga: 22000, img: "img/cappuccino.jpg",   cat: "kopi" },
    { id: 4,  nama: "Caramel Macchiato", harga: 26000, img: "img/macchiato.jpg",    cat: "kopi" },
    { id: 5,  nama: "Vietnam Drip",      harga: 17000, img: "img/vietnam-drip.jpg", cat: "kopi" },
    { id: 11, nama: "Espresso",          harga: 15000, img: "img/espresso.jpg",     cat: "kopi" },
    { id: 12, nama: "Mocha",             harga: 25000, img: "img/mocha.jpg",        cat: "kopi" },
    { id: 13, nama: "Affogato",          harga: 28000, img: "img/affogato.jpg",     cat: "kopi" },
    { id: 6,  nama: "Matcha Latte",      harga: 24000, img: "img/matcha.jpg",       cat: "nonkopi" },
    { id: 7,  nama: "Chocolate Ice",     harga: 20000, img: "img/chocolate.jpg",    cat: "nonkopi" },
    { id: 14, nama: "Taro Latte",        harga: 23000, img: "img/taro.jpg",         cat: "nonkopi" },
    { id: 15, nama: "Red Velvet",        harga: 25000, img: "img/redvelvet.jpg",    cat: "nonkopi" },
    { id: 16, nama: "Thai Tea",          harga: 20000, img: "img/thaitea.jpg",      cat: "nonkopi" },
    { id: 17, nama: "Lemon Tea",         harga: 15000, img: "img/lemontea.jpg",     cat: "nonkopi" },
    { id: 8,  nama: "Croissant Butter",  harga: 18000, img: "img/croissant.jpg",    cat: "makanan" },
    { id: 9,  nama: "French Fries",      harga: 15000, img: "img/fries.jpg",        cat: "makanan" },
    { id: 10, nama: "Donat Gula",        harga: 12000, img: "img/donat.jpg",        cat: "makanan" },
    { id: 18, nama: "Roti Bakar",        harga: 16000, img: "img/rotibakar.jpg",    cat: "makanan" },
    { id: 19, nama: "Pisang Goreng",     harga: 14000, img: "img/pisanggoreng.jpg", cat: "makanan" },
    { id: 20, nama: "Nasi Goreng",       harga: 22000, img: "img/nasigoreng.jpg",   cat: "makanan" }
];

const rupiah = (n) => "Rp" + n.toLocaleString("id-ID");

// ===== AMBIL PESANAN =====
function getPesanan() {
    return JSON.parse(localStorage.getItem("pesanan_nkwh") || "[]");
}

function savePesanan(data) {
    localStorage.setItem("pesanan_nkwh", JSON.stringify(data));
}

// ===== NAVIGASI =====
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + page).classList.add('active');

    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    const navItem = document.querySelector(`.nav-item[data-page="${page}"]`);
    if (navItem) navItem.classList.add('active');

    const titles = { dashboard: "Dashboard", pesanan: "Semua Pesanan", menu: "Kelola Menu" };
    document.getElementById('pageTitle').textContent = titles[page] || page;

    if (page === "dashboard") renderDashboard();
    if (page === "pesanan") renderPesanan();
    if (page === "menu") renderMenu();

    // Tutup sidebar di mobile
    document.getElementById('sidebar').classList.remove('open');
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('open');
}

// ===== DASHBOARD =====
function renderDashboard() {
    const pesanan = getPesanan();
    const baru = pesanan.filter(p => p.status === "baru");
    const proses = pesanan.filter(p => p.status === "diproses");
    const selesai = pesanan.filter(p => p.status === "selesai");
    const totalPendapatan = selesai.reduce((s, p) => s + p.total, 0);

    document.getElementById("statTotal").textContent = pesanan.length;
    document.getElementById("statBaru").textContent = baru.length;
    document.getElementById("statProses").textContent = proses.length;
    document.getElementById("statPendapatan").textContent = rupiah(totalPendapatan);

    // Pesanan terbaru (5 terakhir)
    const terbaru = [...pesanan].reverse().slice(0, 5);
    const container = document.getElementById("pesananTerbaru");

    if (terbaru.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <p>Belum ada pesanan masuk</p>
            </div>`;
        return;
    }

    container.innerHTML = terbaru.map(p => `
        <div class="order-row">
            <span class="order-id">#${String(p.id).slice(-4)}</span>
            <div>
                <span class="order-nama">${p.nama}</span><br>
                <span class="order-waktu">${p.waktu}</span>
            </div>
            <span class="order-total">${rupiah(p.total)}</span>
            <span class="badge-status badge-${p.status}">${statusLabel(p.status)}</span>
            <button class="btn-action btn-detail" onclick="lihatDetail(${p.id})">Detail</button>
        </div>
    `).join("");
}

// ===== PESANAN =====
function renderPesanan() {
    const pesanan = getPesanan();
    const filter = document.getElementById("filterStatus").value;
    const filtered = filter === "semua" ? pesanan : pesanan.filter(p => p.status === filter);
    const sorted = [...filtered].reverse();

    const container = document.getElementById("daftarPesanan");

    if (sorted.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span>📭</span>
                <p>Tidak ada pesanan${filter !== "semua" ? " dengan status ini" : ""}</p>
            </div>`;
        return;
    }

    container.innerHTML = sorted.map(p => `
        <div class="order-row">
            <span class="order-id">#${String(p.id).slice(-4)}</span>
            <div>
                <span class="order-nama">${p.nama}</span><br>
                <span class="order-waktu">${p.waktu}</span>
            </div>
            <span class="order-total">${rupiah(p.total)}</span>
            <span class="badge-status badge-${p.status}">${statusLabel(p.status)}</span>
            <div class="action-group">
                ${p.status === "baru" ? `<button class="btn-action btn-proses" onclick="ubahStatus(${p.id},'diproses')">Proses</button>` : ""}
                ${p.status === "diproses" ? `<button class="btn-action btn-selesai" onclick="ubahStatus(${p.id},'selesai')">Selesai</button>` : ""}
                ${p.status !== "batal" && p.status !== "selesai" ? `<button class="btn-action btn-batalkan" onclick="ubahStatus(${p.id},'batal')">Batal</button>` : ""}
                <button class="btn-action btn-detail" onclick="lihatDetail(${p.id})">Detail</button>
            </div>
        </div>
    `).join("");
}

// ===== UBAH STATUS =====
function ubahStatus(id, status) {
    const pesanan = getPesanan();
    const idx = pesanan.findIndex(p => p.id === id);
    if (idx !== -1) {
        pesanan[idx].status = status;
        savePesanan(pesanan);
        renderPesanan();
        renderDashboard();
    }
}

// ===== HAPUS SEMUA =====
function hapusSemua() {
    if (confirm("Yakin ingin menghapus semua pesanan?")) {
        localStorage.removeItem("pesanan_nkwh");
        renderPesanan();
        renderDashboard();
    }
}

// ===== DETAIL MODAL =====
function lihatDetail(id) {
    const pesanan = getPesanan();
    const p = pesanan.find(o => o.id === id);
    if (!p) return;

    document.getElementById("modalBody").innerHTML = `
        <div class="detail-row">
            <span class="detail-label">ID Pesanan</span>
            <span class="detail-value">#${String(p.id).slice(-4)}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Waktu</span>
            <span class="detail-value">${p.waktu}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Nama</span>
            <span class="detail-value">${p.nama}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">No. HP</span>
            <span class="detail-value">${p.hp}</span>
        </div>
        <div class="detail-row">
            <span class="detail-label">Metode</span>
            <span class="detail-value">${p.metode}</span>
        </div>
        ${p.alamat ? `<div class="detail-row"><span class="detail-label">Alamat</span><span class="detail-value">${p.alamat}</span></div>` : ""}
        ${p.catatan ? `<div class="detail-row"><span class="detail-label">Catatan</span><span class="detail-value">${p.catatan}</span></div>` : ""}
        <div class="detail-row">
            <span class="detail-label">Status</span>
            <span class="badge-status badge-${p.status}">${statusLabel(p.status)}</span>
        </div>

        <div class="detail-items">
            <h4>Pesanan:</h4>
            ${p.items.map(i => `
                <div class="detail-item">
                    <span>${i.nama} x${i.qty}</span>
                    <span>${rupiah(i.subtotal)}</span>
                </div>
            `).join("")}
        </div>

        <div class="detail-total">
            <span>Total</span>
            <span>${rupiah(p.total)}</span>
        </div>

        <div class="detail-actions">
            ${p.status === "baru" ? `<button class="btn-proses" onclick="ubahStatus(${p.id},'diproses');tutupModal();renderPesanan()">🔄 Proses</button>` : ""}
            ${p.status === "diproses" ? `<button class="btn-selesai" onclick="ubahStatus(${p.id},'selesai');tutupModal();renderPesanan()">✅ Selesai</button>` : ""}
            ${p.status !== "batal" && p.status !== "selesai" ? `<button class="btn-batalkan" onclick="ubahStatus(${p.id},'batal');tutupModal();renderPesanan()">❌ Batal</button>` : ""}
        </div>
    `;

    document.getElementById("modal").classList.add("open");
    document.getElementById("modalOverlay").classList.add("open");
}

function tutupModal() {
    document.getElementById("modal").classList.remove("open");
    document.getElementById("modalOverlay").classList.remove("open");
}

// ===== RENDER MENU =====
function renderMenu() {
    const container = document.getElementById("daftarMenu");
    container.innerHTML = menu.map((m, i) => `
        <div class="menu-row">
            <span style="color:var(--text-muted);font-size:.8rem">${i + 1}</span>
            <img src="${m.img}" alt="${m.nama}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2250%22 height=%2240%22><rect fill=%22%23f0ebe5%22 width=%2250%22 height=%2240%22/><text x=%2225%22 y=%2225%22 text-anchor=%22middle%22 font-size=%2218%22>☕</text></svg>'">
            <span style="font-weight:600">${m.nama}</span>
            <span class="menu-cat cat-${m.cat}">${m.cat}</span>
            <span style="font-weight:700;color:var(--accent)">${rupiah(m.harga)}</span>
        </div>
    `).join("");
}

// ===== HELPER =====
function statusLabel(s) {
    const labels = { baru: "Baru", diproses: "Diproses", selesai: "Selesai", batal: "Dibatalkan" };
    return labels[s] || s;
}

// ===== AUTO REFRESH =====
setInterval(() => {
    const activePage = document.querySelector('.page.active');
    if (activePage.id === "page-dashboard") renderDashboard();
    if (activePage.id === "page-pesanan") renderPesanan();
}, 3000);

// ===== INIT =====
renderDashboard();

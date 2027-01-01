# Kopi Saji POS

Aplikasi kasir berbasis web untuk kafe kecil hingga menengah. Dibangun murni dengan HTML, CSS, dan JavaScript — tanpa framework, tanpa backend, langsung jalan di browser.

![Preview Kopi Saji POS](preview.png)

---

## Tentang Proyek

Kopi Saji POS dibuat sebagai solusi kasir harian yang ringan dan cepat. Tidak perlu install apapun — cukup buka file `index.html` di browser, login, dan mulai proses pesanan. Semua data tersimpan di memori selama sesi berlangsung.

Tampilan menggunakan desain Bento dengan palet pastel dan aksen coral, cukup nyaman dipakai kasir dalam kondisi kerja yang cepat.

---

## Fitur

**Kasir & Menu**
- Katalog produk dengan filter kategori (Kopi, Non-Kopi, Pastry)
- Pencarian menu real-time
- Tambah/kurangi item ke keranjang langsung dari kartu produk
- Animasi feedback per kartu, tanpa kedip seluruh halaman saat interaksi

**Keranjang & Pembayaran**
- Input nama pelanggan atau nomor meja (opsional)
- Toggle pajak PB1 10%
- Tiga metode pembayaran: Tunai, QRIS, Debit
- Kalkulasi kembalian otomatis dengan tombol nominal cepat (20rb, 50rb, 100rb)

**Struk**
- Struk pembayaran muncul otomatis setelah transaksi selesai
- Siap cetak langsung dari browser

**Riwayat Transaksi**
- Tabel lengkap semua transaksi shift hari ini
- Filter berdasarkan metode pembayaran
- Pencarian berdasarkan ID, nama pelanggan, atau nama menu
- Cetak ulang struk transaksi lama
- Ekspor ke CSV (kompatibel Excel)

**Ringkasan Harian**
- KPI: total omzet, jumlah transaksi, item terjual, komposisi metode bayar
- Kontribusi omzet per kategori
- Distribusi metode pembayaran dalam persentase
- 5 menu terlaris berdasarkan qty terjual

**Kelola Stok & Menu**
- Pantau status stok semua produk dengan indikator visual
- Tambah/kurangi stok langsung dari grid
- Tambah menu baru via form modal

**Pengaturan**
- Nama toko, alamat, nomor telepon (muncul di struk)
- Nama kasir aktif
- Default pajak on/off
- Target omzet dan transaksi harian (dipakai di progress bar KPI)

---

## Stack

| Teknologi | Fungsi |
|---|---|
| HTML5 | Struktur halaman |
| [Tailwind CSS](https://tailwindcss.com) (CDN) | Utility classes layout dan spacing |
| Custom CSS | Animasi, tooltip, bento card style |
| Vanilla JavaScript | Semua logika aplikasi |
| [Lucide Icons](https://lucide.dev) (CDN) | Icon set |
| [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) | Tipografi |

Tidak ada build step, tidak ada `npm install`, tidak ada database.

---

## Cara Pakai

```bash
# Clone repo
git clone https://github.com/Handika27/kopi-saji-pos.git

# Buka di browser
cd kopi-saji-pos
start index.html
```

Atau pakai Live Server di VS Code untuk reload otomatis.

Login: isi nama kasir bebas atau kosongkan, lalu klik **Masuk ke Dashboard**. Tidak ada autentikasi nyata, ini mode demo lokal.

---

## Struktur File

```
kopi-saji-pos/
├── index.html      # Seluruh markup UI
├── style.css       # Custom styles, animasi, tooltip
├── script.js       # State management dan semua logika
├── preview.png     # Screenshot preview
└── README.md
```

---

## Catatan

- Data tidak persisten, refresh halaman berarti data reset
- Layout optimal di desktop (1024px ke atas), mobile tersedia tapi tidak diprioritaskan
- Mode demo: tidak ada autentikasi nyata, tidak ada koneksi server

---

## Lisensi

MIT

# MobilMudah (v2)

**MobilMudah** ("Cari & Jual Mobil Tanpa Ribet") adalah website marketplace otomotif scroll-first premium yang dirancang khusus untuk pasar Indonesia. Website ini didesain agar sangat intuitif, responsif, dan interaktif dengan alur penjelajahan vertikal yang mulus.

## 🌟 Fitur Utama

- **Ultra-Lean Navigation:** Menu navigasi minimalis, sticky, dan blur glassmorphism untuk mempercepat navigasi.
- **Hero & Advanced Filters (Zone 1):** Dilengkapi pencarian filter standar (Lokasi, Merek, Harga) dan laci spesifikasi lanjutan (Transmisi, Warna, Bahan Bakar, Kilometer).
- **Featured Showroom (Zone 2):** Katalog interaktif dengan 6 unit mobil pilihan terpopuler di Indonesia, lengkap dengan integrasi filter dinamis.
- **Wizard Tukar Tambah (Zone 3 - Kiri):** Formulir 3 langkah instan untuk menghitung perkiraan harga jual mobil lama Anda secara otomatis.
- **Kalkulator Kredit (Zone 3 - Kanan):** Simulasi perhitungan cicilan per bulan secara real-time dengan parameter harga mobil, tenor, dan DP.
- **Interactive SCBD Map (Zone 4):** Peta Leaflet SCBD Jakarta interaktif yang terintegrasi penuh tanpa menggunakan API Key berbayar.
- **Floating WhatsApp:** Tombol chat melayang dengan animasi berdenyut (pulse) untuk memudahkan pembeli menghubungi customer service resmi.

## 🛠️ Tech Stack

- **Markup:** HTML5 (Semantic SEO)
- **Styling:** Tailwind CSS v4 (Browser compilation via play CDN)
- **Custom CSS:** Vanilla CSS (`index.css`)
- **Logic:** Vanilla JavaScript (`app.js`)
- **Mapping:** Leaflet.js
- **Assets:** AI-Generated premium images located in `assets/`

## 🚀 Cara Menjalankan

Cukup buka file `index.html` langsung di browser Anda, atau jalankan menggunakan server lokal:
```bash
# Contoh menggunakan python http server
python -m http.server 8080
```
Akses di browser melalui `http://localhost:8080`.

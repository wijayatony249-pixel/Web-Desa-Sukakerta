# Website Desa Sukakerta (React + Vite + Tailwind)

## Menjalankan
Butuh Node.js 20 atau lebih baru.

    npm install
    npm run dev        # buka alamat yang tampil, biasanya http://localhost:5173
    npm run build      # hasil jadi ada di folder dist

## Memasang online
Unggah folder `dist` (hasil `npm run build`) ke Netlify atau Vercel. File `public/_redirects` dan `vercel.json` sudah menyiapkan agar alamat seperti /berita tetap terbuka.

## Cara memperbarui isi
Semua isi ada di `src/data/`, tanpa perlu mengubah kode:
- `site.json`: nomor WhatsApp (`wa`, contoh `https://wa.me/62xxxxxxxxxx`), jumlah penduduk, batas wilayah
- `layanan.json`: daftar layanan surat
- `perangkat.json`: isi `n` dengan nama perangkat desa
- `sekolah.json`: data sekolah; foto ditaruh di `public/foto/` (format .webp)
- `berita.json`: tambah berita baru (kategori: Pembangunan, Sosial, Pendidikan, Kesehatan)

## Struktur
- `src/pages/`: Home, Profil, Pemerintahan, Layanan, Potensi (sekolah), Berita
- `src/components/`: Layout (menu dan footer), ui (komponen bersama)

## Belum ada
Halaman Transparansi APBDes, foto SDN Cisugih, nomor WhatsApp, syarat tiap surat, nama perangkat desa.
# Web-Desa-Sukakerta

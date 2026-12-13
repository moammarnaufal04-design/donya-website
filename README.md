# donya-website

Website PT DONYA TRANS NUSANTARA. Situs statis (tanpa database), di-hosting di Vercel. Setiap push ke `main` langsung tayang.

## Isi folder

- `index.html`: halaman utama. Semua teks dan produk ada di sini.
- `credits.html`: daftar sumber dan lisensi foto stok. Wajib ada, karena beberapa lisensi (CC BY, CC BY-SA) meminta nama pembuatnya dicantumkan.
- `images/`: semua foto (format `.webp`).
- `brand/`: logo vektor (ikon, logo lengkap, logo putih).
- `assets/`: CSS dan JS tampilan. Tidak perlu diubah.

## Cara update tanpa Claude (lewat GitHub di browser)

1. Buka repo di github.com, lalu klik `index.html`, lalu ikon pensil (Edit).
2. Cari produknya dengan Ctrl+F dan ketik `PRODUCT:`. Setiap produk adalah satu blok `<article class="tile">`.
   - **Ganti nama:** ubah teks di dalam `<h3>...</h3>`.
   - **Ganti spesifikasi:** ubah teks tiap `<li>` di dalam `<ul class="chips">`. Chip pertama berwarna hijau, isi dengan kadar air.
   - **Ganti foto:** unggah foto baru ke folder `images/` (tombol Add file, lalu Upload files), lalu ubah `src="images/nama-foto.webp"`. Foto `.jpg` juga bisa dipakai.
   - **Tambah produk:** salin satu blok `<article ...>...</article>` utuh, tempel di bawahnya, lalu ubah isinya.
   - **Hapus produk:** hapus satu blok `<article ...>...</article>` utuh, beserta baris komentar `<!-- PRODUCT: ... -->` di atasnya.
3. Klik Commit changes. Dalam 1 sampai 2 menit Vercel menayangkan versi baru.

Catatan:

- Kalau jumlah produk berubah, ubah juga angkanya di bagian "Four product groups" (`8 products`, dan seterusnya), di kalimat hero ("twenty-two"), dan di daftar fakta hero ("22 in four groups").

## Galeri, banner, dan company profile

- **Tambah foto galeri:** taruh foto di `images/gallery/`, lalu salin satu baris `<button class="gallery__item" ...>`. Isi `data-cat` dengan `stuffing`, `warehouse`, atau `products`.
- **Foto banner:** tiga file `images/hero-1.webp`, `hero-2.webp`, dan `hero-3.webp`. Foto berganti tiap 5 detik. Ganti filenya dengan ukuran 1920x1080 kalau mau.
- **Company profile (PDF):** file `files/PT-Donya-Trans-Nusantara-Company-Profile.pdf`. Untuk memperbarui, upload PDF baru dengan nama yang persis sama.
- Kalau memakai foto stok baru, tambahkan juga sumber dan lisensinya di `credits.html`.
- Tulis "PT DONYA TRANS NUSANTARA" tanpa titik setelah PT.

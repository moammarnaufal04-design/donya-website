# donya-website

Website PT DONYA TRANS NUSANTARA. Situs statis (tanpa database), di-hosting di Vercel. Setiap push ke `main` langsung tayang.

## Isi folder

- `index.html`: halaman utama. Semua teks dan produk ada di sini.
- `credits.html`: daftar sumber dan lisensi foto stok. Wajib ada, karena beberapa lisensi (CC BY, CC BY-SA) meminta nama pembuatnya dicantumkan.
- `images/`: semua foto (format `.webp`).
- `brand/`: logo vektor (ikon, logo lengkap, logo putih).
- `legal.html`: halaman legalitas.
- `fonts/`: huruf Archivo dan Hanken Grotesk, dimuat dari website sendiri.
- `vercel.json`: pengaturan keamanan dan cache di server.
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
- **Foto banner:** tiga file `images/hero-1.webp`, `hero-2.webp`, dan `hero-3.webp`. Foto berganti tiap 6 detik. Ganti filenya dengan ukuran 1920x1080 kalau mau.
- **Company profile (PDF):** file `files/PT-Donya-Trans-Nusantara-Company-Profile.pdf`. Untuk memperbarui, upload PDF baru dengan nama yang persis sama.
- Foto stok baru: pilih yang bebas tanpa wajib kredit (Pexels, Unsplash, CC0). Foto berlisensi CC BY atau CC BY-SA wajib dicatat di `credits.html`.
- Tulis "PT DONYA TRANS NUSANTARA" tanpa titik setelah PT.

## Keamanan dan cache (`vercel.json`)

- Browser hanya boleh menjalankan skrip dari website ini sendiri. Kalau nanti mau memasang layanan luar (Google Analytics, YouTube, peta, live chat), alamatnya harus ditambahkan dulu ke `Content-Security-Policy`. Kalau tidak, layanan itu diblokir.
- Skrip tidak boleh ditulis langsung di HTML; simpan sebagai file di `js/`.
- Foto disimpan browser pengunjung selama 1 hari. Kalau mengganti foto dengan nama file yang sama, tambahkan `?v=2` (lalu `?v=3`, dan seterusnya) di belakang namanya pada `index.html`.

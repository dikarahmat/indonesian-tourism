# Indonesian Tourism

Tugas Studi Kasus Pertemuan XXI, Pemrograman Web.
Dika Rahmat Fadillah, NIM 241011400525, Universitas Pamulang.

## Struktur folder
```
indonesian-tourism/
├── index.html      Beranda dan menu navigasi
├── budaya.html     Kebudayaan Indonesia
├── wisata.html     Tempat wisata terbaik
├── hotel.html      Daftar hotel (filter kota, urut harga)
├── pesan.html      Transaksi: form, hitung total, voucher, riwayat
├── css/style.css   Seluruh gaya
├── js/data.js      Data budaya, destinasi, hotel (ubah teks dan harga di sini)
├── js/app.js       Header, footer, render kartu, foto, logika transaksi
└── img/            Ilustrasi cadangan jika foto gagal dimuat
```

## Deploy
Unggah seluruh isi folder ke Netlify, Vercel, GitHub Pages, atau Cloudflare Pages. Tidak perlu build. `index.html` harus berada di root.

## Foto
Foto diambil dari Wikipedia dan Wikimedia Commons saat halaman dibuka (perlu internet).
Untuk mengganti foto sebuah item, isi `foto:"img/namafile.jpg"` pada item tersebut di `js/data.js`,
atau ubah judul artikel pada objek `WP` di `js/app.js`.

## Sebelum dikumpulkan
Identitas (nama, NIM, kampus) ada di footer: `js/app.js`, cari "NIM".

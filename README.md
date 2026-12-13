# Pintasan (shortcut) aplikasi SIGAP lewat GitHub Pages

Halaman kecil ini membuat **ikon SIGAP** di layar utama HP atau komputer. Saat ikon diketuk, aplikasi SIGAP (Google Apps Script) langsung terbuka. Gratis, tanpa server.

Data SIGAP **tidak** disimpan di GitHub. Semua data tetap di Google Sheets. Halaman ini hanya berisi logo dan alamat aplikasi.

## Isi folder

| File | Fungsi |
|---|---|
| `index.html` | Halaman pintasan. **Satu-satunya yang perlu diubah**: alamat aplikasi (`URL_SIGAP`). |
| `manifest.webmanifest` | Nama, warna, dan ikon aplikasi (agar bisa "diinstal"). |
| `sw.js` | Pelengkap agar bisa diinstal sebagai aplikasi. |
| `sigap-*.png`, `favicon.ico` | Ikon SIGAP. |

## Langkah pemasangan (sekali saja, ±10 menit)

1. **Ambil alamat aplikasi SIGAP.** Di spreadsheet, buka menu **SIGAP → Tampilkan URL aplikasi**. Salin alamatnya (berakhiran `/exec`).
2. **Buat akun GitHub** (jika belum) di https://github.com, lalu masuk.
3. **Buat repositori baru:** klik **+** (kanan atas) → **New repository**.
   - *Repository name*: `sigap`
   - Pilih **Public**. GitHub Pages gratis hanya untuk repositori publik. Isinya hanya logo dan alamat aplikasi; aplikasinya tetap terlindungi login SIGAP.
   - Klik **Create repository**.
4. **Unggah file:** di halaman repositori, klik **uploading an existing file** (atau **Add file → Upload files**). Seret **semua file** dari folder ini (bukan foldernya), lalu klik **Commit changes**.
5. **Isi alamat aplikasi:** klik file `index.html` → ikon **pensil (Edit)**. Cari baris
   `var URL_SIGAP = 'TEMPEL_URL_APLIKASI_DI_SINI';`
   lalu ganti tulisan `TEMPEL_URL_APLIKASI_DI_SINI` dengan alamat dari langkah 1 (tanda kutip tetap ada). Klik **Commit changes**.
6. **Aktifkan GitHub Pages:** **Settings → Pages**. Pada *Build and deployment*, *Source* = **Deploy from a branch**, *Branch* = **main** dan folder **/ (root)** → **Save**.
7. Tunggu 1–2 menit. Alamat pintasan muncul di bagian atas halaman Settings → Pages, misalnya
   `https://NAMAPENGGUNA.github.io/sigap/`

## Memasang ikon di perangkat

Buka alamat `https://NAMAPENGGUNA.github.io/sigap/` di perangkat masing-masing, lalu:

- **HP Android (Chrome):** menu **⋮** → **Instal aplikasi** (atau **Tambahkan ke layar utama**). Bisa juga tekan tombol **Pasang di perangkat ini** jika muncul.
- **iPhone/iPad (Safari):** tombol **Bagikan** → **Tambah ke Layar Utama**.
- **Komputer (Chrome/Edge):** klik ikon **Instal** di ujung kanan kolom alamat, atau menu **⋮** → **Simpan dan bagikan** → **Instal halaman sebagai aplikasi**.

Ikon **SIGAP** muncul di layar utama atau desktop. Ketuk ikon itu, dan SIGAP langsung terbuka.

## Bonus: ikon di tab browser SIGAP

Di aplikasi SIGAP, buka **Pengaturan & Log → URL ikon tab browser**, isi
`https://NAMAPENGGUNA.github.io/sigap/sigap-32.png`, lalu **Simpan Pengaturan**. Logo SIGAP akan tampil di tab browser.

## Jika alamat aplikasi berubah

Alamat `/exec` **tetap sama** selama Anda memperbarui lewat **Terapkan → Kelola deployment → Edit → Versi baru**. Jika suatu saat membuat *deployment baru* (alamat berubah), cukup ubah lagi `URL_SIGAP` di `index.html` (langkah 5). Ikon yang sudah terpasang di perangkat tidak perlu dipasang ulang.

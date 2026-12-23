# ArahKarya — Visual & Rekrutmen Demo V3

## Yang baru
- Hero: foto mahasiswa merayakan proyek (menggantikan ilustrasi 1–4 dan bintang).
- Blok editorial dengan foto dan ajakan mencoba simulasi; foto disimpan lokal sebagai WebP.
- Penyempurnaan CSS responsif, tipografi, hover, focus-visible, reduced-motion.
- Magang: formulir lamaran demo (nama, email, portofolio, motivasi, nama file CV) dan pelacakan status.
- `rekruter-demo.html`: panel rekruter simulasi untuk mengubah status lamaran pada browser yang sama.
- Templat CV, surat lamaran, portofolio tersedia dalam DOCX (editable) dan PDF (referensi).

## PENTING: batasan sistem
- Lowongan di `js/data.js` adalah data CONTOH, bukan daftar lowongan terverifikasi.
- Tidak ada backend/database/autentikasi/unggah berkas/akun perusahaan yang terverifikasi.
- Form lamaran **tidak mengirim** lamaran ke perusahaan. Status diubah di panel demo lokal, bukan oleh HRD sungguhan.
- `localStorage` tidak aman untuk data pelamar sebenarnya. Gunakan data fiktif untuk demo.
- Untuk produksi diperlukan backend, database, autentikasi dan otorisasi perusahaan, unggah CV aman, consent, notifikasi, dan sumber lowongan terverifikasi.

## Jalankan
1. Ekstrak ZIP dan buka folder `arahkarya` di VS Code.
2. Jalankan `index.html` menggunakan ekstensi Live Server.
3. Buka `magang.html` → klik Lamar → isi data fiktif → kirim demo.
4. Buka `rekruter-demo.html` pada browser yang sama → ubah status → kembali ke `magang.html`.
5. Unduh DOCX/PDF dari bagian Templat persiapan.

## Pengujian
- `node --check` pada JavaScript yang dimodifikasi: lulus.
- DOCX dan PDF dihasilkan, PDF masing-masing satu halaman; CV dirender untuk inspeksi.
- Pengujian browser otomatis tidak dapat dilakukan di lingkungan ini karena Chromium memblokir navigasi; periksa sendiri alur lengkap di Live Server.

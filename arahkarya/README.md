# ArahKarya V11

Website eksplorasi jurusan dan karier untuk pelajar dan mahasiswa. Proyek Desain Web PTIK FKIP UNS, dikembangkan dari V10.

## Menu dan profil di V11

- Tamu mendapat tiga menu utama: Beranda, Tes Minat, dan Jelajahi Bidang. Hasil tes, jalur karier, dan proyek per bidang dapat dicoba tanpa akun.
- Setelah masuk atau daftar, menu Rencana Saya, Komunitas, serta Magang & Lowongan ikut tampil pada desktop dan ponsel. Tab Konsultasi ada di Komunitas.
- Saat tamu membuka fitur akun, halaman masuk menyimpan tujuan termasuk bidang dan tab yang dipilih. Jika ada progres tamu, pengguna dapat memilih untuk menyalinnya ke bagian profil lokal yang kosong.
- Untuk membandingkan kedua tampilan, buka menu saat menjadi tamu, daftar memakai data contoh, lalu pilih Keluar dari menu profil. Profil demo dan progres akun berlaku di browser yang sama.


## Perubahan V10

- Menu di ponsel terbuka sebagai panel setinggi layar. Dalam posisi tegak, seluruh tujuan tampil dalam satu daftar dan tombol akun berada di bagian bawah.
- Saat halaman digulir, bagian yang baru terlihat muncul perlahan. Tautan antarbagiannya memakai guliran halus dan mengikuti pengaturan pengurangan gerak perangkat.
- Dua keterangan di bawah kolom CV dihapus dari formulir latihan melamar magang.

## Menjalankan website

Ekstrak ZIP lalu buka folder `arahkarya` di VS Code. Klik kanan `index.html` dan pilih **Open with Live Server**. Alternatifnya, jalankan perintah berikut dari folder yang berisi `index.html`.

```bash
python -m http.server 8000
```

Buka http://localhost:8000. Situs dapat disajikan oleh hosting statis. Bootstrap, ikon, font, gambar, dan templat sudah ada dalam folder proyek.

## Mencoba alur utama

1. Buka **Jelajahi Bidang**, pilih salah satu bidang, lalu klik **Mulai Simulasi**. Tombol langsung menuju proyek pilihan. Tautan lama dengan parameter bidang juga diteruskan ke studio yang sesuai.
2. Kerjakan pesanan pertama lalu tekan **Kirim draf ke klien**. Jika draf memenuhi kriteria, klien memberi perubahan tugas. Selesaikan revisi lalu kirim untuk memperoleh ringkasan serah terima.
3. Buka **Pertanyaan kasus**. Setiap studio punya dua keputusan yang dapat dicoba kembali, beserta penjelasan.
4. Isi **Apa yang ingin kamu latih lagi?** lalu buka rencana belajar. Untuk rencana baru, refleksi menjadi usulan tujuan yang bisa diedit.
5. Untuk rekomendasi personal, selesaikan 12 pertanyaan tes minat di beranda. Kartu rekomendasi, tabel perbandingan, dan jalur karier menyediakan pintasan ke bidang yang sesuai.

| Bidang | Proyek dan hasil |
|---|---|
| Desain Grafis | Tata teks poster dengan seret atau panah keyboard, ubah ukuran, palet dan font, sisipkan foto lokal, lalu periksa revisi lokasi dan ekspor ke SVG atau PNG. |
| Pengembangan Web | Perbaiki kode dan tautan kartu profil, lihat pratinjau halaman, tambahkan jalur kontak, dan uji lebar halaman yang dirender pada 375 serta 320 piksel. |
| Analisis Data | Sunting pesanan harian, baca grafik, identifikasi puncak, dan ajukan rekomendasi stok. Simulasikan produksi setelah ada prapesanan tambahan. Data bisa diekspor dalam CSV. |
| Analisis Bisnis | Pilih fitur dalam sprint dengan batas 10 poin, tinjau dampaknya, lalu susun ulang papan sprint saat kapasitas turun dan sekolah membutuhkan akses offline. |
| Konten & Komunikasi | Tulis pesan perekrutan relawan untuk audiens dan kanal pilihan. Bagi anggaran uji dua kanal dan bandingkan proyeksi jangkauan dengan pendaftar. |
| Studi Kasus Kesehatan | Tanggapi pengunjung di loket, pilih cara menjaga privasi, kirim balasan, pilih tindakan pendampingan, dan serahkan catatan kebutuhan ke petugas loket. |

## Fitur V9

- **Studio Analisis Data.** Pilih hari puncak, masukkan jumlah pesanan, dan pilih strategi. Sistem mengecek ketiganya terhadap tabel yang sedang digunakan dan menampilkan dampak strategi terhadap stok. Revisi menambahkan delapan prapesanan pada hari puncak pilihan.
- **Studio Analisis Bisnis.** Pilih fitur yang ditunda dari backlog dan jelaskan trade-off. Pilihan diperiksa ulang ketika scope sprint berubah.
- **Bandingkan pengalaman saya.** Buka bagian ini dari studio atau katalog simulasi. Bandingkan hasil kerja, keinginan mencoba lagi, tantangan, serta refleksi dari dua bidang. Pilih salah satu untuk rencana belajar.
- **Konsultasi.** Buka Komunitas lalu tab Konsultasi. Pilih satu dari empat mentor, bidang dan jadwal. Sesi percakapan bercabang dapat dimulai langsung atau dilanjutkan dari Sesi saya. Rangkuman menghubungkan catatan pribadi ke studio dan rencana. Mentor, jadwal, dan tanggapan merupakan simulasi lokal.
- **Profil demo.** Saat ada progres tamu, opsi masuk/daftar dapat menyalinnya ke bagian profil yang masih kosong. Data yang sudah ada pada profil dipertahankan.
- **Lowongan.** Posisi yang telah ditutup tetap bisa dibaca. Lamaran yang sudah tercatat bisa dilihat kembali.

## Struktur dan data

- `js/projects.js` memuat brief dan 12 pertanyaan kasus. `js/project-tools.js`, `js/lab.js`, `js/client-work.js`, dan `js/project-session.js` menangani alat praktik, pemeriksaan karya, pertanyaan, dan progres.
- `js/data.js` memuat bidang, tes minat, jurusan, jalur karier, dan data latihan. Rekomendasi dan pemeriksaan proyek menggunakan aturan sederhana.
- `css/arahkarya.css` mengatur beranda, studio, katalog, dan penyesuaian visual bersama.
- Tamu menyimpan progres per tab dalam sessionStorage. Akun demo menyimpan progres per email melalui localStorage pada browser yang sama. Simulasi rekrutmen menyimpan contoh lamaran secara lokal.
- Lisensi Bootstrap, Bootstrap Icons, dan Plus Jakarta Sans disertakan dalam `assets/vendor`. Foto aktivitas mahasiswa berasal dari aset ilustratif proyek. Foto kuas berasal dari Unsplash (https://images.unsplash.com/photo-1513364776144-60967b0f800f).

## Tampilan

Tema awal mengikuti preferensi perangkat. Tombol Tampilan di footer menyimpan pilihan pengguna untuk kunjungan berikutnya. Interaksi dengan klien dan proyeksi angka merupakan skenario latihan yang berjalan di browser.

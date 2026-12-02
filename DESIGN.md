# DESIGN.md: Portofolio Alya Nasywa Herlita

## Design Read
Reading this as: Personal management, administration, and creative operations portfolio for recruiters and collaborators of Alya Nasywa Herlita, in an Editorial Gallery style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Identity & Voice
- **Owner:** Alya Nasywa Herlita
- **Location:** Kota Depok, Jawa Barat
- **Focus:** Manajemen S1 (Universitas Bina Sarana Informatika), Administrasi Kepegawaian, Operasional Usaha, Pemasaran Digital (Meta Ads, Google Ads), dan Penyuntingan Visual (Canva, Photoshop).
- **Tone:** Tenang, terstruktur, jujur, profesional, berbahasa Indonesia alami tanpa klaim berlebihan atau statistik fiktif.

## Color Palette (Light & Dark Modes)
Core palette dibatasi pada 2 warna inti netral (kertas & tinta) dan 1 warna aksen terakota hangat yang terinspirasi dari palet CV asli Alya, diperdalam agar memenuhi standar kontras WCAG AA di seluruh komponen.

### Light Mode (Editorial Ivory - Default)
- `--bg-primary`: `#F7F3ED` (kertas gading hangat, memberi kesan galeri editorial yang nyaman dibaca)
- `--bg-elevated`: `#EFE8DF` (linen hangat untuk panel sekunder, pembeda hierarki halus tanpa bayangan berat)
- `--text-primary`: `#1F1B18` (tinta espresso gelap, rasio kontras 15.47:1 di atas `#F7F3ED`)
- `--text-muted`: `#5C534A` (abu-cokelat hangat, rasio kontras 6.81:1 di atas `#F7F3ED` dan 6.19:1 di atas `#EFE8DF`)
- `--accent`: `#9E4230` (terakota tanah liat untuk aksi utama dan penanda aktif, rasio 5.80:1 di atas `#F7F3ED`)
- `--accent-ink`: `#FFFFFF` (teks di atas tombol aksen `#9E4230`, rasio 6.41:1)
- `--border`: `#8F8478` / garis halus `#CBBFB2` (batas antarbaris dan fokus interaktif >= 3:1 untuk kontrol aktif)

### Dark Mode (Espresso Atelier - Toggle)
- `--bg-primary`: `#161311` (espresso gelap hangat, konsisten dengan karakter editorial tanpa hitam pekat generik)
- `--bg-elevated`: `#211D1A` (kayu walnut gelap untuk panel sekunder dan modal)
- `--text-primary`: `#F2ECE4` (perkamen hangat, rasio kontras 15.76:1 di atas `#161311`)
- `--text-muted`: `#B8AEA3` (abu hangat terang, rasio kontras 8.47:1 di atas `#161311` dan 7.66:1 di atas `#211D1A`)
- `--accent`: `#DE836E` (terakota lembut untuk mode gelap, rasio 6.67:1 di atas `#161311` dan 6.04:1 di atas `#211D1A`)
- `--accent-ink`: `#161311` (teks gelap di atas tombol `#DE836E`, rasio 6.67:1)
- `--border`: `#6E6359` (garis pembatas yang terbaca jelas di latar gelap)

## Typography
- **Display / Headings:** `Newsreader` (serif editorial dengan ukuran optik yang rapi untuk nama dan judul bagian, memberi karakter publikasi/galeri).
- **Body / UI Controls:** `Plus Jakarta Sans` (sans-serif humanis dengan dukungan diakritik yang bersih untuk bacaan panjang, tabel pengalaman, dan label formulir).
- **Scale:** Fluid `clamp()` agar judul dan spasi beradaptasi wajar dari ponsel hingga desktop.

## Layout & Section Rhythm (RHYTHM 3)
Setiap bagian memiliki komposisi berbeda sesuai kebutuhan konten CV:
1. **Header:** Baris tunggal ringkas berisi monogram nama, tautan bagian yang nyata (`Profil`, `Pengalaman`, `Kemampuan`, `Kontak`), tombol ganti tema (`Gelap`/`Terang`), dan tombol `Kelola` (membuka panel manajemen konten Node.js). Di ponsel, tautan diringkas menjadi tombol `Menu` berlabel yang membuka laci navigasi.
2. **Hero (Asymmetric Spread):** Kolom kiri memfokuskan nama lengkap, deskripsi peran singkat, dan dua aksi nyata (`Hubungi Alya`, `Unduh CV (PDF)`); kolom kanan menampilkan bingkai potret editorial (monogram `AN` / foto unggahan asli) beserta keterangan lokasi. Tanpa eyebrow pill badge di atas H1.
3. **Profil & Pendidikan (Editorial Split):** Kolom label sempit di kiri berpasangan dengan narasi profil diri dan daftar kronologis pendidikan di kanan.
4. **Pengalaman & Karya (Numbered Curated Index):** Filter kategori fungsional (`Semua`, `Administrasi`, `Operasional`, `Pemasaran`) diikuti daftar bernomor (`01`, `02`, ...) dengan baris tipis yang dapat diklik untuk membuka detail peran atau studi kasus, bukan kartu seragam berikon.
5. **Kemampuan (Two-Column Ledger):** Daftar dua kolom memisahkan Kemampuan Teknis dan Kemampuan Non-Teknis dengan garis tipis yang tenang.
6. **Kontak & Pesan (Split Action):** Detail kontak langsung (`tel:`, `mailto:`, domisili) di kiri, dan formulir pesan nyata terhubung ke API Node.js di kanan.
7. **Footer:** Kolofon satu baris berisi identitas, tautan cepat, dan status server.

## Purpose-Gate Decisions (R-31)
- **Mengapa warna gading & terakota?** Menghormati nuansa hangat CV asli Alya sekaligus menaikkan kontras ke standar WCAG AA (> 5.8:1 untuk aksen).
- **Mengapa tidak memakai grid kartu seragam?** Daftar bernomor editorial lebih cocok untuk membaca kronologi pengalaman kerja dan studi kasus dengan hierarki yang jelas.
- **Mengapa bayangan hanya di modal/laci?** Permukaan halaman dibiarkan datar di atas kertas gading agar batas garis tipis menjadi struktur; bayangan hanya dipakai untuk memisahkan dialog/laci di atas halaman.
- **Mengapa animasi dibatasi pada transisi masuk halus dan hover garis?** Menjaga dial MOTION 2 agar fokus tetap pada keterbacaan tanpa elemen berdenyut tanpa henti.

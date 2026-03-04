# HAPI Law Firm — Pengacara & Advokat Profesional

Website resmi untuk **HAPI Law Firm: Ahmad Wandi & Associates**, sebuah firma hukum profesional berbasis di Jakarta yang berpengalaman lebih dari 15 tahun dalam menangani perkara perdata, pidana, dan korporasi di seluruh Indonesia.

Website ini **High-Converting** dan **Mobile-First**, dibangun untuk memaksimalkan retensi pengguna, konversi konsultasi legal, serta tampilan yang elegan (_premium_) dan dioptimalkan (_SEO Optimized_).

---

## 🚀 Teknologi yang Digunakan
- **React 18** + **TypeScript**
- **Vite** (Build Tool & Fast Dev Server)
- **Vanilla CSS** berbasis Sistem Desain Kustom (Design Tokens, CSS Variables, dan High-Performance Animations)
- **SVG Icons** (Custom & Embedded Lucide React)

---

## 💡 Use Case & Analisis Struktur Landing Page (Flow Mulus)

Layout halaman menggunakan tipe **"Satu Halaman Penjualan" (Single Page Landing / Sales Flow)** dengan navigasi jangkar langsung. Flow dibangun secara berurutan agar alur baca (_user journey_) calon klien terarah langsung ke Reservasi / Kontak.

**Flow Halaman (Atas ke Bawah):**
1. **Hero (First Impression):** Tagline kuat "Membela Hak Anda", angka statistik meyakinkan (15+ Tahun, dsb), dengan tombol Call to Action (CTA) utama dan sekunder ("Konsultasi Sekarang").
2. **About (Establish Trust):** Memperkenalkan punggawa utama, Ahmad Wandi, dengan ringkasan padat tentang latar belakang, dedikasi, serta riwayat pendidikannya. Membantu membangun ikatan personal dengan calon klien.
3. **Services (What We Do):** Menjabarkan keahlian hukum dalam bentuk *Grid Card*, menekankan bahwa permasalahan klien bisa ditangani sesuai kategori.
4. **Portfolio (Track Record):** Bukti sosial penanganan kasus / sengketa yang pernah sukses dimenangkan atau didampingi.
5. **Proses Konsultasi (How to Start):** Penambahan seksi alur 4 langkah kerja, menunjukkan betapa transparan dan mudahnya memulai konsultasi.
6. **Dokumentasi (Proof of Action):** Galeri aksi/penugasan lapangan, memberi gambaran realitas pekerjaan firma lewat visual.
7. **Contact (The Conversion):** Formulir, jam kerja, lokasi map, siap menerima respon akhir dari pengunjung setelah diyakinkan dari atas.

---

## 📑 Komponen dan Fitur Utama Halaman (UI/UX)

Setiap bagian website dioptimalkan untuk responsivitas ekstra tajam, khususnya untuk layar HP (Mobile-First):

### 1. **Navbar (Bottom-Sheet Drawer Mobile)**
Navigasi _glassmorphism_ (_blur_) yang transparan saat halaman paling atas, beralih mode warna (_solid dark_) ketika scroll. Di mode Mobile, menu hamburger ditarik membuka halaman dari bawah ke atas (_Bottom Sheet Drawer Mobile_) alih-alih dari samping, yang jauh lebih mudah diraih ibu jari.

### 2. **Mobile Sticky Action Bar (CTA Bar)**
Spesifik hanya untuk layar mobile: Bar putih melayang dan menempel teguh di bilah paling bawah layar yang memastikan tautan "Konsultasi Form" dan "Chat WA" dapat dicapai dalam satu klik ibu jari tanpa me-scroll ke kontak panel di bawah layar.

### 3. **Tentang Kami (Profil Badge & Slide-in CSS)**
Kolom foto dilapisi warna merah Solid memuat label nama, menampilkan wibawa pengacara. Saat di-*scroll*, kolom foto dan teks masuk menyamping (_slide-in animasi_) tanpa jingle Javascript rumit.

### 4. **Layanan Hukum (Grid Kompak Mobile)**
Menata ulang dari single-column di layar sempit menjadi sistem Grid Kompak 2 Kolom (_Compact 2-grid_) khusus mobile, membuat daftar layanan jauh lebih praktis digulir. Di layar besar, layoutnya 3 kolom dengan efek _hover Lift_ (Shadow dan Indikator garis merah di samping). 

### 5. **Portfolio & Filter Scrollable (Bedah Kasus)**
Kumpulan Use Case perkara. Filter berbentuk *Pil Oval (Chips)*. Untuk pengguna Mobile, filter tidak saling bertumpuk patah melainkan melebar rapi menyamping yang _Horizontal Scrollable_. Panel Kasusnya memuat Durasi (Icon Timer) dan Hasil akhir (Badge Sukses Hijau).

### 6. **Proses Konsultasi (Step-by-step Timeline)**
Bagian baru menampilkan panduan visual 4 langah (Hubungi Kami → Konsultasi Masalah → Kami Berikan Solusi → Reservasi Pertemuan). Pada Desktop tampil mendatar dan dihubungkan "Garis Titik" sedangkan di Mobile, tata letak otomatis mengubah dirinya menjadi _Vertical Timeline_ berbatas kiri. 

### 7. **Dokumentasi (Carousel Interaktif HAPI)**
Fitur galeri slider foto-foto kegiatan firma berbasis array CSS transisi (Tanpa library ekstra). Mampu berjalan dinamis dari kiri-kanan, menyajikan *caption* gambar. 

### 8. **Contact form Terintegrasi Label Ikonik**
Mode _Mobile First_ di utamakan, di mana layout Mobile, formulir Konsultasi mengambil ruang lebih utama di atas Grid Info yang disingkat (Telepon, WA, Email, Map) dengan masing-masing diberikan warna ikon tersendiri.

---

## 🎨 Design System, Animasi, dan Theme Styling (`App.css`)

Website menggunakan konfigurasi CSS canggih:
- **Font Stack:**
   - **Judul/Headline:** `Montserrat` (tebal, geometris, stabil mengindikasikan ketegasan korporat hukum).
   - **Body/Deskripsi:** `Inter` (Sistem Font Sans Serif sangat tajam terbaca pada perangkat kecil).
- **Animasi Ringan yang Kuat:** 
   - `fadeUp`, `fadeIn`, `slideInLeft` menggunakan API `@keyframes` secara massal.
   - Efek `pulseRing` pada tombol "WhatsApp Float Button" untuk menarik mata tanpa mengganggu bacaan.
   - `Stagger Delay Utility` (`anim-d1` sampai `anim-d5`) yang mana barisan Kartu (Services/Portfolio/Proses) memiliki jeda ms lambat ketika ter-*render*, layaknya _cascading effect_.

---

## 🛠 Panduan Instalasi dan Operasional

1. **Jalankan Instalasi Dependency:**
   ```bash
   npm install
   ```
2. **Hidupkan Development Server:**
   ```bash
   npm run dev
   ```
3. **Build untuk Produksi & Live (Vercel / Netlify / VPS):**
   ```bash
   npm run build
   ```

Tipe konten, seperti daftar layanan, koleksi dokumentasi foto, nomor WhatsApp yang dihubungi, dan narasi firma secara total disentralisasikan dalam 1 file pusat **`src/utils/data.ts`**. Mengganti data dari sana otomatis memperbarui seluruh bagian (tidak perlu memburu setiap komponen TSX).

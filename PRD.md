# Product Requirements Document (PRD)
**Proyek:** Website Resmi Ekara Coffee & Eatery  
**Versi:** 1.0  
**Status:** Draft / Siap Pengembangan  

---

## 1. Executive Summary & Tujuan Bisnis
Saat ini, Ekara Coffee & Eatery mengandalkan Instagram dan Linktree untuk mengarahkan pelanggan ke lokasi, menu, dan pemesanan. Seiring ekspansi ke 4 cabang di Bandung (Bukit Jarian, Gunung Kencana, Lodaya, dan Panaitan), Ekara membutuhkan sebuah **website resmi** yang berfungsi sebagai pusat informasi (*digital flagship*).

**Tujuan Utama Website:**
1. **Meningkatkan Brand Positioning:** Menampilkan identitas unik Ekara (*"Your Coffee. Your Home. Your Sanctuary"*) secara visual dan imersif.
2. **Konversi Reservasi (RSVP) & Kunjungan:** Mempermudah pelanggan memilih cabang terdekat, melihat jam buka (termasuk operasional hingga 02.00 WIB), dan melakukan reservasi meja via WhatsApp.
3. **Eksplorasi Menu Digital:** Menyediakan katalog menu interaktif yang cepat diakses, menggantikan buku menu PDF/gambar statis.
4. **Integrasi Delivery:** Mengarahkan pengguna yang ingin pesan antar langsung ke GoFood / GrabFood sesuai cabang.

---

## 2. Target Audience (User Personas)
1. **Mahasiswa & Komunitas Malam (18–25 tahun):** Mencari tempat nongkrong yang buka sampai larut malam, ada meja biliar, menu *sharing platter*, dan harga terjangkau.
2. **Pekerja Remote / WFC (22–35 tahun):** Mencari cabang yang tenang (seperti Gunung Kencana atau Panaitan) dengan Wi-Fi stabil, stopkontak, dan kopi berkualitas sejak pagi (07.00/08.00 WIB).
3. **Wisatawan Bandung & Potterheads:** Mencari kafe tematik/estetik (*vintage/Hogwarts vibes*) di area Ciumbuleuit untuk berfoto dan bersantai.

---

## 3. Sitemap & Arsitektur Informasi

Website dirancang dengan struktur **Multi-Section Landing Page** (atau Multi-Page ringan) agar navigasi cepat dan intuitif:

1. **Navbar (Sticky):** Logo Ekara | Menu Navigasi (`Home`, `Our Story`, `Menu`, `Outlets`, `Gallery`) | CTA Button (`Reserve a Table`).
2. **Hero Section:**
   * Headline: *"Your Coffee. Your Home. Your Sanctuary."*
   * Subheadline singkat tentang pengalaman kopi & *vintage ambience* di Bandung.
   * Dual CTA: **Explore Menu** (Primary) & **Find Nearest Outlet** (Secondary).
   * *Live Status Badge* (opsional): Menunjukkan status cabang yang sedang buka.
3. **Brand Story & Signature Highlights:**
   * Cerita singkat perjalanan Ekara (dari *mocktails* hingga menjadi *sanctuary* kopi di Bandung).
   * 3–4 Kartu Highlight Signature Menu (*Iced Golden Eagle*, *Iced Flying Lion*, *Iced Kumara*, *Beef Stroganoff*).
4. **Interactive Digital Menu:**
   * Filter Kategori: `All`, `Es Kopi Susu`, `Coffee`, `Non-Coffee`, `Tea`, `Rice Dish`, `Warisan Nusantara`, `Pasta`, `Lite Bites`, `Paket Bundle`.
   * Fitur Pencarian (*Search bar*) nama menu.
   * Badge khusus: `Best Seller`, `Signature`, `Sharing`.
   * Tombol "Order via GoFood" yang memunculkan pilihan cabang.
5. **Outlets & Locations (4 Cabang):**
   * Tab atau Grid Card untuk 4 cabang: **Bukit Jarian**, **Gunung Kencana**, **Lodaya**, dan **Panaitan**.
   * Informasi per cabang: Foto suasana, Alamat, Jam Buka, *Vibe Tag* (misal: *Hogwarts Vibes & Billiard*, *WFC Friendly*, *Open Until 2 AM*), dan tombol langsung **Open in Google Maps**.
6. **Ambience Gallery (Instagram Feed Style):**
   * Grid foto estetik (Bento Grid) menampilkan interior, kopi, dan makanan.
   * Link langsung ke `@ekaracoffee`.
7. **Reservation (RSVP) Section:**
   * Form sederhana: Nama, Pilih Cabang, Tanggal & Jam, Jumlah Orang, Area (Indoor/Outdoor/Smoking/Non-Smoking).
   * Saat disubmit, otomatis men-generate pesan terformat ke **WhatsApp Resmi Ekara (`0822-4093-3440`)**.
8. **Footer:**
   * Logo, Tagline, Quick Links, Kontak WhatsApp, Sosial Media, dan Copyright.

---

## 4. Spesifikasi Fitur Fungsional

| ID | Fitur | Deskripsi & Kriteria Penerimaan (Acceptance Criteria) | Prioritas |
| :--- | :--- | :--- | :--- |
| **F-01** | **Filter & Search Menu** | Pengguna dapat memfilter menu berdasarkan kategori tanpa *reload* halaman dan mencari menu secara *real-time*. | P0 (Wajib) |
| **F-02** | **Smart WhatsApp RSVP** | Form reservasi memvalidasi input dan membuka `https://wa.me/6282240933440?text=...` dengan format pesan otomatis yang rapi. | P0 (Wajib) |
| **F-03** | **Outlet Finder & Maps** | Setiap cabang memiliki tombol langsung ke Google Maps dan indikator jam buka (Open/Closed berdasarkan waktu lokal WIB). | P0 (Wajib) |
| **F-04** | **Delivery Deep-Link** | Modal/Popup pilihan cabang untuk mengarahkan pengguna ke halaman GoFood masing-masing cabang. | P1 (Penting) |
| **F-05** | **CMS / Data JSON Menu** | Data menu disimpan terstruktur (JSON atau Headless CMS seperti Sanity/Strapi/Google Sheets) agar admin mudah update harga. | P1 (Penting) |

---

## 5. Kebutuhan Non-Fungsional
* **Mobile-First Responsive:** Minimal 80% pengunjung kafe mengakses website lewat smartphone (dari bio Instagram atau QR Code di meja). Tampilan mobile harus sangat mulus.
* **Performa (Performance):** Skor Google Lighthouse > 90 untuk Performance & SEO. Semua gambar wajib menggunakan format modern (`.WebP` / `.AVIF`) dengan *lazy loading*.
* **SEO Lokal (Local SEO):** Implementasi *Schema Markup* (`CafeOrCoffeeShop` / `Restaurant`) untuk 4 lokasi di Bandung agar muncul optimal di pencarian Google ("coffee shop buka sampai jam 2 pagi bandung", "cafe harry potter bandung").

---

## 6. Rekomendasi Tech Stack
* **Framework Frontend:** Next.js (App Router) atau Astro (sangat cepat untuk website profil & menu) / Vite + React.
* **Styling:** Tailwind CSS (mudah mengimplementasikan token warna dari `design.md`).
* **Animasi:** Framer Motion (untuk transisi tab menu dan *smooth scroll reveal* yang elegan).
* **Hosting & Deployment:** Vercel atau Cloudflare Pages (Gratis/Murah, CDN cepat di Indonesia).
* **Icons:** Lucide React.

---

## 7. Timeline & Milestone Pengerjaan (Estimasi 2–3 Minggu)
* **Minggu 1 (Discovery & UI Design):** Finalisasi aset (minta logo HD & foto ke klien), pembuatan *wireframe* dan *high-fidelity design* di Figma berdasarkan `design.md`.
* **Minggu 2 (Development):** Setup project, implementasi Landing Page, Interactive Menu, Outlet Cards, dan Smart WhatsApp RSVP.
* **Minggu 3 (Testing & Launch):** Uji coba responsivitas di berbagai perangkat, optimasi gambar & SEO, integrasi domain (misal: `ekaracoffee.com` / `.id`), dan *handover* ke klien.
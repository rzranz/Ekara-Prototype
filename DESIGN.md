# Design System & UI/UX Guidelines — Ekara Coffee & Eatery

## 1. Konsep Visual & Art Direction
**Tema Utama:** *"Vintage Magical Sanctuary"* (Perpaduan *Dark Academia*, *Warm Rustic*, dan *Modern Editorial*).

Desain website harus merefleksikan pengalaman fisik saat berkunjung ke Ekara Coffee: hangat, sedikit misterius/magis (mengingat identitas *Hogwarts/Vintage* di Bukit Jarian), namun tetap terasa modern, bersih, dan mengundang sebagai "rumah kedua" (*Your Coffee. Your Home. Your Sanctuary*).

* **Keyword Desain:** *Moody, Warm, Artisanal, Editorial, Cozy, Late-Night Friendly.*
* **Pendekatan Tema:** **Dark Mode Default** (menggunakan warna cokelat espresso gelap / charcoal hangat) dipadukan dengan aksen *Warm Gold* dan *Cream Parchment* agar nyaman dilihat baik siang hari maupun malam hari (sesuai jam buka hingga 02.00 WIB).

---

## 2. Palet Warna (Color System)

### Primary & Surface Colors (Dark Academia Base)
| Nama Token | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `--bg-espresso-deep` | `#161210` | Background utama halaman (Deep Roasted Espresso) |
| `--bg-mahogany-card` | `#211B18` | Surface untuk Card, Modal, Navbar sticky |
| `--bg-walnut-hover` | `#2D2520` | State hover untuk card atau list item |
| `--border-subtle` | `#3A2F29` | Garis pemisah tipis (*divider*) dan border card |

### Accent & Brand Colors
| Nama Token | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `--accent-golden-eagle` | `#C89B54` | Warna aksen utama (CTA Button, Icon aktif, Badge Best Seller) |
| `--accent-gold-hover` | `#DFB36B` | Hover state pada tombol utama |
| `--accent-terracotta` | `#8C4A32` | Aksen sekunder (Tag promo, kategori *Warisan Nusantara*) |

### Typography & Neutral Colors
| Nama Token | Hex Code | Penggunaan |
| :--- | :--- | :--- |
| `--text-parchment` | `#F4EFE6` | Teks utama / Heading (Putih gading hangat, bukan `#FFFFFF` murni) |
| `--text-oatmilk` | `#B8ACA0` | Teks paragraf, deskripsi menu, sub-heading |
| `--text-muted` | `#7A6F66` | Caption, placeholder input, informasi jam tutup |

### Semantic Colors
* **Status Buka (Open Now):** `#4E8A5E` (Sage Forest Green)
* **Status Tutup / Habis:** `#A84448` (Muted Crimson)

---

## 3. Tipografi (Typography)

Menggunakan kombinasi **Editorial Serif** untuk sentuhan *vintage/magical* dan **Clean Sans-Serif** untuk keterbacaan menu & harga yang tinggi di layar mobile.

* **Display & Headings:** `Cormorant Garamond` atau `Playfair Display` (Google Fonts)
  * *Karakter:* Elegan, klasik, memiliki kontras garis yang dramatis.
  * *Penggunaan:* Hero Title, Section Titles, Nama Signature Menu.
* **Body & UI Elements:** `Plus Jakarta Sans` atau `DM Sans` (Google Fonts)
  * *Karakter:* Modern, geometris, sangat jelas dibaca untuk daftar harga dan alamat.
  * *Penggunaan:* Deskripsi menu, tombol, navigasi, tabel cabang.

### Type Scale (Responsive)
* **H1 (Hero):** `clamp(2.5rem, 5vw, 4.5rem)` | Font: *Playfair Display* | Weight: `600` | Line-height: `1.1`
* **H2 (Section):** `clamp(1.875rem, 3.5vw, 3rem)` | Font: *Playfair Display* | Weight: `600`
* **H3 (Card Title):** `1.25rem` (`20px`) | Font: *Playfair Display* | Weight: `600`
* **Body Regular:** `1rem` (`16px`) | Font: *Plus Jakarta Sans* | Weight: `400` | Line-height: `1.6`
* **Price Tag:** `1rem` (`16px`) | Font: *Plus Jakarta Sans* | Weight: `700` | Color: `--accent-golden-eagle`
* **Overline / Eyebrow:** `0.75rem` (`12px`) | Uppercase | Letter-spacing: `0.15em`

---

## 4. Komponen UI & Styling

* **Border Radius:**
  * Card & Image Container: `12px` (`rounded-xl`) — Memberikan kesan modern tanpa menghilangkan nuansa klasik.
  * Button: `8px` (`rounded-lg`) atau `9999px` (`rounded-full` untuk kategori filter menu).
* **Buttons:**
  * *Primary CTA:* Background `#C89B54`, Text `#161210` (Bold), hover naik tipis (`translateY(-2px)`).
  * *Secondary / Outline:* Background transparan, Border `1px solid #C89B54`, Text `#C89B54`.
* **Cards (Menu Item):**
  * Layout horizontal di mobile (foto kotak di kiri, detail & harga di kanan) dan vertikal di desktop.
  * Menggunakan *subtle border* (`1px solid #3A2F29`) dan efek *glow* emas sangat tipis saat di-hover.
* **Tekstur & Detail Khusus:**
  * Tambahkan *subtle film grain / noise overlay* (opacity 3–5%) pada background utama untuk memperkuat nuansa *vintage*.
  * Gunakan garis ornamen tipis (*hairline dividers*) untuk memisahkan kategori menu layaknya buku menu kafe klasik.

---

## 5. Arahan Fotografi (Photography Guidelines)
* **Lighting:** *Low-key lighting*, *warm shadows*, pencahayaan hangat kekuningan (*amber/tungsten*).
* **Tone:** Hindari foto dengan saturasi neon atau latar belakang putih polos yang terlalu terang. Berikan *subtle dark vignette* atau overlay gradien gelap (`linear-gradient(to top, #161210, transparent)`) pada foto hero agar teks tetap terbaca jelas.
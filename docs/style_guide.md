# Style Guide — Ahmad Wandi & Associates

## Design Principle
**Profesional · Elegan · Terpercaya**  
Desain dirancang untuk membangun kepercayaan, menampilkan kompetensi, dan mendorong konversi konsultasi.

---

## Color Palette

| Nama | HEX | RGB | Penggunaan |
|------|-----|-----|------------|
| Primary Red | `#b71c1c` | 183, 28, 28 | CTA, heading accents, icon |
| Dark Red | `#7f0000` | 127, 0, 0 | Hover state, header gradient |
| Light Red | `#e53935` | 229, 57, 53 | Accent, highlight |
| Ghost Red | `rgba(183,28,28,0.08)` | — | Backgrounds, hover fills |
| Secondary | `#f5f5f5` | 245, 245, 245 | Section backgrounds |
| White | `#ffffff` | 255, 255, 255 | Cards, backgrounds, text on dark |
| Text Dark | `#1a1a1a` | 26, 26, 26 | Headings, body text |
| Text Muted | `#666666` | 102, 102, 102 | Secondary text, descriptions |
| Border | `#e0e0e0` | 224, 224, 224 | Dividers, input borders |
| Black BG | `#111111` | 17, 17, 17 | Footer |
| Success | `#2e7d32` / `#e8f5e9` | — | Success messages, case results |

### Usage Principles
- Merah tua hanya untuk elemen interaktif penting (tombol, aksen)
- Jangan gunakan merah di area teks panjang (mengurangi keterbacaan)
- Pastikan kontras warna cukup (WCAG AA minimum)

---

## Typography

### Font Family
- **Heading:** Montserrat (Google Fonts) — Bold, SemiBold
- **Body:** Lato (Google Fonts) — Regular, Light, Bold

### Scale
| Element | Size | Weight | Line Height |
|---------|------|--------|-------------|
| H1 | clamp(2rem, 5vw, 3.5rem) | 700 | 1.2 |
| H2 | clamp(1.6rem, 3vw, 2.4rem) | 700 | 1.2 |
| H3 | clamp(1.2rem, 2.5vw, 1.6rem) | 700 | 1.3 |
| H4 | 1.2rem | 700 | 1.3 |
| Body | 1rem (16px) | 400 | 1.8 |
| Small | 0.88rem | 400 | 1.6 |
| Label/Badge | 0.78–0.88rem | 600 | 1.4 |

---

## Spacing (CSS Custom Properties)
| Variable | Value | Penggunaan |
|----------|-------|------------|
| `--section-padding` | 80px 0 | Semua section |
| `--radius` | 8px | Tombol, input, card kecil |
| `--radius-lg` | 16px | Card, grid item |
| `--max-width` | 1200px | Container max-width |

---

## Components

### Buttons
| Variant | Background | Text | Border | Gunakan untuk |
|---------|-----------|------|--------|---------------|
| `btn-primary` | `#b71c1c` | White | Merah | CTA utama |
| `btn-outline` | Transparan | Merah | Merah | CTA sekunder |
| `btn-white` | White | Merah | White | Di atas background gelap |
| `btn-outline-white` | Transparan | White | White | Di atas background merah |

**State:** hover = translateY(-2px) + box-shadow merah  
**Size:** Normal (14px 32px), Large (18px 40px)

### Cards
- Border-radius: 16px
- Box-shadow: `0 4px 24px rgba(0,0,0,0.08)`
- Hover: translateY(-6px) + red shadow

### Badges/Tags
- Rounded pill shape (border-radius: 20px)
- Primary: ghost red bg, merah text
- Dark: hitam bg, white text

---

## Layout Grid
- **1 kolom:** Mobile (<480px)
- **2 kolom:** Tablet (<768px)
- **3 kolom:** Desktop — default untuk service/blog/testimonial cards
- **4 kolom:** Desktop — untuk stats dan step cards

---

## Iconography
Menggunakan emoji Unicode untuk kemudahan tanpa dependensi tambahan:
- ⚖️ Hukum/Keadilan  
- 📜 Perdata  
- 🔒 Pidana  
- 🏢 Korporasi  
- 🏆 Penghargaan  
- 📞 Kontak  
- 💬 WhatsApp  
- ✅ Berhasil/Sukses  
- 📅 Tanggal/Waktu  

---

## Animation & Interaction
- **Page elements:** `fadeInUp` (opacity + translateY 30px → 0)
- **Cards:** hover translateY(-6px) + box-shadow transition
- **Buttons:** hover translateY(-2px) + box-shadow
- **Nav links:** smooth color/background transition (0.25s)
- **Scroll behavior:** `scroll-behavior: smooth` untuk anchor links

---

## Responsive Breakpoints
| Breakpoint | Width | Layout Perubahan |
|-----------|-------|-----------------|
| Desktop | > 1024px | Full 3-4 kolom |
| Tablet | 768–1024px | 2 kolom, grid-4 → 2 |
| Mobile | 480–768px | 1 kolom semua grid |
| Small Mobile | < 480px | Padding dikurangi, font diperkecil |

---

## Header
- **Default state:** Transparan dengan teks putih (overlay di atas hero)
- **Scrolled state:** Background putih semi-transparan (backdrop-filter: blur), teks hitam
- **Mobile:** Hamburger menu dengan slide-in sidebar

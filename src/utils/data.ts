// data.ts — Content source (single-page landing)
// HAPI Law Firm

import photo1 from "../assets/1.jpeg";
import photo2 from "../assets/2.png";
import photo3 from "../assets/3.png";
import photo4 from "../assets/4.png";
import photo5 from "../assets/5.jpeg";
import photo6 from "../assets/6.jpeg";
import photo7 from "../assets/7.jpeg";
import photo8 from "../assets/8.jpeg";
import photo9 from "../assets/9.jpeg";

// ─── Navigation anchors ─────────────────────────
export const navLinks = [
  { label: "Tentang",     href: "#about"       },
  { label: "Layanan",     href: "#services"    },
  { label: "Portfolio",   href: "#portfolio"   },
  { label: "Proses",      href: "#proses"      },
  { label: "Dokumentasi", href: "#dokumentasi" },
  { label: "Kontak",      href: "#contact"     },
];

// ─── Gallery Photos ───────────────────────────────
export interface GalleryPhoto { id: number; src: string; caption: string; }
export const galleryPhotos: GalleryPhoto[] = [
  { id: 1,  src: photo1, caption: "Sidang Perdata — PN Jakarta Pusat"         },
  { id: 2,  src: photo2, caption: "Pendampingan Klien"                 },
  { id: 3,  src: photo3, caption: "Mediasi Sengketa Tanah"             },
  { id: 4,  src: photo4, caption: "Mediasi Sengketa Kontrak"                   },
  { id: 5,  src: photo5, caption: "Seminar Hukum Bisnis 2024"                  },
  { id: 6,  src: photo6, caption: "Tim Advokat HAPI Law Firm"                  },
  { id: 7,  src: photo7, caption: "Pendampingan Klien di Mahkamah Agung"       },
  { id: 8,  src: photo8, caption: "Workshop Kepatuhan Perusahaan"              },
  { id: 9,  src: photo9, caption: "Due Diligence — Proyek Infrastruktur"       },
];

// ─── Firm info ───────────────────────────────────
export const firm = {
  name:         "HAPI Law Firm",
  shortName:    "HAPI",
  titleLine:    "Advokat & Konsultan Hukum",
  tagline:      "Membela hak Anda dengan integritas dan pengalaman.",
  subTagline:   "Firma hukum profesional yang berpengalaman lebih dari 15 tahun dalam menangani perkara perdata, pidana, dan korporasi di seluruh Indonesia.",
  phone:        "+62 811-2345-6789",
  whatsapp:     "6281123456789",
  email:        "info@hapilawfirm.com",
  address:      "Jl. Sudirman No. 45 Lt. 12, Jakarta Pusat 10220",
  hours:        "Senin – Jumat, 08.00 – 17.00 WIB",
  mapsEmbed:    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.521260322283!2d106.8165!3d-6.2088!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNsKwMTInMzAuMiJTIDEwNsKwNDknMDMuNiJF!5e0!3m2!1sen!2sid!4v1699999999999",
};

// ─── Stats ───────────────────────────────────────
export interface Stat { value: string; label: string; }
export const stats: Stat[] = [
  { value: "20", label: "Kasus Ditangani"   },
  { value: "10+",  label: "Tahun Pengalaman" },
  { value: "30+", label: "Klien Terlayani"   },
];

// ─── Services ────────────────────────────────────
export interface Service { num: string; title: string; desc: string; points: string[]; }
export const services: Service[] = [
  {
    num: "01",
    title: "Hukum Perdata",
    desc: "Penyelesaian sengketa keperdataan secara profesional — kontrak, warisan, tanah, dan perbuatan melawan hukum.",
    points: ["Sengketa Kontrak & Perjanjian", "Sengketa Tanah & Properti", "Hukum Waris & Hibah", "Mediasi & Arbitrase"],
  },
  {
    num: "02",
    title: "Hukum Pidana",
    desc: "Pendampingan hukum pidana menyeluruh dari penyidikan hingga persidangan, dengan strategi pembelaan yang terukur.",
    points: ["Pendampingan Tersangka & Terdakwa", "Pembelaan Perkara Korupsi", "Kasus Penipuan & Penggelapan", "Upaya Hukum Banding & Kasasi"],
  },
  {
    num: "03",
    title: "Hukum Korporasi",
    desc: "Solusi hukum bisnis terintegrasi — pendirian perusahaan, kontrak korporasi, M&A, dan kepatuhan regulasi.",
    points: ["Pendirian & Restrukturisasi PT", "Drafting & Review Kontrak", "Merger, Akuisisi & Due Diligence", "Kepatuhan Regulasi & Perizinan"],
  },
];

// ─── Case Studies ────────────────────────────────
export interface Case { id: number; cat: "Perdata"|"Pidana"|"Korporasi"; title: string; result: string; duration: string; }
export const cases: Case[] = [
  { id:1, cat:"Perdata",   title:"Sengketa Kepemilikan Tanah 2.5 Ha",         result:"Menang — hak kepemilikan dikembalikan",     duration:"8 bulan"  },
  { id:2, cat:"Perdata",   title:"Sengketa Kontrak Konstruksi Rp 5 M",         result:"Mediasi — ganti rugi penuh diterima",       duration:"4 bulan"  },
  { id:3, cat:"Pidana",    title:"Pembelaan Penipuan Investasi Rp 2 M",        result:"Bebas — dakwaan tidak terbukti",            duration:"12 bulan" },
  { id:4, cat:"Pidana",    title:"Kasus KDRT — Pendampingan Korban",           result:"Pelaku dijatuhi 2 tahun penjara",           duration:"3 bulan"  },
  { id:5, cat:"Korporasi", title:"Merger Dua Perusahaan Teknologi Rp 50 M",   result:"Merger selesai, seluruh regulasi terpenuhi", duration:"6 bulan"  },
  { id:6, cat:"Korporasi", title:"Kepatuhan Regulasi Perusahaan PMDN",         result:"Seluruh izin usaha terpenuhi",              duration:"2 bulan"  },
];

// ─── Testimonials ─────────────────────────────────
export interface Testimonial { id:number; name:string; company:string; role:string; quote:string; initials:string; }
export const testimonials: Testimonial[] = [
  {
    id:1, initials:"BS",
    name:"Budi Santoso", company:"PT. Maju Bersama", role:"Direktur Utama",
    quote:"HAPI Law Firm berhasil menyelesaikan sengketa kontrak kami dalam waktu singkat melalui mediasi yang efektif. Profesionalisme dan dedikasi tim sangat luar biasa.",
  },
  {
    id:2, initials:"SR",
    name:"Siti Rahayu", company:"Klien Perorangan", role:"Wiraswasta",
    quote:"Sengketa tanah yang sudah bertahun-tahun bisa diselesaikan hanya dalam 8 bulan. Pak Ahmad sangat teliti, sabar, dan selalu memberikan update perkembangan kasus.",
  },
  {
    id:3, initials:"MT",
    name:"Michael Tanaka", company:"PT. Tech Nusantara", role:"CEO",
    quote:"Proses merger perusahaan kami berjalan lancar berkat bantuan tim HAPI Law Firm. Menangani seluruh aspek legal dengan sangat profesional dan tepat waktu.",
  },
];

// ─── Lawyer profile ──────────────────────────────
export const lawyer = {
  name:    "Ahmad Wandi, S.H., M.H.",
  title:   "Advokat Senior & Konsultan Hukum",
  bio:     "Advokat senior dengan pengalaman lebih dari 15 tahun. Telah menangani ratusan kasus perdata, pidana, dan korporasi dengan tingkat keberhasilan yang tinggi dan menjadi mitra hukum terpercaya bagi individu maupun korporasi.",
  philosophy: "Kami percaya setiap klien berhak mendapatkan keadilan yang adil dan transparan. Kepercayaan adalah amanah yang kami jaga dengan integritas penuh.",
  education: [
    { year:"2005", degree:"Sarjana Hukum (S.H.)" },
  ],
  certs: [
    "Advokat Tersumpah — HAPI (2020)",
  ],
};

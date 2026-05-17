# Product Requirements Document
## Web Portfolio — Mohammad Fauzan Alhafizh
### Advanced IT Teacher & Full-Stack Engineer

> **Versi:** 1.0 | **Tanggal:** Mei 2026 | **Owner:** Mohammad Fauzan Alhafizh  
> **Domain:** ruangzen.site | **Status:** Draft

---

## Daftar Isi

1. [Ringkasan Produk](#1-ringkasan-produk)
2. [Latar Belakang & Konteks](#2-latar-belakang--konteks)
3. [Tujuan & Metrik Keberhasilan](#3-tujuan--metrik-keberhasilan)
4. [Target Pengguna](#4-target-pengguna)
5. [Fitur & Kebutuhan Fungsional](#5-fitur--kebutuhan-fungsional)
6. [Struktur & Arsitektur Halaman](#6-struktur--arsitektur-halaman)
7. [Panduan Desain & UX](#7-panduan-desain--ux)
8. [Kebutuhan Non-Fungsional](#8-kebutuhan-non-fungsional)
9. [Strategi Konten](#9-strategi-konten)
10. [Roadmap & Milestone](#10-roadmap--milestone)
11. [Risiko & Mitigasi](#11-risiko--mitigasi)
12. [Referensi & Lampiran](#12-referensi--lampiran)

---

## 1. Ringkasan Produk

Dokumen ini mendefinisikan kebutuhan produk untuk website portfolio profesional Mohammad Fauzan Alhafizh, dibangun menggunakan **Next.js 14+**. Website ini bertujuan mempresentasikan identitas profesional Fauzan sebagai Advanced IT Teacher, Backend Software Engineer, dan full-stack developer kepada rekruter, institusi pendidikan, klien potensial, dan komunitas developer.

| Atribut | Detail |
|---|---|
| **Nama Produk** | ruangzen.site — Personal Portfolio v2 |
| **Platform** | Web (Next.js 14, App Router, TypeScript) |
| **Target Launch** | Q3 2026 |
| **Owner** | Mohammad Fauzan Alhafizh |
| **Versi Dokumen** | 1.0 |
| **Tanggal** | Mei 2026 |

---

## 2. Latar Belakang & Konteks

Fauzan memiliki lebih dari **5 tahun pengalaman** di bidang pengembangan web dan mobile, dengan track record **13+ proyek nyata**, pengalaman sebagai Backend Engineer di PT. Mahira Kreasi Indonesia, dan kini aktif sebagai **Advanced IT Teacher** di Koding Next Cilegon. Namun, belum ada satu platform terpadu yang merepresentasikan seluruh kapabilitas dan pencapaian tersebut secara profesional.

Website portfolio ini akan menjadi **digital presence utama** yang:

- Membuktikan kompetensi teknis melalui karya nyata
- Membangun personal brand sebagai educator sekaligus engineer
- Membuka peluang kolaborasi, kerja, dan mentorship
- Mendukung domain yang sudah dimiliki: **ruangzen.site**

---

## 3. Tujuan & Metrik Keberhasilan

### 3.1 Tujuan Bisnis

- Meningkatkan visibilitas profesional di kalangan rekruter dan institusi pendidikan
- Mendapatkan minimal **3 peluang kolaborasi atau pekerjaan baru** dalam 6 bulan pertama setelah launch
- Menjadi referensi publik yang dapat dibagikan ke komunitas developer lokal

### 3.2 Key Performance Indicators (KPI)

| Metrik | Target 3 Bulan | Target 6 Bulan |
|---|---|---|
| Monthly Unique Visitors | 200+ | 500+ |
| Avg. Session Duration | 1 menit 30 detik | 2 menit+ |
| Contact Form Submission | 5+ | 15+ |
| Bounce Rate | < 60% | < 50% |
| Core Web Vitals (LCP) | < 2.5 detik | < 2.0 detik |
| Lighthouse Score | 90+ semua kategori | 95+ semua kategori |

---

## 4. Target Pengguna

### Persona 1 — HR / Rekruter Tech

- **Tujuan:** Mengevaluasi kandidat backend / fullstack engineer
- **Pain point:** Sulit membedakan kandidat hanya dari CV; butuh bukti portofolio nyata
- **Yang dicari:** Tech stack, proyek relevan, dan cara komunikasi profesional

### Persona 2 — Kepala Sekolah / Pengelola Kursus IT

- **Tujuan:** Mencari tenaga pengajar IT yang kompeten dan berpengalaman
- **Pain point:** Sedikit kandidat yang punya kombinasi kemampuan teknis + pengajaran
- **Yang dicari:** Pengalaman mengajar, metodologi, dan contoh materi ajar

### Persona 3 — Developer Junior / Mahasiswa

- **Tujuan:** Mencari mentor atau inspirasi dalam karir developer
- **Pain point:** Kurang role model lokal yang transparan soal perjalanan karirnya
- **Yang dicari:** Blog, tips, dan cara menghubungi untuk mentorship

### Persona 4 — Klien Freelance

- **Tujuan:** Mencari developer untuk membangun aplikasi web atau mobile
- **Pain point:** Tidak yakin dengan kualitas developer tanpa melihat karya sebelumnya
- **Yang dicari:** Portofolio proyek, tech stack, dan cara kontak yang mudah

---

## 5. Fitur & Kebutuhan Fungsional

### 5.1 Daftar Fitur & Prioritas

| ID | Fitur | Deskripsi | Prioritas | Status |
|---|---|---|---|---|
| F-01 | Hero Section | Foto, nama, tagline animasi, dan CTA utama (Download CV, Hubungi Saya) | P0 | Belum dimulai |
| F-02 | Navigasi Responsif | Sticky navbar dengan smooth scroll, hamburger menu di mobile | P0 | Belum dimulai |
| F-03 | Tentang Saya | Bio profesional, foto, keahlian inti, dan nilai sebagai educator & engineer | P0 | Belum dimulai |
| F-04 | Portofolio Proyek | Galeri proyek dengan filter kategori, modal detail, tautan live & GitHub | P0 | Belum dimulai |
| F-05 | Timeline Pengalaman | Timeline interaktif: pengalaman kerja, organisasi, dan pendidikan | P0 | Belum dimulai |
| F-06 | Skills Showcase | Visualisasi skill (tech stack) dengan icon dan kategori | P1 | Belum dimulai |
| F-07 | Sertifikasi & Awards | Daftar sertifikasi dan penghargaan dengan badge/ikon | P1 | Belum dimulai |
| F-08 | Form Kontak | Form dengan validasi, integrasi email (Resend/EmailJS), feedback sukses/error | P0 | Belum dimulai |
| F-09 | Blog / Artikel | Halaman blog MDX untuk berbagi pengetahuan programming dan pengajaran IT | P1 | Belum dimulai |
| F-10 | Dark Mode | Toggle light/dark theme dengan persistensi di localStorage | P1 | Belum dimulai |
| F-11 | Animasi & Micro-interaction | Framer Motion untuk page transitions, scroll reveal, hover effects | P1 | Belum dimulai |
| F-12 | SEO & Metadata | Open Graph, Twitter Card, sitemap.xml, robots.txt, structured data JSON-LD | P0 | Belum dimulai |
| F-13 | 3D Element | Elemen dekoratif menggunakan Three.js / React Three Fiber (keahlian kandidat) | P2 | Belum dimulai |
| F-14 | Analytics | Integrasi Vercel Analytics atau Google Analytics untuk tracking visitor | P1 | Belum dimulai |
| F-15 | Download CV | Tombol download langsung file PDF CV terbaru | P0 | Belum dimulai |

> **Keterangan Prioritas:** P0 = Must Have | P1 = Should Have | P2 = Nice to Have

---

### 5.2 Detail Fitur Utama

#### F-04 — Portofolio Proyek

Setiap kartu proyek menampilkan:

- Nama proyek dan deskripsi singkat (2–3 kalimat)
- Tech stack yang digunakan (badge/chip)
- Thumbnail / screenshot proyek
- Status proyek (Selesai / Dalam Pengerjaan)
- Tombol: **Lihat Live** | **GitHub**

**Filter kategori:** Backend, Frontend, Mobile, Fullstack

**Proyek unggulan yang wajib ditampilkan:**
- RESTful API Layanan Transportasi Online di Kota Cilegon *(On Process)*
- Portal Satu Data Kabupaten Bone Bolango *(Done)*
- Comprehensive Knowledge Archive Network (CKAN) Open Data Bone Bolango *(Done)*
- 349 Period Tracker Berbasis Web *(Done)*

---

#### F-05 — Timeline Pengalaman

Timeline vertikal interaktif yang menampilkan:

- **Advanced IT Teacher** — Koding Next Cilegon (Juli 2025 – Sekarang)
- **Backend Software Engineer** — PT. Mahira Kreasi Indonesia (Nov 2023 – Juli 2025)
- **Member HIMASI** — STTIKOM Insan Unggul (Maret 2023 – 2024)
- **Pendidikan:** Informatika, STTIKOM Insan Unggul (2021–2025, IPK 3.48/4.0)

---

#### F-06 — Skills Showcase

Skill dikelompokkan dalam kategori:

**Backend:** Node.js, Express.js, NestJS, Laravel, Prisma, PostgreSQL, MongoDB, RESTful API, JWT Auth, Web Socket, Payment Gateway, VPS Deployment

**Frontend:** HTML, CSS, Tailwind CSS, Shadcn/ui, JavaScript, TypeScript, Next.js, Three.js, React Three Fiber, Framer Motion, GSAP

**Mobile:** Flutter, React Native

**Tools:** Git & GitHub, Docker, Postman, Figma, VS Code

---

#### F-09 — Blog / Artikel

Konten blog difokuskan pada dua tema utama:

- **Teknis:** Tutorial backend (NestJS, PostgreSQL, API design), frontend tips, deployment ke VPS
- **Educator:** Metode pengajaran IT, project-based learning, kurikulum programming untuk pemula

Format artikel menggunakan **MDX** dengan syntax highlighting dan Table of Contents otomatis.

---

## 6. Struktur & Arsitektur Halaman

### 6.1 Sitemap

| Route | Nama Halaman | Komponen Utama |
|---|---|---|
| `/` | Beranda | Hero, About Preview, Featured Projects, Skills, Contact CTA |
| `/projects` | Portofolio | Project Grid dengan filter kategori |
| `/about` | Tentang Saya | Bio lengkap, Timeline Pengalaman, Sertifikasi |
| `/blog` | Blog | Daftar artikel / tutorial |
| `/blog/[slug]` | Detail Artikel | MDX Content, Table of Contents, Share buttons |
| `/contact` | Kontak | Form kontak, tautan sosial media |

### 6.2 Arsitektur Teknis

| Layer | Teknologi |
|---|---|
| **Framework** | Next.js 14+ (App Router) |
| **Bahasa** | TypeScript |
| **Styling** | Tailwind CSS + Shadcn/ui |
| **Animasi** | Framer Motion, GSAP |
| **3D (Opsional)** | Three.js / React Three Fiber |
| **Blog Engine** | MDX (next-mdx-remote) |
| **Email** | Resend atau EmailJS |
| **Deployment** | Vercel (domain: ruangzen.site) |
| **Analytics** | Vercel Analytics |
| **Version Control** | Git + GitHub |

### 6.3 Struktur Folder Proyek

```
ruangzen.site/
├── app/
│   ├── (home)/
│   │   └── page.tsx
│   ├── projects/
│   │   └── page.tsx
│   ├── about/
│   │   └── page.tsx
│   ├── blog/
│   │   ├── page.tsx
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── contact/
│   │   └── page.tsx
│   └── layout.tsx
├── components/
│   ├── ui/          # Shadcn/ui components
│   ├── sections/    # Hero, About, Projects, dll
│   └── layout/      # Navbar, Footer
├── content/
│   └── blog/        # File .mdx artikel
├── lib/
│   └── utils.ts
├── public/
│   ├── images/
│   └── cv.pdf
└── styles/
    └── globals.css
```

---

## 7. Panduan Desain & UX

### 7.1 Prinsip Desain

- **Clean & Profesional** — Mencerminkan identitas engineer yang terstruktur dan rapi
- **Educator-Friendly** — Konten mudah dipahami, hierarki visual yang jelas
- **Performance First** — Tidak mengorbankan kecepatan demi estetika berlebihan
- **Mobile-First** — Didesain dari layar terkecil ke terbesar

### 7.2 Sistem Visual

| Elemen | Nilai |
|---|---|
| **Warna Primer** | `#1A56DB` — Biru tegas (kepercayaan & teknologi) |
| **Warna Sekunder** | `#111827` — Hitam slate (teks utama & background gelap) |
| **Warna Aksen** | `#10B981` — Hijau emerald (CTA, badge aktif) |
| **Warna Muted** | `#6B7280` — Abu-abu (teks sekunder, placeholder) |
| **Font Heading** | Sora atau Clash Display |
| **Font Body** | Plus Jakarta Sans |
| **Border Radius** | 8px (komponen), 12px (kartu), 999px (badge/chip) |
| **Grid System** | 12 kolom, max-width 1280px, padding horizontal 24px |

### 7.3 Breakpoint Responsif

| Breakpoint | Lebar | Perilaku |
|---|---|---|
| **Mobile** | < 768px | Single column, hamburger menu, kartu full-width |
| **Tablet** | 768px – 1024px | 2 kolom proyek, navigasi tersembunyi |
| **Desktop** | > 1024px | Layout penuh, grid 3 kolom proyek, sidebar timeline |

### 7.4 Aksesibilitas Animasi

Semua animasi wajib menghormati preferensi sistem pengguna:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

---

## 8. Kebutuhan Non-Fungsional

### 8.1 Performa

- Lighthouse Score **minimal 90** di semua kategori (Performance, Accessibility, Best Practices, SEO)
- **LCP** (Largest Contentful Paint) < 2.5 detik
- **CLS** (Cumulative Layout Shift) < 0.1
- **FID** (First Input Delay) < 100ms
- Gambar menggunakan format WebP/AVIF via `next/image`
- Font loading dioptimasi dengan `next/font`

### 8.2 Aksesibilitas

- Memenuhi standar **WCAG 2.1 Level AA**
- Semua gambar memiliki atribut `alt` yang deskriptif
- Keyboard navigable — semua elemen interaktif dapat dicapai via keyboard
- Color contrast ratio minimal **4.5:1** untuk teks normal
- Focus indicator yang visible pada semua elemen interaktif

### 8.3 Keamanan

- Form kontak dilindungi **CAPTCHA** (Google reCAPTCHA v3 atau Cloudflare Turnstile)
- Rate limiting pada API endpoint pengiriman email
- Tidak ada data sensitif yang disimpan di sisi frontend
- **HTTPS wajib** (otomatis via Vercel)
- Environment variables tidak ter-expose ke client

### 8.4 SEO

- Setiap halaman memiliki metadata unik (`title`, `description`, OG image)
- **Structured Data** (JSON-LD) untuk schema `Person`, `WebSite`, dan `BlogPosting`
- `sitemap.xml` dan `robots.txt` di-generate otomatis via Next.js
- URL yang semantic dan deskriptif (contoh: `/blog/cara-deploy-nestjs-ke-vps`)

---

## 9. Strategi Konten

### 9.1 Konten Wajib saat Launch

- Bio profesional lengkap berdasarkan CV terbaru
- Minimal **4 proyek** dengan detail, screenshot, dan tautan
- Timeline pengalaman kerja dan pendidikan
- Daftar **20+ skills** dengan kategorisasi dan ikon
- Daftar sertifikasi dan penghargaan (7 sertifikasi + 3 penghargaan)
- File `cv.pdf` yang dapat diunduh
- Minimal **1–2 artikel blog** perdana

### 9.2 Jadwal Konten Blog

- **Frekuensi target:** 2 artikel per bulan
- **Topik prioritas:**
  - Tutorial NestJS / Next.js (from scratch to deployment)
  - Tips mengajar IT: membuat kurikulum, project-based learning
  - Breakdown proyek nyata: arsitektur, tantangan, solusi
  - Roadmap belajar backend untuk pemula

### 9.3 Daftar Sertifikasi & Penghargaan

**Sertifikasi:**
- Cloud Practitioner Essentials (2023)
- Alibaba Cloud Certification (2023)
- Basics of JavaScript Programming (2023)
- Web Programming Basics (2023)
- Web Front-End for Beginners (2023)
- Web Apps with React (2023)
- Junior Web Developer VSGA (2024)

**Penghargaan:**
- 🥇 Juara 1 — Kompetisi Teknologi Tepat Guna Kota Cilegon
- 🏅 English Speaking Test Level C1 Advanced
- 🥉 Second Runner Up Men — Kabupaten Buol 2019

---

## 10. Roadmap & Milestone

| Fase | Timeline | Deliverable |
|---|---|---|
| **Fase 1** | Minggu 1–2 | Setup proyek Next.js 14, konfigurasi TypeScript + Tailwind, design system dasar, struktur folder |
| **Fase 2** | Minggu 3–4 | Hero, Navbar, About, Skills section; responsif mobile-first |
| **Fase 3** | Minggu 5–6 | Portofolio proyek dengan filter, halaman pengalaman (timeline), sertifikasi & penghargaan |
| **Fase 4** | Minggu 7 | Form kontak dengan integrasi email, validasi, feedback UI |WS
| **Fase 5** | Minggu 8 | Blog setup (MDX), dark mode, animasi Framer Motion |
| **Fase 6** | Minggu 9 | SEO optimization, performance tuning, testing lintas browser & device |
| **Fase 7** | Minggu 10 | Deployment ke Vercel, koneksi domain ruangzen.site, final QA & launch |

### Kriteria Launch (Definition of Done)

- [ ] Semua fitur P0 berfungsi di mobile dan desktop
- [ ] Lighthouse Score ≥ 90 di semua kategori
- [ ] Form kontak berhasil mengirim email
- [ ] Tidak ada broken link atau gambar yang gagal load
- [ ] Dark mode berfungsi dengan benar
- [ ] CV dapat diunduh
- [ ] Domain ruangzen.site aktif dan mengarah ke deployment

---

## 11. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Waktu pengembangan molor karena kesibukan mengajar | Sedang | Buat estimasi realistis; prioritaskan fitur P0 terlebih dahulu; gunakan komponen Shadcn/ui yang sudah jadi |
| Performa buruk akibat animasi berlebihan | Tinggi | Profile dengan Lighthouse secara berkala; implementasi `prefers-reduced-motion`; lazy load komponen berat |
| Konten proyek tidak cukup untuk showcase | Sedang | Dokumentasikan proyek lama; tambahkan proyek side project berkualitas |
| Spam melalui form kontak | Rendah | Implementasi reCAPTCHA v3 dan rate limiting di API route |
| Domain ruangzen.site tidak aktif | Tinggi | Perpanjang domain sebelum launch; siapkan subdomain Vercel sebagai fallback |
| Perubahan API Next.js yang breaking | Rendah | Gunakan versi stabil (bukan canary); pin versi di `package.json` |

---

## 12. Referensi & Lampiran

### 12.1 Inspirasi Desain & Portfolio

- [brittanychiang.com](https://brittanychiang.com) — Portfolio engineer dengan dark mode elegan
- [leerob.io](https://leerob.io) — Blog + portfolio developer Next.js
- [joshwcomeau.com](https://www.joshwcomeau.com) — Animasi interaktif dan MDX blog

### 12.2 Resource Teknis

- [Next.js 14 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [Shadcn/ui](https://ui.shadcn.com)
- [Framer Motion](https://www.framer.com/motion)
- [next-mdx-remote](https://github.com/hashicorp/next-mdx-remote)
- [Resend (Email API)](https://resend.com)
- [Vercel Deployment](https://vercel.com/docs)

### 12.3 Dokumen Terkait

- CV Mohammad Fauzan Alhafizh (Versi Mei 2026)
- GitHub: github.com/[username]
- Domain aktif: ruangzen.site

---

> *Dokumen ini bersifat living document dan akan diperbarui sesuai perkembangan proyek.*  
> **Mohammad Fauzan Alhafizh** | mohammadfauzanalhafizh@gmail.com | ruangzen.site
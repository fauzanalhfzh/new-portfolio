export const siteConfig = {
  name: "Zen",
  title: "Advanced IT Teacher & Full-Stack Engineer",
  description:
    "Portfolio profesional Mohammad Fauzan Alhafizh — Advanced IT Teacher di Koding Next Cilegon & Full-Stack Engineer dengan 5+ tahun pengalaman di pengembangan web dan mobile.",
  url: "https://ruangzen.site",
  email: "mohammadfauzanalhafizh@gmail.com",
  github: "https://github.com/fauzanalhfzh",
  linkedin: "https://linkedin.com/in/fauzanalhfzh",
};

export const navLinks = [
  { label: "Beranda", href: "#hero" },
  { label: "Tentang", href: "#about" },
  { label: "Proyek", href: "#projects" },
  { label: "Keahlian", href: "#skills" },
  { label: "Pengalaman", href: "#experience" },
  { label: "Sertifikasi", href: "#certifications" },
  { label: "Kontak", href: "#contact" },
];

export type Project = {
  title: string;
  description: string;
  techStack: string[];
  category: "Backend" | "Frontend" | "Mobile" | "Fullstack";
  status: "Selesai" | "Dalam Pengerjaan";
  liveUrl?: string;
  githubUrl?: string;
  image: string;
};

export const projects: Project[] = [
  {
    title: "RESTful API Layanan Transportasi Online",
    description:
      "API backend lengkap untuk layanan transportasi online di Kota Cilegon. Dibangun dengan arsitektur RESTful, autentikasi JWT, integrasi payment gateway, dan real-time tracking via WebSocket.",
    techStack: ["NestJS", "PostgreSQL", "Prisma", "JWT", "WebSocket", "Docker"],
    category: "Backend",
    status: "Dalam Pengerjaan",
    githubUrl: "https://github.com/fauzanalhfzh",
    image: "/images/project-transport.webp",
  },
  {
    title: "Portal Satu Data Kab. Bone Bolango",
    description:
      "Platform data terbuka pemerintah Kabupaten Bone Bolango untuk mengelola dan menampilkan dataset publik. Mendukung visualisasi data, pencarian, dan integrasi API.",
    techStack: ["Laravel", "PostgreSQL", "REST API", "Tailwind CSS"],
    category: "Fullstack",
    status: "Selesai",
    liveUrl: "#",
    githubUrl: "https://github.com/fauzanalhfzh",
    image: "/images/project-satudata.webp",
  },
  {
    title: "CKAN Open Data Bone Bolango",
    description:
      "Implementasi Comprehensive Knowledge Archive Network (CKAN) untuk pengelolaan open data Kabupaten Bone Bolango. Customisasi tema, konfigurasi server, dan deployment ke VPS.",
    techStack: ["Python", "CKAN", "PostgreSQL", "Docker", "VPS"],
    category: "Backend",
    status: "Selesai",
    liveUrl: "#",
    githubUrl: "https://github.com/fauzanalhfzh",
    image: "/images/project-ckan.webp",
  },
  {
    title: "349 Period Tracker Berbasis Web",
    description:
      "Aplikasi pelacak siklus menstruasi berbasis web dengan antarmuka intuitif. Fitur prediksi siklus, kalender interaktif, reminder, dan analitik kesehatan.",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL"],
    category: "Fullstack",
    status: "Selesai",
    liveUrl: "#",
    githubUrl: "https://github.com/fauzanalhfzh",
    image: "/images/project-period.webp",
  },
];

export const categories = ["Semua", "Backend", "Frontend", "Mobile", "Fullstack"] as const;

export type Skill = {
  name: string;
  icon: string;
};

export type SkillCategory = {
  title: string;
  icon: string;
  skills: Skill[];
};

export const skillCategories: SkillCategory[] = [
  {
    title: "Backend",
    icon: "🖥️",
    skills: [
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "NestJS", icon: "nestjs" },
      { name: "Laravel", icon: "laravel" },
      { name: "Prisma", icon: "prisma" },
      { name: "PostgreSQL", icon: "postgresql" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "RESTful API", icon: "api" },
      { name: "JWT Auth", icon: "jwt" },
      { name: "WebSocket", icon: "websocket" },
      { name: "Payment Gateway", icon: "payment" },
      { name: "VPS Deployment", icon: "vps" },
    ],
  },
  {
    title: "Frontend",
    icon: "🎨",
    skills: [
      { name: "HTML", icon: "html" },
      { name: "CSS", icon: "css" },
      { name: "Tailwind CSS", icon: "tailwindcss" },
      { name: "Shadcn/ui", icon: "shadcn" },
      { name: "JavaScript", icon: "javascript" },
      { name: "TypeScript", icon: "typescript" },
      { name: "Next.js", icon: "nextjs" },
      { name: "Three.js", icon: "threejs" },
      { name: "React Three Fiber", icon: "r3f" },
      { name: "Framer Motion", icon: "framer" },
      { name: "GSAP", icon: "gsap" },
    ],
  },
  {
    title: "Mobile",
    icon: "📱",
    skills: [
      { name: "Flutter", icon: "flutter" },
      { name: "React Native", icon: "react" },
    ],
  },
  {
    title: "Tools",
    icon: "🛠️",
    skills: [
      { name: "Git & GitHub", icon: "git" },
      { name: "Docker", icon: "docker" },
      { name: "Postman", icon: "postman" },
      { name: "Figma", icon: "figma" },
      { name: "VS Code", icon: "vscode" },
    ],
  },
];

export type Experience = {
  title: string;
  company: string;
  period: string;
  description: string;
  type: "work" | "education" | "organization";
};

export const experiences: Experience[] = [
  {
    title: "Advanced IT Teacher",
    company: "Koding Next Cilegon",
    period: "Juli 2025 – Sekarang",
    description:
      "Mengajar kurikulum IT lanjutan untuk siswa berbagai jenjang. Merancang materi ajar project-based learning untuk pemrograman web, mobile, dan logika komputasi.",
    type: "work",
  },
  {
    title: "Backend Software Engineer",
    company: "PT. Mahira Kreasi Indonesia",
    period: "Nov 2023 – Juli 2025",
    description:
      "Mengembangkan RESTful API menggunakan NestJS dan Laravel. Bertanggung jawab atas arsitektur backend, integrasi payment gateway, dan deployment aplikasi ke VPS.",
    type: "work",
  },
  {
    title: "Member HIMASI",
    company: "STTIKOM Insan Unggul",
    period: "Maret 2023 – 2024",
    description:
      "Aktif berkontribusi dalam organisasi Himpunan Mahasiswa Sistem Informasi. Mengikuti berbagai kegiatan akademik dan pengembangan soft skill.",
    type: "organization",
  },
  {
    title: "S1 Informatika",
    company: "STTIKOM Insan Unggul",
    period: "2021 – 2025",
    description:
      "Menyelesaikan program Sarjana Informatika dengan IPK 3.48/4.0. Fokus pada pengembangan web, mobile, dan sistem informasi.",
    type: "education",
  },
];

export type Certification = {
  title: string;
  year: string;
  type: "certification" | "award";
  icon: string;
};

export const certifications: Certification[] = [
  { title: "Cloud Practitioner Essentials", year: "2023", type: "certification", icon: "☁️" },
  { title: "Alibaba Cloud Certification", year: "2023", type: "certification", icon: "☁️" },
  { title: "Basics of JavaScript Programming", year: "2023", type: "certification", icon: "📜" },
  { title: "Web Programming Basics", year: "2023", type: "certification", icon: "📜" },
  { title: "Web Front-End for Beginners", year: "2023", type: "certification", icon: "📜" },
  { title: "Web Apps with React", year: "2023", type: "certification", icon: "⚛️" },
  { title: "Junior Web Developer VSGA", year: "2024", type: "certification", icon: "🏆" },
];

export const awards: Certification[] = [
  {
    title: "Juara 1 — Kompetisi Teknologi Tepat Guna Kota Cilegon",
    year: "",
    type: "award",
    icon: "🥇",
  },
  {
    title: "English Speaking Test Level C1 Advanced",
    year: "",
    type: "award",
    icon: "🏅",
  },
  {
    title: "Second Runner Up Men — Kabupaten Buol 2019",
    year: "2019",
    type: "award",
    icon: "🥉",
  },
];

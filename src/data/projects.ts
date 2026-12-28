import antrianPoliklinikImg from "../assets/Antrianpoliklinik.jpeg";
import artcraftImg from "../assets/Artcraftskill.jpeg";
import bannerErpImg from "../assets/Banner-FE.png";
import blogJurnalImg from "../assets/Blogjurnal.jpeg";
import bootstrapImg from "../assets/Bootraps.jpeg";
import bunImg from "../assets/Bun.png";
import careerImg from "../assets/Career.jpeg";
import chtBotPythonImg from "../assets/Cht bot pyton.png";
import ecommerceImg from "../assets/Ecomers.jpeg";
import elysiaImg from "../assets/Elisia.png";
import gofarmImg from "../assets/Gofarm.png";
import golangImg from "../assets/Golang.png";
import kelolaKeuanganImg from "../assets/Kelolakeuangan.jpeg";
import laravelImg from "../assets/laravel.png";
import layananRtImg from "../assets/layananRT.jpeg";
import learningBahasaImg from "../assets/Learningbahasa.jpeg";
import linkkerjakuImg from "../assets/Linkkerjaku.png";
import mobileChtBotImg from "../assets/Mobile cht bot.png";
import netImg from "../assets/net.jpg";
import pastijadiImg from "../assets/Pastijadi.png";
import peminjamanBukuImg from "../assets/Peminjamanbuku.jpeg";
import posImg from "../assets/POS.jpeg";
import pythonLogoImg from "../assets/python logo.png";
import renpyImg from "../assets/renpy.png";
import rfcImg from "../assets/RFC.png";
import rustImg from "../assets/Rust.png";
import sakaiLaravelImg from "../assets/Sakai laravel.jpeg";
import shortlinkImg from "../assets/Shortlink.jpeg";
import tbnImg from "../assets/TBN.png";
import topupImg from "../assets/topup.png";
import uhsImg from "../assets/UHS.jpeg";

export interface Project {
  name: string;
  description: string;
  url?: string;
  icon: string;
  /** Type/category badge, e.g. "Fullstack (FE + BE)", "Backend", "Frontend" */
  type?: string;
  /** Optional thumbnail path inside /public, e.g. "/images/projects/clipper-studio.png" */
  image?: string;
  tech: string[];
  status: string;
  homepage?: string;
  stars?: number;
  language?: string;
}

export const GITHUB_USERNAME = "ipan140";

export function getProjectSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Curated projects (FE + BE repositories combined into unified projects).
 * To add a screenshot for any project, place the file in `public/images/projects/`
 * and uncomment / set `image: "/images/projects/your-file.png"` on that item.
 */
export function getProjects(): Project[] {
  return [
    {
      name: "UHS Urban Service",
      type: "Fullstack (FE + BE)",
      icon: "icon-[lucide--building-2]",
      image: uhsImg.src,
      description:
        "Platform layanan perkotaan (UHS Urban Service) dengan antarmuka web modern berbasis Vue.js dan Tailwind CSS, backend REST API menggunakan C# .NET, database PostgreSQL, serta dokumentasi API interaktif dengan Swagger.",
      tech: ["Tailwind CSS", "Vue.js", "C#", ".NET", "PostgreSQL", "Swagger"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "MPM Nest",
      type: "Fullstack (FE + BE)",
      icon: "icon-[lucide--layers]",
      image: "/images/projects/MPMnest.jpeg",
      description:
        "Sistem manajemen terintegrasi MPM Nest dengan frontend responsif Vue.js & Tailwind CSS, backend enterprise C# .NET, basis data PostgreSQL, dan dokumentasi endpoint Swagger.",
      tech: ["Tailwind CSS", "Vue.js", "C#", ".NET", "PostgreSQL", "Swagger"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "MPM LMS",
      type: "Fullstack (FE + BE)",
      icon: "icon-[lucide--graduation-cap]",
      description:
        "Learning Management System (LMS) untuk MPM yang dibangun dengan Vue.js dan Tailwind CSS di sisi frontend, backend C# .NET yang terstruktur, database PostgreSQL, serta integrasi Swagger API docs.",
      tech: ["Tailwind CSS", "Vue.js", "C#", ".NET", "PostgreSQL", "Swagger"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Clipper Studio — AI Video Repurposing & Clipping Engine",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/Fe-Vidio-cliper",
      icon: "icon-[lucide--video]",
      image: "/images/projects/Cliper.jpeg",
      description:
        "Platform AI Video Repurposing yang mengubah video panjang menjadi klip vertikal (9:16, 4:5, 1:1) dengan multi-provider AI, FFmpeg, frontend TypeScript, dan backend Go (Echo, PostgreSQL, Redis, RabbitMQ).",
      tech: [
        "TypeScript",
        "Go (Golang)",
        "Echo v4",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "FFmpeg",
      ],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Scraper Rust — Modular WebDriver Scraper Engine",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/FE-scrapper",
      icon: "icon-[lucide--zap]",
      image: "/images/projects/Scrapper.jpeg",
      description:
        "Platform web scraper modular fullstack dengan dashboard monitoring UI (FE-scrapper) serta engine backend Rust dan WebDriver (thirtyfour), konfigurasi YAML, isolasi error per kategori, screenshot otomatis, Docker, serta ekspor JSON, JSONL, dan CSV.",
      tech: [
        "JavaScript",
        "Rust",
        "WebDriver",
        "thirtyfour",
        "YAML",
        "Docker",
        "Dashboard UI",
      ],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Testron Studio (Browser Tester) — Automated Browser & API Testing",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/Fe-Browser-Tester",
      icon: "icon-[lucide--globe]",
      image: "/images/projects/Testorn.jpeg",
      description:
        "Platform Automated Browser & API Testing (Testron Studio) dengan frontend Astro + Tailwind CSS serta backend Rust + Axum, SQLx (PostgreSQL), Redis, dan thirtyfour (W3C WebDriver).",
      tech: [
        "Astro",
        "Tailwind CSS",
        "Rust",
        "Axum",
        "PostgreSQL",
        "Redis",
        "WebDriver",
      ],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Media Server — Personal Cloud Storage & Media Engine",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/FE-media-server",
      icon: "icon-[lucide--cloud-upload]",
      image: "/images/projects/Mediacloud.jpeg",
      description:
        "Personal cloud storage & media management fullstack dengan dashboard UI modern berbasis Astro (FE-media-server) serta backend Rust (Axum), PostgreSQL (SQLx), WebSocket, OpenAPI, chunked upload, PDF merge/split, dan integrasi Midtrans.",
      tech: [
        "Astro",
        "Rust",
        "Axum",
        "PostgreSQL",
        "SQLx",
        "WebSocket",
        "Midtrans",
      ],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Omnichannel Sync — Multi-Marketplace Engine",
      type: "Backend",
      url: "https://github.com/ipan140/BE-omnichannel-sync",
      icon: "icon-[lucide--refresh-cw]",
      image: elysiaImg.src,
      description:
        "Backend API sinkronisasi stok, harga, dan pesanan multi-marketplace (Shopee, TikTok Shop, Lazada) menggunakan Bun, Elysia, Prisma 7, PostgreSQL, serta enkripsi AES-256-GCM.",
      tech: [
        "Bun",
        "Elysia",
        "TypeScript",
        "Prisma 7",
        "PostgreSQL",
        "OpenAPI",
      ],
      status: "Backend",
    },
    {
      name: "Finance Tracker API — Modular Monolith",
      type: "Backend",
      url: "https://github.com/ipan140/BE-finance-tracker",
      icon: "icon-[lucide--wallet]",
      image: bunImg.src,
      description:
        "Backend Modular Monolith Clean Layered (N-Tier) untuk manajemen keuangan, anggaran, portofolio aset, & webhook mutasi menggunakan Bun, Elysia, Prisma, dan PostgreSQL.",
      tech: ["Bun", "Elysia", "TypeScript", "Prisma", "PostgreSQL", "Cron"],
      status: "Backend",
    },
    {
      name: "ArtCraft Suite — AI Skills & CLI Hub (NPM)",
      type: "Developer Tools & AI",
      url: "https://github.com/ipan140/Artcraft-skill",
      icon: "icon-[lucide--box]",
      image: artcraftImg.src,
      description:
        "Suite perkakas AI skills & CLI developer hub (npx artcraft-skill) berbasis TypeScript dan Node.js untuk otomasi workflow, design scaffolding, dan manajemen skill arsitektural.",
      tech: ["TypeScript", "NPM Package", "CLI Tool", "AI Skills", "Node.js"],
      status: "Developer Tools & AI",
    },
    {
      name: "UltraFast Link Shortener & Telemetry Engine",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/FE-LinkShortener",
      icon: "icon-[lucide--link]",
      image: shortlinkImg.src,
      description:
        "Platform URL shortener berkecepatan tinggi dengan smart routing, telemetri analitik real-time, frontend Astro 6 & Tailwind v4, serta backend Go 1.24, PostgreSQL, dan Redis.",
      tech: ["Astro", "Go (Golang)", "PostgreSQL", "Redis", "Tailwind v4"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Smart Parking System (Monorepo IoT & AI)",
      type: "IoT & Microservices",
      url: "https://github.com/ipan140/Smart-Parking",
      icon: "icon-[lucide--car]",
      image: golangImg.src,
      description:
        "Sistem parkir pintar terintegrasi arsitektur monorepo: IoT & Gate Controller Hub berbasis Go (MQTT, Echo, GORM) dipadukan dengan Core AI Brain berbasis FastAPI Python.",
      tech: ["Python", "FastAPI", "Go (Golang)", "MQTT", "IoT", "Echo GORM"],
      status: "IoT & Microservices",
    },
    {
      name: "Learning Bahasa - Aksara Dunia & Audio Engine",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/Learning-bahasa",
      icon: "icon-[lucide--languages]",
      image: learningBahasaImg.src,
      description:
        "Platform edukasi interaktif untuk mempelajari aksara asing dunia (Jepang, Korea, Arab, dll) dengan audio engine, frontend Astro responsif, dan backend Go Echo v4 Clean 5-Tier.",
      tech: [
        "Astro",
        "Go (Golang)",
        "Echo v4",
        "Tailwind CSS",
        "Clean Architecture",
      ],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Bank Sampah Enterprise Ecosystem",
      type: "Enterprise Backend",
      url: "https://github.com/ipan140/Bank-Sampah",
      icon: "icon-[lucide--recycle]",
      image: golangImg.src,
      description:
        "Ekosistem pengelolaan bank sampah modern berbasis Modular Monolith Architecture dalam Go. Terkompilasi mandiri menjadi single deployable binary dengan performa tinggi.",
      tech: [
        "Go (Golang)",
        "Modular Monolith",
        "Enterprise",
        "PostgreSQL",
        "REST API",
      ],
      status: "Enterprise Backend",
    },
    {
      name: "LinkKerjaku - Jobseeker & Recruitment Portal",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/FE-jobseeker",
      icon: "icon-[lucide--briefcase]",
      image: linkkerjakuImg.src,
      description:
        "Portal karir dan pencarian kerja terintegrasi. Menghubungkan pelamar kerja dengan rekruter via filter karir, resume submission, frontend TypeScript, dan backend Laravel Blade.",
      tech: ["TypeScript", "FastAPI", "Laravel", "Blade", "Job Portal"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "ERP Enterprise Resource Planning System",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/Frontend-ERP",
      icon: "icon-[lucide--server]",
      image: bannerErpImg.src,
      description:
        "Sistem ERP terpadu untuk otomasi bisnis, inventaris stok, dan manajemen operasional dengan frontend Vue.js interaktif dan backend microservice Go & PHP.",
      tech: ["Vue.js", "Go (Golang)", "PHP", "PostgreSQL", "MySQL"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "POS Point of Sale & Dashboard System",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/dashboard-POS",
      icon: "icon-[lucide--shopping-bag]",
      image: posImg.src,
      description:
        "Sistem kasir dan dashboard manajemen transaksi penjualan POS secara real-time dengan frontend responsif Vue.js dan backend cepat berbasis Go.",
      tech: ["Vue.js", "Go (Golang)", "REST API", "POS Engine"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Sakai Enterprise Admin Dashboard",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/Sakai-laravel",
      icon: "icon-[lucide--layout-dashboard]",
      image: sakaiLaravelImg.src,
      description:
        "Template dashboard administrasi komprehensif mengintegrasikan PrimeVue Sakai dengan backend Laravel RESTful authentication dan CRUD.",
      tech: ["Vue.js", "Laravel", "PrimeVue", "Admin Panel"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Aplikasi Buku Kas Keuangan",
      type: "Web Application",
      url: "https://github.com/ipan140/Aplikasi-Kas",
      icon: "icon-[lucide--wallet]",
      image: kelolaKeuanganImg.src,
      description:
        "Aplikasi pembukuan kas pemasukan dan pengeluaran keuangan usaha dengan laporan neraca otomatis, grafik arus kas, dan manajemen transaksi.",
      tech: ["PHP", "MySQL", "Cashflow", "Finance"],
      status: "Web Application",
    },
    {
      name: "Top-Up Game Marketplace Multi-Platform",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/Top-up-game",
      icon: "icon-[lucide--ticket]",
      image: topupImg.src,
      description:
        "Platform penjualan voucher game dengan backend Laravel Blade dan integrasi .NET Core untuk pemrosesan transaksi otomatis.",
      tech: ["Laravel", "Blade", "C#", ".NET Core", "Payment API"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: ".NET Enterprise Web API Services",
      type: "Backend API",
      url: "https://github.com/ipan140/test-api-net",
      icon: "icon-[lucide--database]",
      image: netImg.src,
      description:
        "Arsitektur backend Web API enterprise menggunakan C# dan ASP.NET Core dengan Entity Framework, controller endpoint terstandar, dan DTO mapping.",
      tech: ["C#", ".NET Core", "ASP.NET", "Web API", "REST API"],
      status: "Backend API",
    },
    {
      name: "Sistem Ujian Sekolah Online (CBT)",
      type: "Web Application",
      url: "https://github.com/ipan140/ujian-sekolah",
      icon: "icon-[lucide--check-square]",
      image: laravelImg.src,
      description:
        "Platform Computer-Based Testing (CBT) untuk pelaksanaan ujian sekolah secara real-time, manajemen bank soal, dan kalkulasi nilai otomatis.",
      tech: ["PHP", "MySQL", "Bootstrap", "CBT Engine"],
      status: "Web Application",
    },
    {
      name: "Go Backend RESTful Clean Architecture",
      type: "Backend API",
      url: "https://github.com/ipan140/belajar-go-backend",
      icon: "icon-[lucide--code-2]",
      image: golangImg.src,
      description:
        "Eksplorasi implementasi clean architecture, middleware security, otentikasi JWT, dan database ORM pada bahasa pemrograman Go (Golang).",
      tech: ["Go (Golang)", "REST API", "JWT", "GORM", "Clean Code"],
      status: "Backend API",
    },
    {
      name: "Sistem Peminjaman Buku Perpustakaan",
      type: "Web Application",
      url: "https://github.com/ipan140/Peminjaman-buku",
      icon: "icon-[lucide--bookmark]",
      image: peminjamanBukuImg.src,
      description:
        "Sistem otomasi perpustakaan untuk katalogisasi buku, pencatatan sirkulasi peminjaman/pengembalian, dan denda keterlambatan.",
      tech: ["PHP", "MySQL", "CRUD", "Reporting"],
      status: "Web Application",
    },
    {
      name: "Sistem Antrean Poliklinik & Faskes",
      type: "Web Application",
      url: "https://github.com/ipan140/Antrian_poliklinik",
      icon: "icon-[lucide--users]",
      image: antrianPoliklinikImg.src,
      description:
        "Aplikasi antrean faskes poliklinik terstruktur dengan sistem kuota per dokter, pemanggilan nomor tiket, dan status pelayanan real-time.",
      tech: ["Laravel", "Blade", "MySQL", "Queue System"],
      status: "Web Application",
    },
    {
      name: "Company Profile Pastijadi Solusindo",
      type: "Website",
      url: "https://github.com/ipan140/Company-profil-pastijadi",
      icon: "icon-[lucide--globe]",
      image: pastijadiImg.src,
      description:
        "Website company profile resmi korporat yang menampilkan portofolio layanan, keunggulan solusi, dan form kontak konsultasi klien.",
      tech: ["Laravel", "Blade", "Tailwind CSS", "SEO"],
      status: "Website",
    },
    {
      name: "TBN National Hackathon Project",
      type: "Innovation",
      url: "https://github.com/ipan140/TBN-Hackaton",
      icon: "icon-[lucide--zap]",
      image: tbnImg.src,
      description:
        "Proyek inovasi kompetitif yang dirancang dan diimplementasikan dalam batas waktu hackathon guna memecahkan tantangan industri digital.",
      tech: ["Laravel", "Blade", "UI/UX", "Hackathon"],
      status: "Innovation",
    },
    {
      name: "Interactive Visual Comic Engine (Ren'Py)",
      type: "Game Dev",
      url: "https://github.com/ipan140/visual-comic-renpy",
      icon: "icon-[lucide--gamepad-2]",
      image: renpyImg.src,
      description:
        "Visual novel dan komik interaktif bercabang dengan alur narasi dinamis berbasis mesin Ren'Py dan scripting Python.",
      tech: ["Ren'Py", "Python", "Game Engine", "Interactive Story"],
      status: "Game Dev",
    },
    {
      name: "GoFarm Mobile App (Capstone Project)",
      type: "Mobile & UI/UX",
      url: "https://github.com/ipan140/Go-farm-mobile",
      icon: "icon-[lucide--smartphone]",
      image: gofarmImg.src,
      description:
        "Solusi mobile agrikultur modern untuk menghubungkan petani lokal langsung ke konsumen. Mencakup riset UI/UX dan implementasi React Native.",
      tech: ["JavaScript", "React Native", "Figma", "UI/UX"],
      status: "Mobile & UI/UX",
    },
    {
      name: "Smart Urban Farming RFC Telemetry & Monitoring",
      type: "IoT & Web",
      url: "https://github.com/ipan140/RFC-CODE",
      icon: "icon-[lucide--wifi]",
      image: rfcImg.src,
      description:
        "Sistem monitoring website dan telemetri IoT untuk Smart Urban Farming RFC Telkom University guna memantau nutrisi dan suhu secara real-time.",
      tech: ["PHP", "IoT Integration", "MySQL", "Hardware Telemetry"],
      status: "IoT & Web",
    },
    {
      name: "Interactive Vue Dashboard Analytics & Testing",
      type: "Frontend",
      url: "https://github.com/ipan140/dashboard-test-vue",
      icon: "icon-[lucide--bar-chart-3]",
      description:
        "Dashboard analitik interaktif berbasis Vue.js dengan data visualisasi metrik performa, pemantauan status, dan tata letak responsif modern.",
      tech: ["Vue.js", "Vite", "Tailwind CSS", "Chart Analytics"],
      status: "Frontend",
    },
    {
      name: "Python Weather & Utilities Suite",
      type: "Desktop App",
      url: "https://github.com/ipan140/aplikasi-weather-dan-sebagainya",
      icon: "icon-[lucide--cloud]",
      image: pythonLogoImg.src,
      description:
        "Rangkaian aplikasi utilitas harian berbasis Python yang menyajikan prakiraan cuaca real-time dan kalkulator kegiatan terintegrasi.",
      tech: ["Python", "Weather API", "Tkinter", "Desktop App"],
      status: "Desktop App",
    },
    {
      name: "Arcade & Logic Mini Game Suite (Python)",
      type: "Game Dev & Logic",
      url: "https://github.com/ipan140/Game-sederhana-python",
      icon: "icon-[lucide--play]",
      image: pythonLogoImg.src,
      description:
        "Koleksi minigame interaktif dan simulasi logika arcade berbasis bahasa Python dengan struktur event-driven dan loop permainan.",
      tech: ["Python", "Game Loop", "Algorithm", "Arcade"],
      status: "Game Dev & Logic",
    },
    {
      name: "Cloud Computing & Virtualization Architecture",
      type: "Cloud & System",
      url: "https://github.com/ipan140/Komputasi_awan_1",
      icon: "icon-[lucide--cloud-cog]",
      description:
        "Implementasi arsitektur komputasi awan, virtualisasi server, dan pengujian throughput jaringan berbasis server backend terdistribusi.",
      tech: ["PHP", "Cloud Architecture", "Networking", "Virtualization"],
      status: "Cloud & System",
    },
    {
      name: "Responsive Framework & Web Component Clone",
      type: "Frontend",
      url: "https://github.com/ipan140/bootstrap-clone",
      icon: "icon-[lucide--palette]",
      image: bootstrapImg.src,
      description:
        "Eksplorasi rancang bangun sistem grid responsif, flexbox utility classes, dan komponen UI modern menyerupai standar Bootstrap.",
      tech: ["HTML5", "CSS3", "Grid System", "Responsive UI"],
      status: "Frontend",
    },
    {
      name: "Tugas Besar Desain Web & Styling Eksplorasi",
      type: "Frontend",
      url: "https://github.com/ipan140/tubes",
      icon: "icon-[lucide--monitor]",
      description:
        "Proyek eksplorasi styling CSS murni, responsive layout, typography, dan micro-interaction untuk pengalaman antarmuka web modern.",
      tech: ["CSS3", "HTML5", "Web Design", "Typography"],
      status: "Frontend",
    },
    {
      name: "Personal Portfolio & Interactive CV (Vue 3 + Vite)",
      type: "Frontend",
      url: "https://github.com/ipan140/Portofolio-vue",
      icon: "icon-[lucide--id-card]",
      image: "/images/projects/vue.png",
      description:
        "Website portofolio interaktif dan CV digital bertenaga Vue 3, Vite, Tailwind CSS, PrimeVue, dan live GitHub API telemetry.",
      tech: ["Vue 3", "TypeScript", "Tailwind CSS", "Vite", "PrimeVue"],
      status: "Frontend",
    },
    {
      name: "Career — Jobseeker Platform",
      type: "Fullstack (FE + BE)",
      url: "https://github.com/ipan140/FE-jobseeker",
      icon: "icon-[lucide--briefcase]",
      image: careerImg.src,
      description:
        "Website pencarian kerja dan portal karir mandiri (Career / Jobseeker) yang memudahkan pelamar menemukan lowongan, mengelola profil, serta melamar pekerjaan secara online.",
      tech: ["TypeScript", "FastAPI", "PostgreSQL", "REST API"],
      status: "Fullstack (FE + BE)",
    },
    {
      name: "Blog Jurnal & Publikasi Platform",
      type: "Fullstack (FE + BE)",
      icon: "icon-[lucide--book-open]",
      image: blogJurnalImg.src,
      description:
        "Platform manajemen publikasi artikel dan jurnal teknis dengan antarmuka baca interaktif Vue.js serta backend content service TypeScript.",
      tech: ["Vue.js", "TypeScript", "Markdown", "REST API"],
      status: "Private Repo",
    },
    {
      name: "E-Commerce Platform & Store",
      type: "Fullstack (FE + BE)",
      icon: "icon-[lucide--shopping-cart]",
      image: ecommerceImg.src,
      description:
        "Sistem e-commerce toko online dengan frontend responsif Vue.js dan backend microservices berbasis Go untuk pemrosesan order dan katalog cepat.",
      tech: ["Vue.js", "Go (Golang)", "Redis", "REST API"],
      status: "Private Repo",
    },
    {
      name: "Gemini AI Chatbot (Python)",
      type: "AI & Web",
      icon: "icon-[lucide--bot]",
      image: chtBotPythonImg.src,
      description:
        "Asisten percakapan cerdas berbasis web bertenaga Google Gemini AI dan Python untuk tanya jawab interaktif dan analisis teks.",
      tech: ["Python", "Google Gemini API", "AI Agent"],
      status: "Private Repo",
    },
    {
      name: "Gemini AI Chatbot Mobile",
      type: "AI & Mobile",
      icon: "icon-[lucide--smartphone]",
      image: mobileChtBotImg.src,
      description:
        "Aplikasi mobile asisten percakapan AI berbasis Flutter dan Dart yang terintegrasi dengan Google Gemini API untuk pengalaman chat cepat di perangkat mobile.",
      tech: ["Flutter", "Dart", "Mobile", "Google Gemini API", "AI Agent"],
      status: "Private Repo",
    },
    {
      name: "Sistem Pengajuan Surat RT/RW",
      type: "Fullstack (FE + BE)",
      icon: "icon-[lucide--building-2]",
      image: layananRtImg.src,
      description:
        "Platform administrasi mandiri warga RT/RW terpadu. Menggabungkan frontend Astro modern yang cepat dan backend REST API TypeScript yang scalable.",
      tech: ["Astro", "TypeScript", "Tailwind CSS", "REST API", "Private Repo"],
      status: "Private Repo",
    },
  ];
}

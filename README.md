# Portfolio — Ivano Rossi Sugiyanto

Website portofolio dan katalog repositori GitHub milik **Ivano Rossi Sugiyanto** (`@ipan140`), dibangun dengan **Astro**, **Vue 3**, **TypeScript**, dan **Tailwind CSS v4**.

## Fitur Utama

- **Projects (`/` & `/projects/`)** — Menampilkan daftar proyek gabungan (Fullstack FE + BE, Backend, Frontend, IoT & AI, dll.) dengan filter kategori, pencarian langsung, dan slot gambar thumbnail.
- **Repositories (`/repos/`)** — Menampilkan repositori publik GitHub `@ipan140` secara otomatis dari GitHub API dalam grid ringkas dengan pencarian, statistik bintang, dan bahasa pemrograman. Dilengkapi cache in-memory 10 menit dan fallback ke data proyek lokal saat terkena rate limit.
- **Dual Language (`ID` / `EN`)** — Mendukung Bahasa Indonesia dan Bahasa Inggris lewat tombol ganti bahasa di header.
- **Dark / Light Mode** — Dukungan tema terang dan gelap.
- **Sidebar Terintegrasi** — Statistik proyek, kategori, tech tags, daftar **Recent Repos**, dan ringkasan **Languages**.

## Struktur Penting

```text
src/
├── components/
│   ├── home/
│   │   ├── LeftSidebar.astro     # Statistik, kategori & tags proyek
│   │   ├── PersonalCard.vue      # Kartu profil
│   │   └── RightSidebar.astro    # Recent Repos & Languages dari GitHub
│   └── projects/
│       ├── ProjectFeed.vue       # Feed horizontal proyek + filter & search
│       └── RepoGrid.vue          # Grid repositori GitHub + search
├── data/
│   └── projects.ts               # Daftar proyek gabungan (edit di sini)
├── i18n/
│   ├── en.json                   # Teks Bahasa Inggris
│   └── es.json                   # Teks Bahasa Indonesia (rute /es/)
├── lib/
│   └── github.ts                 # Fetcher GitHub API + cache 10 menit
├── pages/[...lang]/
│   ├── index.astro               # Halaman utama (Projects)
│   ├── projects.astro            # Halaman Projects
│   └── repos.astro               # Halaman Repositories
└── site.config.json              # Nama situs, navigasi & tautan sosial
```

## Menambahkan Gambar Proyek

1. Simpan gambar screenshot di folder `public/images/projects/`, misalnya:
   `public/images/projects/clipper-studio.png`
2. Tambahkan properti `image` pada proyek terkait di `src/data/projects.ts`:

```ts
{
  name: "Clipper Studio — AI Video Repurposing & Clipping Engine",
  image: "/images/projects/clipper-studio.png",
  // ...
}
```

Jika proyek belum memiliki `image`, kartu otomatis menampilkan ikon fallback yang rapi.

## Konfigurasi `GITHUB_TOKEN`

Agar tidak terkena batas rate limit API publik GitHub (60 request/jam), buat Personal Access Token di GitHub (**Settings → Developer settings → Personal access tokens** dengan scope `read:user`), lalu simpan di file `.env` (file `.env` sudah masuk `.gitignore`):

```env
GITHUB_TOKEN=ghp_token_kamu_di_sini
```

Untuk deployment di **Vercel**, tambahkan variabel `GITHUB_TOKEN` melalui **Settings → Environment Variables**.

## Menjalankan Secara Lokal

```bash
# Install dependencies
npm install

# Jalankan development server
npm run dev

# Cek tipe TypeScript & Astro
npm run check

# Build production
npm run build
```

> Catatan: di Windows PowerShell jika `npm.ps1` diblokir oleh Execution Policy, gunakan `npm.cmd run dev`.

## Tautan

- **GitHub:** https://github.com/ipan140
- **CV & Portfolio (Vue):** https://portofolio-ivano.vercel.app/

## Lisensi

MIT

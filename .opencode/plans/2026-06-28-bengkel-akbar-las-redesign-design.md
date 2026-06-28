# Bengkel Akbar Las — Full Redesign Spec

## Ringkasan

Redesign total website template restoran menjadi website profil **Bengkel Akbar Las**, bengkel las dengan 18 tahun pengalaman yang melayani Las SMAW, Las MIG/MAG, dan Perbaikan & Perawatan.

## Arsitektur Halaman

### Route Structure
```
/                  → Home (landing page satu halaman)
/signin            → Sign In (auth, dipertahankan)
/signup            → Sign Up (auth, dipertahankan)
```

### Home Page Sections (urutan)
1. **Hero** — polish dari yang sudah ada
2. **Tentang Kami** — baru, ganti Cook section
3. **Layanan** — baru, ganti Features section
4. **Portofolio/Gallery** — baru, portofolio hasil las + kegiatan bengkel
5. **Statistik** — baru (18+ tahun, 500+ project, dll)
6. **Kontak** — ubah form reservasi → form konsultasi

## Perubahan per File

### 1. MODIFY: Sumber Data API

**File:** `src/app/api/data/route.ts`

Ganti seluruh data hardcoded dari konten restoran ke konten bengkel las:

- **HeaderData:** Beranda, Tentang, Layanan, Kontak (hapus Docs)
- **FeaturesData:** 3 layanan (Las SMAW, Las MIG/MAG, Perbaikan & Perawatan) dengan icon dan deskripsi baru
- **GalleryImagesData:** Data portofolio/kegiatan bengkel (nama project, deskripsi)
- **FullMenuData:** Hapus (tidak relevan)
- **ExpertChiefData:** Hapus (tidak relevan)
- **FooterLinkData:** Company + Support links disesuaikan

### 2. DELETE: Komponen & File Tidak Dipakai

| Path | Alasan |
|------|--------|
| `src/app/(site)/documentation/` | Dokumentasi template |
| `src/app/components/Home/Cook/` | Diganti TentangKami |
| `src/app/components/Home/Expert/` | Tim chef restoran |
| `src/app/components/Home/Newsletter/` | Newsletter restoran |
| `src/app/components/Skeleton/GalleryImages/` | Tidak dipakai |
| `src/app/components/Skeleton/ChiefDetail/` | Tidak dipakai |
| `src/app/types/galleryimage.ts` | Tidak dipakai |
| `src/app/types/fullmenu.ts` | Tidak dipakai |
| `src/app/types/blog.ts` | Tidak dipakai |
| `src/app/types/expertchief.ts` | Tidak dipakai |

### 3. CREATE: Komponen Baru

#### `src/app/components/Home/About/index.tsx`
- Client component
- Layout 2 kolom: gambar (foto bengkel/ilustrasi) + teks profil
- Judul: "Tentang Bengkel Akbar Las"
- Subjudul: "Pengalaman 18 Tahun di Dunia Pengelasan"
- Konten: cerita singkat bengkel, visi/misi
- Tombol CTA: "Hubungi Kami"

#### `src/app/components/Home/Stats/index.tsx`
- Grid 4 kolom dengan angka statistik:
  - 18+ Tahun Pengalaman
  - 500+ Project Terselesaikan
  - 300+ Pelanggan Puas
  - 10+ Teknisi Berpengalaman
- Animasi counter saat scroll (pakai AOS yang sudah ada)

### 4. MODIFY: Komponen Existing

#### `src/app/page.tsx`
- Import baru: About, Stats
- Hapus import: Cook, Expert, Newsletter
- Urutan: Hero → About → Features (Layanan) → Gallery → Stats → ContactForm

#### `src/app/components/Home/Hero/index.tsx`
- Polish minor: teks subheading, CTA link
- Tetap static content

#### `src/app/components/Home/Features/index.tsx`
- Tetap pakai komponen ini dengan data API baru
- Tipe data layanan: `{ imgSrc, heading, subheading }`
- Icon/ilustrasi las (ganti gambar makanan)

#### `src/app/components/Home/Gallery/index.tsx`
- Tetap pakai komponen dengan data baru (portofolio)
- Layout masonry (react-masonry-css)
- Hover overlay: nama project + deskripsi
- Tombol "Lihat Portofolio Lengkap" → modal daftar portofolio

#### `src/app/components/Contact/Form/index.tsx`

**Field form baru:**
| Field | Tipe | Keterangan |
|-------|------|------------|
| Nama Lengkap | text | required |
| Email | email | required |
| Nomor WA | tel | required |
| Layanan | dropdown | Las SMAW, Las MIG/MAG, Perbaikan, Lainnya |
| Waktu Pengerjaan | dropdown | Segera, 1 Minggu, 1 Bulan, Fleksibel |
| Deskripsi Pekerjaan | textarea | required |

- Hapus field: Outlet, Time (reservasi), Number of People

#### `src/app/components/Layout/Header/index.tsx`
- Navigasi: Beranda, Tentang Kami, Layanan, Kontak
- Hapus Docs

#### `src/app/components/Layout/Footer/index.tsx`
- Copyright: "© 2024 Bengkel Akbar Las"
- Deskripsi: profil bengkel las
- Company links: Beranda, Tentang Kami, Layanan, Kontak

#### `src/app/components/Layout/Header/Logo/index.tsx`
- Ganti alt text sesuai brand

#### `src/app/types/features.ts`
- Tipe tetap `{ imgSrc, heading, subheading }` — hanya data yang berubah

### 5. MODIFY: Metadata

- `src/app/layout.tsx`: default title "Bengkel Akbar Las"
- `src/app/page.tsx`: metadata title "Bengkel Akbar Las — Terpercaya & Berkualitas"

## Skema Warna (Tetap)

| Token | Value | Makna |
|-------|-------|-------|
| `primary` | `#E1444D` (merah) | Api, panas |
| `grey` | `#fbc02d` (kuning) | Percikan las |

Warna sudah cocok untuk tema bengkel las.

## Ringkasan File

### Dimodifikasi (12)
1. `src/app/api/data/route.ts`
2. `src/app/page.tsx`
3. `src/app/layout.tsx`
4. `src/app/components/Home/Hero/index.tsx`
5. `src/app/components/Home/Features/index.tsx`
6. `src/app/components/Home/Gallery/index.tsx`
7. `src/app/components/Contact/Form/index.tsx`
8. `src/app/components/Layout/Header/index.tsx`
9. `src/app/components/Layout/Header/Logo/index.tsx`
10. `src/app/components/Layout/Footer/index.tsx`
11. `src/app/components/ScrollToTop/index.tsx`
12. `src/app/types/features.ts`

### Dibuat (2)
1. `src/app/components/Home/About/index.tsx`
2. `src/app/components/Home/Stats/index.tsx`

### Dihapus (10)
1. `src/app/(site)/documentation/` (folder)
2. `src/app/components/Home/Cook/` (folder)
3. `src/app/components/Home/Expert/` (folder)
4. `src/app/components/Home/Newsletter/` (folder)
5. `src/app/components/Skeleton/GalleryImages/` (folder)
6. `src/app/components/Skeleton/ChiefDetail/` (folder)
7. `src/app/types/galleryimage.ts`
8. `src/app/types/fullmenu.ts`
9. `src/app/types/blog.ts`
10. `src/app/types/expertchief.ts`

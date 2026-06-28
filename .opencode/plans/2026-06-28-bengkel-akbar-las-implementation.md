# Bengkel Akbar Las — Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans to implement task-by-task.

**Goal:** Transform restaurant template into Bengkel Akbar Las website with full content adaptation.

**Architecture:** Existing Next.js 15 structure preserved. All data flows from `/api/data/route.ts`. Components remain client-side with data fetching. Two new components (About, Stats). Ten unused files/folders deleted. Auth left untouched.

**Tech Stack:** Next.js 15, TypeScript, Tailwind CSS 4, react-masonry-css, framer-motion, AOS, react-hot-toast

## Global Constraints
- No new dependencies — use what's already in package.json
- No test files needed (content adaptation project)
- Verify by running `npm run dev` and checking each page section
- Follow existing component patterns (client components with data fetching)
- All data lives in `/api/data/route.ts`, components fetch via API

---

## File Structure Map

### Modified
| File | What changes |
|------|-------------|
| `src/app/api/data/route.ts` | All data arrays replaced |
| `src/app/page.tsx` | Import/component order |
| `src/app/layout.tsx` | Metadata title |
| `src/app/components/Home/Hero/index.tsx` | Polish subtext, CTAs |
| `src/app/components/Home/Features/index.tsx` | Uses new API data |
| `src/app/components/Home/Gallery/index.tsx` | Portfolio data from API |
| `src/app/components/Contact/Form/index.tsx` | Field names, options |
| `src/app/components/Layout/Header/index.tsx` | Nav links |
| `src/app/components/Layout/Header/Logo/index.tsx` | Alt text |
| `src/app/components/Layout/Footer/index.tsx` | Copyright, description, links |
| `src/app/components/ScrollToTop/index.tsx` | WhatsApp number |
| `src/app/types/features.ts` | Type stays same, only data changes |

### Created
| File | Purpose |
|------|---------|
| `src/app/components/Home/About/index.tsx` | Tentang Kami section (replaces Cook) |
| `src/app/components/Home/Stats/index.tsx` | Statistik section |

### Deleted
| Path | Reason |
|------|--------|
| `src/app/(site)/documentation/` | Template docs |
| `src/app/components/Home/Cook/` | Replaced by About |
| `src/app/components/Home/Expert/` | Not needed |
| `src/app/components/Home/Newsletter/` | Not needed |
| `src/app/components/Skeleton/GalleryImages/` | Not needed |
| `src/app/components/Skeleton/ChiefDetail/` | Not needed |
| `src/app/types/galleryimage.ts` | Not needed |
| `src/app/types/fullmenu.ts` | Not needed |
| `src/app/types/blog.ts` | Not needed |
| `src/app/types/expertchief.ts` | Not needed |

---

### Task 1: Delete Unused Files

**Files:**
- Delete: `src/app/(site)/documentation/` (entire folder)
- Delete: `src/app/components/Home/Cook/` (entire folder)
- Delete: `src/app/components/Home/Expert/` (entire folder)
- Delete: `src/app/components/Home/Newsletter/` (entire folder)
- Delete: `src/app/components/Skeleton/GalleryImages/` (entire folder)
- Delete: `src/app/components/Skeleton/ChiefDetail/` (entire folder)
- Delete: `src/app/types/galleryimage.ts`
- Delete: `src/app/types/fullmenu.ts`
- Delete: `src/app/types/blog.ts`
- Delete: `src/app/types/expertchief.ts`

- [ ] **Step 1: Delete documentation folder**

```bash
Remove-Item -Recurse -Force "src/app/(site)/documentation"
```

- [ ] **Step 2: Delete unused component folders**

```bash
Remove-Item -Recurse -Force "src/app/components/Home/Cook"
Remove-Item -Recurse -Force "src/app/components/Home/Expert"
Remove-Item -Recurse -Force "src/app/components/Home/Newsletter"
Remove-Item -Recurse -Force "src/app/components/Skeleton/GalleryImages"
Remove-Item -Recurse -Force "src/app/components/Skeleton/ChiefDetail"
```

- [ ] **Step 3: Delete unused type files**

```bash
Remove-Item -Force "src/app/types/galleryimage.ts"
Remove-Item -Force "src/app/types/fullmenu.ts"
Remove-Item -Force "src/app/types/blog.ts"
Remove-Item -Force "src/app/types/expertchief.ts"
```

- [ ] **Step 4: Verify no broken imports**

Run: `npx next build 2>&1 | Select-String -Pattern "Module not found|Cannot find module"`
Expected: No errors related to deleted files

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "cleanup: remove unused restaurant template files"
```

---

### Task 2: Update API Data Source

**Files:**
- Modify: `src/app/api/data/route.ts` (entire file)

**Interfaces:**
- Consumes: Types from `src/app/types/menu.ts`, `src/app/types/features.ts` (unchanged)
- Produces: JSON endpoint with all site data for Bengkel Akbar Las

- [ ] **Step 1: Replace HeaderData**

Replace the HeaderData array with:
```typescript
const HeaderData: HeaderItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/#about' },
  { label: 'Layanan', href: '/#services' },
  { label: 'Kontak', href: '/#contact' },
]
```

- [ ] **Step 2: Replace FeaturesData with ServicesData**

```typescript
const ServicesData: FeaturesType[] = [
  {
    imgSrc: '/images/Features/service-sMAW.svg',
    heading: 'Las SMAW',
    subheading: 'Las listrik manual untuk konstruksi baja, perbaikan mesin, dan struktur bangunan. Kuat, tahan lama, harga terjangkau.',
  },
  {
    imgSrc: '/images/Features/service-MIGMAG.svg',
    heading: 'Las MIG/MAG',
    subheading: 'Las karbon dioksida untuk hasil las yang rapi, cepat, dan presisi. Cocok untuk industri dan fabrikasi logam.',
  },
  {
    imgSrc: '/images/Features/service-repair.svg',
    heading: 'Perbaikan & Perawatan',
    subheading: 'Service, perbaikan, dan perawatan berbagai komponen logam. Dari pagar rumah hingga spare part mesin industri.',
  },
]
```

- [ ] **Step 3: Replace GalleryImagesData**

```typescript
const GalleryImagesData = [
  {
    src: '/images/Gallery/portfolio-one.jpg',
    name: 'Kanopi Baja Minimalis',
    price: 0, // price not used, kept for type compatibility
  },
  {
    src: '/images/Gallery/portfolio-two.jpg',
    name: 'Pagar Besi Tempa',
    price: 0,
  },
  {
    src: '/images/Gallery/portfolio-three.jpg',
    name: 'Konstruksi Rangka Atap',
    price: 0,
  },
  {
    src: '/images/Gallery/portfolio-four.jpg',
    name: 'Proses Pengelasan Pipa',
    price: 0,
  },
]
```

- [ ] **Step 4: Remove FullMenuData and ExpertChiefData**

Delete the entire `FullMenuData` and `ExpertChiefData` arrays from the file.

- [ ] **Step 5: Replace FooterLinkData**

```typescript
const FooterLinkData: FooterLinkType[] = [
  {
    section: 'Company',
    links: [
      { label: 'Beranda', href: '/' },
      { label: 'Tentang Kami', href: '/#about' },
      { label: 'Layanan', href: '/#services' },
      { label: 'Kontak', href: '/#contact' },
    ],
  },
  {
    section: 'Informasi',
    links: [
      { label: 'FAQ', href: '/' },
      { label: 'Kebijakan Privasi', href: '/' },
      { label: 'Syarat & Ketentuan', href: '/' },
    ],
  },
]
```

- [ ] **Step 6: Update GET response**

Replace with services data and remove deleted arrays:
```typescript
export const GET = () => {
  return NextResponse.json({
    HeaderData,
    ServicesData,
    GalleryImagesData,
    FooterLinkData,
  })
}
```

- [ ] **Step 7: Remove unused imports**

Remove imports for `ExpertChiefType`, `GalleryImagesType`, `FullMenuType` from the top of the file.

- [ ] **Step 8: Update imports**

Add `FeaturesType` import if not already present (it's already imported).

- [ ] **Step 9: Verify**

Run: `npx next build`
Expected: Build succeeds

- [ ] **Step 10: Commit**

```bash
git add -A
git commit -m "feat: replace restaurant data with bengkel las data"
```

---

### Task 3: Create About Component

**Files:**
- Create: `src/app/components/Home/About/index.tsx`

- [ ] **Step 1: Create `src/app/components/Home/About/index.tsx`**

```tsx
'use client'
import React from 'react'
import Image from 'next/image'
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'

export default function About() {
  useEffect(() => {
    AOS.init({ duration: 1000 })
  }, [])

  return (
    <section id='about' className='bg-white py-20'>
      <div className='container mx-auto px-4'>
        <div className='flex flex-col lg:flex-row items-center gap-12'>
          <div className='w-full lg:w-1/2' data-aos='fade-right'>
            <Image
              src='/images/hero/welder.jpg'
              alt='Bengkel Akbar Las'
              width={600}
              height={500}
              className='rounded-lg shadow-lg w-full h-auto object-cover'
            />
          </div>
          <div className='w-full lg:w-1/2' data-aos='fade-left'>
            <h2 className='text-primary font-bold text-lg uppercase tracking-widest mb-2'>
              Tentang Kami
            </h2>
            <h3 className='text-4xl font-bold text-gray-800 mb-6'>
              Pengalaman 18 Tahun di Dunia Pengelasan
            </h3>
            <p className='text-gray-600 leading-relaxed mb-4'>
              Bengkel Akbar Las telah melayani berbagai kebutuhan pengelasan sejak 2008.
              Kami ahli dalam Las SMAW, Las MIG/MAG, serta perbaikan dan perawatan komponen logam.
            </p>
            <p className='text-gray-600 leading-relaxed mb-6'>
              Dengan pengalaman lebih dari 18 tahun, kami telah menangani ratusan proyek
              — dari konstruksi baja, kanopi minimalis, pagar besi, hingga perbaikan spare part
              mesin industri. Kepuasan pelanggan adalah prioritas utama kami.
            </p>
            <a
              href='/#contact'
              className='inline-block bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700 transition-colors'
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify**

Check that the component renders without errors.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add Tentang Kami section replacing Cook"
```

---

### Task 4: Create Stats Component

**Files:**
- Create: `src/app/components/Home/Stats/index.tsx`

- [ ] **Step 1: Create `src/app/components/Home/Stats/index.tsx`**

```tsx
'use client'
import React, { useEffect } from 'react'
import AOS from 'aos'
import 'aos/dist/aos.css'

const stats = [
  { number: '18+', label: 'Tahun Pengalaman', icon: '🔧' },
  { number: '500+', label: 'Project Terselesaikan', icon: '⚙️' },
  { number: '300+', label: 'Pelanggan Puas', icon: '👍' },
  { number: '10+', label: 'Teknisi Ahli', icon: '👨‍🏭' },
]

export default function Stats() {
  useEffect(() => {
    AOS.init({ duration: 1000 })
  }, [])

  return (
    <section className='bg-primary py-16'>
      <div className='container mx-auto px-4'>
        <div className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'>
          {stats.map((stat, index) => (
            <div
              key={index}
              className='text-white'
              data-aos='zoom-in'
              data-aos-delay={index * 100}
            >
              <div className='text-5xl mb-2'>{stat.icon}</div>
              <div className='text-5xl font-bold mb-1'>{stat.number}</div>
              <div className='text-lg text-white/80'>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify**

Check that the component renders.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: add Stats section with key metrics"
```

---

### Task 5: Update Features/Services Section

**Files:**
- Modify: `src/app/components/Home/Features/index.tsx`
- The data comes from API, update the fetch to use `ServicesData` key from the API response

- [ ] **Step 1: Update Features component to fetch `ServicesData`**

In `src/app/components/Home/Features/index.tsx`, change the fetch:
```tsx
const result = await res.json()
setData(result.ServicesData)
```

Keep all other component logic (loading skeleton, layout, animations) unchanged.

- [ ] **Step 2: Update section ID and heading**

Change section `id` to `services` and update the heading text to "Layanan Kami" instead of "Why Choose Us".

- [ ] **Step 3: Verify**

Run dev server and check the Services section shows the three welding services.

- [ ] **Step 4: Commit**

```bash
git add -A
git commit -m "feat: update Features section with welding services"
```

---

### Task 6: Update Gallery Section

**Files:**
- Modify: `src/app/components/Home/Gallery/index.tsx`

- [ ] **Step 1: Update Gallery heading**

Change "Our Menu" to "Portofolio Kami" and subheading to "Hasil Pekerjaan Terbaik Kami".

- [ ] **Step 2: Update the "View More" button text**

Change to "Lihat Portofolio Lengkap".

- [ ] **Step 3: Update modal content**

In the modal table, change headers from "Dish", "Description", "Price" to "Project", "Deskripsi", "Harga" and populate with portfolio data from API.

- [ ] **Step 4: Update overlay text**

Change hover overlay to show project name and description.

- [ ] **Step 5: Verify**

Run dev server and check the Gallery shows portfolio items.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: update Gallery section with portfolio content"
```

---

### Task 7: Update Contact Form

**Files:**
- Modify: `src/app/components/Contact/Form/index.tsx`

- [ ] **Step 1: Change section heading**

Update the section heading and ID to reflect "Kontak & Konsultasi" instead of restaurant reservation.

- [ ] **Step 2: Replace form fields**

Replace the existing fields:
- "Full Name" → "Nama Lengkap"
- "Phone Number" → "Nomor WA"
- Remove "Outlet" dropdown
- Replace "Time" field with "Waktu Pengerjaan" dropdown (Segera / 1 Minggu / 1 Bulan / Fleksibel)
- Remove "Number of People" field
- Replace "Message" with "Deskripsi Pekerjaan" (larger textarea)
- Add "Layanan" dropdown (Las SMAW / Las MIG/MAG / Perbaikan / Lainnya)

- [ ] **Step 3: Update form submit handler**

Keep formsubmit.co endpoint but update the form data keys to match new fields.

- [ ] **Step 4: Update success/error toast messages to Indonesian**

- [ ] **Step 5: Verify**

Run dev server, fill form, check field labels and options.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: update contact form for consultation booking"
```

---

### Task 8: Update Layout Components

**Files:**
- Modify: `src/app/components/Layout/Header/index.tsx`
- Modify: `src/app/components/Layout/Header/Logo/index.tsx`
- Modify: `src/app/components/Layout/Footer/index.tsx`
- Modify: `src/app/components/ScrollToTop/index.tsx`

- [ ] **Step 1: Update Header navigation**

In `src/app/components/Layout/Header/index.tsx`, update the nav links to match new HeaderData (Beranda, Tentang Kami, Layanan, Kontak — no Docs).

- [ ] **Step 2: Update Logo alt text**

In `src/app/components/Layout/Header/Logo/index.tsx`, change alt text to "Bengkel Akbar Las".

- [ ] **Step 3: Update Footer content**

In `src/app/components/Layout/Footer/index.tsx`:
- Change copyright from "GetNextjsTemplates" to "© 2024 Bengkel Akbar Las. All rights reserved."
- Update description text to describe welding workshop
- Footer links come from API now (already updated in Task 2)

- [ ] **Step 4: Update WhatsApp number**

In `src/app/components/ScrollToTop/index.tsx`, the user will update the WhatsApp number manually.

- [ ] **Step 5: Verify**

Check all pages show correct header links and footer content.

- [ ] **Step 6: Commit**

```bash
git add -A
git commit -m "feat: update layout components with bengkel branding"
```

---

### Task 9: Update Hero Section

**Files:**
- Modify: `src/app/components/Home/Hero/index.tsx`

- [ ] **Step 1: Polish Hero text**

Review the existing Hero text. Ensure:
- Title is clear: "Bengkel Akbar Las — Terpercaya & Berkualitas"
- Subtext mentions the three services (SMAW, MIG/MAG, Perbaikan)
- CTA buttons link correctly: "Layanan" → `/#services`, "Kontak Kami" → `/#contact`
- "18 tahun pengalaman welding" badge is present

- [ ] **Step 2: Verify**

Run dev server, check Hero at top of homepage.

- [ ] **Step 3: Commit**

```bash
git add -A
git commit -m "feat: polish Hero section content"
```

---

### Task 10: Update Page Composition & Metadata

**Files:**
- Modify: `src/app/page.tsx`
- Modify: `src/app/layout.tsx`

- [ ] **Step 1: Update `src/app/page.tsx`**

Replace component imports and render order:

```tsx
import React from 'react'
import Hero from '@/app/components/Home/Hero'
import About from '@/app/components/Home/About'
import Features from '@/app/components/Home/Features'
import Gallery from '@/app/components/Home/Gallery'
import Stats from '@/app/components/Home/Stats'
import ContactForm from '@/app/components/Contact/Form'
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Bengkel Akbar Las — Terpercaya & Berkualitas',
}

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Features />
      <Gallery />
      <Stats />
      <ContactForm />
    </main>
  )
}
```

- [ ] **Step 2: Update layout metadata**

In `src/app/layout.tsx`, add/update metadata export for default title:

```typescript
import { Metadata } from 'next'

export const metadata: Metadata = {
  title: {
    default: 'Bengkel Akbar Las',
    template: '%s | Bengkel Akbar Las',
  },
  description: 'Bengkel las terpercaya dengan 18 tahun pengalaman. Melayani Las SMAW, Las MIG/MAG, dan perbaikan & perawatan.',
}
```

- [ ] **Step 3: Verify full site**

Run: `npm run dev`
Navigate through: Home page → verify all sections, links, form. Check 404 page, sign in/up pages.

- [ ] **Step 4: Build check**

Run: `npm run build`
Expected: Build succeeds with no errors

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: update home page composition and site metadata"
```

---

## Self-Review Checklist

1. **Spec coverage:** Does every requirement from the spec have a task?
   - ✅ Hero polish → Task 9
   - ✅ About section → Task 3
   - ✅ Services/Layanan → Task 5
   - ✅ Gallery/Portfolio → Task 6
   - ✅ Stats → Task 4
   - ✅ Contact form → Task 7
   - ✅ Header/Footer updates → Task 8
   - ✅ API data → Task 2
   - ✅ Delete unused files → Task 1
   - ✅ Page composition & metadata → Task 10

2. **Placeholder scan:** Any "TBD", "TODO", or incomplete code? None found.

3. **Type consistency:** All component names and imports match exactly across tasks.

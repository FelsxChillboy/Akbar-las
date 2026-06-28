### Task 2: Update API Data Source

**File:** `src/app/api/data/route.ts`

Replace all restaurant data with Bengkel Akbar Las data.

**Changes:**

1. **HeaderData** — Replace with:
```typescript
const HeaderData: HeaderItem[] = [
  { label: 'Beranda', href: '/' },
  { label: 'Tentang Kami', href: '/#about' },
  { label: 'Layanan', href: '/#services' },
  { label: 'Kontak', href: '/#contact' },
]
```

2. **FeaturesData → rename to ServicesData** — Replace with 3 welding services:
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

3. **GalleryImagesData** — Add portfolio data (kept for Task 6 Gallery update):
```typescript
const GalleryImagesData = [
  { src: '/images/Gallery/portfolio-one.jpg', name: 'Kanopi Baja Minimalis' },
  { src: '/images/Gallery/portfolio-two.jpg', name: 'Pagar Besi Tempa' },
  { src: '/images/Gallery/portfolio-three.jpg', name: 'Konstruksi Rangka Atap' },
  { src: '/images/Gallery/portfolio-four.jpg', name: 'Proses Pengelasan Pipa' },
]
```

4. **FooterLinkData** — Replace with:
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

5. **Update GET response** — Include ServicesData (as the key name sent to frontend) and GalleryImagesData:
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

**Note:** The frontend Features component fetches `result.ServicesData` (not `result.FeaturesData`). This is handled in Task 5.

**Steps:**
1. Edit `src/app/api/data/route.ts` with all changes above
2. Verify with `npx next build`
3. Commit with message: `feat: replace restaurant data with bengkel las data`

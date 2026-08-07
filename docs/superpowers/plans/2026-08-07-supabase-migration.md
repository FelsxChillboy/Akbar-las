# Migrasi Database ke Supabase — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Memigrasi seluruh lapisan data dari SQLite lokal (`better-sqlite3`) ke Supabase (Postgres + Storage) agar data online dan aplikasi siap deploy ke Vercel.

**Architecture:** Semua akses data tetap terjadi di API route server. Client Supabase dibuat sekali di `src/lib/supabase.ts` memakai `SUPABASE_SERVICE_ROLE_KEY` (server-only, RLS dilewati). Auth admin JWT/scrypt yang ada dipertahankan — hanya `admin_users` yang pindah tempat. Gambar galeri dipindah ke bucket publik `gallery` di Supabase Storage.

**Tech Stack:** Next.js 15 (App Router), `@supabase/supabase-js`, jose (JWT), Node 24 (`process.loadEnvFile`).

**Catatan TDD/verifikasi:** Proyek ini tidak memiliki framework test. Verifikasi tiap task memakai `npx tsc --noEmit` (type check cepat) dan commit. `npm run build` + smoke test runtime dilakukan di Task 9.

## Global Constraints

- URL gambar galeri disimpan penuh: `https://<project-ref>.supabase.co/storage/v1/object/public/gallery/<file>` (dihasilkan `getPublicUrl`).
- `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` wajib ada di `.env.local` sebelum build/runtime.
- Bucket Storage publik bernama `gallery`.
- Skema tabel identik dengan SQLite lama (lihat `supabase/schema.sql`).
- Gambar `public/images/Features/*.png` tetap statis (tidak dipindah).
- Fallback array di `/api/data` tetap dipertahankan.
- Bahasa UI/pesan error tidak diubah (Indonesia).

---

### Task 1: Setup — dependensi, env, client, skema, gitignore

**Files:**
- Modify: `package.json`
- Modify: `.env.local`
- Modify: `.gitignore`
- Create: `supabase/schema.sql`
- Create: `src/lib/supabase.ts`

**Interfaces:**
- Produces: `supabase` (server client) dari `@/lib/supabase` — dipakai semua task berikutnya.
- Produces: `supabase/schema.sql` — DDL yang harus dijalankan user di Supabase SQL Editor.
- Produces: env vars `SUPABASE_URL`, `SUPABASE_SERVICE_ROLE_KEY` di `.env.local`.

- [ ] **Step 1: Install dependensi**

Run: `npm install @supabase/supabase-js`
Expected: terpasang, ditambahkan ke `package.json` dependencies.

- [ ] **Step 2: Tambah env vars ke `.env.local`**

Minta user menyediakan nilai `SUPABASE_URL` dan `SUPABASE_SERVICE_ROLE_KEY` dari dashboard Supabase (Settings → API). Kemudian tambahkan ke `.env.local`:

```
JWT_SECRET=admin-dev-secret-key-change-in-production-min-32-characters
SUPABASE_URL=<dari-user>
SUPABASE_SERVICE_ROLE_KEY=<dari-user>
```

- [ ] **Step 3: Tambah `/data` ke `.gitignore`**

Tambahkan baris berikut di akhir `.gitignore`:

```gitignore
# local database
/data
```

- [ ] **Step 4: Buat `supabase/schema.sql`**

```sql
create table if not exists services (
  id bigint generated always as identity primary key,
  name text not null,
  description text not null,
  image text not null,
  sort_order bigint not null default 0
);

create table if not exists gallery (
  id bigint generated always as identity primary key,
  image_url text not null,
  name text
);

create table if not exists messages (
  id bigint generated always as identity primary key,
  fullname text not null,
  email text not null,
  phone text,
  service text,
  waktu text,
  deskripsi text,
  is_read bigint not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists admin_users (
  id bigint generated always as identity primary key,
  username text unique not null,
  password_hash text not null
);

create policy "storage public read gallery"
on storage.objects for select
to public
using (bucket_id = 'gallery');
```

- [ ] **Step 5: Buat `src/lib/supabase.ts`**

```ts
import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.SUPABASE_URL
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!supabaseUrl || !supabaseServiceKey) {
  throw new Error('SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY wajib diatur di .env.local')
}

export const supabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
  },
})
```

- [ ] **Step 6: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 7: Beri tahu user menjalankan skema di Supabase**

Instruksi ke user: buka dashboard Supabase → SQL Editor → tempel isi `supabase/schema.sql` → Run. Ini **harus selesai sebelum Task 7** (migrasi data).

- [ ] **Step 8: Commit**

```bash
git add package.json package-lock.json .env.local .gitignore supabase/schema.sql src/lib/supabase.ts
git commit -m "feat: setup supabase client dan schema"
```

---

### Task 2: Migrasi API publik — `/api/data` dan `/api/messages`

**Files:**
- Rewrite: `src/app/api/data/route.ts`
- Rewrite: `src/app/api/messages/route.ts`

**Interfaces:**
- Consumes: `supabase` dari `@/lib/supabase`.
- Produces: `/api/data` GET → `{ HeaderData, ServicesData, GalleryImagesData, FooterLinkData }` (bentuk tidak berubah).
- Produces: `/api/messages` POST → `{ success: true }` atau `{ error }`.

- [ ] **Step 1: Tulis ulang `src/app/api/data/route.ts`**

Ganti seluruh isi file dengan:

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

type ServiceRow = {
  id: number
  name: string
  description: string
  image: string
  sort_order: number
}

type GalleryRow = {
  id: number
  image_url: string
  name: string | null
}

export const GET = async () => {
  let ServicesData: { imgSrc: string; heading: string; subheading: string }[]
  let GalleryImagesData: { src: string; name: string }[]

  try {
    const { data: services, error: servicesError } = await supabase
      .from('services')
      .select('*')
      .order('sort_order', { ascending: true })
    if (servicesError) throw servicesError

    ServicesData = (services as ServiceRow[]).map((s) => ({
      imgSrc: s.image,
      heading: s.name,
      subheading: s.description,
    }))

    const { data: gallery, error: galleryError } = await supabase
      .from('gallery')
      .select('*')
      .order('id', { ascending: false })
    if (galleryError) throw galleryError

    GalleryImagesData = (gallery as GalleryRow[]).map((g) => ({
      src: g.image_url,
      name: g.name || 'Foto',
    }))
  } catch {
    ServicesData = [
      {
        imgSrc: '/images/Features/smaw.png',
        heading: 'Las SMAW',
        subheading:
          'Las listrik manual untuk konstruksi baja, perbaikan mesin, dan struktur bangunan. Kuat, tahan lama, harga terjangkau.',
      },
      {
        imgSrc: '/images/Features/mag.png',
        heading: 'Las MIG/MAG',
        subheading:
          'Las karbon dioksida untuk hasil las yang rapi, cepat, dan presisi. Cocok untuk industri dan fabrikasi logam.',
      },
      {
        imgSrc: '/images/Features/repair.png',
        heading: 'Perbaikan & Perawatan',
        subheading:
          'Service, perbaikan, dan perawatan berbagai komponen logam. Dari pagar rumah hingga spare part mesin industri.',
      },
    ]

    GalleryImagesData = Array.from({ length: 11 }, (_, i) => ({
      src: `/images/Gallery/gallery-${i + 1}.jpeg`,
      name: `Foto ${i + 1}`,
    }))
  }

  const HeaderData = [
    { label: 'Beranda', href: '/' },
    { label: 'Tentang Kami', href: '/#about' },
    { label: 'Layanan', href: '/#services' },
    { label: 'Kontak', href: '/#contact' },
  ]

  const FooterLinkData = [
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
        { label: 'FAQ', href: '/faq' },
        { label: 'Kebijakan Privasi', href: '/privacy' },
        { label: 'Syarat & Ketentuan', href: '/terms' },
      ],
    },
  ]

  return NextResponse.json({
    HeaderData,
    ServicesData,
    GalleryImagesData,
    FooterLinkData,
  })
}
```

- [ ] **Step 2: Tulis ulang `src/app/api/messages/route.ts`**

Ganti seluruh isi file dengan:

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { fullname, email, phnumber, service, waktu, deskripsi } = body

    if (!fullname || !email) {
      return NextResponse.json(
        { error: 'Nama dan email wajib diisi' },
        { status: 400 }
      )
    }

    const { error } = await supabase.from('messages').insert({
      fullname,
      email,
      phone: phnumber || null,
      service: service || null,
      waktu: waktu || null,
      deskripsi: deskripsi || null,
    })

    if (error) throw error

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Failed to save message:', error)

    try {
      const body = await request.clone().json()
      await fetch('https://formsubmit.co/ajax/bhainirav772@gmail.com', {
        method: 'POST',
        headers: { 'Content-type': 'application/json' },
        body: JSON.stringify({
          NamaLengkap: body.fullname,
          Email: body.email,
          NomorWA: body.phnumber,
          Layanan: body.service,
          WaktuPengerjaan: body.waktu,
          Deskripsi: body.deskripsi,
        }),
      })
      return NextResponse.json({ success: true })
    } catch {
      return NextResponse.json(
        { error: 'Gagal mengirim pesan' },
        { status: 500 }
      )
    }
  }
}
```

- [ ] **Step 3: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 4: Commit**

```bash
git add src/app/api/data/route.ts src/app/api/messages/route.ts
git commit -m "feat: migrasi API publik ke supabase"
```

---

### Task 3: Migrasi auth admin — `/api/admin/login`

**Files:**
- Rewrite: `src/app/api/admin/login/route.ts`

**Interfaces:**
- Consumes: `supabase` dari `@/lib/supabase`; `verifyPassword`, `signToken`, `COOKIE_NAME` dari `@/lib/auth` (tidak diubah).
- Produces: POST `/api/admin/login` → `{ success: true }` + set cookie JWT, atau `{ error }`.

- [ ] **Step 1: Tulis ulang `src/app/api/admin/login/route.ts`**

Ganti seluruh isi file dengan:

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { signToken, verifyPassword, COOKIE_NAME } from '@/lib/auth'

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json()

    if (!username || !password) {
      return NextResponse.json(
        { error: 'Username dan password diperlukan' },
        { status: 400 }
      )
    }

    const { data: user, error } = await supabase
      .from('admin_users')
      .select('id, username, password_hash')
      .eq('username', username)
      .maybeSingle()

    if (error) throw error

    if (!user || !verifyPassword(password, user.password_hash)) {
      return NextResponse.json(
        { error: 'Username atau password salah' },
        { status: 401 }
      )
    }

    const token = await signToken({ username: user.username })

    const response = NextResponse.json({ success: true })
    response.cookies.set(COOKIE_NAME, token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      path: '/',
      maxAge: 60 * 60 * 24,
    })

    return response
  } catch (error) {
    console.error('Login error:', error)
    return NextResponse.json({ error: 'Terjadi kesalahan' }, { status: 500 })
  }
}
```

- [ ] **Step 2: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 3: Commit**

```bash
git add src/app/api/admin/login/route.ts
git commit -m "feat: migrasi login admin ke supabase"
```

---

### Task 4: Migrasi dashboard dan CRUD services

**Files:**
- Rewrite: `src/app/api/admin/dashboard/route.ts`
- Rewrite: `src/app/api/admin/services/route.ts`
- Rewrite: `src/app/api/admin/services/[id]/route.ts`

**Interfaces:**
- Consumes: `supabase` dari `@/lib/supabase`.
- Produces: GET `/api/admin/dashboard` → `{ services, gallery, messages, unread }` (angka).
- Produces: `/api/admin/services` GET → array; POST → `{ id }`.
- Produces: `/api/admin/services/[id]` PUT/DELETE → `{ success: true }`.

- [ ] **Step 1: Tulis ulang `src/app/api/admin/dashboard/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { count: services } = await supabase
    .from('services')
    .select('*', { count: 'exact', head: true })
  const { count: gallery } = await supabase
    .from('gallery')
    .select('*', { count: 'exact', head: true })
  const { count: messages } = await supabase
    .from('messages')
    .select('*', { count: 'exact', head: true })
  const { count: unread } = await supabase
    .from('messages')
    .select('*', { count: 'exact', head: true })
    .eq('is_read', 0)

  return NextResponse.json({
    services: services ?? 0,
    gallery: gallery ?? 0,
    messages: messages ?? 0,
    unread: unread ?? 0,
  })
}
```

- [ ] **Step 2: Tulis ulang `src/app/api/admin/services/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { data: services, error } = await supabase
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true })
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat layanan' }, { status: 500 })
  }
  return NextResponse.json(services)
}

export async function POST(request: Request) {
  try {
    const { name, description, image, sort_order } = await request.json()
    if (!name || !description) {
      return NextResponse.json({ error: 'Nama dan deskripsi wajib diisi' }, { status: 400 })
    }
    const { data, error } = await supabase
      .from('services')
      .insert({
        name,
        description,
        image: image || '/images/Features/smaw.png',
        sort_order: sort_order || 0,
      })
      .select('id')
      .single()
    if (error) throw error
    return NextResponse.json({ id: data.id })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menyimpan' }, { status: 500 })
  }
}
```

- [ ] **Step 3: Tulis ulang `src/app/api/admin/services/[id]/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { name, description, image, sort_order } = await request.json()
    const { error } = await supabase
      .from('services')
      .update({ name, description, image, sort_order })
      .eq('id', Number(id))
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal mengupdate' }, { status: 500 })
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { error } = await supabase
      .from('services')
      .delete()
      .eq('id', Number(id))
    if (error) throw error
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menghapus' }, { status: 500 })
  }
}
```

- [ ] **Step 4: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 5: Commit**

```bash
git add "src/app/api/admin/dashboard/route.ts" "src/app/api/admin/services/route.ts" "src/app/api/admin/services/[id]/route.ts"
git commit -m "feat: migrasi dashboard dan services ke supabase"
```

---

### Task 5: Migrasi messages admin

**Files:**
- Rewrite: `src/app/api/admin/messages/route.ts`
- Rewrite: `src/app/api/admin/messages/[id]/route.ts`

**Interfaces:**
- Consumes: `supabase` dari `@/lib/supabase`.
- Produces: GET `/api/admin/messages` → array.
- Produces: `/api/admin/messages/[id]` GET → objek message; PUT `{ is_read }` → `{ success: true }`.

- [ ] **Step 1: Tulis ulang `src/app/api/admin/messages/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  const { data: messages, error } = await supabase
    .from('messages')
    .select('*')
    .order('created_at', { ascending: false })
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat pesan' }, { status: 500 })
  }
  return NextResponse.json(messages)
}
```

- [ ] **Step 2: Tulis ulang `src/app/api/admin/messages/[id]/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const { data: msg, error } = await supabase
    .from('messages')
    .select('*')
    .eq('id', Number(id))
    .maybeSingle()
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat pesan' }, { status: 500 })
  }
  if (!msg) {
    return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 })
  }
  return NextResponse.json(msg)
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params
  const { is_read } = await request.json()
  const { error } = await supabase
    .from('messages')
    .update({ is_read })
    .eq('id', Number(id))
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal mengupdate' }, { status: 500 })
  }
  return NextResponse.json({ success: true })
}
```

- [ ] **Step 3: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 4: Commit**

```bash
git add "src/app/api/admin/messages/route.ts" "src/app/api/admin/messages/[id]/route.ts"
git commit -m "feat: migrasi messages admin ke supabase"
```

---

### Task 6: Migrasi gallery admin + Supabase Storage

**Files:**
- Rewrite: `src/app/api/admin/gallery/route.ts`
- Rewrite: `src/app/api/admin/gallery/[id]/route.ts`

**Interfaces:**
- Consumes: `supabase` dari `@/lib/supabase`.
- Produces: GET `/api/admin/gallery` → array.
- Produces: POST `/api/admin/gallery` (multipart `file` + `name`) → `{ id, image_url }`; upload ke bucket `gallery`.
- Produces: DELETE `/api/admin/gallery/[id]` → hapus file Storage + row → `{ success: true }`.

- [ ] **Step 1: Tulis ulang `src/app/api/admin/gallery/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import path from 'path'

export async function GET() {
  const { data: items, error } = await supabase
    .from('gallery')
    .select('*')
    .order('id', { ascending: false })
  if (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal memuat galeri' }, { status: 500 })
  }
  return NextResponse.json(items)
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File | null
    const name = (formData.get('name') as string) || ''

    if (!file) {
      return NextResponse.json({ error: 'File tidak ditemukan' }, { status: 400 })
    }

    const ext = path.extname(file.name) || '.jpeg'
    const filename = `gallery-${Date.now()}${ext}`
    const buffer = Buffer.from(await file.arrayBuffer())

    const { error: uploadError } = await supabase.storage
      .from('gallery')
      .upload(filename, buffer, {
        contentType: file.type || 'image/jpeg',
      })
    if (uploadError) throw uploadError

    const imageUrl = supabase.storage.from('gallery').getPublicUrl(filename).data.publicUrl

    const { data, error } = await supabase
      .from('gallery')
      .insert({ image_url: imageUrl, name })
      .select('id, image_url')
      .single()
    if (error) throw error

    return NextResponse.json({ id: data.id, image_url: data.image_url })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal upload' }, { status: 500 })
  }
}
```

- [ ] **Step 2: Tulis ulang `src/app/api/admin/gallery/[id]/route.ts`**

```ts
import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params

    const { data: item, error: findError } = await supabase
      .from('gallery')
      .select('*')
      .eq('id', Number(id))
      .maybeSingle()
    if (findError) throw findError
    if (!item) {
      return NextResponse.json({ error: 'Tidak ditemukan' }, { status: 404 })
    }

    const fileName = item.image_url.split('/').pop() as string
    if (fileName) {
      await supabase.storage.from('gallery').remove([fileName])
    }

    const { error: deleteError } = await supabase
      .from('gallery')
      .delete()
      .eq('id', Number(id))
    if (deleteError) throw deleteError

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error(error)
    return NextResponse.json({ error: 'Gagal menghapus' }, { status: 500 })
  }
}
```

- [ ] **Step 3: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 4: Commit**

```bash
git add "src/app/api/admin/gallery/route.ts" "src/app/api/admin/gallery/[id]/route.ts"
git commit -m "feat: migrasi gallery ke supabase storage"
```

---

### Task 7: Script migrasi data dan menjalankannya

**Files:**
- Create: `scripts/migrate-supabase.mjs`
- Modify: `package.json`

**Interfaces:**
- Consumes: `data/app.db` (SQLite lama), file `public/images/Gallery/*.jpeg`, env `SUPABASE_URL` + `SUPABASE_SERVICE_ROLE_KEY`, tabel di Supabase (dibuat di Task 1 Step 7).
- Produces: semua baris services/gallery/messages/admin_users + 11 gambar ter-upload ke Supabase.

- [ ] **Step 1: Buat `scripts/migrate-supabase.mjs`**

```js
import Database from 'better-sqlite3'
import { createClient } from '@supabase/supabase-js'
import fs from 'fs'
import path from 'path'

try {
  process.loadEnvFile('.env.local')
} catch {}

const SUPABASE_URL = process.env.SUPABASE_URL
const SUPABASE_SERVICE_ROLE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY

if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) {
  console.error('Set SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di .env.local')
  process.exit(1)
}

const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY)

const DB_PATH = path.join(process.cwd(), 'data', 'app.db')
if (!fs.existsSync(DB_PATH)) {
  console.error(`SQLite DB tidak ditemukan: ${DB_PATH}`)
  process.exit(1)
}

const db = new Database(DB_PATH, { readonly: true })
const BUCKET = 'gallery'

async function ensureBucket() {
  const { error } = await supabase.storage.createBucket(BUCKET, { public: true })
  if (error && !error.message.includes('already exists')) {
    console.error('Gagal membuat bucket:', error.message)
    process.exit(1)
  }
}

async function uploadGalleryImages() {
  const dir = path.join(process.cwd(), 'public', 'images', 'Gallery')
  if (!fs.existsSync(dir)) return
  const files = fs.readdirSync(dir).filter((f) => !f.startsWith('.'))
  for (const file of files) {
    const buffer = fs.readFileSync(path.join(dir, file))
    const { error } = await supabase.storage.from(BUCKET).upload(file, buffer, {
      upsert: true,
      contentType: 'image/jpeg',
    })
    if (error) {
      console.error(`Gagal upload ${file}:`, error.message)
    } else {
      console.log(`Uploaded ${file}`)
    }
  }
}

async function insertAll() {
  const services = db.prepare('SELECT * FROM services ORDER BY id').all()
  for (const s of services) {
    const { error } = await supabase.from('services').insert({
      name: s.name,
      description: s.description,
      image: s.image,
      sort_order: s.sort_order,
    })
    if (error) console.error(`services ${s.id}:`, error.message)
    else console.log(`Inserted service "${s.name}"`)
  }

  const gallery = db.prepare('SELECT * FROM gallery ORDER BY id').all()
  for (const g of gallery) {
    const fileName = g.image_url.split('/').pop()
    const publicUrl = supabase.storage.from(BUCKET).getPublicUrl(fileName).data.publicUrl
    const { error } = await supabase.from('gallery').insert({
      image_url: publicUrl,
      name: g.name,
    })
    if (error) console.error(`gallery ${g.id}:`, error.message)
    else console.log(`Inserted gallery "${g.name}"`)
  }

  const messages = db.prepare('SELECT * FROM messages ORDER BY id').all()
  for (const m of messages) {
    const { error } = await supabase.from('messages').insert({
      fullname: m.fullname,
      email: m.email,
      phone: m.phone,
      service: m.service,
      waktu: m.waktu,
      deskripsi: m.deskripsi,
      is_read: m.is_read,
      created_at: m.created_at ? m.created_at.replace(' ', 'T') : undefined,
    })
    if (error) console.error(`message ${m.id}:`, error.message)
    else console.log(`Inserted message ${m.id}`)
  }

  const admins = db.prepare('SELECT * FROM admin_users ORDER BY id').all()
  for (const a of admins) {
    const { error } = await supabase.from('admin_users').insert({
      username: a.username,
      password_hash: a.password_hash,
    })
    if (error) console.error(`admin "${a.username}":`, error.message)
    else console.log(`Inserted admin "${a.username}"`)
  }
}

await ensureBucket()
await uploadGalleryImages()
await insertAll()
db.close()
console.log('Migrasi selesai!')
```

- [ ] **Step 2: Tambah script npm `migrate:supabase` di `package.json`**

Ubah bagian scripts menjadi:

```json
"scripts": {
  "dev": "next dev",
  "build": "next build",
  "start": "next start",
  "lint": "next lint",
  "migrate:supabase": "node scripts/migrate-supabase.mjs"
}
```

- [ ] **Step 3: Pastikan schema sudah dibuat di Supabase**

Konfirmasi ke user bahwa `supabase/schema.sql` sudah dijalankan di SQL Editor Supabase (dari Task 1 Step 7). Jika belum, jalankan sekarang sebelum lanjut.

- [ ] **Step 4: Jalankan migrasi**

Run: `npm run migrate:supabase`
Expected: log `Uploaded gallery-1.jpeg` … `Uploaded gallery-11.jpeg`, `Inserted service "Las SMAW"` dst, `Inserted admin "admin"`, dan baris akhir `Migrasi selesai!`. Tidak ada `error:` pada output.

- [ ] **Step 5: Commit**

```bash
git add scripts/migrate-supabase.mjs package.json
git commit -m "feat: script migrasi data sqlite ke supabase"
```

---

### Task 8: Bersih-bersih — hapus lapisan SQLite

**Files:**
- Delete: `src/lib/db.ts`
- Delete: `scripts/seed.js`
- Modify: `package.json` (hapus `seed` script, pindah `better-sqlite3` ke devDependencies, hapus `@types/better-sqlite3`)
- Modify: `.gitignore` (sudah `/data` di Task 1)
- Delete dari git: `data/` (tracked)

**Interfaces:**
- Consumes: tidak ada — verifikasi bahwa `grep -r "better-sqlite3\|getDb" src/` kosong.
- Produces: repo tanpa SQLite runtime; `scripts/migrate-supabase.mjs` tetap bisa jalan.

- [ ] **Step 1: Pastikan tidak ada referensi tersisa**

Run: `rg -l "better-sqlite3|getDb|@/lib/db" src/`
Expected: tidak ada output (0 file).

- [ ] **Step 2: Hapus file SQLite lama**

```bash
Remove-Item src/lib/db.ts, scripts/seed.js
```

- [ ] **Step 3: Perbarui `package.json`**

- Hapus `"seed": "node scripts/seed.js"` dari scripts (sudah diganti `migrate:supabase` di Task 7).
- Pindah `"better-sqlite3": "^12.11.1"` dari `dependencies` ke `devDependencies` (agar script migrasi tetap berjalan).
- Hapus `"@types/better-sqlite3": "^7.6.13"` dari `devDependencies`.

- [ ] **Step 4: Sinkronkan lockfile dan uninstall**

Run: `npm install`
Expected: lockfile ter-update, `better-sqlite3` hanya di devDependencies, `@types/better-sqlite3` hilang.

- [ ] **Step 5: Untrack folder `data/`**

Run: `git rm -r --cached data`
Expected: `data/app.db`, `data/app.db-shm`, `data/app.db-wal` dihapus dari index git (file tetap ada di disk, sudah di-ignore).

- [ ] **Step 6: Verifikasi type check**

Run: `npx tsc --noEmit`
Expected: tidak ada error.

- [ ] **Step 7: Commit**

```bash
git add -A
git commit -m "chore: hapus lapisan sqlite, data dipindah ke supabase"
```

---

### Task 9: Verifikasi akhir — build dan smoke test

**Files:**
- Tidak ada file berubah. Verifikasi end-to-end.

- [ ] **Step 1: Build produksi**

Run: `npm run build`
Expected: build sukses tanpa error. Tidak boleh ada percobaan prerender `/api/data` (karena `force-dynamic`).

- [ ] **Step 2: Jalankan smoke test API**

Jalankan dev server di background lalu test endpoint:

```powershell
$proc = Start-Process -FilePath "npm" -ArgumentList "run","dev" -PassThru -WindowStyle Hidden
Start-Sleep -Seconds 20

$data = Invoke-RestMethod http://localhost:3000/api/data
"ServicesData: $($data.ServicesData.Count), GalleryImagesData: $($data.GalleryImagesData.Count)"

$dash = Invoke-RestMethod http://localhost:3000/api/admin/dashboard
"Dashboard: $($dash.services) services, $($dash.gallery) gallery, $($dash.messages) messages, $($dash.unread) unread"

$msg = Invoke-RestMethod http://localhost:3000/api/messages -Method Post -ContentType "application/json" -Body '{"fullname":"Smoke Test","email":"smoke@test.com"}'
"Post message: $($msg.success)"

Stop-Process -Id $proc.Id -Force
```

Expected:
- `ServicesData: 3, GalleryImagesData: 11`
- `Dashboard: 3 services, 11 gallery, 0 messages, 0 unread`
- `Post message: True`

- [ ] **Step 3: Verifikasi login admin**

Buka `http://localhost:3000/admin/login` (atau test via cookie):
- Login dengan `admin` dan password lama (yang tersimpan di SQLite `admin_users`).
- Expected: masuk ke `/admin/dashboard` tanpa error.

- [ ] **Step 4: Hapus data uji smoke test**

Di dashboard Supabase (Table Editor → messages), hapus baris "Smoke Test" agar data bersih.

- [ ] **Step 5: Commit final (jika ada sisa perubahan)**

Run: `git status --short`
Expected: bersih (tidak ada perubahan belum di-commit).

---

## Self-Review Catatan

- **Spec coverage:** `supabase/schema.sql` (Task 1), `src/lib/supabase.ts` (Task 1), 11 API route (Task 2–6), Storage upload/hapus (Task 6), `scripts/migrate-supabase.mjs` + npm script (Task 7), hapus `db.ts`/`seed.js`/`better-sqlite3`/`data/` (Task 8), build + verifikasi (Task 9). Semua item "Definisi Selesai" di spec terpenuhi.
- **Deviasi dari spec:** `better-sqlite3` dipertahankan sebagai devDependency (bukan dihapus total) agar `scripts/migrate-supabase.mjs` tetap bisa dijalankan. Runtime tidak lagi menyentuh SQLite.
- **Konsistensi tipe:** Semua route memakai `supabase` (nama sama), id dikonversi dengan `Number(id)`, `getPublicUrl` untuk URL Storage, bentuk respons JSON tidak berubah dari SQLite.

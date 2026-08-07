# Migrasi Database ke Supabase

**Tanggal:** 2026-08-07
**Status:** Disetujui

## Tujuan

Migrasi dari SQLite lokal (`better-sqlite3`, file `data/app.db`) ke Supabase (Postgres + Storage) sehingga data tersimpan online dan aplikasi siap deploy ke Vercel. Auth admin JWT/scrypt yang ada tetap dipertahankan.

## Latar Belakang

Aplikasi saat ini menyimpan data di SQLite lokal:
- 4 tabel: `services`, `gallery`, `messages`, `admin_users`
- 11 API route memakai `getDb()` dari `src/lib/db.ts`
- Auth admin: JWT (jose) + hash scrypt, disimpan di tabel `admin_users`
- Gambar galeri: file lokal di `public/images/Gallery/`, direferensikan URL relatif

SQLite lokal tidak cocok untuk deploy ke Vercel karena filesystem read-only dan data tidak persisten.

## Keputusan Arsitektur

**Pendekatan A — Supabase client server-only + service role key.**

- Semua akses data terjadi di API route server (sudah demikian sekarang).
- Client Supabase dibuat dengan `SUPABASE_SERVICE_ROLE_KEY` yang hanya ada di server — RLS dilewati, key tidak pernah terekspos ke browser.
- Auth admin JWT/scrypt **tidak berubah**; data `admin_users` tinggal pindah ke Supabase.
- Gambar galeri dipindah ke Supabase Storage (bucket publik `gallery`).
- Gambar `public/images/Features/*.png` tetap statis (bagian dari build Vercel).

## Skema Database

Skema identik dengan SQLite lama. Diberikan sebagai `supabase/schema.sql` untuk dijalankan di Supabase SQL Editor.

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
```

## Komponen yang Diubah

### Lapisan data baru

- `src/lib/supabase.ts` — buat client dari `process.env.SUPABASE_URL` + `process.env.SUPABASE_SERVICE_ROLE_KEY`.
- Hapus `src/lib/db.ts` (getDb) dan semua pemakaian `better-sqlite3`.

### API route (11 file) — ganti `getDb()` menjadi query supabase-js

| Route | Operasi |
|---|---|
| `api/data` | GET services + gallery; `force-static` → `force-dynamic` agar edit admin tampil langsung; fallback array di `catch` dipertahankan |
| `api/messages` | POST insert ke `messages`; fallback formsubmit tetap di `catch` |
| `api/admin/login` | SELECT `admin_users` by username; verifikasi scrypt; set cookie JWT (tidak berubah) |
| `api/admin/logout` | Tidak berubah |
| `api/admin/dashboard` | COUNT services, gallery, messages, unread |
| `api/admin/services` | GET list; POST insert |
| `api/admin/services/[id]` | PUT update; DELETE delete |
| `api/admin/gallery` | GET list; POST upload → Supabase Storage + insert row |
| `api/admin/gallery/[id]` | DELETE → hapus file Storage + hapus row |
| `api/admin/messages` | GET list |
| `api/admin/messages/[id]` | GET detail; PUT mark read |

### Supabase Storage

- Bucket publik bernama `gallery`.
- URL gambar disimpan penuh: `https://<project-ref>.supabase.co/storage/v1/object/public/gallery/<nama-file>`.
- `next/image` di komponen galeri sudah `unoptimized`, jadi URL eksternal aman.
- Upload: `storage.from('gallery').upload(namaFile, buffer)`.
- Hapus: `storage.from('gallery').remove([path])`.

### Migrasi data

- `scripts/migrate-supabase.mjs` — baca SQLite lama (`data/app.db` via `better-sqlite3`), lalu:
  1. Upload 11 file `public/images/Gallery/gallery-*.jpeg` ke bucket `gallery`.
  2. Insert semua baris `services`, `gallery`, `messages`, `admin_users` (termasuk hash scrypt admin → login tetap berfungsi).
- Dijalankan via `npm run migrate:supabase` (skrip baru di `package.json`).

## Environment Variables

- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY`

Dibuat di `.env.local`; juga perlu diatur di pengaturan Vercel saat deploy.

## Dependencies

- Tambah: `@supabase/supabase-js`
- Hapus: `better-sqlite3`, `@types/better-sqlite3`
- Hapus `scripts/seed.js` dan `data/app.db` dari git; tambahkan `/data` ke `.gitignore` (file DB lokal tidak perlu di-commit)

## Penanganan Error

- Tiap API route memakai try/catch dan mengembalikan `NextResponse.json({ error })` dengan status 4xx/5xx — pola yang sudah ada dipertahankan.
- `/api/data` menyimpan array fallback agar situs tetap tampil meski Supabase gagal.

## Keluaran / Definisi Selesai

- [ ] `supabase/schema.sql` tersedia
- [ ] `src/lib/supabase.ts` dibuat; `db.ts` dihapus
- [ ] Semua 11 API route memakai Supabase
- [ ] Upload/hapus galeri memakai Supabase Storage
- [ ] `scripts/migrate-supabase.mjs` berhasil memindahkan data (services, gallery, messages, admin) + 11 gambar
- [ ] Login admin (`admin` / password lama) tetap berfungsi setelah migrasi
- [ ] `better-sqlite3` dan `data/` dihapus
- [ ] `npm run build` lolos

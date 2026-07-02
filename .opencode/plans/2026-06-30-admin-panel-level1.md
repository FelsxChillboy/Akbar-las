# Admin Panel Level 1 — Vercel KV Implementation Plan

## Database: Vercel KV (Redis)

### Struktur Data (3 keys)
```
services  → JSON string dari array [{ id, name, description, image, sort_order }]
gallery   → JSON string dari array [{ id, image_url, name }]
messages  → JSON string dari array [{ id, fullname, email, phone, service, waktu, deskripsi, is_read, created_at }]
```

Keuntungan: Key-value simpel, tanpa schema migration, jalan di lokal & Vercel.

---

## Dependencies
```bash
npm install @vercel/kv @upstash/redis jose
npm install -D @types/bcryptjs
```

## Environment Variables
```env
# Vercel KV (auto dari dashboard Vercel saat create KV Store)
KV_URL="..."
KV_REST_API_URL="..."
KV_REST_API_TOKEN="..."
KV_REST_API_READ_ONLY_TOKEN="..."

# JWT (buat sendiri string random)
JWT_SECRET="..."
```

---

## File Structure

### Lib Layer
| File | Isi |
|------|-----|
| `src/lib/kv.ts` | Helper read/write JSON ke Redis |
| `src/lib/auth.ts` | JWT sign/verify, hash password |

### Middleware
| File | Isi |
|------|-----|
| `src/middleware.ts` | Proteksi `/admin/*` (kecuali `/admin/login`) |

### Admin Pages
| File | Fitur |
|------|-------|
| `src/app/admin/layout.tsx` | Sidebar + header admin |
| `src/app/admin/login/page.tsx` | Form login username+password |
| `src/app/admin/dashboard/page.tsx` | Stats: jumlah services, gallery, messages |
| `src/app/admin/services/page.tsx` | Tabel layanan + modal edit |
| `src/app/admin/gallery/page.tsx` | Grid foto + upload + hapus |
| `src/app/admin/messages/page.tsx` | Tabel pesan + modal detail |

### Admin API Routes
| Route | Method | Function |
|-------|--------|----------|
| `/api/admin/login` | POST | Auth → set JWT cookie |
| `/api/admin/logout` | POST | Clear cookie |
| `/api/admin/services` | GET, POST | List, create |
| `/api/admin/services/[id]` | PUT, DELETE | Update, delete |
| `/api/admin/gallery/upload` | POST | Upload gambar ke public/ |
| `/api/admin/gallery/[id]` | DELETE | Hapus dari array |
| `/api/admin/messages` | GET | List |
| `/api/admin/messages/[id]` | GET, PUT | Detail, mark read |

### Public API Changes
| Route | Perubahan |
|-------|-----------|
| `/api/data` | Services + Gallery fetch dari KV |
| `/api/messages` | POST simpan form ke KV |
| ContactForm POST | Ganti formsubmit.co → `/api/messages` |

---

## Execution Order (5 Fase)

### Fase 1: Foundation
1. Install deps: `@vercel/kv`, `jose`
2. Buat `src/lib/kv.ts` — helper baca/tulis key JSON
3. Buat `src/lib/auth.ts` — JWT + password
4. Buat `src/middleware.ts` — proteksi admin routes

### Fase 2: Admin Auth
5. `src/app/admin/layout.tsx` — sidebar
6. Login page (`/admin/login`) + API (`/api/admin/login`)

### Fase 3: Admin Features
7. Dashboard (`/admin/dashboard`)
8. Services CRUD (page + API + modal)
9. Gallery CRUD (page + API + upload)
10. Messages list + detail (page + API)

### Fase 4: Integrasi
11. Update `/api/data` → baca dari KV
12. Buat `/api/messages` POST → simpan ke KV
13. ContactForm → POST ke `/api/messages`

### Fase 5: Seed + Deploy
14. Seed data awal (3 services, 11 gallery, admin user)
15. Build test lokal
16. Commit + push
17. Buat KV Store di Vercel Dashboard

---

## Yang perlu kamu lakukan

| # | Step |
|---|------|
| 1 | Vercel Dashboard → Storage → **Create KV Store** |
| 2 | Copy environment variables dari KV Store |
| 3 | Kasih ke saya — saya masukin ke `.env.local` |

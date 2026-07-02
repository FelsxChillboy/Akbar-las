# Admin Panel Level 1 — Implementation Plan

## Database Setup (Turso)

### Step 1: Install dependencies
```bash
npm install @libsql/client bcryptjs jose @vercel/blob
npm install -D @types/bcryptjs
```

### Step 2: Create Turso database
```bash
npx turso db create akbar-las-admin
npx turso db shell akbar-las-admin < scripts/migrate.sql
```
(atau buat dulu script SQL-nya, user execute manual)

### Step 3: Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT UNIQUE NOT NULL,
  password_hash TEXT NOT NULL,
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE services (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  image_path TEXT,
  sort_order INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now')),
  updated_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE gallery (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  image_url TEXT NOT NULL,
  name TEXT DEFAULT 'Untitled',
  created_at TEXT DEFAULT (datetime('now'))
);

CREATE TABLE messages (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  fullname TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  service TEXT,
  waktu TEXT,
  deskripsi TEXT,
  is_read INTEGER DEFAULT 0,
  created_at TEXT DEFAULT (datetime('now'))
);

-- Seed admin user (password: admin123, hash with bcrypt)
INSERT INTO users (username, password_hash) VALUES ('admin', '$2a$10$...');
```

---

## File Structure

### Database layer
| File | Isi |
|------|-----|
| `src/lib/db.ts` | Turso client init from env vars |
| `src/lib/auth.ts` | JWT sign/verify helpers |
| `scripts/migrate.sql` | SQL migration |
| `.env.local` | `TURSO_DB_URL`, `TURSO_AUTH_TOKEN`, `JWT_SECRET` |

### Middleware
| File | Isi |
|------|-----|
| `src/middleware.ts` | Proteksi `/admin/*` (kecuali `/admin/login`) |

### Admin Pages
| File | Isi |
|------|-----|
| `src/app/admin/layout.tsx` | Sidebar + header admin |
| `src/app/admin/login/page.tsx` | Form login |
| `src/app/admin/dashboard/page.tsx` | Stats cards |
| `src/app/admin/services/page.tsx` | Table + edit modal |
| `src/app/admin/gallery/page.tsx` | Grid upload + delete |
| `src/app/admin/messages/page.tsx` | Table pesan + detail modal |

### Admin API Routes
| File | Method | Function |
|------|--------|----------|
| `api/admin/login/route.ts` | POST | Auth, set JWT cookie |
| `api/admin/logout/route.ts` | POST | Clear cookie |
| `api/admin/services/route.ts` | GET, POST | List all, create |
| `api/admin/services/[id]/route.ts` | PUT, DELETE | Update, delete |
| `api/admin/gallery/route.ts` | GET, POST | List, upload to Vercel Blob |
| `api/admin/gallery/[id]/route.ts` | DELETE | Remove from Blob + DB |
| `api/admin/messages/route.ts` | GET | List all |
| `api/admin/messages/[id]/route.ts` | GET, PUT | Detail, mark read |

### Public API Changes
| File | Change |
|------|--------|
| `src/app/api/data/route.ts` | `ServicesData` + `GalleryImagesData` fetch from DB |
| `src/app/api/messages/route.ts` | NEW: POST to save contact form to DB |

### Contact Form Changes
| File | Change |
|------|--------|
| `src/app/components/Contact/Form/index.tsx` | `handleSubmit` → POST to `/api/messages` instead of formsubmit.co |

---

## Execution Order

### Phase 1: Foundation
1. Install dependencies (`@libsql/client`, `bcryptjs`, `jose`, `@vercel/blob`)
2. Create `src/lib/db.ts` — Turso connection
3. Create `src/lib/auth.ts` — JWT helpers
4. Create migration SQL
5. Setup Turso DB (manual by user)
6. Seed admin user

### Phase 2: Auth
7. Create `src/middleware.ts`
8. Create `src/app/admin/layout.tsx`
9. Create login page + API

### Phase 3: Admin Features
10. Dashboard page + stats API
11. Services CRUD page + API
12. Gallery CRUD page + API (Vercel Blob upload)
13. Messages page + API

### Phase 4: Integration
14. Update `/api/data` to fetch from DB
15. Create `/api/messages` POST → save contact form to DB
16. Update ContactForm to POST to `/api/messages`

### Phase 5: Verification
17. Build + test locally
18. Commit (no push — user decides)

---

## Environment Variables
```
TURSO_DB_URL=libsql://akbar-las-admin.turso.io
TURSO_AUTH_TOKEN=...
JWT_SECRET=your-secret-key
BLOB_READ_WRITE_TOKEN=...
```

---

## Key Design Decisions
- **Auth:** JWT in httpOnly cookie (not localStorage) — XSS safe
- **Upload:** Vercel Blob — auto CDN, no image processing needed
- **Admin UI:** Tailwind only (no extra UI library), table + modal pattern
- **Messages API:** Contact form sends to our own API instead of formsubmit.co

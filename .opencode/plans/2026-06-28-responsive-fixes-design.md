# Responsive Fixes — Bengkel Akbar Las

## Ringkasan

Memperbaiki 17 isu responsive yang ditemukan di seluruh komponen website. Terdiri dari 5 HIGH, 5 MEDIUM, dan 7 LOW severity issues.

## Daftar Fix

### HIGH Severity (5)

1. **Features/index.tsx** — Perbaiki absolute positioning overlay (`-top-[50%]` dll) jadi lebih simpel. Ganti `height={10}` jadi `height={400}`.
2. **SocialSignIn.tsx / SocialSignUp.tsx** — Ganti `flex gap-4` jadi `flex flex-col sm:flex-row gap-4` agar tombol stack di mobile.
3. **ScrollToTop/index.tsx** — Ganti `hidden lg:block` jadi tampil di semua layar.
4. **NotFound/index.tsx** — Tambah `max-w-full overflow-hidden` ke container SVG dan parent.
5. **Footer/index.tsx** — Ganti `flex gap-20` jadi `flex-col sm:flex-row sm:gap-20`. Perbaiki `col-span`.

### MEDIUM Severity (5)

6. **Hero/index.tsx** — Ganti `bottom-10 left-10` jadi `bottom-4 left-4 sm:bottom-10 sm:left-10`.
7. **Footer/index.tsx** — Perbaiki `col-span-2 sm:col-span-6 md:col-span-2`.
8. **HeroSub/index.tsx** — Kurangi `py-40` jadi `py-16 lg:py-40`.
9. **HeroSub/index.tsx** — Perbaiki margin breakpoint.
10. **Header/index.tsx** — Ganti `md:hidden` jadi `lg:hidden` di phone number.

### LOW Severity (7)

11. **Hero/index.tsx** — Tambah `max-w-full overflow-hidden` ke image container.
12. **Features/index.tsx** — Ganti `p-8` jadi `p-4 sm:p-6 lg:p-8`.
13. **Features/index.tsx** — Ganti `gap-y-28` jadi `gap-y-12 lg:gap-y-28`.
14. **Footer/index.tsx** — Ganti `max-w-70%` jadi `max-w-full sm:max-w-70%`.
15. **Header/index.tsx** — Fix phone visibility gap (same as #10).
16. **Contact/Form/index.tsx** — Ganti absolute toast jadi fixed bottom.
17. **HeroSub/index.tsx** — Ganti custom font size ke standard Tailwind.

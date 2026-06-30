# Fix: Features Section Responsive (Mobile)

## File
`src/app/components/Home/Features/index.tsx`

## Changes

### Line 44 — Grid container
```diff
- className='grid sm:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-28 gap-x-6 mt-24'
+ className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-16 lg:gap-y-28 gap-x-6 mt-12 sm:mt-24'
```
- `grid-cols-1` ditambahkan — pastikan 1 kolom di layar terkecil
- `gap-y-12` → `gap-y-16` — jarak vertikal diperbesar supaya ikon tidak tindih
- `mt-24` → `mt-12 sm:mt-24` — margin atas dikurangi di HP

### Line 62 — Icon container
```diff
- className='rounded-full flex justify-center absolute -top-[30%] sm:-top-[35%] md:-top-[40%] lg:-top-[35%] left-1/2 -translate-x-1/2 w-2/3'
+ className='rounded-full flex justify-center absolute -top-[15%] sm:-top-[30%] lg:-top-[35%] left-1/2 -translate-x-1/2 w-1/2 sm:w-2/3'
```
- `-top-[30%]` → `-top-[15%]` — ikon tidak terlalu naik di HP
- Hapus `md:-top-[40%]` — tidak perlu, `sm` dan `lg` cukup
- `w-2/3` → `w-1/2 sm:w-2/3` — ikon lebih kecil di HP agar proporsional

### Line 71 — Heading top margin
```diff
- className='text-2xl text-black font-semibold text-center mt-16'
+ className='text-2xl text-black font-semibold text-center mt-12 sm:mt-16'
```
- `mt-16` → `mt-12 sm:mt-16` — ruang heading disesuaikan dengan ikon yang lebih kecil

## Verification
```bash
npx next build
```

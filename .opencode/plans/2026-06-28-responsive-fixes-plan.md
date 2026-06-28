# Responsive Fixes — Implementation Plan

> **For agentic workers:** Use superpowers:subagent-driven-development or superpowers:executing-plans.

**Goal:** Fix 17 responsive design issues (5 HIGH, 5 MEDIUM, 7 LOW) across 9 components.

**Architecture:** Pure CSS/Tailwind class changes. No logic changes, no new components. Each task modifies one file with targeted class changes.

**Tech Stack:** Tailwind CSS 4, TypeScript, Next.js 15

## Global Constraints
- Verify after each task with `cmd /c "npx next build 2>&1"`
- Commit after each task
- No JavaScript/TypeScript logic changes — only Tailwind classes and HTML structure

---

### Task 1: Fix Features Component (4 issues)

**Files:**
- Modify: `src/app/components/Home/Features/index.tsx`

**Issues fixed:** HIGH overlay + aspect ratio, LOW padding + gap

- [ ] **Step 1: Fix image aspect ratio**

Change:
```tsx
<Image
  src={items.imgSrc}
  alt={items.imgSrc}
  width={510}
  height={10}
/>
```
To:
```tsx
<Image
  src={items.imgSrc}
  alt={items.imgSrc}
  width={510}
  height={400}
  className='w-full h-auto'
/>
```

- [ ] **Step 2: Fix overlay absolute positioning**

Change the image wrapper div's className from:
```tsx
<div className='rounded-full flex justify-center absolute -top-[50%] sm:top-[-40%] md:top-[-55%] lg:top-[-35%] left-[0%]'>
```
To:
```tsx
<div className='rounded-full flex justify-center absolute -top-[30%] sm:-top-[35%] md:-top-[40%] lg:-top-[35%] left-1/2 -translate-x-1/2 w-2/3'>
```

- [ ] **Step 3: Fix card padding**

Change the card div's className:
```
p-8 → p-4 sm:p-6 lg:p-8
```

- [ ] **Step 4: Fix gap between rows**

Change the grid's className:
```
gap-y-28 → gap-y-12 lg:gap-y-28
```

- [ ] **Step 5: Verify and commit**

Run: `cmd /c "npx next build 2>&1"` — expect compiled successfully.
Commit: `git add -A; git commit -m "fix: responsive layout issues in Features component"`

---

### Task 2: Fix Social Sign In/Up Buttons

**Files:**
- Modify: `src/app/components/Auth/SocialSignIn.tsx`
- Modify: `src/app/components/Auth/SocialSignUp.tsx`

**Issues fixed:** HIGH — buttons overflow on mobile

- [ ] **Step 1: Fix SocialSignIn.tsx**

Change the container className from:
```tsx
<div className='flex gap-4'>
```
To:
```tsx
<div className='flex flex-col sm:flex-row gap-4'>
```

- [ ] **Step 2: Fix SocialSignUp.tsx**

Same change:
```tsx
<div className='flex flex-col sm:flex-row gap-4'>
```

- [ ] **Step 3: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: social sign buttons overflow on mobile"`

---

### Task 3: Fix ScrollToTop WhatsApp Button

**Files:**
- Modify: `src/app/components/ScrollToTop/index.tsx`

**Issues fixed:** HIGH — WA hidden on mobile

- [ ] **Step 1: Read the file to find the WA button**

Check the current className for the WhatsApp button.

- [ ] **Step 2: Change visibility**

Find `hidden lg:block` or `hidden lg:flex` on the WhatsApp link/button and change to just `flex` so it shows on all screen sizes. Adjust icon/button size for mobile if needed.

- [ ] **Step 3: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: show WhatsApp button on mobile"`

---

### Task 4: Fix NotFound Page Overflow

**Files:**
- Modify: `src/app/components/NotFound/index.tsx`

**Issues fixed:** HIGH — SVG and container overflow

- [ ] **Step 1: Read the file**

- [ ] **Step 2: Fix container width**

Change `max-w-[357px]` to `max-w-[90vw] max-w-[357px]` so it respects viewport on small screens.

- [ ] **Step 3: Fix SVG overflow**

Add `max-w-full overflow-hidden` to the SVG's parent container. Also add `w-full h-auto max-w-full` to the SVG tag itself so it scales down.

- [ ] **Step 4: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: NotFound page overflow on small screens"`

---

### Task 5: Fix Footer Layout

**Files:**
- Modify: `src/app/components/Layout/Footer/index.tsx`

**Issues fixed:** HIGH — links layout, MEDIUM — column-span, LOW — max-w-70%

- [ ] **Step 1: Fix links section (line ~69)**

Change:
```tsx
<div className='flex gap-20'>
```
To:
```tsx
<div className='flex flex-col sm:flex-row gap-10 sm:gap-20'>
```

- [ ] **Step 2: Fix contact info column-span (line ~90)**

Change:
```
col-span-2 sm:col-span-6 md:col-span-2
```
To:
```
col-span-2 sm:col-span-2
```

- [ ] **Step 3: Fix description width (line ~32)**

Change:
```
max-w-70%
```
To:
```
max-w-full sm:max-w-70%
```

- [ ] **Step 4: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: footer responsive layout issues"`

---

### Task 6: Fix Hero Section

**Files:**
- Modify: `src/app/components/Home/Hero/index.tsx`

**Issues fixed:** MEDIUM — absolute card, LOW — image overflow

- [ ] **Step 1: Fix absolute-positioned overlay card (line ~31)**

Change:
```
bottom-10 left-10
```
To:
```
bottom-4 left-4 sm:bottom-10 sm:left-10
```

- [ ] **Step 2: Fix image container overflow (line ~30)**

Add `max-w-full overflow-hidden` to the image container div className.

- [ ] **Step 3: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: hero card and image overflow on mobile"`

---

### Task 7: Fix HeroSub Section

**Files:**
- Modify: `src/app/components/SharedComponent/HeroSub/index.tsx`

**Issues fixed:** MEDIUM — padding/margin, LOW — custom font-size

- [ ] **Step 1: Read the file**

- [ ] **Step 2: Fix vertical padding**

Change `py-40` to `py-16 lg:py-40`.

- [ ] **Step 3: Fix margin-top progression**

Change `lg:mt-40 sm:mt-44 mt-20` to `mt-16 md:mt-28 lg:mt-40`.

- [ ] **Step 4: Fix custom font-size**

Replace `md:text-56 text-36` with `md:text-6xl text-4xl` (or appropriate standard Tailwind sizes).

- [ ] **Step 5: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: HeroSub responsive spacing and font sizes"`

---

### Task 8: Fix Header Phone Visibility

**Files:**
- Modify: `src/app/components/Layout/Header/index.tsx`

**Issues fixed:** MEDIUM — phone hidden on tablet

- [ ] **Step 1: Fix mobile menu phone number (line ~199)**

Change:
```
className='text-lg font-medium hover:text-primary block md:hidden mt-6 p-4'
```
To:
```
className='text-lg font-medium hover:text-primary block lg:hidden mt-6 p-4'
```

- [ ] **Step 2: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: header phone visibility on tablet screens"`

---

### Task 9: Fix ContactForm Success Toast

**Files:**
- Modify: `src/app/components/Contact/Form/index.tsx`

**Issues fixed:** LOW — absolute toast may overlap form

- [ ] **Step 1: Read the success toast section (around line ~197)**

- [ ] **Step 2: Fix the toast positioning**

Change from `absolute` to `fixed bottom-4 left-4 right-4 z-50` so it stays at the bottom of the viewport regardless of form scroll position.

Also update the parent container's `relative` to `relative` (keep it for the form itself). The toast div should be moved OUTSIDE the relative container if using fixed positioning.

Simpler approach: wrap the toast in its own fixed container at the bottom of the component (inside the section, but not inside the `relative border` div).

- [ ] **Step 3: Verify and commit**

Run: `cmd /c "npx next build 2>&1"`
Commit: `git add -A; git commit -m "fix: contact form toast positioning for mobile"`

---

## Self-Review

1. **Spec coverage:** All 17 issues mapped to 9 tasks.
   - HIGH (5): Tasks 1, 2, 3, 4, 5
   - MEDIUM (5): Tasks 5, 6, 7, 8
   - LOW (7): Tasks 1, 5, 6, 7, 9

2. **Placeholder scan:** No TBD or incomplete steps.

3. **Type consistency:** N/A — no type changes.

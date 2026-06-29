# Framer Motion Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Migrate from AOS to Framer Motion for scroll-triggered animations across all components, and add smooth-scroll behavior.

**Architecture:** One reusable `AnimatedSection` wrapper component using Framer Motion `useInView` + variants. Each page component wraps its content with `AnimatedSection` using a named variant (`fade-up`, `fade-left`, `fade-right`, `zoom-in`). Card grids use Framer Motion's `staggerChildren` for cascading entrance.

**Tech Stack:** Framer Motion 11 (already installed), Next.js 15, Tailwind CSS 4, TypeScript

## Global Constraints
- `framer-motion` is already in `package.json` — no install needed
- Remove `aos` and `@types/aos` after all components are migrated
- No logic changes — only animation wrappers and CSS
- Verify build after commit with `cmd /c "npx next build 2>&1"`

---

### Task 1: Create AnimatedSection component + globals.css smooth-scroll

**Files:**
- Create: `src/app/components/AnimatedSection/index.tsx`
- Modify: `src/app/globals.css`

- [ ] **Step 1: Create AnimatedSection component**

```tsx
'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

type Direction = 'fade-up' | 'fade-down' | 'fade-left' | 'fade-right' | 'zoom-in'

const variants: Record<Direction, { hidden: object; visible: object }> = {
  'fade-up': {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  },
  'fade-down': {
    hidden: { opacity: 0, y: -60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  },
  'fade-left': {
    hidden: { opacity: 0, x: -60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  },
  'fade-right': {
    hidden: { opacity: 0, x: 60 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
  },
  'zoom-in': {
    hidden: { opacity: 0, scale: 0.8 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
  },
}

export default function AnimatedSection({
  children,
  direction = 'fade-up',
  delay = 0,
  className = '',
}: {
  children: React.ReactNode
  direction?: Direction
  delay?: number
  className?: string
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const variant = variants[direction]

  return (
    <motion.div
      ref={ref}
      initial='hidden'
      animate={isInView ? 'visible' : 'hidden'}
      variants={{
        hidden: variant.hidden,
        visible: {
          ...variant.visible,
          transition: { ...variant.visible.transition, delay },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

- [ ] **Step 2: Add smooth-scroll to globals.css**

Read `src/app/globals.css` and add at the top (or after any existing html rule):

```css
html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 3: Commit**

---

### Task 2: Migrate About component

**Files:**
- Modify: `src/app/components/Home/About/index.tsx`

**Changes:** Replace AOS imports/init with `AnimatedSection`, remove `data-aos` attributes.

- [ ] **Step 1: Replace imports**

Remove:
```tsx
import AOS from 'aos'
import 'aos/dist/aos.css'
import { useEffect } from 'react'
```

Add:
```tsx
import AnimatedSection from '@/app/components/AnimatedSection'
```

- [ ] **Step 2: Remove useEffect AOS.init()**

Delete the entire `useEffect(() => { AOS.init(...) }, [])` block.

- [ ] **Step 3: Replace data-aos attributes**

Change:
```tsx
<div className='w-full lg:w-1/2' data-aos='fade-right'>
```
To:
```tsx
<AnimatedSection direction='fade-right' className='w-full lg:w-1/2'>
```

Change:
```tsx
<div className='w-full lg:w-1/2' data-aos='fade-left'>
```
To:
```tsx
<AnimatedSection direction='fade-left' className='w-full lg:w-1/2'>
```

- [ ] **Step 4: Close AnimatedSection tags**

Add `</AnimatedSection>` closing tags for each opened section.

- [ ] **Step 5: Commit**

---

### Task 3: Migrate Stats component

**Files:**
- Modify: `src/app/components/Home/Stats/index.tsx`

**Changes:** Replace AOS with Framer Motion stagger.

- [ ] **Step 1: Replace imports**

Remove:
```tsx
import AOS from 'aos'
import 'aos/dist/aos.css'
```

Add:
```tsx
import { motion } from 'framer-motion'
```

- [ ] **Step 2: Remove useEffect AOS.init()**

Delete the `useEffect(() => { AOS.init(...) }, [])` block.

- [ ] **Step 3: Wrap grid section with stagger container**

Change the section return to:
```tsx
  return (
    <section className='bg-primary py-16'>
      <div className='container mx-auto px-4'>
        <motion.div
          className='grid grid-cols-2 md:grid-cols-4 gap-8 text-center'
          initial='hidden'
          whileInView='visible'
          viewport={{ once: true, margin: '-100px' }}
          variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className='text-white'
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
              }}
            >
              <div className='text-5xl mb-2 flex justify-center'>
                <Icon icon={stat.icon} width={48} height={48} />
              </div>
              <div className='text-5xl font-bold mb-1'>{stat.number}</div>
              <div className='text-lg text-white/80'>{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
```

- [ ] **Step 4: Commit**

---

### Task 4: Add stagger animation to Features

**Files:**
- Modify: `src/app/components/Home/Features/index.tsx`

**Changes:** Wrap card grid with motion stagger container.

- [ ] **Step 1: Add import**

Add at top:
```tsx
import { motion } from 'framer-motion'
```

- [ ] **Step 2: Wrap grid with stagger**

Change the grid div from:
```tsx
<div className='grid sm:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-28 gap-x-6 mt-24'>
```
To:
```tsx
<motion.div
  className='grid sm:grid-cols-2 lg:grid-cols-4 gap-y-12 lg:gap-y-28 gap-x-6 mt-24'
  initial='hidden'
  whileInView='visible'
  viewport={{ once: true, margin: '-100px' }}
  variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
>
```

And change closing `</div>` to `</motion.div>`.

- [ ] **Step 3: Animate each card**

Add `variants` to each card div:
```tsx
<motion.div
  key={i}
  variants={{
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  }}
  className='p-4 sm:p-6 lg:p-8 relative rounded-3xl bg-linear-to-b from-primary/10 to-white shadow-md hover:scale-105 transition duration-300 ease-in-out hover:cursor-pointer'
>
```

Import `motion` properly.

- [ ] **Step 4: Commit**

---

### Task 5: Add stagger animation to Gallery

**Files:**
- Modify: `src/app/components/Home/Gallery/index.tsx`

**Changes:** Wrap masonry grid with motion stagger.

- [ ] **Step 1: Add import**

```tsx
import { motion } from 'framer-motion'
```

- [ ] **Step 2: Wrap Masonry with stagger motion div**

```tsx
<motion.div
  initial='hidden'
  whileInView='visible'
  viewport={{ once: true, margin: '-100px' }}
  variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
>
  <Masonry ...>
    ...
  </Masonry>
</motion.div>
```

Add variants to each gallery item div.

- [ ] **Step 3: Commit**

---

### Task 6: Add entrance animation to Hero

**Files:**
- Modify: `src/app/components/Home/Hero/index.tsx`

- [ ] **Step 1: Add import**

```tsx
import { motion } from 'framer-motion'
```

- [ ] **Step 2: Wrap the grid with initial entrance**

```tsx
<motion.div
  className='grid grid-cols-1 lg:grid-cols-12 items-center'
  initial={{ opacity: 0, y: 30 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.8 }}
>
```

Change closing `</div>` to `</motion.div>`.

- [ ] **Step 3: Commit**

---

### Task 7: Add fade-up to ContactForm + Footer

**Files:**
- Modify: `src/app/components/Contact/Form/index.tsx`
- Modify: `src/app/components/Layout/Footer/index.tsx`

- [ ] **Step 1: ContactForm — wrap section with AnimatedSection**

Add import:
```tsx
import AnimatedSection from '@/app/components/AnimatedSection'
```

Wrap the form inside with `AnimatedSection direction='fade-up'`.

- [ ] **Step 2: Footer — wrap content with AnimatedSection**

Add import:
```tsx
import AnimatedSection from '@/app/components/AnimatedSection'
```

Wrap the grid div with `AnimatedSection direction='fade-up'`.

- [ ] **Step 3: Commit**

---

### Task 8: Fix HeaderLink submenu animation

**Files:**
- Modify: `src/app/components/Layout/Header/Navigation/HeaderLink.tsx`

**Changes:** Replace AOS `data-aos` attributes with Framer Motion.

- [ ] **Step 1: Add import**

```tsx
import { motion, AnimatePresence } from 'framer-motion'
```

- [ ] **Step 2: Replace submenu div**

Change:
```tsx
{submenuOpen && (
  <div className='...' data-aos='fade-up' data-aos-duration='500'>
```
To:
```tsx
<AnimatePresence>
  {submenuOpen && (
    <motion.div
      className='absolute py-2 left-0 mt-0.5 w-60 bg-white shadow-lg rounded-lg'
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.2 }}
    >
```

And close with `</motion.div>` and `</AnimatePresence>`.

- [ ] **Step 3: Commit**

---

### Task 9: Remove AOS dependency

**Files:**
- Modify: `package.json`

- [ ] **Step 1: Remove AOS from dependencies**

Remove `"aos": "^2.3.4"` and `"@types/aos": "^3.0.7"` from package.json.

- [ ] **Step 2: Run npm install to update lockfile**

```bash
npm install
```

- [ ] **Step 3: Verify build**

```bash
cmd /c "npx next build 2>&1"
```

- [ ] **Step 4: Commit**

---

### Task 10: Final build verification

- [ ] **Step 1: Run full production build**

```bash
cmd /c "npx next build 2>&1"
```
Expected: "Compiled successfully" + all static pages generated.

- [ ] **Step 2: Commit any remaining changes**

```bash
git add -A
git status
git commit -m "feat: migrate AOS to Framer Motion for scroll animations"
```

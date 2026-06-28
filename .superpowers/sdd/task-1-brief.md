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

**Steps:**

1. Delete documentation folder
2. Delete unused component folders
3. Delete unused type files
4. Verify no broken imports by running `npx next build` and checking for "Module not found" or "Cannot find module" errors
5. Commit with message: `cleanup: remove unused restaurant template files`

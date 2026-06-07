# Atlas OS - Project Audit Report

This document provides a comprehensive audit of the current state of the Atlas OS project. It evaluates the architectural migration from a browser-only HTML application (`Atlas2.html`) to a production-grade cloud-synced **Next.js + TypeScript + Tailwind CSS** platform.

## 1. Project Overview & Architecture

**Goal:** Upgrade Atlas into a Personal Academic Operating System using Next.js (App Router), Tailwind CSS (v4), Dexie.js (IndexedDB local caching), and Supabase (Cloud Auth, Postgres DB, and Blob Storage).

**Current Status:** The core Next.js environment has been initialized, foundational state management and styling tokens have been migrated, and the base layout structure is taking form. However, most specific application feature components remain unmigrated.

**Technology Stack:**
- **Framework:** Next.js `16.2.7` (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`)
- **State Management:** React Context API (`src/context/AppContext.tsx`)
- **Local Database:** Dexie.js `4.4.3` (IndexedDB)
- **Cloud/Backend:** `@supabase/supabase-js` `2.107.0`

---

## 2. Component Migration Status

We are breaking down the monolithic `Atlas2.html` SPA into modular React components. 

### ✅ Completed Tasks
- [x] **Project Initialization:** Next.js environment successfully configured in the workspace root.
- [x] **Package Configurations:** `package.json` updated with required dependencies (Dexie, Supabase, Tailwind CSS v4).
- [x] **Database Schema Foundation:** `src/lib/db.ts` configured to handle a simplified `StateRecord` and `FileContentRecord` via Dexie, shifting away from storing all data in a massive JSON object in memory.
- [x] **State Coordination (Context):** `src/context/AppContext.tsx` created to handle:
  - Complex CRUD actions mapping (Subjects, Notes, Files, Tasks, Deadlines, Links)
  - UI state (active routes, toast notifications)
  - Theme generation and dynamic CSS variable application
  - IndexedDB read/write cycle with fallback cloud-sync hooks
- [x] **Global Styles:** `src/app/globals.css` established carrying custom color properties, fonts, and the Tailwind CSS `@theme` inline integrations for the signature glassmorphic design.
- [x] **Root App Layout:** `src/app/layout.tsx` and `src/app/page.tsx` have been built to wrap the application in providers and coordinate view switches.
- [x] **Sidebar Component:** `src/components/layout/Sidebar.tsx` coded to maintain original interaction, dynamic badges, and user details styling.

### ⚠️ Pending/Unmigrated Tasks

The following core views and shared features need to be split into discrete components within the `src/` directory:

> [!WARNING]
> None of the primary dashboard visualizations or workspace details are rendering correctly yet because their React component equivalents have not been built.

**Layout & Shared Modules:**
- [ ] `src/components/layout/Topbar.tsx` (Search bar and mobile toggles)
- [ ] `src/components/shared/QuickAdd.tsx` (Unified modal form generation)
- [ ] `src/components/shared/FilePreview.tsx` (Document/Image viewing shell)

**Feature Views (`src/components/features/`):**
- [ ] `Dashboard.tsx`
- [ ] `SubjectList.tsx`
- [ ] `SubjectDetail.tsx`
- [ ] `Calendar.tsx`
- [ ] `Kanban.tsx`
- [ ] `NotesLibrary.tsx`
- [ ] `Deadlines.tsx`
- [ ] `FilesLibrary.tsx`
- [ ] `LinkVault.tsx`
- [ ] `StorageStats.tsx`
- [ ] `Settings.tsx`

---

## 3. Database & Authentication Audit

### Local Database (Dexie.js)
The current Dexie.js setup (`db.ts`) relies on two generic tables (`state` and `files_content`). 
> [!NOTE]
> **Observation:** Storing the entire state as generic Key-Value pairs is great for rapid backwards-compatibility with the old monolithic JSON structure `D`. However, as the user transitions to Supabase Postgres, it is recommended to eventually split these into distinct Dexie tables (e.g., `subjects`, `notes`, `tasks`) for optimized query performance locally.

### Cloud Integration (Supabase)
> [!IMPORTANT]
> Supabase Client initialization code is absent from the project. 
Authentication, remote Cloud Database syncing, and Cloud File Storage syncing have not yet been implemented in the active codebase.
1. **Auth:** We need a robust flow in `AppContext.tsx` or a dedicated `AuthContext.tsx` to handle persistent user sessions, registration, and Google OAuth login before storing private data.
2. **Postgres Schema:** The backend PostgreSQL schema (Subjects, Tasks, Notes, Deadlines) needs to be synced with the Dexie local data structures.
3. **Storage Syncing:** Local blob chunks in IndexedDB must be swapped or mirrored safely to Supabase Storage Buckets.

---

## 4. Next Steps

To successfully transition Atlas into a functioning full-stack application, the following immediate steps are recommended:

1. **Implement Remaining Layout Elements:** Complete the `Topbar` and shared `Modal`/`QuickAdd` wrappers so the user can interact and trigger basic events.
2. **Setup Supabase Client & Auth Layer:** Instantiate the Supabase client and wrap the application with an Authentication gate to protect data immediately.
3. **Migrate Views Iteratively:** Migrate `Dashboard.tsx`, `SubjectList.tsx`, and `SubjectDetail.tsx` first to validate the data structures, followed by specific library tools (Kanban, Calendar, Notes).
4. **Build & Type Checking:** Continuously run `npm run lint` and `npm run build` during the component extraction process to ensure strict TypeScript compliance.

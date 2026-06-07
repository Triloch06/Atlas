# Atlas — Personal Academic OS Codebase Analysis

An architectural, stylistic, and code-level analysis of [atlas.html](file:///c:/Users/Trilochana%20Jayaraj/Desktop/ppts/Atlas/atlas.html).

---

## 1. Executive Summary

**Atlas** is a single-page application (SPA) designed as a personal academic operating system. It provides students with a cohesive dashboard to manage their courses, tasks, files, notes, deadlines, storage space, and bookmarks. 

### Key High-Level Capabilities:
- **Offline-First Storage**: Uses **IndexedDB** (via [Dexie.js](https://dexie.org/)) to store all tasks, notes, user configurations, and even raw file attachments (as Blobs) directly in the browser.
- **Cloud-Sync Option**: Offers optional integration with **Supabase**, allowing seamless cloud sync of the workspace database state and files.
- **Vibrant Modern Design**: Implements a glassmorphic aesthetic with support for dark mode, custom accent colors, smooth animations, and visual density controls suitable for a dashboard.

---

## 2. Technological Stack

| Component | Technology / Library | Role |
| :--- | :--- | :--- |
| **Framework** | Vanilla HTML / CSS / JavaScript | Single-page application structure and custom DOM renderer. |
| **Fonts** | Google Fonts (DM Sans, DM Serif Display) | Provides premium, academic-yet-modern typography. |
| **Local DB** | Dexie.js (v3.2.4) | IndexedDB wrapper for local state and blob storage of files. |
| **Cloud DB & Storage** | Supabase JS Client SDK (v2) | Optional storage for syncing files and configuration data to the cloud. |

---

## 3. Application Architecture

```mermaid
graph TD
    A[index.html / App Load] --> B[loadState]
    B --> C{Supabase Configured?}
    C -- Yes --> D[Fetch state from Supabase table: academiq_state]
    C -- No --> E[Load local state from IndexedDB: state table]
    E --> F[Fallback: Check legacy localStorage keys]
    D --> G[State Loaded into Global variable: D]
    F --> G
    G --> H[Check Subject Count]
    H -- 0 Subjects --> I[Show Onboarding UI]
    H -- >0 Subjects --> J[go Dashboard]
    J --> K[Render Views based on page state]
```

### Core Data Object (`D`) Schema
The entire application state is stored in a single object `D` containing the following schemas:
* **`subjects`**: `Array<{ id, name, desc, emoji, color }>`
* **`files`**: `Array<{ id, name, type, size, subject, date, emoji, url, path }>`
* **`notes`**: `Array<{ id, title, preview, subject, date, tags: Array<string> }>`
* **`tasks`**: `Array<{ id, title, desc, subject, priority, due, status, done }>`
* **`deadlines`**: `Array<{ id, title, notes, subject, cat, priority, day, month }>`
* **`links`**: `Array<{ id, title, url, desc, subject, emoji, tags: Array<string> }>`
* **`activity`**: Logs of recent user interactions (`icon`, `text`, `time`, `bg`).
* **`settings`**: User configuration including theme styles, custom credentials, user name, email, and roles.

---

## 4. Key Functional Views

1. **Dashboard (`rDash`)**: High-level telemetry card grids. Displays greeting, motivational quote, counts of files/subjects/deadlines/tasks, active checklists, chronological feed, and recent file uploads.
2. **Subject Workspace (`rSubjectWS`)**: Tabbed workspace filtered by course (Overview, Files, Notes, Links, Tasks, Deadlines). Allows contextual creation of course objects.
3. **Calendar (`rCalendar`)**: Renders a monthly grid matching task due dates and deadlines, represented by colored badges indicating subject affiliations.
4. **Tasks Kanban Board (`rTasks`)**: Interactive columns for **Pending**, **In Progress**, and **Completed** items, allowing state transitions.
5. **Storage Monitor (`rStorage`)**: Dynamic metrics for the offline workspace database. Computes total megabytes, largest files, and charts file type distributions.

---

## 5. UI/UX and Design Philosophy

* **Glassmorphic and HSL Colors**: Clean borders (`rgba(255,255,255,0.07)`), surface transparency layers, and tailored neon-ish accents depending on the select accent color.
* **Responsive Layouts**: Contains a breakpoint media query (`768px`) that collapses the grid divisions into `1fr`, hides/shows the sidebar through a mobile overlay sliding panel, and adjusts search field width.
* **Micro-Animations**: Uses `@keyframes fadeUp` to animate page loads when navigating across workspace sections.

---

## 6. Code Health & Identified Bugs

During the analysis, a few structural and bug-prone areas were identified:

### ⚠️ Bug: Deprecated Global `event` Object Usage
In several deletion handlers, the code invokes `event.stopPropagation()` directly:
- `deleteFile(id)` (Line 1624)
- `deleteNote(id)` (Line 1647)
- `deleteTask(id)` (Line 1659)
- `deleteDeadline(id)` (Line 1671)
- `deleteLink(id)` (Line 1683)
- `deleteSubject(id)` (Line 1695)

> [!WARNING]
> Because `event` is not declared as a parameter in these function signatures, it relies on the deprecated global `window.event` property. This will fail or cause unexpected errors in certain modern browser environments or strict execution contexts.
> 
> **Recommended Fix**: Pass the event object directly through the onclick handler and function definition:
> ```js
> function deleteNote(event, id) {
>   event.stopPropagation();
>   // ...
> }
> ```

### ⚡ Performance: DOM Reflow during Search
The search input binds to an `input` event listener, which triggers a complete page redraw (`render()`) on every keystroke. 
> [!TIP]
> For workspaces with hundreds of files and notes, this will trigger CPU cycles and layout thrashing. Debouncing the search callback by `150ms` would improve input latency.

### 🔒 Security: Client-Side Anon Keys
Since the application runs fully inside the client browser, storing Supabase write credentials (`anon key`) in client configuration is acceptable only if row-level security (RLS) is strict. 
> [!IMPORTANT]
> Ensure the Supabase public API schema and `academiq_state` table have row-level policies enforcing user authentication/separation.

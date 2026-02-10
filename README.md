# Page Studio

**Page Studio** is a simplified "Visual Editor" that allows marketing teams to edit landing pages sourced from a headless CMS (Contentful), preview them in real-time, and publish versioned releases without needing continuous developer intervention.

---

## 🚀 Getting Started

### 1. Initial Setup
Install dependencies and run the development server:

```bash
npm install
npm run dev
```

### 2. Access the Application
Open [http://localhost:3000](http://localhost:3000) in your browser.

**Which URL should I start with?**
*   **Main Demo Page**: [http://localhost:3000/studio/demo-page](http://localhost:3000/studio/demo-page) -> Access the Editor directly.
*   **Login**: [http://localhost:3000/login](http://localhost:3000/login) -> Simulate different roles (Viewer, Editor, Publisher).

---

## 🏗️ Architecture Overview

The project is built on a modern stack aimed at strict typing, performance, and security.

| Layer | Technology | Purpose |
| :--- | :--- | :--- |
| **Framework** | **Next.js 15 (App Router)** | Server-side rendering, routing, and API endpoints. |
| **State** | **Redux Toolkit** | Manages the complex "Draft" state in the Studio (Client-side). |
| **CMS** | **Contentful SDK** | Fetches initial page content. Includes a **Mock Client** for demo purposes. |
| **Validation** | **Zod** | Enforces strict schemas for all data to prevent UI crashes. |
| **Security** | **Middleware** | Implements Role-Based Access Control (RBAC). |
| **Quality** | **Playwright + Axe** | Automated testing for functionality and accessibility (WCAG). |

---

## 🔄 Project Flow: How it Works

### 1. Loading the Page
When you visit `/studio/[slug]`:
1.  **Server Fetch**: The app requests page data from Contentful.
2.  **Adapter Pattern**: The `src/lib/contentful/adapter.ts` converts the raw CMS JSON into our strict `Page` type.
3.  **Redux Init**: This clean data is loaded into the Redux store (`draftSlice`).

### 2. The Studio Interface
The screen is divided into two main areas:
*   **Left Sidebar (The Editor)**:
    *   **Section List**: Reorder or delete sections.
    *   **Property Panel**: Edit text, links, and images for the selected section.
    *   **Controls**: Add new sections or Publish changes.
    *   **Responsive**: Stacks vertically on mobile.
*   **Right Panel (The Preview)**:
    *   Shows a real-time, pixel-perfect preview of your changes (`wysiwyg`).
    *   Updates instantly as you type in the sidebar.

### 3. Publishing Changes
1.  Users click **Publish** in the sidebar.
2.  The current draft is sent to the `/api/publish` endpoint.
3.  **SemVer Logic**: The server compares the new draft with the last version:
    *   *Text change?* -> **Patch** (`1.0.1`)
    *   *New Section?* -> **Minor** (`1.1.0`)
    *   *Section Removed?* -> **Major** (`2.0.0`)
4.  **Result**: The new version is saved (simulated persistence) and the user sees a success message.

---

## 🔑 Key Concepts Details

### 1. Redux Slice Responsibilities (`src/store/slices/draftSlice.ts`)
We use Redux to handle the **mutable** draft state.
*   `setPage`: Initializes the store with data from the server.
*   `updateSectionProps`: Updates specific fields (e.g., headline) efficiently.
*   `reorderSections`: Handles drag-and-drop or checklist reordering.
*   `addSection` / `removeSection`: Modifies the page structure.
*   **Why Redux?** It provides a centralized, debuggable state container perfect for complex editors with undo/redo potential.

### 2. Contentful Model + Adapter
*   **Contentful**: Stores the "Source of Truth".
*   **Adapter (`adapter.ts`)**: Acts as a bridge. It takes potentially "messy" data from the external CMS and sanitizes it using **Zod schemas**. This ensures our React components never crash due to missing fields or wrong types.

### 3. Publish + SemVer Logic
Located in `src/lib/publish/semver.ts`. We automate versioning to avoid human error.
*   **Patch**: Small tweaks (typos, button text).
*   **Minor**: Adding content (new sections).
*   **Major**: Breaking changes (removing sections).

### 4. Accessibility Evidence
We treat accessibility as a first-class citizen.
*   **Automated Tests**: We use `axe-core` within Playwright (`e2e/studio.spec.ts`) to scan our pages.
*   **WCAG**: We target WCAG 2.1 AA compliance (contrast, aria-labels, semantic HTML).

### 5. What is Incomplete & Why?
This is a **concept/demo** application, so certain production features are mocked:
*   **Database**: We use the file system (`releases/`) to store published versions instead of a database like PostgreSQL.
*   **Authentication**: RBAC is handled via cookies (`role=editor`) instead of a real provider like Auth0.
*   **Signup Flow**: The `/signup` page is a placeholder to demonstrate navigation links.
*   **Image Uploads**: We use static Unsplash URLs instead of a real media uploader.

---

## 🛡️ Role-Based Access Control (RBAC)

You can test different permissions by setting cookies or using the `/login` page:

| Role | Permissions |
| :--- | :--- |
| **Viewer** | Can only view the `/preview`. Redirected away from `/studio`. |
| **Editor** | Can access `/studio` and make changes, but **cannot Publish**. |
| **Publisher** | Full access to `/studio` and **can Publish**. |

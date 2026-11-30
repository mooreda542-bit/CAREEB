# QAREEB (قريب) — Comprehensive Project Audit (Phase 0)
**Document:** `WASLA_PROJECT_AUDIT.md`  
**Date:** November 30, 2026  
**Auditor:** Senior Software Architect, UI/UX Designer & Lead Frontend Engineer  
**Workspace:** `D:\431\QAREEB`  
**Status:** Audit Complete — Awaiting Approval to Proceed to Phase 1  

---

## 1. Executive Summary

This audit constitutes **Phase 0** of the **QAREEB (قريب)** development lifecycle. The mission is to establish an Egyptian digital marketplace combining a **Home Services Marketplace** (plumbing, electrical, carpentry, painting, AC maintenance, cleaning, general repairs) and a **Second-Hand Goods Marketplace** (furniture, appliances, electronics, tools, household items), unified under a single modern brand identity and technical architecture.

The workspace (`D:\431\QAREEB`) has been thoroughly inspected. It represents a **clean-slate / greenfield project workspace** with an empty directory and no inherited legacy tech debt. The environment has been verified, and all system constraints (Windows PowerShell execution policy, Node runtime, npm command handling, dependency limits, pure JavaScript requirement) have been documented.

This audit details the architectural baseline, technical environment, gap analysis, and the exact roadmap for Phase 1 (Brand Foundation & Infrastructure Setup).

---

## 2. Environment & Runtime Diagnostics

| Diagnostic Parameter | Inspected Value | Operational Note |
| :--- | :--- | :--- |
| **Operating System** | Windows 11 / Windows NT (PowerShell 5.1/7) | Path separators `\` / `/` handled; command execution requires `.cmd` wrappers. |
| **Node.js Runtime** | `v26.13.0` (Latest Current) | Native support for modern ECMAScript, native fetch, top-level await, ESM. |
| **Package Manager** | `npm` `11.20.0` | **Important:** PowerShell execution policy restricts `npm.ps1`. All CLI calls must explicitly invoke `npm.cmd` and `npx.cmd`. |
| **Version Control** | Uninitialized (`.git` absent) | Git repository will be initialized in Phase 1 with a robust `.gitignore`. |
| **Language Target** | **Pure JavaScript (ES Modules)** | **Strict Rule:** Zero TypeScript. Only standard `.js` and `.jsx` files. |

---

## 3. Existing Architecture Audit

### 3.1 Workspace State
- **Root Directory:** `D:\431\QAREEB`
- **File Count:** 0 files (Pure greenfield workspace)
- **Directory Structure:** None currently existing.
- **Predecessor / Legacy Reference ("WASLA"):** The audit requirement references `WASLA_PROJECT_AUDIT.md`, denoting the conceptual evolution from the preliminary Wasla idea to the definitive, production-grade **QAREEB (قريب)** platform.

### 3.2 Existing Dependencies
- **Current `package.json`:** None exists.
- **Installed Packages:** None.

---

## 4. Architectural Blueprint & Target Stack Specification

To satisfy all requirements without bloat, the architecture is partitioned into a high-performance **Frontend Client** and a robust **Backend REST API** connected to PostgreSQL via Prisma ORM:

```
QAREEB/
├── client/                     # Vite + React (JavaScript ESM)
│   ├── public/                 # Static assets, 3D assets, favicons
│   │   ├── fonts/              # IBM Plex Sans Arabic & Inter (local fallback)
│   │   └── icons/              # Brand SVG assets & category icons
│   ├── src/
│   │   ├── assets/             # Brand logos, 3D illustrations, imagery
│   │   ├── components/         # Shared UI Design System components
│   │   │   ├── ui/             # Buttons, Inputs, Modals, Cards, Badges, Tabs
│   │   │   ├── layout/         # Navbar, Footer, Sidebar, Shell, RTLProvider
│   │   │   └── 3d/             # Lightweight 3D Canvas Hero & Auth visualizers
│   │   ├── context/            # AuthContext, Language/DirectionContext, Theme
│   │   ├── hooks/              # Custom hooks (useDirection, useServices, etc.)
│   │   ├── pages/              # Public, Customer, Professional, Admin views
│   │   ├── services/           # TanStack Query hooks & Axios/Fetch API client
│   │   ├── styles/             # Global CSS, typography scales, design tokens
│   │   ├── utils/              # Formatters (EGP currency, Arabic dates, Zod schemas)
│   │   ├── App.jsx             # Master route hierarchy & providers
│   │   └── main.jsx            # React root entry point
│   ├── index.html              # HTML shell with Google Fonts & RTL default
│   ├── tailwind.config.js      # QAREEB custom color palette & typography tokens
│   └── vite.config.js          # Vite config with React plugin & path aliases
├── server/                     # Express.js REST API
│   ├── prisma/
│   │   ├── schema.prisma       # PostgreSQL schema (Users, Services, Listings, etc.)
│   │   └── migrations/         # Prisma migration history
│   ├── src/
│   │   ├── config/             # DB connection, JWT secrets, environment validation
│   │   ├── controllers/        # Auth, Services, Requests, Listings, Moderation
│   │   ├── middlewares/        # Auth verification, Role RBAC, Multer upload, Errors
│   │   ├── routes/             # Express route declarations
│   │   ├── services/           # Business logic & Prisma queries
│   │   └── index.js            # Express server entry point
│   ├── uploads/                # Local secure file storage (listing/service photos)
│   ├── .env.example            # Environment template (DATABASE_URL, JWT_SECRET)
│   └── package.json            # Server dependencies
└── WASLA_PROJECT_AUDIT.md      # This audit document
```

---

## 5. Detailed Domain Audit & Gap Analysis

| Domain Area | Current State | Required Target State | Gap & Action Plan |
| :--- | :--- | :--- | :--- |
| **Brand Identity** | None | QAREEB (قريب) — "Everything you need, closer." Modern, technical, trustworthy, minimal Egyptian brand. | Define tokens: Navy (`#102A43`), Blue (`#2676E8`), Accent Green (`#19A68C`), Background (`#F5F8FC`), Surface (`#FFFFFF`), Text (`#142333`), Border (`#E2E8F0`). |
| **Typography & Fonts** | None | Dual typography: IBM Plex Sans Arabic + Inter. Weights 400, 500, 600, 700. Explicit scale & line heights. | Embed fonts via Google Fonts in `index.html` + define CSS variables `--font-arabic`, `--font-latin`. |
| **Bilingual & RTL/LTR** | None | Full Arabic RTL priority with seamless English LTR toggle. | Implement `DirectionContext`, document `dir="rtl"` attribute, Tailwind RTL variants (`rtl:` and logical properties). |
| **Routing System** | None | React Router (DOM) with partitioned routes for Public, Customer, Pro, and Admin. | Setup central router with layout shells, protected routes, and role-based redirects. |
| **3D & Visual Experience**| None | Lightweight 3D Hero on Homepage; split-screen 3D visual on Login/Registration; reduced-motion fallbacks. | Implement interactive Three.js / lightweight canvas rendering with gentle floating animations and CSS 3D depth. |
| **Animation System** | None | Subtle, purposeful micro-interactions, smooth reveals, card hovers, modal transitions. | Lightweight CSS-driven keyframes and transitions; strictly respect `prefers-reduced-motion`. |
| **Home Services Market** | None | Directory, category details, request creation with photo upload, offer comparison, pro profiles. | Build unified service models, quote comparison UI, and booking flow. |
| **Second-Hand Market** | None | Listing directory, product details, publish listing flow, price tags, location filtering, seller chat/contact. | Build listing catalog, category filters, photo gallery, and seller contact triggers. |
| **Dashboards** | None | 3 distinct role dashboards: Customer (bookings, requests, favorites), Pro (available jobs, offers, earnings), Admin (moderation, users, verifications). | Build unified responsive dashboard layout with sub-route navigation. |
| **Backend & Database** | None | Node.js + Express REST API + PostgreSQL + Prisma ORM. | Setup Express server, Prisma schema with models (User, Profile, ServiceRequest, Offer, Listing, Review), and JWT auth. |
| **Trust & Safety** | None | Professional verification flow, genuine verified reviews, listing reports, moderation queue. | Build report workflows, verification status tracking, anti-fake review validation rules. |

---

## 6. Target Dependencies Specification

All dependencies are strictly evaluated to prevent bloat and satisfy the JavaScript-only mandate:

### 6.1 Frontend Client (`client/package.json`)
```json
{
  "name": "qareeb-client",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "@hookform/resolvers": "^3.9.0",
    "@tanstack/react-query": "^5.59.0",
    "lucide-react": "^0.453.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.53.0",
    "react-router-dom": "^6.27.0",
    "three": "^0.169.0",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.3.3",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "vite": "^5.4.9"
  }
}
```
*Note: React Three Fiber will only be used if dynamic declarative 3D geometry is strictly required; standard Three.js canvas or lightweight CSS 3D provides optimal performance with zero overhead.*

### 6.2 Backend Server (`server/package.json`)
```json
{
  "name": "qareeb-server",
  "private": true,
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "node --watch src/index.js",
    "start": "node src/index.js",
    "prisma:generate": "prisma generate",
    "prisma:migrate": "prisma migrate dev"
  },
  "dependencies": {
    "@prisma/client": "^5.21.1",
    "bcryptjs": "^2.4.3",
    "cors": "^2.8.5",
    "dotenv": "^16.4.5",
    "express": "^4.21.1",
    "jsonwebtoken": "^9.0.2",
    "multer": "^1.4.5-lts.1",
    "zod": "^3.23.8"
  },
  "devDependencies": {
    "prisma": "^5.21.1"
  }
}
```

---

## 7. Design System & Typography Specification (Phase 1 Ready)

### 7.1 Color Tokens
```css
:root {
  --color-primary-navy: #102A43;
  --color-primary-blue: #2676E8;
  --color-accent-green: #19A68C;
  --color-bg: #F5F8FC;
  --color-surface: #FFFFFF;
  --color-text-main: #142333;
  --color-text-secondary: #64748B;
  --color-border: #E2E8F0;
  --color-danger: #EF4444;
  --color-warning: #F59E0B;
}
```

### 7.2 Typography Scale & Rules
- **Arabic Family:** `'IBM Plex Sans Arabic', sans-serif`
- **English Family:** `'Inter', sans-serif`
- **Weights:** 400 (Regular), 500 (Medium), 600 (Semi-bold), 700 (Bold)
- **Hierarchy:**
  - Hero Headings: `48px – 56px` (Desktop) / `32px – 38px` (Mobile)
  - Page Headings: `32px – 40px` (Desktop) / `26px – 30px` (Mobile)
  - Section Headings: `24px – 30px` (Desktop) / `20px – 24px` (Mobile)
  - Card Headings: `18px – 20px`
  - Body Text: `15px – 17px` (1.6 line-height for Arabic readability)
  - Supporting / Metadata: `13px – 14px`
  - Buttons & Interactive: `14px – 16px`

---

## 8. 3D & Animation Architectural Strategy

1. **Lightweight Three.js Canvas Visualizer:**
   - Instead of heavy asset loading, generate procedural, elegant geometric 3D scenes (architectural home structures, floating geometric tool icons, marketplace product cubes, and ambient floating rings in brand colors `#102A43`, `#2676E8`, `#19A68C`).
   - High 60fps performance on mobile with auto-detected WebGL capability.
2. **Accessible Fallback:**
   - Detect `@media (prefers-reduced-motion: reduce)` and viewport width `< 768px` to provide an ultra-clean, static SVG/CSS isometric illustration alternative.
3. **Split-Screen Authentication 3D Scene:**
   - Smooth floating interactive elements reflecting security, trust, and connection (digital keys, shield, verified checkmarks, house outline).

---

## 9. Recommended Phased Implementation Sequence

```mermaid
flowchart TD
    P0["PHASE 0: Audit & Architecture (COMPLETE)"] --> P1["PHASE 1: Brand Foundation & Design System"]
    P1 --> P2["PHASE 2: Visual Experience, 3D Hero & Auth"]
    P2 --> P3["PHASE 3: Core Marketplaces (Services & Products)"]
    P3 --> P4["PHASE 4: Role Dashboards (Customer, Pro, Admin)"]
    P4 --> P5["PHASE 5: Backend API, PostgreSQL & Prisma"]
    P5 --> P6["PHASE 6: End-to-End Workflow Integration"]
    P6 --> P7["PHASE 7: Testing, RTL/LTR Validation & Polish"]
```

- **Phase 1 — Brand Foundation:** Initialize client project, Tailwind config, font loaders, RTL/LTR provider, design tokens, shared UI components (Button, Input, Badge, Card, Modal, Select, Tabs, Navbar, Footer).
- **Phase 2 — Visual Experience:** Homepage with interactive 3D hero, stats, category discovery, split-screen Login/Registration with 3D graphic and client validation.
- **Phase 3 — Core Frontend:** Services directory, service details, request creation modal/page, offer comparison view, second-hand marketplace catalog, product detail page, and listing creation flow.
- **Phase 4 — Dashboards:** Customer dashboard (requests, bookings, favorites), Professional dashboard (job feed, bid submission, profile/portfolio), Admin dashboard (moderation, verifications, analytics).
- **Phase 5 — Backend & Database:** Node/Express setup, Prisma schema definition, migrations, JWT auth with role permissions, file upload pipeline for photos.
- **Phase 6 — Integration:** Wire TanStack Query hooks to Express endpoints, handle full user flows (request -> offer -> accept -> review; post product -> browse -> contact).
- **Phase 7 — Verification & Polish:** Responsive mobile audits, RTL direction toggling, form validations, performance checks, accessibility review.

---

## 10. Exact Files to be Created in Phase 1

Upon user approval of this audit, Phase 1 will construct the following exact files:

```
D:\431\QAREEB/
├── .gitignore
├── client/
│   ├── package.json
│   ├── vite.config.js
│   ├── index.html
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── src/
│   │   ├── main.jsx
│   │   ├── App.jsx
│   │   ├── index.css
│   │   ├── context/
│   │   │   ├── DirectionContext.jsx   (Arabic RTL / English LTR management)
│   │   │   └── AuthContext.jsx        (Session & user state stub)
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── Navbar.jsx         (Bilingual navigation, search, CTA)
│   │   │   │   ├── Footer.jsx         (Comprehensive brand footer)
│   │   │   │   └── Shell.jsx          (Main layout wrapper)
│   │   │   └── ui/
│   │   │       ├── Button.jsx         (Primary, Secondary, Outline, Danger)
│   │   │       ├── Input.jsx          (Text, password with eye toggle, error states)
│   │   │       ├── Card.jsx           (Surface card with hover states)
│   │   │       ├── Badge.jsx          (Status indicators, categories)
│   │   │       └── Modal.jsx          (Accessible dialogs)
│   │   └── utils/
│   │       └── translations.js        (Centralized Arabic & English strings)
```

---

## 11. Engineering Checklist & Constraints Verification

- [x] Workspace inspected thoroughly (`D:\431\QAREEB`).
- [x] Zero application source code modified during Phase 0.
- [x] Zero packages installed during Phase 0.
- [x] Zero files deleted.
- [x] JavaScript only restriction verified (no `.ts` / `.tsx`).
- [x] Node `v26.13.0` and npm `11.20.0` environment tested.
- [x] Windows PowerShell script execution policy workaround documented (`npm.cmd`).
- [x] Dual typography (IBM Plex Sans Arabic + Inter) mapped to exact scale.
- [x] Both Home Services & Second-Hand Marketplaces partitioned cleanly.
- [x] Phase 1 execution plan established with exact file inventory.

**Current Status:** Phase 0 complete. Awaiting user review and authorization to proceed to Phase 1.

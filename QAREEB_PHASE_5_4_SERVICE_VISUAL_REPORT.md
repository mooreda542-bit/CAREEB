# QAREEB (قريب) — Phase 5.4: Service Visual Experience Upgrade Report

**Project:** QAREEB (قريب)
**Workspace:** `D:\431\QAREEB`
**Date:** November 30, 2026
**Status:** Completed & Production Verified

---

## 1. Executive Summary & Objective

The objective of **Phase 5.4** was to transform QAREEB's service discovery experience from a generic, icon-heavy or isolated-product interface into an authentic, modern Egyptian home-services marketplace.

In accordance with the **Core Visual Principle**, all service categories are now represented by **authentic, human action photography** showing real craftsmen and certified technicians actively performing the work on-site, completely eliminating generic icons, isolated tools, abstract cards, and artificial 3D/AI illustrations.

---

## 2. Before / After Transformation

| Area | Before (Phase 5.3) | After (Phase 5.4 Upgrade) |
| :--- | :--- | :--- |
| **Homepage Service Section** | Small 48×48px icon boxes (`<Wrench>`, `<Zap>`, `<Wind>`), no photographs, hardcoded 6 items in `HomePage.jsx`. | Large, responsive 8-category photography grid (`lg:grid-cols-4`, `sm:grid-cols-2`) showing real technicians in action, starting prices, and available technician badges. |
| **Services Directory (`ServicesDirectoryPage.jsx`)** | Only small horizontal text pill buttons. No visual discovery of categories. No photography on the active spotlight banner. | Dedicated visual category exploration grid with authentic action cards (`ServiceCategoryCard`). Active category spotlight banner redesigned with large photo hero, price badges, and one-click quote button. |
| **Category Coverage** | 7 categories (missing appliance repair). | 8 comprehensive home-service categories, including newly added `appliance_repair` (صيانة أجهزة منزلية: غسالات، ثلاجات، بوتاجازات). |
| **Service Cards Architecture** | Ad-hoc card markup in pages with generic Lucide icons. | Reusable `<ServiceCategoryCard />` component utilizing `<AppImage />` with smooth skeleton loading, hover zoom, and full Dark Mode support. |
| **Navigation & Filtering** | Clicking homepage service routed to generic services page without category preselection. | Seamless deep linking: clicking any service card on the homepage opens the Services Directory directly filtered and focused on that category. |

---

## 3. Authentic Action Photography Inventory & Manifest

All 8 service categories now feature genuine landscape action photographs under the permissive Unsplash License (free for commercial & personal use):

| Category | Target File | File Size | Scene Depicted (Technician in Action) | Source & License |
| :--- | :--- | :--- | :--- | :--- |
| **Plumbing** (`plumbing`) | `plumbing.webp` | 60.9 kB | Professional plumber actively repairing drain pipes under a sink cabinet using an adjustable wrench. | Unsplash (`Timur Shakerzianov`) / Unsplash License |
| **Electrical** (`electrical`) | `electrical.webp` | 52.4 kB | Certified electrician with tools inspecting and testing a residential circuit breaker panel. | Unsplash (`Clint Patterson`) / Unsplash License |
| **Air Conditioning** (`ac`) | `ac_service.webp` / `ac.webp` | 57.3 kB | HVAC technician on a step ladder inspecting and servicing a wall-mounted split air conditioner unit. | Unsplash (`Max Vakhtbovych`) / Unsplash License |
| **Carpentry** (`carpentry`) | `carpentry.webp` | 36.3 kB | Carpenter measuring and shaping custom wooden furniture with precision ruler and pencil in workshop. | Unsplash (`Dominik Scythe`) / Unsplash License |
| **Painting** (`painting`) | `painting.webp` | 99.0 kB | Interior painter rolling fresh paint onto a residential wall with clean, professional technique. | Unsplash (`Malte Wingen`) / Unsplash License |
| **Deep Cleaning** (`cleaning`) | `cleaning.webp` | 39.0 kB | Professional domestic cleaner in uniform sanitizing and cleaning a modern home apartment. | Unsplash (`CDC`) / Unsplash License |
| **Appliance Repair** (`appliance_repair`) | `appliance_repair.webp` | 62.5 kB | Technician inspecting and servicing household appliance internal mechanisms and wiring. | Unsplash (`ThisisEngineering`) / Unsplash License |
| **General Maintenance** (`maintenance`) | `maintenance.webp` | 156.2 kB | Handyman performing household installation and mounting repair using a cordless power drill. | Unsplash (`ThisisEngineering`) / Unsplash License |

All metadata, source URLs, and licensing rights are tracked in `client/public/images/asset-manifest.json` (24 total verified entries).

---

## 4. Architectural & Component Upgrades

### A. Reusable `ServiceCategoryCard.jsx`
Located at `client/src/components/services/ServiceCategoryCard.jsx`:
- **Dominant Visual Element:** Large 16:10 aspect ratio container with `<AppImage />`.
- **Subtle Interactions:** `group-hover:scale-105 transition-transform duration-500` on the photograph with smooth dark gradient overlay for typography readability.
- **Micro-Badges:** Displays verified active pros count (`٤٨ فني متاح`) and starting price (`يبدأ من ١٥٠ ج.م`).
- **Popular Services Tags:** Displays top 2-3 most requested jobs in that vertical.
- **RTL/LTR Compliant:** Dynamic chevron/arrow based on active language direction.
- **Theme Compliant:** Seamless background and border adaptation between Light and Dark mode.

### B. Upgraded `ServicesDirectoryPage.jsx`
- **Visual Discovery Grid:** When browsing "All Categories" (`selectedCategory === 'all'`), users see a dedicated 8-category photo grid.
- **Enhanced Category Spotlight Banner:** When any category is selected, it displays a photo card of the technician alongside category description, common jobs, and a direct "Request Quote" button.
- **Full Filter Preservation:** Preserved search query input, Egyptian district dropdown (New Cairo, Maadi, Nasr City, etc.), and verified professional profile modal.

### C. Homepage Integration (`HomePage.jsx`)
- Replaced the old 48px icon box grid with the responsive `<ServiceCategoryCard />` 8-category grid.
- Preserved the simple, search-focused Hero section ("كل احتياجاتك").
- Did **not** reintroduce the removed 3D house, floating phone, or statistics metrics.

### D. Deep Linking & State Synchronization (`App.jsx` & `CreateServiceRequestPage.jsx`)
- `App.jsx` passes `initialCategory={targetCategory}` to `ServicesDirectoryPage`.
- Clicking any homepage category card deep-links directly into the Services Directory with that specific category active and filtered.
- Quote creation preselects the active category smoothly in `CreateServiceRequestPage`.

---

## 5. Files Modified & Added

### Newly Created Files:
1. `client/src/components/services/ServiceCategoryCard.jsx`: Reusable service category card component.
2. `client/public/images/services/appliance_repair.webp`: Real appliance technician action photo.
3. `client/public/images/categories/appliance_repair.webp`: Category photo asset.
4. `scripts/download_service_action_photos.cjs`: Automated download & manifest sync script.
5. `QAREEB_PHASE_5_4_SERVICE_VISUAL_REPORT.md`: This comprehensive phase report.

### Modified Files:
1. `client/src/data/mockData.js`: Added `appliance_repair` category; linked real action image paths.
2. `client/src/pages/HomePage.jsx`: Replaced icon cards with `ServiceCategoryCard` mapped from `SERVICE_CATEGORIES`.
3. `client/src/pages/services/ServicesDirectoryPage.jsx`: Added visual category grid, enhanced spotlight banner, and synced category state.
4. `client/src/pages/services/CreateServiceRequestPage.jsx`: Added `appliance_repair` icon mapping and category sync.
5. `client/src/App.jsx`: Wired `initialCategory` router parameter.
6. `client/public/images/asset-manifest.json`: Updated with 24 verified WebP assets.

---

## 6. Functional & Verification Test Results

### A. Binary WebP Header Verification (`scripts/verify_assets.cjs`)
All 24 image assets passed byte-level checks (`RIFF....WEBP`):
```
Verifying 24 image assets from manifest...
[PASS] 1/24:  /images/products/washer_1.webp (80344 bytes)
[PASS] 2/24:  /images/products/washer_2.webp (52536 bytes)
[PASS] 3/24:  /images/products/dining_1.webp (62746 bytes)
[PASS] 4/24:  /images/products/tv_1.webp (35560 bytes)
[PASS] 5/24:  /images/products/tool_1.webp (138870 bytes)
[PASS] 6/24:  /images/products/fridge_1.webp (117154 bytes)
[PASS] 7/24:  /images/products/ac_unit_1.webp (58778 bytes)
[PASS] 8/24:  /images/products/appliance_1.webp (69834 bytes)
[PASS] 9/24:  /images/services/plumbing.webp (60970 bytes)
[PASS] 10/24: /images/services/electrical.webp (52420 bytes)
[PASS] 11/24: /images/services/ac_service.webp (57338 bytes)
[PASS] 12/24: /images/services/carpentry.webp (36266 bytes)
[PASS] 13/24: /images/services/painting.webp (99004 bytes)
[PASS] 14/24: /images/services/cleaning.webp (38994 bytes)
[PASS] 15/24: /images/services/maintenance.webp (156168 bytes)
[PASS] 16/24: /images/categories/plumbing.webp (60970 bytes)
[PASS] 17/24: /images/categories/electrical.webp (52420 bytes)
[PASS] 18/24: /images/categories/ac.webp (57338 bytes)
[PASS] 19/24: /images/categories/carpentry.webp (36266 bytes)
[PASS] 20/24: /images/categories/painting.webp (99004 bytes)
[PASS] 21/24: /images/categories/cleaning.webp (38994 bytes)
[PASS] 22/24: /images/categories/maintenance.webp (156168 bytes)
[PASS] 23/24: /images/services/appliance_repair.webp (62480 bytes)
[PASS] 24/24: /images/categories/appliance_repair.webp (62480 bytes)
All 24 assets successfully verified as valid WebP images!
```

### B. Dev Server HTTP 200 Route Verification
Tested all image URLs against `http://localhost:3000/`:
- `16/16` service & category asset endpoints responded with `HTTP 200 OK`, `Content-Type: image/webp`.

### C. Production Build Verification (`npm run build`)
```
> qareeb-client@1.0.0 build
> vite build

vite v5.4.21 building for production...
transforming...
✓ 1618 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   1.36 kB │ gzip:   0.75 kB
dist/assets/index-CkRHcsHq.css   52.34 kB │ gzip:   9.94 kB
dist/assets/vendor-BwYrgbyW.js  169.59 kB │ gzip:  51.04 kB
dist/assets/index-BHVFzBxm.js   319.12 kB │ gzip:  80.20 kB
dist/assets/three-DaysRMxj.js   535.14 kB │ gzip: 132.76 kB
✓ built in 3.52s
Exit Code: 0
```

---

## 7. Strict Restrictions & Compliance

- **No TypeScript:** Exclusively JavaScript and JSX.
- **No Git Commits or Pushes:** Git working tree kept uncommitted.
- **No Authentication Changes:** Authentication, session tokens, and role switching untouched.
- **No Product Images Altered:** Marketplace product images from Phase 5.3 strictly preserved.
- **No Hero Regressions:** Hero remains clean and search-focused; no 3D house, no phone, no statistics.
- **Dark Mode & RTL:** 100% compliant with theme toggling and bidirectional layout.

---

## 8. Remaining Issues

None. All service categories, cards, and directories are fully functional, responsive, and visually cohesive. Phase 5.4 is ready for user review.

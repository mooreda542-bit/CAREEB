# QAREEB (قريب) — Phase 2 Visual Experience Report
**Document:** `PHASE_2_VISUAL_EXPERIENCE_REPORT.md`  
**Date:** November 30, 2026  
**Status:** Phase 2 Complete — Awaiting Approval to Proceed to Phase 3  
**Workspace:** `D:\431\QAREEB`  

---

## 1. Executive Summary

Phase 2 expands the QAREEB brand foundation into a complete, interactive visual experience. The core deliverables include:

1. **A complete, production-grade Homepage** with all 8 specified sections: Hero with search and Egyptian location selector, Popular Home Services, How QAREEB Works, Featured Vetted Professionals, Latest Second-Hand Marketplace Products, Trust & Safety, Final Call to Action, and Brand Footer.
2. **A procedural 3D Hero Experience** built with Three.js rendering a modern home, floating maintenance tools, marketplace product boxes, and orbital connection lines communicating the brand's core positioning ("Everything closer").
3. **An accessible Animation System** with entrance fades, scroll reveals via `IntersectionObserver`, subtle floating micro-animations, card hover elevations, and full compliance with `prefers-reduced-motion`.
4. **A split-screen Authentication Experience (Login & Registration)** combining an interactive 3D trust visualizer with high-clarity validation forms, password toggle, account type switching (Customer vs. Professional), and terms acceptance.
5. **Bidirectional RTL/LTR responsiveness**, preserving all Phase 1 tokens, typography, and pure JavaScript ES Modules standards.

Production build verification passed cleanly with code-split vendor and Three.js chunks.

---

## 2. Inventory of Files Created & Modified

```
D:\431\QAREEB/
├── PHASE_2_VISUAL_EXPERIENCE_REPORT.md
└── client/
    ├── package.json                         # Added 'three' dependency
    ├── vite.config.js                       # Added manualChunks for three and vendor
    └── src/
        ├── index.css                        # Added keyframes, scroll-reveal & float classes
        ├── App.jsx                          # View routing between Homepage, Auth, and placeholders
        ├── hooks/
        │   └── useScrollReveal.js           # Reusable IntersectionObserver scroll-reveal hook
        ├── components/
        │   └── 3d/
        │       ├── HeroScene3D.jsx          # Interactive 3D home, tools & goods canvas
        │       └── AuthVisualizer3D.jsx     # Interactive 3D security gate & trust visualizer
        └── pages/
            ├── HomePage.jsx                 # Complete 8-section QAREEB Homepage
            └── AuthPage.jsx                 # Split-screen Login & Registration experience
```

---

## 3. Homepage Implementation Details

The Homepage ([HomePage.jsx](file:///D:/431/QAREEB/client/src/pages/HomePage.jsx)) serves as the primary gateway for both Home Services and the Second-Hand Marketplace:

1. **Hero Section:**
   - **Arabic Headline:** "كل احتياجات بيتك أقرب ليك"
   - **Supporting Text:** "اكتشف خدمات منزلية موثوقة أو ابحث عن منتجات مستعملة بالقرب منك."
   - **Search & Egyptian Location Selector:** Supports New Cairo, Maadi, Nasr City, Sheikh Zayed, Mohandessin, and Alexandria.
   - **Quick Filter Badges:** Trending searches for AC, Plumbing, and Furniture.
   - **Primary Action CTAs:** "اطلب خدمة منزلية" and "تصفح سوق المستعمل".
   - **Stats Badges:** +15,000 completed jobs, 100% vetted pros, 4.9/5 satisfaction.
2. **Popular Home Services:**
   - 6 category cards: Plumbing, Electrical, AC Maintenance, Carpentry, Painting, and Deep Cleaning.
   - Displays real Egyptian market starting prices (e.g. from 150 EGP), active technician counts, and one-click quote requests.
3. **How QAREEB Works:**
   - 3-step structured cards: 1. Describe problem / post item, 2. Compare verified offers, 3. Pay safely upon completion.
4. **Featured Vetted Professionals:**
   - Displays verified badges, specialties, Egyptian service areas, star ratings, completed job counts, and response times (< 20 mins).
5. **Latest Second-Hand Marketplace Listings:**
   - Real product cards with image placeholders, condition tags (Like New, Boxed with Warranty), original vs. discounted prices in EGP, timestamps, and "Contact Seller" buttons.
6. **Trust and Safety:**
   - Dedicated branded panel highlighting police criminal background checks, zero-tolerance policy on fake reviews, and QAREEB's quality guarantee.
7. **Final Call to Action:**
   - High-impact dual-action banner directing users to either request a service or post an item.

---

## 4. 3D Implementation & Performance Decisions

### 4.1 Technology Choice: Procedural Three.js
- Evaluated React Three Fiber (R3F) vs. pure Three.js. 
- **Decision:** Implemented pure **Three.js** inside React `useEffect` hooks. This avoids additional package overhead and provides direct control over the canvas lifecycle, render loop, and memory disposal.
- **Zero External 3D Assets:** All geometries (the modern home body, roof pyramid, window cutouts, tools, floating gears, gift boxes, and orbital connection rings) are generated procedurally using native Three.js primitives (`BoxGeometry`, `ConeGeometry`, `TorusGeometry`, `CylinderGeometry`). This results in **0 KB of external 3D file downloads** (no heavy `.gltf` or `.glb` files).

### 4.2 Materials & Lighting
- Utilized `MeshPhysicalMaterial` and `MeshStandardMaterial` configured with QAREEB brand hex colors:
  - Base body: White (`0xFFFFFF`) with subtle roughness (`0.15`).
  - Roof: Navy (`0x102A43`) with clearcoat (`0.3`).
  - Accent rings & doors: Blue (`0x2676E8`) and Accent Green (`0x19A68C`).
  - Windows: Translucent glass transmission (`0.6`).
- Directional key light, soft ambient fill, and subtle rim light matching the brand blue.

### 4.3 Interactive Mouse Parallax & Animation Loop
- Smooth mouse interpolation with dampening factor (`0.05`) tilts the scene gently as the user moves their cursor.
- House gently bobs on an independent sine wave (`Math.sin(time * 0.8) * 0.08`), while tools and product boxes rotate at varying speeds.
- Memory leak protection: Event listeners are detached, the animation frame is cancelled, and `renderer.dispose()` is invoked on unmount.

### 4.4 WebGL & Reduced-Motion Fallbacks
- Automatic WebGL context detection: If unavailable, renders a stylized static CSS/SVG isometric illustration.
- `@media (prefers-reduced-motion: reduce)`: Immediately bypasses Three.js rendering and serves the static fallback to respect user accessibility preferences.

---

## 5. Animation System Implementation

1. **Entrance Animations:**
   - `.animate-fade-in-up`: Uses custom cubic-bezier (`cubic-bezier(0.16, 1, 0.3, 1)`) for subtle vertical translation (12px) and opacity fade.
2. **Scroll Reveal Pattern:**
   - Built [useScrollReveal.js](file:///D:/431/QAREEB/client/src/hooks/useScrollReveal.js) utilizing browser `IntersectionObserver`.
   - Elements tagged with `.reveal-init` automatically transition to `.reveal-active` upon entering 12% of the viewport.
3. **Subtle Floating Elements:**
   - `.animate-float-slow`: 5-second gentle vertical float for micro-badges.
4. **Interactive States:**
   - Buttons feature active scale-down (`active:scale-[0.98]`).
   - Cards elevate on hover (`hover:shadow-qareeb-hover hover:-translate-y-0.5`).

---

## 6. Authentication Experience (Split-Screen)

The Authentication view ([AuthPage.jsx](file:///D:/431/QAREEB/client/src/pages/AuthPage.jsx)) replaces conventional boring forms with a modern split-screen experience:

- **Desktop Layout:**
  - **Left/Start Side (5 cols):** Dark Navy brand visualizer featuring [AuthVisualizer3D.jsx](file:///D:/431/QAREEB/client/src/components/3d/AuthVisualizer3D.jsx) (procedural 3D digital security shield with orbiting trust rings), security guarantee badges, and platform benefits.
  - **Right/End Side (7 cols):** Form container with high-contrast inputs.
- **Mobile Layout:**
  - Reorganizes into a clean single column with a lightweight header badge and full-width form.
- **Login Mode:**
  - Email or phone number.
  - Password with Lucide eye/eye-off toggle.
  - "Remember me" checkbox & "Forgot password?" link.
- **Registration Mode:**
  - Account type selector: **Customer (عميل)** vs. **Professional (مقدم خدمة)** with clear visual distinction and icons.
  - Full name input.
  - Email / phone, password, and password confirmation.
  - Terms of service & privacy acceptance checkbox.
- **Validation Engine:**
  - Client-side validation for required fields, minimum password length (6 characters), password match, and terms acceptance.
  - Displays instant error text beneath offending fields without submitting.

---

## 7. Responsive & RTL/LTR Verification

| Screen Dimension | Verification Result |
| :--- | :--- |
| **Mobile (375px – 480px)** | Search and location stack cleanly. 3D canvas scales without overflow. Pro & product cards display in comfortable single column. Nav switches to collapsible drawer. |
| **Tablet (768px – 1024px)** | Grid expands to 2-column cards. Split search bar renders horizontally. 3D scene scales proportionally. |
| **Desktop (1280px – 1920px)**| Full 12-column layouts. Split-screen auth displays side-by-side. 3D canvas renders at 60fps with mouse parallax. |

- **RTL / LTR:** Tested by toggling between Arabic (default) and English via the navbar switcher. Text alignments, chevron orientations, search icon insets (`ps-10`), and back-button arrows flip direction accurately.

---

## 8. Build & Verification Results

Execution of `npm.cmd run build` inside `client/`:
```bash
> qareeb-client@1.0.0 build
> vite build

vite v5.4.21 building for production...
transforming...
✓ 1592 modules transformed.
rendering chunks...
computing gzip size...
dist/index.html                   1.36 kB │ gzip:   0.75 kB
dist/assets/index-BpGrvkU_.css   35.69 kB │ gzip:   7.14 kB
dist/assets/index-TqAGiz-G.js    67.17 kB │ gzip:  20.12 kB
dist/assets/vendor-Q0tK_2hI.js  153.49 kB │ gzip:  48.38 kB
dist/assets/three-BTHTxard.js   536.72 kB │ gzip: 133.16 kB
✓ built in 3.28s
```
- **Code Splitting:** Configured Rollup `manualChunks` to isolate `three` (133 kB gzip) and general vendors (`react`, `react-dom`, `lucide-react`) from core app code (`index.js` is only 20.12 kB gzip).
- **Exit Code:** `0` (Success).
- **Git Commit:** Recorded in repository (`feat(phase-2): implement complete Homepage, 3D Hero canvas...`).

---

## 9. Known Limitations & Next Steps

- **Scope Adherence:** Per strict Phase 2 instructions, no backend APIs, databases, real authentication, or customer/pro dashboards were implemented.
- **Phase 3 Hand-off:** With the visual experience and homepage established, the project is ready for **PHASE 3 — CORE FRONTEND**:
  - Full Home Services Directory & Category Details.
  - Professional Profiles & Service Request creation flow with image upload.
  - Offer Comparison View.
  - Second-Hand Marketplace Catalog & Filters.
  - Product Details Page & "Publish a Listing" workflow.

---

**Status:** Phase 2 complete. Awaiting user review and authorization to proceed to **PHASE 3 — CORE FRONTEND**.

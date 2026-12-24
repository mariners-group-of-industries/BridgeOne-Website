# BridgeOne Design System (`DESIGN.md`)
> **Architecture Standard**: Stripe / Linear Enterprise Precision (Awesome `DESIGN.md` Specification)
> **Target Benchmark**: 98/100 UI/UX Engineering Score
> **Brand Identity**: BridgeOne (`brg1.io`) — Corporate Technology, Custom ERP/CRM & Creative Agency

---

## 1. Calibrated Taste Parameters (`taste-skill`)

| Parameter | Score (1–10) | Calibration Directive |
| :--- | :--- | :--- |
| **BOLD (Design Variance)** | `7 / 10` | Architectural Bento grids and interactive ERP/CRM simulators inside one continuous dark atmospheric environment (midnight `#05070D` → navy `#080F1F` → dark blue `#0B1730`) lit by royal-blue, indigo and cyan environmental gradients. |
| **MOTION (Motion Intensity)** | `7 / 10` | Lenis smooth scrolling synced to GSAP ScrollTrigger, scroll-scrubbed hero/ERP/CRM choreography, CSS scroll-driven reveals, `cubic-bezier(0.22, 1, 0.36, 1)` easing, zero layout shift, and strict `prefers-reduced-motion` compliance (native scroll + static states). |
| **DENSITY (Visual Density)** | `6 / 10` | Balanced executive clarity on marketing sections (`section-y`) paired with high-precision tabular density (`tabular-nums`) inside live product previews and metric strips. |

---

## 2. Color Tokens (Strict Hex Specification)

### Theme model (dark)
The site is fully dark. `<body class="theme-dark">` remaps Tailwind's neutral and status scales
(`slate`, `blue-50…200/700/800`, `emerald`, `amber`, `rose`, `red`, `teal`, `sky`, `indigo`) so standard
utilities read correctly on midnight navy: `text-slate-900` = primary text `#F8FAFC`, `text-slate-600` =
secondary text `#A2AFC4`, `bg-white` = translucent navy surface, `border-slate-200` = hairline.
Product UIs (ERP/CRM dashboards) are dark too. `.on-dark` keeps the original palette for bands authored
directly on obsidian. Write components with the normal utilities; the theme does the mapping.

### Atmosphere palette
| Token | Hex | Usage |
| :--- | :--- | :--- |
| `env-midnight` | `#05070D` | Page base |
| `env-navy` | `#080F1F` | Section bodies, header glass |
| `env-dark-blue` | `#0B1730` | ERP environment, elevated panels |
| `env-royal` | `#2563EB` | Primary CTAs, dashboard glow |
| `env-electric` | `#3B82F6` | Highlights, progress, focus |
| `env-indigo` | `#4F46E5` | Key light (hero upper-right), CRM environment |
| `env-violet` | `#7C3AED` | Subtle CRM / CTA highlight only |
| `env-cyan` | `#06B6D4` | Services / integrations accent |

### Section environments (`.env` + modifier)
`env-hero`, `env-erp`, `env-crm`, `env-services`, `env-eco`, `env-cta`, `env-subtle`, `env-base` — layered
radial + linear gradients that fade at the top/bottom edges so neighbouring sections blend with no seams.
`env-grid` adds the masked technical grid. Never place intense gradients behind paragraphs or on every card.

### Surface tokens (dark)
| Token | Value | Usage |
| :--- | :--- | :--- |
| `surface-primary` | `#070D1A` | Dashboard canvas |
| `surface-subtle` | `#0A1222` | Wells, popovers, modal panels |
| `surface-muted` | `#101B31` | Chips, inactive tabs, tracks |
| card | `linear-gradient(180deg, rgba(20,32,58,.62), rgba(10,18,36,.62))` + 1px hairline | Standard cards |

### Typography & Ink Tokens (dark, on `#05070D`)
| Token | Hex | Utility | Usage |
| :--- | :--- | :--- | :--- |
| `ink-primary` | `#F8FAFC` | `text-slate-900` | Headlines, emphasis, active nav |
| `ink-secondary` | `#C1CBDA` | `text-slate-700` | Body copy, table values, labels |
| `ink-muted` | `#A2AFC4` | `text-slate-600` | Descriptions, subtitles (≈ `#94A3B8` secondary text) |
| `ink-subtle` | `#8794AB` | `text-slate-500` | Micro-labels, timestamps, placeholders |
| `link` | `#8FB3FF` | `text-blue-700` | Inline links on dark |

### Brand & Semantic Accent Tokens
| Token | Hex | Tailwind Utility | Usage |
| :--- | :--- | :--- | :--- |
| `brand-primary` | `#2563EB` | `text-blue-600` / `bg-blue-600` | Primary brand accent, solid headline emphasis, primary interactive CTAs |
| `brand-primary-hover` | `#1D4ED8` | `hover:bg-blue-700` | Hover state for primary brand buttons and links |
| `brand-secondary` | `#0284C7` | `text-sky-600` / `bg-sky-600` | Secondary technical accent, telemetry highlights, and active indicators |
| `status-success` | `#059669` | `text-emerald-600` / `bg-emerald-500` | Live system operational dots, verified badges, positive ROI deltas |
| `status-warning` | `#D97706` | `text-amber-600` / `bg-amber-500` | Audit alerts, low-stock notices, and rating stars |
| `status-danger` | `#DC2626` | `text-red-600` / `bg-red-500` | Validation errors, destructive actions, and critical alerts |

### Border & Hairline Divider Tokens
| Token | Hex | Tailwind Utility | Usage |
| :--- | :--- | :--- | :--- |
| `border-hairline` | `rgba(148,163,184,.14)` | `border-slate-200` | Card borders, dividers, table hairlines |
| `border-interactive` | `rgba(148,163,184,.26)` | `border-slate-300` | Inputs, secondary buttons |
| `border-focus` | `#60A5FA` | `:focus-visible` | Keyboard focus ring (`2px solid` with `2px` offset) |
| `border-dark-glass` | `rgba(255,255,255,0.10)` | `border-white/10` | Inner hairline borders on dark `#050B1B` Bento cards |

---

## 3. Typography Scale & Font Stack

- **Primary Sans & Display (`--font-sans` / `--font-display`)**: `'Inter'`, ui-sans-serif, system-ui, -apple-system, sans-serif
- **Technical Monospace (`--font-mono`)**: `'Geist Mono'`, ui-monospace, SFMono-Regular, monospace
- **Numeric Discipline**: All KPI counters, currency figures (`BDT`), latency metrics (`ms`), and index numbers MUST apply `tabular-nums`.

| Role | Size (Desktop) | Size (Mobile) | Line Height | Letter Spacing | Weight |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display Hero (`h1`)** | `3.75rem` (`60px`) | `2.25rem` (`36px`) | `1.08` | `-0.03em` | `300` (Light) |
| **Section Title (`h2`)** | `2.5rem` (`40px`) | `1.875rem` (`30px`) | `1.12` | `-0.025em` | `300` (Light) |
| **Card / Subsystem (`h3`)** | `1.25rem` (`20px`) | `1.125rem` (`18px`) | `1.3` | `-0.015em` | `600` (Semibold) |
| **Body Lead** | `1.125rem` (`18px`) | `1rem` (`16px`) | `1.65` | `0em` | `400` / `500` |
| **Body Standard** | `0.9375rem` (`15px`) | `0.875rem` (`14px`) | `1.6` | `0em` | `400` / `500` |
| **Eyebrow / Badge** | `0.6875rem` (`11px`) | `0.625rem` (`10px`) | `1.2` | `+0.14em` | `600` (Uppercase) |

---

## 4. Spacing, Layout Grid & Border Radius Tokens

### Container & Grid
- **Max Container Width**: `80rem` (`1280px` / `max-w-7xl`) centered with `px-4 sm:px-6 lg:px-8` horizontal padding.
- **Section Vertical Rhythm**: `section-y` (`40px` mobile, `56px` desktop, top and bottom); `mt-8`–`mt-10` between a section header and its content.
- **Grid Gaps**: `gap-5 lg:gap-6` (`20px`–`24px`) for Bento and card matrices.

### Border Radius Scale (sharp enterprise)
Tailwind's radius scale is redefined in `globals.css` (`@theme`), so utilities resolve to these values.
| Utility | Value | Component Application |
| :--- | :--- | :--- |
| `rounded-sm` | `3px` | Status badges, eyebrow labels, step markers |
| `rounded-md` | `4px` | Tooltips, tables, chips, inputs |
| `rounded-lg` | `6px` | Buttons (primary/secondary), dropdowns, icon tiles, dashboard inner cards |
| `rounded-xl` / `rounded-2xl` | `6px` | Feature / product cards, image containers |
| `rounded-3xl` | `8px` | Section containers, dashboard frames, modals, mega menu |
| `rounded-full` | `9999px` | **Only**: the floating navbar bar and its controls, avatars, status dots, progress tracks, toggles |
Never use 16/24/32px radii on regular components.

---

## 5. Elevation & Shadow Tokens

| Token | CSS Value | Usage |
| :--- | :--- | :--- |
| `shadow-card-rest` | `0 1px 3px 0 rgba(15, 23, 42, 0.03), 0 1px 2px -1px rgba(15, 23, 42, 0.03)` | Default resting state for bordered white cards |
| `shadow-card-hover` | `0 20px 40px -15px rgba(15, 23, 42, 0.07), 0 0 0 1px rgba(37, 99, 235, 0.12)` | Elevated interactive card hover state |
| `shadow-window` | `0 24px 60px -15px rgba(15, 23, 42, 0.08)` | SaaS browser window frames & interactive product explorers |
| `shadow-modal` | `0 25px 70px -15px rgba(15, 23, 42, 0.25)` | Command palette (`⌘K`), video lightbox, and demo request modal |

---

## 6. Anti-Slop & Accessibility Hard Rules

1. **Zero Purple-to-Blue Gradient Headlines**: Never use `bg-gradient-to-r ... bg-clip-text text-transparent` on headlines. Use solid primary text (`text-slate-900`) paired with solid `text-blue-600` emphasis.
2. **Raster Icon System — no emoji, no icon libraries**: Never use emoji or third-party SVG icon libraries (Lucide, Heroicons, etc.).
   - Marketing feature icons: `<Icon3D name="group/name" />` / `<IconTile />` — BridgeOne's original semi-3D raster family (`public/assets/icons/<group>/*.webp`).
   - UI & dashboard glyphs: named exports from `@/components/ui/glyphs` (CSS-mask raster sprite, inherits `currentColor`).
   - New icons are drawn in `scripts/icons/*.mjs` and rendered with `node scripts/icons/build-icons.mjs`. SVG remains allowed only for charts and connection paths.
3. **Touch & Hit Target Minimums**:
   - Desktop interactive controls & close (`X`) buttons: minimum `24x24px` (standardized to `32x32px` / `w-8 h-8` or `36x36px` / `w-9 h-9`).
   - Mobile primary touch controls: minimum `44x44px` (`min-h-[44px]`).
4. **Explicit Async Loading States**: Every form submit button or asynchronous trigger must lock `disabled={isSubmitting}` and render the `<Spinner />` indicator (`components/ui/primitives`).
5. **Browser Zoom Freedom**: Never set `user-scalable=no` or `maximum-scale=1`. Viewport configuration must allow `maximumScale: 5`.


---

## 7. Motion Tokens (`src/lib/motion-tokens.ts` ↔ CSS custom properties)

| Animation | Duration | Token |
| :--- | :--- | :--- |
| Button interaction | 150–200ms | `--dur-micro` 180ms |
| Hover transition | 200–300ms | `--dur-hover` 260ms |
| Card reveal | 400–600ms | `--dur-reveal` 560ms |
| Text reveal | 500–800ms | `--dur-text` 700ms |
| Dashboard transition | 500–900ms | `--dur-dashboard` 720ms |
| Hero animation | 800–1200ms | `--dur-hero` 1000ms |
| Stagger | 60–100ms | `--stagger` 80ms |

Easing: `cubic-bezier(0.22, 1, 0.36, 1)` (CSS) / `power3.out`, `power2.out` (GSAP).
Engines: Lenis (smooth scroll, fine pointers only) → GSAP ScrollTrigger (scrubbed scenes: hero stages,
problem convergence, CRM journey) → CSS scroll-driven animations (`data-reveal`, `data-reveal-mask`,
`data-reveal="left|right|up|card|clip"`) → CSS keyframes for entrances. One engine per element.
Mobile: native touch scroll, no pinned scenes, no 3D perspective, compact auto-playing showcases.

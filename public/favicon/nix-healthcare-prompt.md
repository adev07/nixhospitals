# Build: Nix Healthcare — "Heal in India" Medical Tourism Platform

Build a production-grade medical tourism website for **Nix Healthcare** — a platform connecting international patients to India's top JCI-accredited hospitals. The site should feel like a calmer, more modern, more editorial cousin of `apollohospitals.com` — same clinical trust signals, none of the visual clutter.

You will be given a Next.js (App Router) + Tailwind CSS project that's already scaffolded. Use it. Do not start from scratch.

---

## 1. Tech & Stack (non-negotiable)

- **Next.js (App Router)** — use the existing scaffold
- **Tailwind CSS** for all styling — no inline styles, no CSS-in-JS
- **shadcn/ui** for primitives (Button, Card, Tabs, Dialog, Input, Select, Accordion, Badge, Avatar). Install only what you actually use.
- **lucide-react** for **every** icon. No emoji icons, no inline SVG icons, no `react-icons`. If the source data has emojis (🏆, ❤️, 🩺 etc.), **replace them with the closest lucide equivalent** (e.g., `Trophy`, `Heart`, `Stethoscope`).
- TypeScript preferred. JS is fine if the existing template is JS.
- **No backend.** All data is static and lives in `/lib/data/*.ts` (or `.js`). Import from there.
- No browser storage (no `localStorage`/`sessionStorage`). React state only.

---

## 2. Brand & Design System

### Logo & identity
The logo is **"Nix Healthcare"** with tagline **"Heal in India"**. The mark is a four-petal flower/lotus in a bright medical blue. Use the lotus mark concept as a subtle motif where appropriate — never as decoration spam.

### Color palette (Tailwind tokens — add to `tailwind.config`)

```js
colors: {
  brand: {
    50:  '#EFF6FF',
    100: '#DBEAFE',
    200: '#BFDBFE',
    500: '#2196F3',  // primary blue (from logo)
    600: '#1E88E5',  // primary action
    700: '#1976D2',  // hover / pressed
    900: '#0D47A1',  // deep accent
  },
  ink: {
    900: '#0A0A0A',  // headings
    700: '#1F2937',  // body
    500: '#6B7280',  // muted
    400: '#9CA3AF',  // faint
  },
  surface: {
    DEFAULT: '#FFFFFF',
    muted:   '#F9FAFB',  // section backgrounds
    border:  '#E5E7EB',
  },
  accent: {
    teal:   '#0D9488',   // ayurveda / wellness sections
    amber:  '#F59E0B',   // ratings, "save XX%" badges
    success:'#10B981',
    danger: '#EF4444',
  },
}
```

**Rules:**
- White or `surface.muted` are the default backgrounds. Never dark/black hero backgrounds.
- Brand blue is for CTAs, links, accents — not large fills. Big blue blocks look cheap; tight blue accents look premium.
- Use `accent.teal` *only* on Ayurveda/wellness blocks to differentiate them.
- `accent.amber` for ★ ratings and savings badges ("Save 80%").

### Typography
- **Headings:** Use `Instrument Serif` or `Fraunces` (next/font/google) — gives editorial feel, distances us from generic SaaS.
- **Body & UI:** `Inter` (next/font/google).
- Scale: H1 56–64px (desktop), H2 36–42px, H3 22–24px, body 15–16px, small 13px.
- Tight line-heights on headings (1.05–1.15), comfortable on body (1.6).
- Use `tracking-tight` on headings.

### Spacing & layout
- Container: `max-w-[1200px] mx-auto px-6 lg:px-8`.
- Section padding: `py-20 lg:py-28`.
- Generous whitespace. If it feels too empty, you're close.
- Border radius: `rounded-xl` on cards, `rounded-lg` on inputs/buttons. No `rounded-full` except on avatars and pills.
- Borders over shadows: `border border-surface-border` instead of heavy `shadow-lg`. Subtle `shadow-sm` is OK on hover.

### Visual principles (read this twice)
- **Editorial, not corporate.** Think Linear, Stripe, Vercel — applied to healthcare. Quiet confidence.
- **Information dense without feeling cluttered.** Apollo's site has the right info; we display it with more taste.
- **No gradients on hero or large surfaces.** A subtle blue-tinted gradient mesh on the hero background only is fine.
- **No stock-photo carousels of smiling doctors.** Use abstract medical illustrations, subtle patterns, or well-cropped imagery. If you don't have great imagery, use typography + whitespace instead.
- **No 3D buttons, no excessive bevels, no glassmorphism.** Flat, sharp, refined.
- **Eyebrow + Title + Sub** pattern for every section (small uppercase tracking-wide eyebrow in brand-600, then serif title, then ink-500 sub). This is the section rhythm.

---

## 3. Pages to Build

You're getting five reference files with the **exact static data** for each page. **Use the data from these files verbatim** — names, prices, copy, structure. Do not invent new data. Re-style and re-layout freely; do not re-write the content.

| Route | Data source | Purpose |
|---|---|---|
| `/` | `IndiaCure_Multilingual.jsx` (the `SOURCE` object) | Homepage with hero, treatments grid, hospitals, doctors, Ayurveda, teleconsult booking, journey steps, testimonials, FAQ, footer |
| `/hospitals` | `HospitalListing.jsx` (the `HOSPITALS` array + filters) | Filterable hospital directory |
| `/doctors/[slug]` | `DoctorProfile.jsx` (the `DOCTOR` object + `TABS`) | Full doctor profile with tabs |
| `/treatments/[slug]` | `TreatmentPage.jsx` (the `TREATMENT` object + `DOCTORS`) | Treatment detail page |
| `/admin` | `BackOffice.jsx` (`STATS`, `LEADS`, `APPOINTMENTS`, `HOSPITALS`, `DOCTORS`, `TREATMENTS`, `REVIEWS_DATA`) | Internal admin dashboard with sidebar |

**Drop the multilingual translation logic from the source homepage file.** English only. Keep it simple.

---

## 4. Global Layout

### Top bar (thin, above main nav)
- Left: phone + email from `SOURCE.topbar_phone` / `SOURCE.topbar_email` (with lucide `Phone` + `Mail` icons)
- Right: "24/7 Support Available" (lucide `Clock` icon)
- Background: `bg-ink-900` text `text-white/80`, padding `py-2`, text-xs
- Hidden on mobile

### Main navigation (sticky)
- Background: `bg-white/80 backdrop-blur-md` with `border-b border-surface-border`
- Left: Nix Healthcare logo (use the image file the user provides; if not available, use lucide `Flower2` in brand-600 next to the wordmark in serif font)
- Center: nav links from `SOURCE.nav_links` (`Treatments`, `Hospitals`, `Doctors`, `Ayurveda`, `Teleconsult`, `About`)
- Right: "Free Consultation" CTA button (brand-600 bg, white text, `rounded-lg`)
- Mobile: hamburger → Sheet (shadcn) with full-screen nav

### Footer
- Three-column link grid from `SOURCE.footer_cols`
- Newsletter input (visual only)
- Bottom row: copy line + trust badges (JCI, NABH, ISO) — render badges as outlined pills, not images
- Background: `bg-ink-900` text-white. This is the *only* dark surface on the site.

---

## 5. Page-Specific Guidance

### Homepage (`/`)

**Hero**
- Two-column on desktop (60/40). Left: badge → H1 (two lines, `SOURCE.hero_h1_1` + `SOURCE.hero_h1_2`, second line in brand-600) → sub → search bar with lucide `Search` → chips → trust row.
- Right: a clean stat card cluster (the 4 items from `SOURCE.stats`) — *not* a doctor photo. Use a subtle blue gradient background only on the right column.
- Below hero: thin trust bar with the 6 items from `SOURCE.trust_items`, each with a lucide check icon (`ShieldCheck`, `BadgeCheck`, `Plane`, `UserRound`, `Languages`, `Banknote`).

**Treatments grid**
- 3 columns desktop, 2 tablet, 1 mobile. Each card has: lucide icon in brand-50 circle (`HeartPulse` for cardiac, `Bone` for ortho, `Brain` for neuro, `Microscope` for oncology, `Leaf` for ayurveda, `Eye` for ophthal, `Smile` for dental, `Baby` for fertility, `Scissors` for hair/cosmetic, `Activity` for transplant, `Cpu` for robotic) → name → desc → footer row with cost + savings pill + "Explore →" link.
- "Most Sought" / "Top Pick" / "Exclusive" tags shown as small amber pills top-right of card.

**Hospitals**
- 3-up grid. Each card: small abbreviation block (use `abbr` field, brand-50 bg, brand-700 text) + name + city + rating row (lucide `Star`) + accreditation pills + 2x2 stat grid + "View →" link.
- Featured hospitals get a thin brand-600 border.

**Doctors**
- Horizontal scroll on mobile, 4-up grid desktop. Avatar (initials in brand-50), name, designation, hospital, rating, experience, "Book" button.

**Ayurveda block** — `accent.teal` color treatment, different from rest of site. Leaf icon, warm earthy bg (`bg-accent-teal/5`). 4-up grid of programmes.

**Teleconsult** — Split layout. Left: feature list with lucide icons. Right: booking form card (use the fields/placeholders from `SOURCE.booking_*`).

**Journey steps** — Horizontal timeline desktop, vertical mobile. 5 steps. Each: number in brand-600 circle → title → description.

**Testimonials** — 2x2 grid of cards. Initials avatar + name + country flag + treatment + quote. Use lucide `Quote` icon top-left of each card in faint color.

**FAQ** — shadcn Accordion. Single column, max-width 800px, centered.

**Final CTA** — Centered, big serif headline, sub, two buttons (primary brand + outlined).

### Hospital Listing (`/hospitals`)

- Sticky filter sidebar on desktop (left, 280px), drawer on mobile.
- Filters: city, specialty, accreditation, rating, featured-only toggle.
- Main: search input → sort dropdown → result count → grid of hospital cards.
- Cards similar to homepage but more dense — include all stats inline.
- Use the **exact filter logic and state from the source `HospitalListing.jsx`**, just re-styled.

### Doctor Profile (`/doctors/[slug]`)

- Hero: large avatar (initials in brand-50, 120px) + name + title + designation + hospital + city + key stats row (experience, surgeries, rating, response time) + "Book Appointment" CTA.
- Sticky tab bar below hero using shadcn Tabs — render the 6 `TABS` array.
- Tab content sections:
  - **Overview**: about paragraphs + highlights (3-col grid with lucide icons replacing emojis) + awards list + conditions treated (chip cloud)
  - **Experience & Education**: timeline for `experience`, card grid for `education` (use brand-50 / accent backgrounds), memberships list
  - **Treatments**: table-style list with name, cost, success rate (use a thin brand-600 progress bar), volume, "Popular" amber badge
  - **Reviews**: review cards with initials avatar, country, rating, date, treatment, body, helpful count
  - **Publications**: simple list with title, journal italicized, year right-aligned
  - **Book Appointment**: form (treatment select, date picker, consultation type radio, contact fields)
- Sidebar (right rail desktop): similar specialists card with the 3 items from `DOCTOR.similar`.

### Treatment Page (`/treatments/[slug]`)

- Hero: category eyebrow → treatment name → tagline → key facts row (6 items, lucide icons replacing emojis: `Clock`, `Hospital`, `CheckCircle`, `Syringe`, `RefreshCcw`, `Droplet`).
- Tab navigation: Overview, Procedure, Cost, Risks, FAQs, Doctors.
- Cost comparison: Render as a table. India row gets a brand-50 background + brand-600 left border + "Baseline" pill. Other rows show their multiplier ("22× more") in amber.
- Procedure steps: 8 cards in 2-col grid, each with number + lucide icon + title + duration pill + description.
- Included / Not Included: 2 columns with lucide `Check` (success) and `X` (faint) icons.
- Risks: List with color-coded level pill (low=success, medium=amber, very-low=brand).
- FAQs: shadcn Accordion.
- Doctors section: 3-up grid from the `DOCTORS` array at the bottom of the file.

### Admin Dashboard (`/admin`)

This one's different — internal product, not marketing site.

- **Layout**: Sidebar left (fixed, 240px), main content right. Background `surface.muted`.
- **Sidebar**: dark (`bg-ink-900`), Nix logo at top, nav items with lucide icons (`LayoutDashboard`, `Users`, `Calendar`, `Hospital`, `UserRound`, `Stethoscope`, `Star`, `Settings`), active state with brand-600 left border + lighter bg.
- **Top bar**: search input + notification bell + user avatar.
- **Dashboard view**:
  - 4 stat cards across the top using `STATS` (Leads, Appointments, Revenue, Conversion). Each: icon top-right in brand-50 circle, big number, label, growth indicator with lucide `TrendingUp`/`TrendingDown`.
  - Below: 2-col split. Left (2/3): recent leads table with status pills (use the `LEAD_STATUS` config — re-color with our palette: new=brand, contacted=amber, converted=success, closed=ink-500). Right (1/3): upcoming appointments list.
- **Tab navigation** for Leads / Appointments / Hospitals / Doctors / Treatments / Reviews (shadcn Tabs) — each renders the corresponding array as a clean data table.
- Tables: shadcn-style. Border-bottom rows only. No zebra stripes. Hover row gets `bg-surface-muted`.
- Status pills throughout: small, `rounded-full`, `px-2.5 py-0.5`, `text-xs font-medium`, colored bg + text per status.

---

## 6. Component Standards

- **Buttons**: shadcn `Button`. Primary = `bg-brand-600 hover:bg-brand-700 text-white`. Secondary = `border border-surface-border bg-white hover:bg-surface-muted`. Ghost = transparent. All `rounded-lg`. Include lucide icon + text where appropriate, with `ml-1.5` gap and `h-4 w-4` icon size.
- **Cards**: `bg-white border border-surface-border rounded-xl p-6` (or `p-8` for hero cards). Hover: `transition-colors hover:border-brand-200`.
- **Inputs**: shadcn `Input`. `border-surface-border focus:border-brand-500 focus:ring-1 focus:ring-brand-500`.
- **Pills/Badges**: `inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium`. Color combos: `bg-brand-50 text-brand-700`, `bg-amber-50 text-amber-700`, etc.
- **Stars**: lucide `Star` with `fill-amber-400 text-amber-400`. Half-stars: use `StarHalf`.
- **Avatars**: shadcn `Avatar`. Fallback shows initials on `bg-brand-50 text-brand-700 font-semibold`.

---

## 7. Quality Bar (the difference between fine and great)

- **Mobile-first.** Every page must look intentional at 375px width, not just "responsive."
- **Loading states & empty states** for the admin tables (even with mock data — show what they'd look like).
- **Hover states everywhere.** Buttons, cards, links, table rows. Subtle.
- **Focus states visible.** Use `focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2` for accessibility.
- **No `console.log`, no commented-out code, no `TODO`s in shipped output.**
- **Animations**: Use `transition-colors duration-200` for state changes. No spinning, bouncing, or attention-seeking motion. One subtle fade-in on hero is enough.
- **File structure**:
  ```
  /app
    /(marketing)/page.tsx           ← homepage
    /(marketing)/hospitals/page.tsx
    /(marketing)/doctors/[slug]/page.tsx
    /(marketing)/treatments/[slug]/page.tsx
    /admin/page.tsx
    /admin/layout.tsx
  /components
    /marketing/*    (Hero, TreatmentsGrid, HospitalCard, etc.)
    /admin/*        (Sidebar, StatCard, LeadsTable, etc.)
    /ui/*           (shadcn primitives)
  /lib
    /data/home.ts
    /data/hospitals.ts
    /data/doctors.ts
    /data/treatments.ts
    /data/admin.ts
  ```
- Split the homepage into 8–10 section components. Don't write a 2000-line page file.

---

## 8. What I Don't Want

- ❌ Bright blue full-width banners
- ❌ Stock-photo doctor portraits on hero
- ❌ Generic SaaS gradients (purple-to-pink, etc.)
- ❌ Excessive shadows / 3D effects
- ❌ More than 3 font weights in use
- ❌ More than 3 brand-blue shades visible on one screen
- ❌ Emoji as icons — replace every emoji in source data with lucide
- ❌ Inline styles, `style={{...}}` props (Tailwind classes only)
- ❌ Translation logic from the source homepage file (English only)
- ❌ New copy or data — use exactly what's in the reference files

---

## 9. Deliverable

A working Next.js app I can `pnpm dev` and click through:
- Homepage that doesn't feel like every other AI-generated landing page
- Hospital directory with working filters
- One fully built doctor profile (use Dr. K. M. Cherian's data)
- One fully built treatment page (use the CABG data)
- Admin dashboard that looks like a real internal tool, not a demo

Build it like you'd ship it. Quiet, confident, dense with information, respectful of the user's attention.

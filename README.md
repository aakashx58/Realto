# Realto

An editorial real estate landing page built with **Next.js 15 (App Router)**, **React 19**, **Tailwind CSS v4**, and **Motion**.

<img width="2608" height="1496" alt="Macbook-Air-localhost (9)" src="https://github.com/user-attachments/assets/7cd78f09-ba2b-47f3-91f8-1f2d43e5ed53" />

## Features

- **Hero & Live Property Search** — Full-bleed Mediterranean limestone villa header with a floating filter bar for category (`Buy` / `Rent`), region, property type, and budget.
- **Seamless Faded Blur Navigation** — Sticky 3-zone header featuring a progressive masked backdrop blur that blends smoothly into scrolling content, plus a responsive mobile menu.
- **Popular Regions & Interactive Map** — Filterable regional circles (`Florida`, `New York City`, `San Francisco`, `California`) paired with property cards and an interactive stylized map with clickable pins and zoom/recenter controls.
- **Mobile App Showcase** — Smartphone mockup framed by a gallery mosaic with interactive `All` / `Buy` / `Rent` tabs and an SMS download dialog.
- **Testimonials Carousel & Regional Advisors** — Animated client story slider and advisor cards linked to a multi-tab inquiry and seller valuation modal.
- **Validated Forms & Refined UI** — Custom minimal WebKit/Firefox scrollbar, newsletter subscription validation, property tour scheduling modal, and policy dialogs.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + TypeScript
- **Styling:** Tailwind CSS v4 (`Plus Jakarta Sans` & `DM Sans`)
- **Animations:** `motion` (`motion/react`)
- **Icons:** `lucide-react`

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server on port 3000:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Next.js development server |
| `npm run build` | Build the production application |
| `npm run start` | Run the production server |
| `npm run lint` | Run ESLint across the repository |

## Project Structure

```text
app/
  globals.css          # Theme tokens, progressive blur, custom scrollbar, wordmark mask
  layout.tsx           # Root layout, Google Fonts, SEO metadata
  page.tsx             # Landing page entry point
components/
  RealtoHeader.tsx     # Sticky navigation with faded blur backdrop
  HeroSearchSection.tsx # Hero, filter bar, About Realto, and Services
  RegionsAndMapSection.tsx # Region selector, listings, and interactive map
  AppAndTestimonialsSection.tsx # Mobile app preview, testimonials, and advisors
  CtaAndFooter.tsx     # Villa CTA band, newsletter footer, masked REALTO wordmark
  RealtoModals.tsx     # Property tour, contact/valuation, app link, and legal modals
  RealtoLanding.tsx    # Client orchestrator connecting filters and modals
lib/
  data.ts              # Typed listings, regions, services, testimonials, and advisors
public/images/         # Local architectural photography assets
.vscode/launch.json    # VS Code debugging configurations
```

## Debugging with VS Code

Open the Run and Debug panel (`Ctrl+Shift+D` / `Cmd+Shift+D`) and select:

- **Next.js: debug server-side** — Launches `npm run dev` with Node debugging attached.
- **Next.js: debug client-side** — Launches Chrome against `http://localhost:3000`.
- **Next.js: debug full stack** — Runs both server and Chrome debugging together.

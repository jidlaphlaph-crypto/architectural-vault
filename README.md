# ARCHVAULT — Global Sold Architecture & Virtual Walkthroughs

Curated by **Jidlaph**. A full-stack, live-ready architectural archive and interactive panoramic room-to-room walkthrough platform built with React, Vite, Tailwind CSS v4, Framer Motion, Lucide React, and Vercel Serverless Functions.

## Key Features

- **Dark Architectural & Light Editorial Themes:** Driven by CSS custom properties (`data-theme` persisted in `localStorage` under `archvault_theme`) switching between Deep Charcoal + Warm Sand (`#1E1E1C` / `#D8CBB3`) and Warm Cream + Ink Black / Navy (`#F3EEE3` / `#111111` / `#0F183D`).
- **6 Flagship Sold Estates with Spatial Room Graphs:** Nashville, Nairobi, Kyoto, Cape Town, Zurich, and Austin — each with 4–5 connected rooms, `neighbors` navigation hotspots, `materialPins`, and geometric SVG floor plans.
- **Interactive "Step Inside" Walkthrough Engine:** Panoramic drag-to-pan (`w-[130%]`) + zoom (`1x` to `1.5x`), automatic adjacent room image preloading, clickable navigation hotspots, toggleable material pins, interactive SVG mini floor plan, architectural spec drawer, and live **Admin Hotspot Editor (`Edit Pins`)** saving directly to `localStorage`.
- **Compare Sold Metrics Drawer:** Pin 2–3 properties side by side to compare Sold Price, Price/sq ft, Est. 20% Down, Architectural Style, Region, and Primary Material.
- **Live Extraction & Auto-Discovery (`/api/*`):**
  - `/api/extract-url`: 6-second `AbortController`-guarded HTML/JSON-LD/OpenGraph/image extractor with a client-side fallback for local Vite dev.
  - `/api/auto-discover`: Lightweight RSS/XML parser pulling residential architecture projects from ArchDaily / Dezeen (scheduled daily via `vercel.json` Cron).
- **Backup & Restore:** Export curated properties/pins to JSON or reset to demo defaults anytime.

## Local Development

```bash
npm install
npm run dev
```

For production build verification:

```bash
npm run build
npm run preview
```

## Vercel Deployment

Deploy directly to Vercel. The `/api/extract-url` and `/api/auto-discover` serverless functions and the daily Cron job in `vercel.json` are configured automatically.

## Optional Supabase Persistence

To connect optional Supabase persistence later, add these environment variables in `.env.local` or Vercel Project Settings:

```env
VITE_SUPABASE_URL=https://your-project.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

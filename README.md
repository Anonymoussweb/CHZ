# CHZ Crypto Exchange (Mobile Web App)

A mobile-first crypto exchange front-end built with **React + TypeScript + Vite + Tailwind CSS**.
The UI is constrained to a phone-sized column (centered on desktop) with a fixed header and a
bottom tab bar — Home, Quotes, Trade, My Assets.

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL. For the best preview, use your browser's device toolbar (mobile view).

### Available scripts

| Script            | Description                          |
| ----------------- | ------------------------------------ |
| `npm run dev`     | Start the Vite dev server            |
| `npm run build`   | Type-check and build for production  |
| `npm run preview` | Preview the production build locally |

## Project structure

```
src/
├─ assets/images/         # Static image assets (hero, bull, ...)
├─ components/
│  ├─ common/             # Reusable, presentational components (ComingSoon)
│  └─ layout/             # App shell: MobileLayout, Header, BottomNav
├─ config/
│  └─ navigation.tsx      # Bottom-nav tabs (single source of truth)
├─ features/              # One folder per screen/feature
│  ├─ home/
│  │  ├─ components/       # Home-only sections (Hero, Notice, Stats, ...)
│  │  ├─ data.ts          # Static content for Home (swap for an API later)
│  │  └─ HomePage.tsx
│  ├─ quotes/
│  ├─ trade/
│  └─ assets/
├─ styles/
│  └─ index.css           # Tailwind layers + global base styles
├─ App.tsx                # Routes
└─ main.tsx               # Entry point
```

## Conventions

- **Feature-first folders**: each tab lives under `features/<name>/`, owning its page,
  sub-components, and data. Shared pieces live in `components/`.
- **Add a tab**: create the page under `features/`, register the route in `App.tsx`,
  and add an entry to `config/navigation.tsx`.
- **Theme**: brand colors (`gold`, `ink`) and tokens live in `tailwind.config.js`.

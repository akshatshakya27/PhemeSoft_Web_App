# PhemeSoft Web App

Marketing site for PhemeSoft built with Vite + React + TypeScript, Tailwind CSS, and shadcn/ui components.

## Tech Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3, tailwindcss-animate
- shadcn/ui (Radix primitives)
- React Router DOM 6
- SWC React plugin for fast dev builds

## Getting Started

```sh
git clone https://github.com/ArtistPrince/PhemeSoft.git
cd PhemeSoft
npm install
npm run dev    # runs on port 8080 (will pick 8081 if 8080 is busy)
```

## Building & Previewing

```sh
npm run build   # production build
npm run preview # preview the production build locally
```

## Project Structure

- `src/main.tsx` – app entry
- `src/App.tsx` – layout and router mounts
- `src/pages/` – route-level pages
- `src/components/` – shared UI (Header, Footer, NavLink, etc.)
- `src/components/sections/` – homepage sections (Hero, Services, Industries, etc.)
- `src/components/ui/` – shadcn/ui primitives
- `src/hooks/` – custom hooks (mobile menu, toast)
- `src/lib/utils.ts` – utility helpers
- `public/` – static assets (including `logo.svg`)

## Styling & Fonts

- Tailwind is configured in `tailwind.config.ts`.
- Google Fonts: Playfair Display (headings) and Inter (body) are imported in `src/index.css`.

## Notes

- Node.js 18+ recommended.
- `node_modules` is ignored via `.gitignore`; install deps locally before running scripts.

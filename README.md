# SAKRIC CONSTRUCTION — Web Architecture Foundation

> **Brand Identity:** SAKRIC CONSTRUCTION (Temporary)  
> **Experience Marker:** Since 2013 *(Demo content, subject to client verification)*

## Tech Stack
- **Core:** React 19, TypeScript (strict), Vite 6
- **Routing:** React Router v7 (lazy-loaded routes)
- **Styling:** Tailwind CSS v4 + light-mode architectural tokens (`src/styles/tokens.css`)
- **Motion:** Lenis smooth scroll + GSAP + ScrollTrigger (`prefers-reduced-motion` aware)
- **3D Engine:** Three.js + React Three Fiber + Drei (`ConstructionCanvas`, `HouseStructureDemo`, `GlbModelLoader`)
- **Backend & Hosting:** Supabase (`@supabase/supabase-js`) & Vercel (`vercel.json`)

## Asset Directories
- `public/assets/models/` — `.glb` / `.gltf` 3D residential models
- `public/assets/videos/` — Real construction site footage (`.mp4` / `.webm`) & posters
- `public/assets/images/` — Verified project & architectural photography
- `public/assets/fonts/` — Self-hosted `.woff2` font files

## Local Development
```bash
npm install
npm run dev
```

## Verification Checks
```bash
npm run typecheck
npm run lint
npm run build
```

## Environment Variables
Copy `.env.example` to `.env` and populate:
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_ANON_KEY`

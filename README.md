# SapphireIQ Movie Explorer

Responsive movie discovery application built with React, Vite, React Router, Tailwind CSS, and TMDB.

## Run locally
```bash
npm install
cp .env.example .env
# Add your TMDB API key to VITE_TMDB_API_KEY
npm run dev
```
PowerShell: `Copy-Item .env.example .env`.

## Modules
1. **Setup, API key & movie rows** — Vite, TMDB utilities, env key, reusable cards, Trending and Popular.
2. **Search with debounce** — controlled search, custom `useDebounce`, loading/error/empty states.
3. **Routing & movie details** — React Router, `/movie/:id`, overview, cast and YouTube trailer.
4. **Favourites, infinite scroll & polish** — Context API, localStorage, IntersectionObserver, responsive layout.

## Routes
- `/` — Trending and Popular
- `/discover` — Infinite-scroll catalogue
- `/search` — Debounced search
- `/movie/:id` — Movie detail
- `/favorites` — Saved favourites

The app reads `VITE_TMDB_API_KEY` from `.env`. Never commit your actual key; `.env` is ignored by Git. Movie metadata and images are from TMDB. This independent project is not endorsed or certified by TMDB.

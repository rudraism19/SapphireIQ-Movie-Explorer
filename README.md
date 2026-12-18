# SapphireIQ Movie Explorer

**Student:** Rudra Bhullar  
**Domain:** Frontend  
**Project type:** Movie discovery application

## Overview

A responsive movie discovery application built with React, Vite, React Router, Tailwind CSS and The Movie Database (TMDB) API. Users can browse trending/popular titles, search the catalogue, open movie details and save favourites.

## Tech stack

- React 18
- Vite 6
- React Router
- Tailwind CSS 4 with Vite plugin
- Lucide React
- TMDB REST API
- Context API and localStorage

## Features implemented

- Trending and popular movie discovery
- Debounced title search with loading, error and empty states
- Movie detail route with synopsis, cast, genres, rating, runtime and YouTube trailer when available
- Favourites saved in localStorage
- Discover catalogue with IntersectionObserver-based infinite scrolling
- Responsive movie cards and page layouts
- Not-found route

## Routes

| Route | Purpose |
|---|---|
| `/` | Trending and popular movies |
| `/discover` | Discover catalogue with infinite scrolling |
| `/search` | Debounced movie search |
| `/movie/:id` | Movie details |
| `/favorites` | Saved favourites |

## Project structure

```text
.
├── .env.example
├── .github/workflows/ci.yml
├── .gitignore
├── index.html
├── package.json
├── README.md
├── public/
└── src/
    ├── components/
    ├── context/
    ├── hooks/
    ├── pages/
    ├── services/
    ├── App.jsx
    ├── main.jsx
    └── styles.css
```

## Getting started

Prerequisites: Node.js 20.19+ or 22.12+, and npm.

```bash
git clone https://github.com/rudraism19/SapphireIQ-Movie-Explorer.git
cd SapphireIQ-Movie-Explorer
npm install
cp .env.example .env
```

PowerShell:

```powershell
Copy-Item .env.example .env
```

Create a TMDB account and obtain an API key from https://www.themoviedb.org/settings/api. Set the key in `.env`:

```env
VITE_TMDB_API_KEY=your_tmdb_api_key
```

Start the development server:

```bash
npm run dev
```

## Build, lint and preview

```bash
npm run lint
npm run build
npm run preview
```

## Module breakdown

1. **Setup, API key and movie rows:** Vite setup, TMDB service utilities, environment configuration, reusable movie cards and Trending/Popular sections.
2. **Search with debounce:** controlled search, custom `useDebounce` hook and loading/error/empty states.
3. **Routing and movie details:** React Router, movie detail route, overview, cast and YouTube trailer embed.
4. **Favourites, infinite scroll and polish:** Context API, localStorage persistence, IntersectionObserver and responsive styling.

## Environment variables

| Variable | Purpose |
|---|---|
| `VITE_TMDB_API_KEY` | TMDB API key used by the frontend service |

Never commit the real `.env` file. Vite exposes `VITE_*` variables in the client bundle; restrict the key where supported and consider a backend proxy for production.

## API reference

| Method | TMDB endpoint | Purpose |
|---|---|---|
| GET | `/trending/movie/week` | Trending movies |
| GET | `/movie/popular` | Popular movies |
| GET | `/search/movie` | Search movies |
| GET | `/movie/{id}?append_to_response=videos,credits` | Movie details, videos and credits |
| GET | `/discover/movie` | Discover catalogue |

Requests are made through the shared `tmdb()` service utility.

## Tests and quality checks

No automated unit or browser test suite is currently included. The repository contains a GitHub Actions build workflow. Run lint and build locally, and manually test all routes, invalid movie IDs, API errors, empty search results, retry behavior, favourite persistence and infinite-scroll loading. Check 375px, 768px and desktop widths.

## Deployment

Deploy the Vite application to Vercel or Netlify. Configure `VITE_TMDB_API_KEY` in the hosting dashboard and use `npm run build` with `dist` as the output directory. Configure SPA rewrites so direct visits and refreshes on `/movie/:id`, `/discover`, `/search` and `/favorites` resolve to `index.html`.

**Live URL:** Not verified. Add the tested deployment URL before submission.

## Screenshots

Screenshots are not currently stored in this repository. Capture genuine desktop, tablet and mobile screenshots and add them to a `screenshots/` folder before final submission.

## Known limitations

- Movie data and images depend on TMDB API availability and a valid API key.
- Favourites are stored in the current browser's localStorage and are not synced between devices or users.
- There is no user authentication or backend database.
- No automated test suite is included.
- Deployment and direct-route refresh behavior must be verified on the chosen host.

## Attribution

Movie metadata and images are provided by TMDB. This independent student project is not endorsed or certified by TMDB.

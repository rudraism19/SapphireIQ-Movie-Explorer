# SapphireIQ Movie Explorer

A responsive movie discovery app built with React, React Router, Tailwind CSS, and the TMDB API.

## Setup
1. Create a free TMDB API key at https://www.themoviedb.org/settings/api.
2. Copy `.env.example` to `.env` and add your key.
3. Run:

```bash
npm install
npm run dev
```

## Features
- Trending and popular movie rows
- Debounced movie search
- Movie detail routes with overview, cast, and trailer
- Favourites saved in localStorage
- Infinite scroll for movie discovery
- Loading, empty, and error states

Do not commit your real API key. See `.env.example`.

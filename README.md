# DigitalMandi

A lightweight React + Vite dashboard for the DigitalMandi concept.

## Current status

This is currently a polished frontend dashboard / demo shell that visualizes:
- agent progress
- execution phases
- society pipeline
- basket strategy

It is suitable for internal demos and preview deployment.
It is not yet a full production operations app.

## Scripts

- `npm run dev` — start local dev server
- `npm run build` — create production build
- `npm run lint` — run ESLint
- `npm run preview` — preview production build locally

## Docker deployment

Build and run with Docker Compose:

```bash
docker compose up -d --build
```

This exposes the container on:
- `http://localhost:4321`

For nginx path-based routing, proxy `/digitalmandi/` to the container and keep the app built with Vite base `/digitalmandi/`.

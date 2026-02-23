# My PWA

Frontend PWA dengan Next.js 16, shadcn/ui, Axios, dan TanStack Query.

## Setup

```bash
cp .env.example .env.local
# Edit .env.local (NEXT_PUBLIC_API_URL, NEXT_PUBLIC_APP_URL)
npm install
npm run dev
```

## Struktur

Lihat [STRUCTURE.md](./STRUCTURE.md) untuk penjelasan folder dan saran penggunaan.

## Tech stack

- **Next.js 16** (App Router)
- **shadcn/ui** (komponen UI)
- **TanStack Query** (data fetching/cache)
- **Axios** (HTTP client)
- **Tailwind CSS 4**

## PWA

- Manifest (`/manifest.webmanifest`), favicon & apple icon (generated), service worker (`/sw.js`) untuk push.
- Landing (/) memakai TanStack Query demo (health check). Dashboard di `/dashboard`.
- Lihat [STRUCTURE.md](./STRUCTURE.md) untuk detail struktur dan PWA.

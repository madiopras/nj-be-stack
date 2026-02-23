# Struktur Folder Proyek

Struktur ini disesuaikan untuk **frontend PWA** dengan Next.js 16, shadcn/ui, Axios, dan TanStack Query.

```
myfe/
├── app/
│   ├── (marketing)/           # Route group: halaman publik (URL tidak berubah)
│   │   ├── layout.tsx
│   │   └── page.tsx           # Landing (/) + demo TanStack Query
│   ├── (dashboard)/           # Route group: area dashboard
│   │   ├── layout.tsx
│   │   └── dashboard/
│   │       └── page.tsx       # /dashboard
│   ├── api/
│   │   └── health/
│   ├── apple-icon.tsx         # Apple touch icon (generated)
│   ├── icon.tsx               # Favicon (generated)
│   ├── manifest.ts            # PWA manifest (disajikan di /manifest.webmanifest)
│   ├── globals.css
│   └── layout.tsx
├── components/
│   ├── register-sw.tsx        # Pendaftaran service worker
│   └── ui/                    # shadcn/ui (npx shadcn@latest add <component>)
├── config/
│   └── site.ts
├── hooks/
│   └── index.ts
├── lib/
│   ├── api/
│   │   ├── client.ts
│   │   └── index.ts
│   ├── axios.ts
│   └── utils.ts
├── providers/
│   └── query-provider.tsx
├── types/
│   ├── index.ts               # Re-export shared + domain types
│   ├── user.ts
│   └── product.ts
├── public/
│   └── sw.js                  # Service worker (push notifications)
├── .env.example
├── components.json
├── next.config.ts             # Headers (security + sw.js)
├── package.json
└── tsconfig.json
```

## Penggunaan

- **API + TanStack Query:** Panggil fungsi dari `@/lib/api` di dalam `useQuery`/`useMutation`. Contoh di `app/(marketing)/page.tsx`.
- **UI:** Tambah komponen shadcn dengan `npx shadcn@latest add button`.
- **Config:** Ubah `config/site.ts` dan `.env.local` untuk nama app dan URL.
- **Types:** Import dari `@/types`; domain types di `types/user.ts`, `types/product.ts`.

## PWA

- **Manifest:** `app/manifest.ts` → disajikan di `/manifest.webmanifest`. Icons 192/512 opsional: tambah `icon-192x192.png` dan `icon-512x512.png` di `public/` lalu uncomment di manifest.
- **Icons:** Favicon & apple touch icon dihasilkan oleh `app/icon.tsx` dan `app/apple-icon.tsx`.
- **Service worker:** `public/sw.js` didaftarkan lewat `components/register-sw.tsx`. Mendukung push notifications; untuk offline caching pertimbangkan [Serwist](https://github.com/serwist/serwist).
- **Security headers:** Diatur di `next.config.ts` (X-Frame-Options, CSP untuk sw, dll).

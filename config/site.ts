/**
 * Konfigurasi situs & PWA.
 * Gunakan untuk metadata, nama app, URL, dll.
 */

export const siteConfig = {
  name: "My PWA",
  description: "Progressive Web App dengan Next.js",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  links: {
    // github: "https://github.com/...",
  },
} as const;

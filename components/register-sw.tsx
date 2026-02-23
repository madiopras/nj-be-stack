"use client";

import { useEffect } from "react";

/**
 * Mendaftarkan service worker untuk PWA (push, install prompt).
 * Dipasang di root layout.
 */
export function RegisterSW() {
  useEffect(() => {
    if (typeof window === "undefined" || !("serviceWorker" in navigator)) return;
    navigator.serviceWorker
      .register("/sw.js", { scope: "/", updateViaCache: "none" })
      .then((reg) => {
        if (process.env.NODE_ENV === "development") {
          console.log("SW registered:", reg.scope);
        }
      })
      .catch((err) => {
        console.warn("SW registration failed:", err);
      });
  }, []);
  return null;
}

"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { useAuth } from "@/providers/auth-provider";
import { InactivityDialog } from "@/components/inactivity-dialog";

const IDLE_MINUTES = 14; // Sebelum access token 15 menit habis, tanya user
const IDLE_MS = IDLE_MINUTES * 60 * 1000;

/**
 * Mendengarkan auth:session-expired (dipicu saat refresh gagal / 401)
 * dan idle timer saat user sudah login; menampilkan dialog Lanjut / Logout.
 */
export function SessionProvider({ children }: { children: ReactNode }) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const openDialog = useCallback(() => {
    setDialogOpen(true);
  }, []);

  useEffect(() => {
    const handler = () => openDialog();
    window.addEventListener("auth:session-expired", handler);
    return () => window.removeEventListener("auth:session-expired", handler);
  }, [openDialog]);

  // Idle timer hanya saat user sudah login
  useEffect(() => {
    if (!isAuthenticated) return;

    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const resetTimer = () => {
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => openDialog(), IDLE_MS);
    };

    const events = ["mousedown", "keydown", "scroll", "touchstart"];
    events.forEach((e) => window.addEventListener(e, resetTimer));
    timeoutId = setTimeout(() => openDialog(), IDLE_MS);

    return () => {
      events.forEach((e) => window.removeEventListener(e, resetTimer));
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [isAuthenticated, openDialog]);

  return (
    <>
      {children}
      <InactivityDialog open={dialogOpen} onOpenChange={setDialogOpen} />
    </>
  );
}

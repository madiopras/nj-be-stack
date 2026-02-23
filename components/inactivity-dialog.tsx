"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";
import { refreshAccessToken } from "@/lib/refresh-token";
import { setAccessToken } from "@/lib/axios";

interface InactivityDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

/**
 * Dialog "Tidak ada aktivitas" dengan 2 aksi: Lanjut (coba perpanjang sesi) atau Logout.
 */
export function InactivityDialog({ open, onOpenChange }: InactivityDialogProps) {
  const { logout } = useAuth();
  const [loading, setLoading] = useState(false);

  const handleLanjut = async () => {
    setLoading(true);
    try {
      const token = await refreshAccessToken();
      setAccessToken(token);
      onOpenChange(false);
      toast.success("Sesi diperpanjang.");
    } catch {
      onOpenChange(false);
      toast.error("Tidak dapat memperpanjang sesi. Silakan login kembali.");
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    onOpenChange(false);
    await logout();
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Sesi tidak aktif</AlertDialogTitle>
          <AlertDialogDescription>
            Tidak ada aktivitas, apakah Anda ingin tetap masuk atau keluar?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button
              variant="outline"
              onClick={handleLanjut}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Memperpanjang…
                </>
              ) : (
                "Lanjut"
              )}
            </Button>
          </AlertDialogCancel>
          <Button
            variant="destructive"
            onClick={handleLogout}
            disabled={loading}
          >
            Logout
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

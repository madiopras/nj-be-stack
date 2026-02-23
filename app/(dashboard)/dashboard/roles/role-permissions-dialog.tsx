"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  getRolePermissions,
  getPermissions,
  assignPermissionToRole,
  revokePermissionFromRole,
} from "@/lib/api";
import type { Role, Permission } from "@/types";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

interface RolePermissionsDialogProps {
  role: Role;
  onClose: () => void;
}

export function RolePermissionsDialog({ role, onClose }: RolePermissionsDialogProps) {
  const queryClient = useQueryClient();
  const [addPermissionId, setAddPermissionId] = useState<string>("");

  const { data: rolePermissions, isLoading } = useQuery({
    queryKey: ["role-permissions", role.id],
    queryFn: () => getRolePermissions(role.id),
  });
  const { data: allPermissions } = useQuery({
    queryKey: ["permissions"],
    queryFn: getPermissions,
  });

  const assignMutation = useMutation({
    mutationFn: (permissionId: number) =>
      assignPermissionToRole(role.id, permissionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["role-permissions", role.id] });
      setAddPermissionId("");
      toast.success("Permission berhasil ditetapkan ke role.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal menetapkan permission.");
    },
  });

  const revokeMutation = useMutation({
    mutationFn: (permissionId: number) =>
      revokePermissionFromRole(role.id, permissionId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["role-permissions", role.id] });
      toast.success("Permission berhasil dicabut dari role.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal mencabut permission.");
    },
  });

  const assignedIds = new Set((rolePermissions ?? []).map((p) => p.id));
  const availablePermissions = (allPermissions ?? []).filter(
    (p) => !assignedIds.has(p.id)
  );

  const handleAssign = () => {
    if (!addPermissionId) return;
    assignMutation.mutate(Number(addPermissionId));
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[580px]">
        <DialogHeader>
          <DialogTitle>Permission untuk role: {role.name}</DialogTitle>
          <DialogDescription>
            Tetapkan atau cabut permission untuk role ini.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex flex-wrap items-end gap-2 rounded-lg border p-3 bg-muted/30">
            <div className="flex-1 min-w-[200px] space-y-2">
              <Label className="text-xs">Permission</Label>
              <Select value={addPermissionId} onValueChange={setAddPermissionId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih permission..." />
                </SelectTrigger>
                <SelectContent>
                  {availablePermissions.map((p) => (
                    <SelectItem key={p.id} value={p.id.toString()}>
                      {p.name} ({p.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              size="sm"
              onClick={handleAssign}
              disabled={!addPermissionId || assignMutation.isPending}
            >
              {assignMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="mr-1 h-4 w-4" />
                  Tetapkan
                </>
              )}
            </Button>
          </div>
          {isLoading && (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}
          {!isLoading && (!rolePermissions || rolePermissions.length === 0) && (
            <p className="text-muted-foreground text-sm py-4">
              Role ini belum memiliki permission. Pilih permission di atas lalu klik
              Tetapkan.
            </p>
          )}
          {!isLoading && rolePermissions && rolePermissions.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Nama</TableHead>
                  <TableHead>Kode</TableHead>
                  <TableHead>Resource / Action</TableHead>
                  <TableHead className="w-[60px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rolePermissions.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                        {p.code}
                      </code>
                    </TableCell>
                    <TableCell className="text-muted-foreground text-sm">
                      {p.resource} / {p.action}
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => revokeMutation.mutate(p.id)}
                        disabled={revokeMutation.isPending}
                        aria-label="Cabut permission"
                        className="text-destructive hover:text-destructive"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

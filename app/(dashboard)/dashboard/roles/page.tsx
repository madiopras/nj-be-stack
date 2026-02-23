"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Pencil, Trash2, Key } from "lucide-react";
import { toast } from "sonner";
import {
  getRoles,
  createRole,
  updateRole,
  deleteRole,
} from "@/lib/api";
import type { Role, CreateRoleRequest, UpdateRoleRequest } from "@/types";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { RoleForm } from "./role-form";
import { RolePermissionsDialog } from "./role-permissions-dialog";

function formatDate(iso: string) {
  try {
    return new Date(iso).toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return iso;
  }
}

export default function RolesPage() {
  const queryClient = useQueryClient();
  const [createOpen, setCreateOpen] = useState(false);
  const [editRole, setEditRole] = useState<Role | null>(null);
  const [deleteRoleState, setDeleteRoleState] = useState<Role | null>(null);
  const [permissionsRole, setPermissionsRole] = useState<Role | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data: roles, isLoading, isError, error } = useQuery({
    queryKey: ["roles"],
    queryFn: getRoles,
  });

  const createMutation = useMutation({
    mutationFn: (body: CreateRoleRequest) => createRole(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      setCreateOpen(false);
      toast.success("Role berhasil dibuat.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal membuat role.");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, body }: { id: number; body: UpdateRoleRequest }) =>
      updateRole(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      setEditRole(null);
      toast.success("Role berhasil diperbarui.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal memperbarui role.");
    },
  });

  const handleDelete = async () => {
    if (!deleteRoleState) return;
    setIsDeleting(true);
    try {
      await deleteRole(deleteRoleState.id);
      queryClient.invalidateQueries({ queryKey: ["roles"] });
      setDeleteRoleState(null);
      toast.success("Role berhasil dihapus.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal menghapus role.");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Roles</h1>
          <p className="text-muted-foreground mt-1">
            Kelola role dan akses sistem.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Role
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Role</CardTitle>
          <CardDescription>Semua role yang terdaftar di sistem.</CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading && (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
            </div>
          )}
          {isError && (
            <div className="py-8 text-center text-destructive">
              {error instanceof Error ? error.message : "Gagal memuat data"}
            </div>
          )}
          {!isLoading && !isError && roles && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[80px]">ID</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Kode</TableHead>
                  <TableHead>Deskripsi</TableHead>
                  <TableHead className="text-right">Dibuat</TableHead>
                  <TableHead className="w-[160px] text-right">Aksi</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {roles.map((role) => (
                  <TableRow key={role.id}>
                    <TableCell className="font-mono text-muted-foreground">
                      {role.id}
                    </TableCell>
                    <TableCell className="font-medium">{role.name}</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                        {role.code}
                      </code>
                    </TableCell>
                    <TableCell className="text-muted-foreground max-w-[200px] truncate">
                      {role.description || "—"}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatDate(role.created_at)}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setPermissionsRole(role)}
                          aria-label="Kelola permission"
                          title="Kelola permission"
                        >
                          <Key className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setEditRole(role)}
                          aria-label="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() => setDeleteRoleState(role)}
                          aria-label="Hapus"
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Tambah Role</DialogTitle>
            <DialogDescription>
              Buat role baru dengan nama, kode, dan deskripsi.
            </DialogDescription>
          </DialogHeader>
          <RoleForm
            onSubmit={(values) => createMutation.mutate(values)}
            onCancel={() => setCreateOpen(false)}
            isLoading={createMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editRole} onOpenChange={(open) => !open && setEditRole(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Role</DialogTitle>
            <DialogDescription>Ubah nama, kode, atau deskripsi role.</DialogDescription>
          </DialogHeader>
          {editRole && (
            <RoleForm
              initialValues={{
                name: editRole.name,
                code: editRole.code,
                description: editRole.description ?? "",
              }}
              onSubmit={(values) =>
                updateMutation.mutate({ id: editRole.id, body: values })
              }
              onCancel={() => setEditRole(null)}
              isLoading={updateMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>

      {permissionsRole && (
        <RolePermissionsDialog
          role={permissionsRole}
          onClose={() => setPermissionsRole(null)}
        />
      )}

      <AlertDialog
        open={!!deleteRoleState}
        onOpenChange={(open) => !open && !isDeleting && setDeleteRoleState(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus role?</AlertDialogTitle>
            <AlertDialogDescription>
              Role &quot;{deleteRoleState?.name}&quot; ({deleteRoleState?.code}) akan
              dihapus. Tindakan ini tidak dapat dibatalkan.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Batal</AlertDialogCancel>
            <Button
              variant="destructive"
              disabled={isDeleting}
              onClick={(e) => {
                e.preventDefault();
                handleDelete();
              }}
            >
              {isDeleting ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Menghapus…
                </>
              ) : (
                "Hapus"
              )}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

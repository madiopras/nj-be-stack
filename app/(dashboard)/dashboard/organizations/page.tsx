"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Pencil, Trash2, Users } from "lucide-react";
import { toast } from "sonner";
import {
  getOrganizations,
  createOrganization,
  updateOrganization,
  deleteOrganization,
  getOrganizationMembers,
  addOrganizationMember,
  removeOrganizationMember,
} from "@/lib/api";
import { getUsers, getRoles } from "@/lib/api";
import type {
  Organization,
  CreateOrganizationRequest,
  UpdateOrganizationRequest,
} from "@/types";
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
import { OrganizationForm } from "./organization-form";
import { OrganizationMembersDialog } from "./organization-members-dialog";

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

export default function OrganizationsPage() {
  const queryClient = useQueryClient();
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [createOpen, setCreateOpen] = useState(false);
  const [editOrg, setEditOrg] = useState<Organization | null>(null);
  const [deleteOrgState, setDeleteOrgState] = useState<Organization | null>(null);
  const [membersOrg, setMembersOrg] = useState<Organization | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["organizations", page, limit],
    queryFn: () => getOrganizations({ page, limit }),
  });

  const createMutation = useMutation({
    mutationFn: (body: CreateOrganizationRequest) => createOrganization(body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      setCreateOpen(false);
      toast.success("Organisasi berhasil dibuat.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal membuat organisasi.");
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      id,
      body,
    }: {
      id: number;
      body: UpdateOrganizationRequest;
    }) => updateOrganization(id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      setEditOrg(null);
      toast.success("Organisasi berhasil diperbarui.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal memperbarui organisasi.");
    },
  });

  const handleDelete = async () => {
    if (!deleteOrgState) return;
    setIsDeleting(true);
    try {
      await deleteOrganization(deleteOrgState.id);
      queryClient.invalidateQueries({ queryKey: ["organizations"] });
      setDeleteOrgState(null);
      toast.success("Organisasi berhasil dihapus.");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Gagal menghapus organisasi.");
    } finally {
      setIsDeleting(false);
    }
  };

  const meta = data?.meta;
  const totalPages = meta?.total_pages ?? 1;

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold">Organizations</h1>
          <p className="text-muted-foreground mt-1">
            Kelola organisasi dan anggota.
          </p>
        </div>
        <Button onClick={() => setCreateOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          Tambah Organisasi
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Organisasi</CardTitle>
          <CardDescription>
            Halaman {page} dari {totalPages} • Total {meta?.total ?? 0} organisasi
          </CardDescription>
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
          {!isLoading && !isError && data?.data && (
            <>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead className="w-[80px]">ID</TableHead>
                    <TableHead>Nama</TableHead>
                    <TableHead>Kode</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead className="text-right">Dibuat</TableHead>
                    <TableHead className="w-[140px] text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.data.map((org) => (
                    <TableRow key={org.id}>
                      <TableCell className="font-mono text-muted-foreground">
                        {org.id}
                      </TableCell>
                      <TableCell className="font-medium">{org.name}</TableCell>
                      <TableCell>
                        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                          {org.code}
                        </code>
                      </TableCell>
                      <TableCell className="text-muted-foreground max-w-[200px] truncate">
                        {org.description || "—"}
                      </TableCell>
                      <TableCell className="text-right text-muted-foreground">
                        {formatDate(org.created_at)}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setMembersOrg(org)}
                            aria-label="Anggota"
                            title="Lihat anggota"
                          >
                            <Users className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setEditOrg(org)}
                            aria-label="Edit"
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => setDeleteOrgState(org)}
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
              {totalPages > 1 && (
                <div className="flex items-center justify-between pt-4">
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page <= 1}
                    onClick={() => setPage((p) => Math.max(1, p - 1))}
                  >
                    Sebelumnya
                  </Button>
                  <span className="text-sm text-muted-foreground">
                    Halaman {page} / {totalPages}
                  </span>
                  <Button
                    variant="outline"
                    size="sm"
                    disabled={page >= totalPages}
                    onClick={() => setPage((p) => p + 1)}
                  >
                    Selanjutnya
                  </Button>
                </div>
              )}
            </>
          )}
        </CardContent>
      </Card>

      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Tambah Organisasi</DialogTitle>
            <DialogDescription>
              Buat organisasi baru dengan nama, kode, dan deskripsi.
            </DialogDescription>
          </DialogHeader>
          <OrganizationForm
            onSubmit={(values) => createMutation.mutate(values)}
            onCancel={() => setCreateOpen(false)}
            isLoading={createMutation.isPending}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={!!editOrg} onOpenChange={(open) => !open && setEditOrg(null)}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Edit Organisasi</DialogTitle>
            <DialogDescription>
              Ubah nama, kode, atau deskripsi organisasi.
            </DialogDescription>
          </DialogHeader>
          {editOrg && (
            <OrganizationForm
              initialValues={{
                name: editOrg.name,
                code: editOrg.code,
                description: editOrg.description ?? "",
              }}
              onSubmit={(values) =>
                updateMutation.mutate({ id: editOrg.id, body: values })
              }
              onCancel={() => setEditOrg(null)}
              isLoading={updateMutation.isPending}
            />
          )}
        </DialogContent>
      </Dialog>

      {membersOrg && (
        <OrganizationMembersDialog
          organization={membersOrg}
          onClose={() => setMembersOrg(null)}
        />
      )}

      <AlertDialog
        open={!!deleteOrgState}
        onOpenChange={(open) => !open && !isDeleting && setDeleteOrgState(null)}
      >
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Hapus organisasi?</AlertDialogTitle>
            <AlertDialogDescription>
              Organisasi &quot;{deleteOrgState?.name}&quot; ({deleteOrgState?.code}) akan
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

"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { getUsers, getRoles, getUserRoles, assignRoleToUser, revokeRoleFromUser } from "@/lib/api";
import type { User, Role, UserRoleItem } from "@/types";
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
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function UserRolesPage() {
  const queryClient = useQueryClient();
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [assignOpen, setAssignOpen] = useState(false);
  const [assignRoleId, setAssignRoleId] = useState<string>("");
  const [isAssigning, setIsAssigning] = useState(false);

  const { data: usersData, isLoading: usersLoading } = useQuery({
    queryKey: ["users", 1, 100],
    queryFn: () => getUsers({ page: 1, limit: 100 }),
  });
  const { data: roles, isLoading: rolesLoading } = useQuery({
    queryKey: ["roles"],
    queryFn: getRoles,
  });
  const { data: userRoles, isLoading: rolesOfUserLoading } = useQuery({
    queryKey: ["user-roles", selectedUser?.id],
    queryFn: () => getUserRoles(selectedUser!.id),
    enabled: !!selectedUser?.id,
  });

  const assignMutation = useMutation({
    mutationFn: ({ userId, roleId }: { userId: number; roleId: number }) =>
      assignRoleToUser(userId, { role_id: roleId }),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: ["user-roles", userId] });
      setAssignOpen(false);
      setAssignRoleId("");
      toast.success("Role berhasil ditetapkan ke user.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal menetapkan role.");
    },
  });

  const revokeMutation = useMutation({
    mutationFn: ({ userId, roleId }: { userId: number; roleId: number }) =>
      revokeRoleFromUser(userId, roleId),
    onSuccess: (_, { userId }) => {
      queryClient.invalidateQueries({ queryKey: ["user-roles", userId] });
      toast.success("Role berhasil dicabut dari user.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal mencabut role.");
    },
  });

  const users = usersData?.data ?? [];
  const userHasRole = (roleId: number) =>
    (userRoles ?? []).some((r) => r.id === roleId);
  const availableRoles = (roles ?? []).filter((r) => !userHasRole(r.id));

  const handleAssign = () => {
    if (!selectedUser || !assignRoleId) return;
    setIsAssigning(true);
    assignMutation.mutate(
      { userId: selectedUser.id, roleId: Number(assignRoleId) },
      { onSettled: () => setIsAssigning(false) }
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">User Roles</h1>
        <p className="text-muted-foreground mt-1">
          Tetapkan atau cabut role per user.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Pilih User</CardTitle>
          <CardDescription>
            Pilih user untuk melihat dan mengelola role-nya.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Select
            value={selectedUser?.id.toString() ?? ""}
            onValueChange={(id) => {
              const u = users.find((x) => x.id === Number(id));
              setSelectedUser(u ?? null);
            }}
          >
            <SelectTrigger className="max-w-sm">
              <SelectValue placeholder="Pilih user..." />
            </SelectTrigger>
            <SelectContent>
              {users.map((u) => (
                <SelectItem key={u.id} value={u.id.toString()}>
                  {u.name} ({u.email})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      {selectedUser && (
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0">
            <div>
              <CardTitle>Role untuk {selectedUser.name}</CardTitle>
              <CardDescription>
                Daftar role yang ditetapkan. Tambah atau hapus role.
              </CardDescription>
            </div>
            <Button
              onClick={() => setAssignOpen(true)}
              disabled={availableRoles.length === 0}
            >
              <Plus className="mr-2 h-4 w-4" />
              Tetapkan Role
            </Button>
          </CardHeader>
          <CardContent>
            {rolesOfUserLoading && (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            )}
            {!rolesOfUserLoading && (!userRoles || userRoles.length === 0) && (
              <p className="text-muted-foreground py-4">
                User ini belum memiliki role. Klik &quot;Tetapkan Role&quot; untuk menambah.
              </p>
            )}
            {!rolesOfUserLoading && userRoles && userRoles.length > 0 && (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Nama</TableHead>
                    <TableHead>Kode</TableHead>
                    <TableHead>Deskripsi</TableHead>
                    <TableHead className="w-[80px] text-right">Aksi</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {userRoles.map((r) => (
                    <TableRow key={r.id}>
                      <TableCell className="font-medium">{r.name}</TableCell>
                      <TableCell>
                        <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                          {r.code}
                        </code>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {r.description || "—"}
                      </TableCell>
                      <TableCell className="text-right">
                        <Button
                          variant="ghost"
                          size="icon"
                          onClick={() =>
                            revokeMutation.mutate({
                              userId: selectedUser.id,
                              roleId: r.id,
                            })
                          }
                          disabled={revokeMutation.isPending}
                          aria-label="Cabut role"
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
          </CardContent>
        </Card>
      )}

      <Dialog open={assignOpen} onOpenChange={setAssignOpen}>
        <DialogContent className="sm:max-w-[400px]">
          <DialogHeader>
            <DialogTitle>Tetapkan Role</DialogTitle>
            <DialogDescription>
              Pilih role untuk user {selectedUser?.name}.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Role</Label>
              <Select value={assignRoleId} onValueChange={setAssignRoleId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih role..." />
                </SelectTrigger>
                <SelectContent>
                  {availableRoles.map((r) => (
                    <SelectItem key={r.id} value={r.id.toString()}>
                      {r.name} ({r.code})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex justify-end gap-2">
              <Button
                variant="outline"
                onClick={() => {
                  setAssignOpen(false);
                  setAssignRoleId("");
                }}
                disabled={isAssigning}
              >
                Batal
              </Button>
              <Button
                onClick={handleAssign}
                disabled={!assignRoleId || isAssigning}
              >
                {isAssigning ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Menyimpan…
                  </>
                ) : (
                  "Simpan"
                )}
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}

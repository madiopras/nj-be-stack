"use client";

import { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { Loader2, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  getOrganizationMembers,
  addOrganizationMember,
  removeOrganizationMember,
  getUsers,
  getRoles,
} from "@/lib/api";
import type { Organization } from "@/types";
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

interface OrganizationMembersDialogProps {
  organization: Organization;
  onClose: () => void;
}

export function OrganizationMembersDialog({
  organization,
  onClose,
}: OrganizationMembersDialogProps) {
  const queryClient = useQueryClient();
  const [addUserId, setAddUserId] = useState<string>("");
  const [addRoleId, setAddRoleId] = useState<string>("");

  const { data: members, isLoading } = useQuery({
    queryKey: ["organization-members", organization.id],
    queryFn: () => getOrganizationMembers(organization.id),
  });
  const { data: usersData } = useQuery({
    queryKey: ["users", 1, 100],
    queryFn: () => getUsers({ page: 1, limit: 100 }),
  });
  const { data: roles } = useQuery({
    queryKey: ["roles"],
    queryFn: getRoles,
  });

  const addMutation = useMutation({
    mutationFn: (body: { user_id: number; role_id: number }) =>
      addOrganizationMember(organization.id, body),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["organization-members", organization.id],
      });
      setAddUserId("");
      setAddRoleId("");
      toast.success("Anggota berhasil ditambahkan.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal menambahkan anggota.");
    },
  });

  const removeMutation = useMutation({
    mutationFn: (userId: number) =>
      removeOrganizationMember(organization.id, userId),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["organization-members", organization.id],
      });
      toast.success("Anggota berhasil dihapus.");
    },
    onError: (e) => {
      toast.error(e instanceof Error ? e.message : "Gagal menghapus anggota.");
    },
  });

  const users = usersData?.data ?? [];
  const memberUserIds = new Set((members ?? []).map((m) => m.user_id));
  const availableUsers = users.filter((u) => !memberUserIds.has(u.id));

  const handleAdd = () => {
    if (!addUserId || !addRoleId) return;
    addMutation.mutate({
      user_id: Number(addUserId),
      role_id: Number(addRoleId),
    });
  };

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle>Anggota — {organization.name}</DialogTitle>
          <DialogDescription>
            Kelola anggota organisasi. Tambah user dengan role.
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div className="flex flex-wrap items-end gap-2 rounded-lg border p-3 bg-muted/30">
            <div className="flex-1 min-w-[140px] space-y-2">
              <Label className="text-xs">User</Label>
              <Select value={addUserId} onValueChange={setAddUserId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih user..." />
                </SelectTrigger>
                <SelectContent>
                  {availableUsers.map((u) => (
                    <SelectItem key={u.id} value={u.id.toString()}>
                      {u.name} ({u.email})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="flex-1 min-w-[120px] space-y-2">
              <Label className="text-xs">Role</Label>
              <Select value={addRoleId} onValueChange={setAddRoleId}>
                <SelectTrigger>
                  <SelectValue placeholder="Pilih role..." />
                </SelectTrigger>
                <SelectContent>
                  {(roles ?? []).map((r) => (
                    <SelectItem key={r.id} value={r.id.toString()}>
                      {r.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <Button
              size="sm"
              onClick={handleAdd}
              disabled={!addUserId || !addRoleId || addMutation.isPending}
            >
              {addMutation.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <>
                  <Plus className="mr-1 h-4 w-4" />
                  Tambah
                </>
              )}
            </Button>
          </div>
          {isLoading && (
            <div className="flex justify-center py-8">
              <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
            </div>
          )}
          {!isLoading && (!members || members.length === 0) && (
            <p className="text-muted-foreground text-sm py-4">
              Belum ada anggota. Tambah user di atas.
            </p>
          )}
          {!isLoading && members && members.length > 0 && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead className="w-[60px]"></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {members.map((m) => (
                  <TableRow key={m.id}>
                    <TableCell className="font-medium">{m.user_name}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {m.user_email}
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {m.role_name}{" "}
                        <code className="rounded bg-muted px-1 text-xs">
                          {m.role_code}
                        </code>
                      </span>
                    </TableCell>
                    <TableCell>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeMutation.mutate(m.user_id)}
                        disabled={removeMutation.isPending}
                        aria-label="Hapus anggota"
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

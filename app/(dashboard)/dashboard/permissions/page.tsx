"use client";

import { useQuery } from "@tanstack/react-query";
import { Loader2 } from "lucide-react";
import { getPermissions } from "@/lib/api";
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

export default function PermissionsPage() {
  const { data: permissions, isLoading, isError, error } = useQuery({
    queryKey: ["permissions"],
    queryFn: getPermissions,
  });

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Permissions</h1>
        <p className="text-muted-foreground mt-1">
          Daftar permission (resource & action) di sistem. Hanya tampil, tidak dapat diedit dari sini.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Daftar Permission</CardTitle>
          <CardDescription>
            Semua permission yang terdaftar. Kelola via Role atau backend.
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
          {!isLoading && !isError && permissions && (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-[60px]">ID</TableHead>
                  <TableHead>Nama</TableHead>
                  <TableHead>Kode</TableHead>
                  <TableHead>Resource</TableHead>
                  <TableHead>Action</TableHead>
                  <TableHead>Deskripsi</TableHead>
                  <TableHead className="text-right">Dibuat</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {permissions.map((p) => (
                  <TableRow key={p.id}>
                    <TableCell className="font-mono text-muted-foreground">
                      {p.id}
                    </TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>
                      <code className="rounded bg-muted px-1.5 py-0.5 text-xs">
                        {p.code}
                      </code>
                    </TableCell>
                    <TableCell>{p.resource}</TableCell>
                    <TableCell>{p.action}</TableCell>
                    <TableCell className="text-muted-foreground max-w-[180px] truncate">
                      {p.description || "—"}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {formatDate(p.created_at)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

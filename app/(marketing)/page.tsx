"use client";

import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { getHealth } from "@/lib/api";

export default function HomePage() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["health"],
    queryFn: getHealth,
  });

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-8 bg-background px-4 py-16">
      <div className="text-center space-y-4">
        <h1 className="text-3xl font-bold tracking-tight">My PWA</h1>
        <p className="text-muted-foreground max-w-md">
          Progressive Web App dengan Next.js, shadcn/ui, TanStack Query & Axios.
        </p>
      </div>

      {/* Demo TanStack Query: health check */}
      <section className="rounded-lg border border-border bg-card p-6 w-full max-w-md">
        <h2 className="text-sm font-medium text-muted-foreground mb-2">
          API Health (TanStack Query)
        </h2>
        {isLoading && <p className="text-sm">Memuat…</p>}
        {isError && (
          <p className="text-sm text-destructive">
            Error: {error instanceof Error ? error.message : "Gagal fetch"}
          </p>
        )}
        {data && (
          <pre className="text-sm bg-muted p-3 rounded overflow-auto">
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </section>

      <div className="flex flex-wrap gap-4 justify-center">
        <Link
          href="/login"
          className="inline-flex h-10 items-center justify-center rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary/90"
        >
          Masuk
        </Link>
        <Link
          href="/register"
          className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent"
        >
          Daftar
        </Link>
        <Link
          href="/dashboard"
          className="inline-flex h-10 items-center justify-center rounded-md border border-input bg-background px-4 text-sm font-medium hover:bg-accent"
        >
          Dashboard
        </Link>
      </div>
    </div>
  );
}

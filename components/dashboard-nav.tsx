"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  LogOut,
  ChevronDown,
  ChevronRight,
  Shield,
  Key,
  UserCog,
  Building2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/providers/auth-provider";
import { Separator } from "@/components/ui/separator";
import { useState, useEffect } from "react";

const userManagementRoutes = [
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/roles", label: "Roles", icon: Shield },
  { href: "/dashboard/permissions", label: "Permissions", icon: Key },
  { href: "/dashboard/user-roles", label: "User Roles", icon: UserCog },
  { href: "/dashboard/organizations", label: "Organizations", icon: Building2 },
];

function isUserManagementPath(pathname: string) {
  return userManagementRoutes.some((r) => pathname === r.href || pathname.startsWith(r.href + "/"));
}

export function DashboardNav() {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [userMgmtOpen, setUserMgmtOpen] = useState(isUserManagementPath(pathname));

  useEffect(() => {
    if (isUserManagementPath(pathname)) setUserMgmtOpen(true);
  }, [pathname]);

  return (
    <aside className="hidden md:flex w-56 flex-col border-r bg-muted/30">
      <div className="flex h-14 items-center border-b px-4 font-semibold">
        <Link href="/dashboard">Dashboard</Link>
      </div>
      <nav className="flex-1 space-y-1 p-4">
        <Link
          href="/dashboard"
          className={cn(
            "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
            pathname === "/dashboard"
              ? "bg-primary text-primary-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          )}
        >
          <LayoutDashboard className="h-4 w-4" />
          Dashboard
        </Link>

        <Collapsible
          open={userMgmtOpen}
          onOpenChange={setUserMgmtOpen}
          className="space-y-1"
        >
          <CollapsibleTrigger asChild>
            <Button
              variant="ghost"
              className={cn(
                "w-full justify-between px-3 py-2 h-auto font-medium text-sm",
                isUserManagementPath(pathname)
                  ? "bg-muted text-foreground hover:bg-muted"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              )}
            >
              <span className="flex items-center gap-3">
                <Users className="h-4 w-4" />
                User Management
              </span>
              {userMgmtOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="space-y-0.5 pl-4 pt-0.5">
            {userManagementRoutes.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === href
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4 shrink-0" />
                {label}
              </Link>
            ))}
          </CollapsibleContent>
        </Collapsible>
      </nav>
      <Separator />
      <div className="p-4">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="w-full justify-start gap-2">
              <span className="truncate text-sm">
                {user?.name ?? user?.email ?? "User"}
              </span>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            <DropdownMenuItem asChild>
              <Link href="/dashboard">Dashboard</Link>
            </DropdownMenuItem>
            <DropdownMenuItem variant="destructive" onClick={() => logout()}>
              <LogOut className="mr-2 h-4 w-4" />
              Keluar
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </aside>
  );
}

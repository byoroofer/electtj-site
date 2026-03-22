import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowUpRight, Lock } from "lucide-react";

import type { AdminAccess } from "@/lib/admin-access";
import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AdminShellProps = {
  access: AdminAccess;
  children: ReactNode;
};

export function AdminShell({ access, children }: AdminShellProps) {
  if (access.mode === "unauthorized") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <Card className="max-w-2xl">
          <CardHeader>
            <Badge variant="warning" className="w-fit">
              Admin access required
            </Badge>
            <CardTitle className="display-font text-4xl leading-none">Sign in to access campaign operations.</CardTitle>
            <CardDescription className="text-base leading-7">
              Supabase-backed admin auth is wired for secure access. Once your environment is configured, sign in with an approved campaign account.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <ButtonLink href="/">Return to site</ButtonLink>
            <ButtonLink href="/contact" variant="secondary">
              Contact campaign ops
            </ButtonLink>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (access.mode === "forbidden") {
    return (
      <div className="flex min-h-screen items-center justify-center px-4 py-10">
        <Card className="max-w-2xl">
          <CardHeader>
            <Badge variant="danger" className="w-fit">
              Access restricted
            </Badge>
            <CardTitle className="display-font text-4xl leading-none">This account is not authorized for ElectTJ admin access.</CardTitle>
            <CardDescription className="text-base leading-7">
              The portal checks campaign roles before exposing supporter, research, or archive data. Request access from the operations owner if this account should have a role.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4 text-sm text-slate-300">
              Attempted account: {access.email}
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/">Return to site</ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Contact campaign ops
              </ButtonLink>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#040a15_0%,#081222_100%)] text-white">
      <div className="grid min-h-screen lg:grid-cols-[320px_1fr]">
        <AdminSidebar access={access} />
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-30 border-b border-white/8 bg-[rgba(7,14,28,0.78)] backdrop-blur-2xl">
            <div className="flex flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
              <div className="space-y-2">
                <div className="flex flex-wrap gap-2">
                  <Badge variant={access.mode === "demo" ? "warning" : "success"}>
                    {access.mode === "demo" ? "Demo workspace" : "RLS secured"}
                  </Badge>
                  <Badge variant="muted">{access.roleLabel}</Badge>
                </div>
                <p className="text-sm text-slate-300">
                  {access.mode === "demo"
                    ? "Previewing the campaign operating system with structured demo data."
                    : "Live admin workspace backed by Supabase auth, Postgres, and RLS."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
                  href="/"
                >
                  Open public site
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300">
                  <Lock className="h-4 w-4" />
                  {access.userName}
                </div>
              </div>
            </div>
          </header>

          <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
        </div>
      </div>
    </div>
  );
}

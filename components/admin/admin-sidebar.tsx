"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { AdminAccess } from "@/lib/admin-access";
import { adminOverviewLink, adminSections } from "@/lib/admin-nav";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type AdminSidebarProps = {
  access: Extract<AdminAccess, { mode: "authorized" | "demo" }>;
};

export function AdminSidebar({ access }: AdminSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      <aside className="hidden border-r border-white/8 bg-[rgba(4,10,21,0.92)] lg:flex lg:min-h-screen lg:flex-col">
        <div className="border-b border-white/8 p-6">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-soft)]">
            ElectTJ OS
          </p>
          <h1 className="display-font mt-3 text-3xl leading-none text-white">Campaign HQ</h1>
          <p className="mt-3 text-sm leading-7 text-slate-300">
            Private operations workspace for supporters, research, outreach, publishing, and archive work.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Badge variant={access.mode === "demo" ? "warning" : "success"}>
              {access.mode === "demo" ? "Demo mode" : "Secure mode"}
            </Badge>
            <Badge variant="muted">{access.roleLabel}</Badge>
          </div>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          <NavLink
            description={adminOverviewLink.description}
            href="/admin"
            icon={adminOverviewLink.icon}
            isActive={pathname === "/admin"}
            label={adminOverviewLink.label}
          />
          {adminSections.map((section) => (
            <NavLink
              description={section.description}
              href={`/admin/${section.slug}`}
              icon={section.icon}
              isActive={pathname === `/admin/${section.slug}`}
              key={section.slug}
              label={section.label}
            />
          ))}
        </nav>

        <div className="border-t border-white/8 p-4">
          <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
            <p className="text-sm font-semibold text-white">{access.userName}</p>
            <p className="mt-1 text-sm text-slate-400">{access.email}</p>
          </div>
        </div>
      </aside>

      <div className="border-b border-white/8 bg-[rgba(4,10,21,0.92)] px-4 py-4 lg:hidden">
        <div className="space-y-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--gold-soft)]">
              ElectTJ OS
            </p>
            <h1 className="display-font mt-2 text-2xl leading-none text-white">Campaign HQ</h1>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            <MobileNavLink href="/admin" isActive={pathname === "/admin"} label="Overview" />
            {adminSections.map((section) => (
              <MobileNavLink
                href={`/admin/${section.slug}`}
                isActive={pathname === `/admin/${section.slug}`}
                key={section.slug}
                label={section.label}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
}

type NavLinkProps = {
  description: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
  isActive: boolean;
  label: string;
};

function NavLink({ description, href, icon: Icon, isActive, label }: NavLinkProps) {
  return (
    <Link
      className={cn(
        "block rounded-[24px] border px-4 py-3 transition",
        isActive
          ? "border-[rgba(242,205,142,0.28)] bg-[rgba(242,205,142,0.08)] text-white"
          : "border-transparent text-slate-300 hover:border-white/10 hover:bg-white/5 hover:text-white",
      )}
      href={href}
    >
      <div className="flex items-start gap-3">
        <div className="mt-0.5 rounded-2xl border border-white/10 bg-white/5 p-2">
          <Icon className="h-4 w-4" />
        </div>
        <div>
          <p className="text-sm font-semibold">{label}</p>
          <p className="mt-1 text-xs leading-6 text-slate-400">{description}</p>
        </div>
      </div>
    </Link>
  );
}

type MobileNavLinkProps = {
  href: string;
  isActive: boolean;
  label: string;
};

function MobileNavLink({ href, isActive, label }: MobileNavLinkProps) {
  return (
    <Link
      className={cn(
        "whitespace-nowrap rounded-full border px-3 py-2 text-sm font-medium transition",
        isActive
          ? "border-[rgba(242,205,142,0.28)] bg-[rgba(242,205,142,0.1)] text-white"
          : "border-white/10 bg-white/5 text-slate-300",
      )}
      href={href}
    >
      {label}
    </Link>
  );
}

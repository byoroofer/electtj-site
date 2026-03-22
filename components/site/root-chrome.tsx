"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

import { MobileActionBar } from "@/components/site/mobile-action-bar";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";

type RootChromeProps = {
  children: ReactNode;
};

export function RootChrome({ children }: RootChromeProps) {
  const pathname = usePathname();
  const isAdminRoute = pathname.startsWith("/admin");

  if (isAdminRoute) {
    return <>{children}</>;
  }

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 -z-10 h-[38rem] bg-[radial-gradient(circle_at_top,rgba(38,76,157,0.34),transparent_48%)]" />
      <div className="pointer-events-none fixed inset-x-0 top-24 -z-10 h-[26rem] bg-[radial-gradient(circle_at_20%_20%,rgba(224,176,88,0.16),transparent_34%)]" />
      <div className="pointer-events-none fixed inset-x-0 bottom-0 -z-10 h-[24rem] bg-[radial-gradient(circle_at_bottom,rgba(56,102,184,0.18),transparent_54%)]" />
      <SiteHeader />
      <main className="relative pb-28 pt-6 sm:pb-12 sm:pt-10">{children}</main>
      <SiteFooter />
      <MobileActionBar />
    </>
  );
}

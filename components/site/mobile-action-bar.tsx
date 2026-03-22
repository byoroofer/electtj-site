"use client";

import { usePathname } from "next/navigation";

import { ButtonLink } from "@/components/ui/button-link";

export function MobileActionBar() {
  const pathname = usePathname();
  const secondaryAction =
    pathname === "/donate"
      ? { href: "/action/volunteer", label: "Volunteer" }
      : pathname === "/take-action"
        ? { href: "/contact", label: "Contact" }
        : { href: "/action/volunteer", label: "Join" };

  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-[calc(env(safe-area-inset-bottom)+0.75rem)] pt-3 lg:hidden">
      <div className="mx-auto flex max-w-3xl items-center gap-3 rounded-[1.75rem] border border-white/10 bg-[rgba(5,12,25,0.92)] p-3 shadow-[0_24px_60px_rgba(4,8,18,0.48)] backdrop-blur-2xl">
        <ButtonLink className="flex-1" href={secondaryAction.href} variant="secondary">
          {secondaryAction.label}
        </ButtonLink>
        <ButtonLink className="flex-1" href="/donate">
          Donate
        </ButtonLink>
      </div>
    </div>
  );
}

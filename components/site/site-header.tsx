"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

import {
  campaignPrimaryNavigation,
  campaignProfile,
  campaignSecondaryNavigation,
} from "@/lib/campaign-content";
import { cn } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 border-b border-white/8 bg-[rgba(5,12,25,0.72)] backdrop-blur-2xl">
      <div className="border-b border-white/6">
        <div className="page-shell flex flex-wrap items-center justify-between gap-3 py-3 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-slate-300">
          <div className="flex items-center gap-3">
            <span className="h-2 w-2 rounded-full bg-[var(--gold)]" />
            <span>{campaignProfile.siteMeta.districtLabel}</span>
          </div>
          <div className="hidden items-center gap-5 lg:flex">
            <a className="transition hover:text-white" href={campaignProfile.actionLinks.survey}>
              Voter survey
            </a>
            <a className="transition hover:text-white" href={`mailto:${campaignProfile.siteMeta.email}`}>
              {campaignProfile.siteMeta.email}
            </a>
            <a className="transition hover:text-white" href={campaignProfile.siteMeta.phoneHref}>
              {campaignProfile.siteMeta.phoneLabel}
            </a>
          </div>
        </div>
      </div>

      <div className="page-shell flex items-center justify-between gap-4 py-4">
        <Link className="group flex min-w-0 items-center gap-4" href="/">
          <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-[rgba(242,205,142,0.24)] bg-[linear-gradient(145deg,rgba(242,205,142,0.14),rgba(255,255,255,0.05))] shadow-[0_20px_44px_rgba(3,10,23,0.32)] transition group-hover:-translate-y-0.5">
            <img
              alt="TJ Ware for Congress logo"
              className="h-full w-full object-contain p-1.5"
              src={campaignProfile.logo}
            />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[0.7rem] font-semibold uppercase tracking-[0.26em] text-[var(--gold-soft)]">
              ElectTJ
            </p>
            <p className="display-font truncate text-xl leading-none text-white sm:text-2xl">
              TJ Ware for Congress
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 xl:flex">
          {campaignPrimaryNavigation.map((item) => {
            const isActive = pathname === item.href;

            return (
              <Link
                className={cn(
                  "rounded-full px-4 py-2.5 text-sm font-medium transition",
                  isActive
                    ? "bg-white/10 text-white"
                    : "text-slate-300 hover:bg-white/6 hover:text-white",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 lg:flex">
          {campaignSecondaryNavigation.map((item) => (
            <Link
              className="rounded-full px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/6 hover:text-white"
              href={item.href}
              key={item.href}
            >
              {item.label}
            </Link>
          ))}
          <ButtonLink href="/action/volunteer" size="sm" variant="secondary">
            Join
          </ButtonLink>
          <ButtonLink href="/donate" size="sm">
            Donate
          </ButtonLink>
        </div>

        <button
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
          className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 bg-white/6 text-white transition hover:bg-white/10 lg:hidden"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-white/8 bg-[rgba(5,12,25,0.96)] lg:hidden">
          <div className="page-shell flex flex-col gap-3 py-4">
            {campaignPrimaryNavigation.map((item) => (
              <Link
                className={cn(
                  "rounded-2xl border px-4 py-3 text-sm font-medium transition",
                  pathname === item.href
                    ? "border-[rgba(242,205,142,0.28)] bg-white/10 text-white"
                    : "border-white/8 bg-white/4 text-slate-300 hover:border-white/14 hover:text-white",
                )}
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              {campaignSecondaryNavigation.map((item) => (
                <Link
                  className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-white/14 hover:text-white"
                  href={item.href}
                  key={item.href}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            <div className="grid gap-3 pt-2 sm:grid-cols-2">
              <ButtonLink href="/action/volunteer" variant="secondary">
                Join the campaign
              </ButtonLink>
              <ButtonLink href="/donate">Donate</ButtonLink>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}

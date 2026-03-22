import Link from "next/link";

import {
  campaignFooterNavigation,
  campaignProfile,
  footerActionLinks,
  footerLegalLinks,
} from "@/lib/campaign-content";
import { ButtonLink } from "@/components/ui/button-link";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/8 bg-[rgba(5,11,23,0.92)]">
      <div className="page-shell grid gap-10 py-12 xl:grid-cols-[1.2fr_0.8fr_0.9fr_0.9fr]">
        <div className="space-y-5">
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-[rgba(242,205,142,0.24)] bg-[linear-gradient(145deg,rgba(242,205,142,0.14),rgba(255,255,255,0.05))]">
                <img
                  alt="ElectTJ campaign logo"
                  className="h-full w-full object-contain p-1.5"
                  src={campaignProfile.logo}
                />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-[var(--gold-soft)]">
                  ElectTJ
                </p>
                <p className="display-font text-2xl leading-none text-white">TJ Ware for Congress</p>
              </div>
            </div>
            <h2 className="display-font max-w-xl text-3xl leading-none text-white sm:text-4xl">
              A cleaner campaign platform for winning trust across North Texas.
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-300">
              Built to tell TJ&apos;s story clearly, show the proof early, and turn support into
              real district action without cheap tactics.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/donate" size="sm">
              Donate
            </ButtonLink>
            <ButtonLink href="/action/volunteer" size="sm" variant="secondary">
              Volunteer
            </ButtonLink>
            <ButtonLink href={campaignProfile.actionLinks.speakEmail} size="sm" variant="ghost">
              Invite TJ
            </ButtonLink>
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
            Navigate
          </p>
          <div className="grid gap-3">
            {campaignFooterNavigation.map((item) => (
              <Link
                className="text-sm text-slate-300 transition hover:text-white"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
            Take action
          </p>
          <div className="grid gap-3 text-sm text-slate-300">
            {footerActionLinks.map((item) => (
              <a
                className="transition hover:text-white"
                href={item.href}
                key={item.href}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                target={item.href.startsWith("http") ? "_blank" : undefined}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
            Contact and follow
          </p>
          <div className="grid gap-3 text-sm text-slate-300">
            <a className="transition hover:text-white" href={`mailto:${campaignProfile.siteMeta.email}`}>
              {campaignProfile.siteMeta.email}
            </a>
            <a className="transition hover:text-white" href={campaignProfile.siteMeta.phoneHref}>
              {campaignProfile.siteMeta.phoneLabel}
            </a>
            {footerLegalLinks.map((item) => (
              <a
                className="transition hover:text-white"
                href={item.href}
                key={item.href}
                rel={item.href.startsWith("http") ? "noreferrer" : undefined}
                target={item.href.startsWith("http") ? "_blank" : undefined}
              >
                {item.label}
              </a>
            ))}
            {campaignProfile.socials.map((link) => (
              <a
                className="transition hover:text-white"
                href={link.href}
                key={link.href}
                rel="noreferrer"
                target="_blank"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="border-t border-white/8">
        <div className="page-shell flex flex-col gap-3 py-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>Copyright (c) 2026 ElectTJ. All rights reserved.</p>
          <p>
            Official campaign website for {campaignProfile.siteMeta.title} |{" "}
            {campaignProfile.siteMeta.districtLabel}
          </p>
        </div>
      </div>
    </footer>
  );
}

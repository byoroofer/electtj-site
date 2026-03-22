import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { adminOverviewBoards, adminOverviewMetrics, adminOverviewTimeline } from "@/lib/demo-data";
import { adminSections } from "@/lib/admin-nav";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export function AdminOverview() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.08fr_0.92fr]">
        <Card className="border-[rgba(242,205,142,0.18)]">
          <CardHeader className="space-y-4">
            <Badge className="w-fit">Overview</Badge>
            <CardTitle className="display-font text-5xl leading-none">
              Campaign operations, supporter growth, research, and publishing in one system.
            </CardTitle>
            <CardDescription className="max-w-3xl text-base leading-8">
              This dashboard is the first vertical slice of the ElectTJ campaign operating system:
              premium public site on the outside, serious admin workflow inside.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <ButtonLink href="/admin/supporters">Open CRM</ButtonLink>
            <ButtonLink href="/admin/research" variant="secondary">
              Open research
            </ButtonLink>
            <ButtonLink href="/admin/social-publishing" variant="ghost">
              Open publishing
            </ButtonLink>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2">
          {adminOverviewMetrics.map((metric) => (
            <Card className="h-full" key={metric.label}>
              <CardHeader className="gap-3">
                <CardDescription className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                  {metric.label}
                </CardDescription>
                <CardTitle className="text-3xl">{metric.value}</CardTitle>
                <CardDescription>{metric.detail}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.04fr_0.96fr]">
        <div className="grid gap-6 md:grid-cols-3">
          {adminOverviewBoards.map((board) => (
            <Card key={board.title}>
              <CardHeader>
                <CardTitle className="text-xl">{board.title}</CardTitle>
                <CardDescription>{board.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm leading-6 text-slate-300">
                  {board.points.map((point) => (
                    <li className="rounded-[18px] border border-white/8 bg-white/5 px-3 py-3" key={point}>
                      {point}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader>
            <Badge className="w-fit">Recent activity</Badge>
            <CardTitle>What the campaign team needs to see next</CardTitle>
            <CardDescription>
              A serious campaign operating system should surface priorities instead of burying them.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {adminOverviewTimeline.map((item) => (
              <div className="rounded-[22px] border border-white/10 bg-white/5 p-4" key={item.title}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                  <Badge
                    variant={
                      item.tone === "success"
                        ? "success"
                        : item.tone === "warning"
                          ? "warning"
                          : item.tone === "danger"
                            ? "danger"
                            : "muted"
                    }
                  >
                    {item.time}
                  </Badge>
                </div>
                <p className="mt-2 text-sm leading-7 text-slate-300">{item.detail}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Badge className="w-fit">Module map</Badge>
            <h2 className="mt-3 text-2xl font-semibold text-white">Every operational lane has a home.</h2>
          </div>
          <ButtonLink href="/admin/settings" variant="secondary">
            Review settings
          </ButtonLink>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {adminSections.map((section) => {
            const Icon = section.icon;

            return (
              <Link
                className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(14,22,40,0.9),rgba(8,14,28,0.88))] p-5 shadow-[0_24px_70px_rgba(4,10,24,0.24)] transition hover:-translate-y-0.5 hover:border-[rgba(242,205,142,0.18)]"
                href={`/admin/${section.slug}`}
                key={section.slug}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                    <Icon className="h-5 w-5 text-[var(--gold-soft)]" />
                  </div>
                  <ArrowUpRight className="h-5 w-5 text-slate-500" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-white">{section.label}</h3>
                <p className="mt-2 text-sm leading-7 text-slate-300">{section.description}</p>
                <div className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-[var(--gold-soft)]">
                  Open module
                  <ArrowRight className="h-4 w-4" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}

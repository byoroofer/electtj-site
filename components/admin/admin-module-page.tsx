import type { AdminSection } from "@/lib/admin-nav";
import type { AdminModuleContent } from "@/lib/demo-data";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type AdminModulePageProps = {
  module: AdminModuleContent;
  section: AdminSection;
};

export function AdminModulePage({ module, section }: AdminModulePageProps) {
  const Icon = section.icon;
  const primaryHref =
    section.slug === "supporters"
      ? "/admin/supporters/new"
      : section.slug === "research"
        ? "/admin/research/new"
        : section.slug === "imports"
          ? "/admin/imports/new"
          : null;
  const secondaryHref =
    section.slug === "supporters"
      ? "/admin/email-subscribers"
      : section.slug === "research"
        ? "/admin/opposition-research"
        : section.slug === "imports"
          ? "/admin/audit-logs"
          : null;

  return (
    <div className="space-y-8">
      <section className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <Card className="border-[rgba(242,205,142,0.14)]">
          <CardHeader className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
                <Icon className="h-5 w-5 text-[var(--gold-soft)]" />
              </div>
              <Badge>{module.eyebrow}</Badge>
            </div>
            <CardTitle className="display-font text-5xl leading-none">{module.title}</CardTitle>
            <CardDescription className="max-w-3xl text-base leading-8">
              {module.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3">
            <ButtonLink href="/admin" variant="ghost">
              Back to overview
            </ButtonLink>
            {primaryHref ? (
              <ButtonLink href={primaryHref}>{module.primaryAction}</ButtonLink>
            ) : (
              <button
                className="inline-flex h-11 items-center justify-center rounded-full border border-[rgba(242,205,142,0.42)] bg-[linear-gradient(135deg,#f5d59c_0%,#d8a551_100%)] px-5 text-sm font-semibold text-slate-950 shadow-[0_18px_48px_rgba(216,165,81,0.28)]"
                type="button"
              >
                {module.primaryAction}
              </button>
            )}
            {secondaryHref ? (
              <ButtonLink href={secondaryHref} variant="secondary">
                {module.secondaryAction}
              </ButtonLink>
            ) : (
              <button
                className="inline-flex h-11 items-center justify-center rounded-full border border-white/12 bg-white/6 px-5 text-sm font-semibold text-white"
                type="button"
              >
                {module.secondaryAction}
              </button>
            )}
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-3">
          {module.metrics.map((metric) => (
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

      <section className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
          {module.highlights.map((highlight) => (
            <Card key={highlight.title}>
              <CardHeader>
                <CardTitle className="text-xl">{highlight.title}</CardTitle>
                <CardDescription>{highlight.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm leading-6 text-slate-300">
                  {highlight.points.map((point) => (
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
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-2">
                <Badge variant="muted" className="w-fit">
                  Filters
                </Badge>
                <CardTitle>{section.label}</CardTitle>
                <CardDescription>
                  Module surfaces include search, filters, and table scaffolding ready for live Supabase wiring.
                </CardDescription>
              </div>
              <div className="flex flex-wrap gap-2">
                {module.filters.map((filter) => (
                  <span
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-2 text-sm text-slate-200"
                    key={filter}
                  >
                    {filter}
                  </span>
                ))}
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="overflow-hidden rounded-[24px] border border-white/10">
              <div className="overflow-x-auto">
                <table className="min-w-full border-collapse">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      {module.columns.map((column) => (
                        <th
                          className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.16em] text-slate-300"
                          key={column.key}
                          scope="col"
                        >
                          {column.label}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {module.rows.map((row) => (
                      <tr className="border-b border-white/6 last:border-b-0" key={row.id}>
                        {module.columns.map((column) => {
                          const cell = row.cells[column.key];
                          const tone =
                            cell?.tone === "success"
                              ? "success"
                              : cell?.tone === "warning"
                                ? "warning"
                                : cell?.tone === "danger"
                                  ? "danger"
                                  : cell?.tone === "muted"
                                    ? "muted"
                                    : undefined;

                          return (
                            <td className="px-4 py-4 text-sm text-slate-200" key={column.key}>
                              {tone ? <Badge variant={tone}>{cell.label}</Badge> : cell?.label}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}

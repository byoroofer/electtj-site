import { notFound } from "next/navigation";

import { actionLandingPages, getActionLandingPage } from "@/lib/action-pages";
import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

type ActionLandingPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export function generateStaticParams() {
  return actionLandingPages.map((page) => ({
    slug: page.slug,
  }));
}

export default async function ActionLandingPage({ params }: ActionLandingPageProps) {
  const { slug } = await params;
  const page = getActionLandingPage(slug);

  if (!page) {
    notFound();
  }

  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <Badge className="w-fit">{page.eyebrow}</Badge>
          <p className="text-base leading-7 text-slate-300">{page.summary}</p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={page.primaryAction.href}>{page.primaryAction.label}</ButtonLink>
            {page.secondaryAction ? (
              <ButtonLink href={page.secondaryAction.href} variant="secondary">
                {page.secondaryAction.label}
              </ButtonLink>
            ) : null}
          </div>
        </div>
      }
      description={page.description}
      eyebrow={page.eyebrow}
      title={page.title}
    >
      <div className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Why this action page matters</CardTitle>
              <CardDescription>
                Each action lane should make the case for itself before sending supporters into the final form or external step.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm leading-7 text-slate-300">
                {page.bullets.map((bullet) => (
                  <li className="rounded-[18px] border border-white/8 bg-white/5 px-4 py-3" key={bullet}>
                    {bullet}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-2xl">Signals this lane can strengthen</CardTitle>
              <CardDescription>
                Action pages are not just conversion tools. They also improve how serious and organized the campaign feels.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3 text-sm leading-7 text-slate-300">
                {page.proofPoints.map((point) => (
                  <li className="rounded-[18px] border border-white/8 bg-white/5 px-4 py-3" key={point}>
                    {point}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Not ready yet? Join the campaign list.</CardTitle>
            <CardDescription>
              If this action is not the right fit today, stay connected and the campaign can route you into the right moment later.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SupporterCaptureForm
              description="This capture flow is reusable across issue-specific and audience-specific campaign funnels."
              source={`action_${page.slug}_capture`}
              sourcePage={`/action/${page.slug}`}
              title="Stay connected"
            />
          </CardContent>
        </Card>
      </div>
    </PublicPageShell>
  );
}

import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { actionLandingPages } from "@/lib/action-pages";

export default function TakeActionPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <Badge className="w-fit">Action hub</Badge>
          <p className="text-base leading-7 text-slate-300">
            The site now treats survey, volunteer, invite, sign, and donor paths as part of one system instead of isolated links.
          </p>
          <ButtonLink href="/donate">Donate now</ButtonLink>
        </div>
      }
      description="Every action lane should feel clear, intentional, and easy to trust."
      eyebrow="Take action"
      title="Choose the most useful next step for helping this campaign win."
    >
      <div className="grid gap-6 xl:grid-cols-[1.02fr_0.98fr]">
        <div className="grid gap-6 md:grid-cols-2">
          {actionLandingPages.map((page) => (
            <Link
              className="rounded-[28px] border border-white/10 bg-[linear-gradient(180deg,rgba(16,25,45,0.92),rgba(8,14,28,0.9))] p-6 transition hover:-translate-y-0.5 hover:border-[rgba(242,205,142,0.18)]"
              href={`/action/${page.slug}`}
              key={page.slug}
            >
              <div className="space-y-4">
                <Badge>{page.eyebrow}</Badge>
                <div className="space-y-3">
                  <h2 className="text-2xl font-semibold leading-tight text-white">{page.title}</h2>
                  <p className="text-sm leading-7 text-slate-300">{page.description}</p>
                </div>
                <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--gold-soft)]">
                  Open action page
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Join the list and stay ready</CardTitle>
            <CardDescription>
              If you are not ready to pick a lane yet, the best next step is joining the campaign list for district updates and asks.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <SupporterCaptureForm
              description="Campaign updates should feel useful and local, not generic."
              source="take_action_capture"
              sourcePage="/take-action"
              title="Stay informed"
            />
          </CardContent>
        </Card>
      </div>
    </PublicPageShell>
  );
}

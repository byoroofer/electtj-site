import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  actionLinks,
  districtCommunities,
  districtPriorities,
  imageUrls,
  siteMeta,
} from "@/lib/site-content";

const districtSignals = [
  {
    title: "Local relevance",
    description:
      "This page should make it obvious that the campaign is speaking to actual communities in District 24, not broadcasting generic national copy.",
  },
  {
    title: "Serious priorities",
    description:
      "Voters, donors, and press need a fast read on what this campaign wants to fix for families, employers, and neighborhoods.",
  },
  {
    title: "Easy next step",
    description:
      "The strongest district pages do not stop at storytelling. They route people into survey, events, and direct outreach without friction.",
  },
];

export default function DistrictPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <img
            alt="TJ Ware with community members in Texas District 24"
            className="h-[20rem] w-full rounded-[24px] object-cover"
            src={imageUrls.district}
          />
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={actionLinks.survey}>Take the survey</ButtonLink>
            <ButtonLink href="/events" variant="secondary">
              See events
            </ButtonLink>
          </div>
        </div>
      }
      description="This district page is rebuilt to do two jobs at once: prove local relevance to voters while still feeling credible to donors, press, and coalition partners."
      eyebrow={siteMeta.districtLabel}
      title="North Texas deserves representation that feels present, prepared, and impossible to dismiss."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {districtSignals.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <Badge className="w-fit">District standard</Badge>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
        <CardHeader>
          <Badge className="w-fit" variant="light">
            Communities in focus
          </Badge>
          <CardTitle className="display-font text-4xl leading-none text-slate-950">
            This campaign is built for a real district with real places, not one narrow lane of voters.
          </CardTitle>
          <CardDescription className="text-base leading-7 text-slate-600">
            The rebuild turns the live list of communities into a cleaner visual signal of breadth and local presence.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            {districtCommunities.map((community) => (
              <span
                className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-900 shadow-[0_12px_20px_rgba(15,23,42,0.04)]"
                key={community}
              >
                {community}
              </span>
            ))}
          </div>
        </CardContent>
      </Card>

      <section className="grid gap-6 lg:grid-cols-2">
        {districtPriorities.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                {item.eyebrow}
              </p>
              <CardTitle>{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card className="border-[rgba(242,205,142,0.16)]">
        <CardContent className="grid gap-8 p-8 sm:p-10 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Badge>District voice</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              Tell the campaign what families, employers, and neighborhoods in TX-24 need most.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              A premium district page should feel collaborative, not just declarative. The survey,
              speaking-request path, and events funnel should stay one click away.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={actionLinks.survey}>Take the survey</ButtonLink>
              <ButtonLink href={actionLinks.speakEmail} variant="secondary">
                Invite TJ to speak
              </ButtonLink>
            </div>
          </div>
          <SupporterCaptureForm
            description="Join for district updates, event invites, and community listening opportunities."
            source="district_page_capture"
            sourcePage="/cd-24"
            title="Stay close to TX-24 updates"
          />
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

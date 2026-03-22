import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  aboutMilestones,
  actionLinks,
  coalitionCards,
  homeHighlights,
  imageUrls,
  storyBeats,
  trustPoints,
} from "@/lib/site-content";

export default function AboutPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <img
            alt="TJ Ware portrait"
            className="h-[20rem] w-full rounded-[24px] object-cover"
            src={imageUrls.hero}
          />
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/donate">Donate</ButtonLink>
            <ButtonLink href="/media" variant="secondary">
              Review public proof
            </ButtonLink>
          </div>
        </div>
      }
      description="TJ Ware’s public story spans blue-collar work, early public-service exposure, the Marine Corps, aviation, entrepreneurship, disaster response, and consumer advocacy."
      eyebrow="Meet TJ"
      title="A candidate biography that reads like earned leadership, not campaign packaging."
    >
      <div className="grid gap-6 md:grid-cols-3">
        {homeHighlights.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <Badge className="w-fit">{item.eyebrow}</Badge>
              <CardTitle className="text-2xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </div>

      <section className="grid gap-6 lg:grid-cols-3">
        {storyBeats.map((beat) => (
          <Card key={beat.title}>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                {beat.eyebrow}
              </p>
              <CardTitle>{beat.title}</CardTitle>
              <CardDescription>{beat.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {aboutMilestones.map((item) => (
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

      <section className="grid gap-6 xl:grid-cols-[0.98fr_1.02fr]">
        <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
          <CardHeader>
            <Badge className="w-fit" variant="light">
              Credibility at a glance
            </Badge>
            <CardTitle className="display-font text-4xl leading-none text-slate-950">
              The public proof behind the campaign voice.
            </CardTitle>
            <CardDescription className="text-base leading-7 text-slate-600">
              Trust gets stronger when biography turns into legible proof that supporters can scan quickly.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {trustPoints.map((point) => (
                <div
                  className="rounded-[20px] border border-slate-200 bg-white px-4 py-4 text-sm leading-7 text-slate-600 shadow-[0_12px_28px_rgba(15,23,42,0.06)]"
                  key={point}
                >
                  {point}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {coalitionCards.map((card) => (
            <Card key={card.title}>
              <CardHeader>
                <Badge className="w-fit">{card.eyebrow}</Badge>
                <CardTitle className="text-xl">{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Card className="border-[rgba(242,205,142,0.16)]">
        <CardContent className="grid gap-8 p-8 sm:p-10 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Badge>Join the story</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              A better candidate story should lead naturally into support.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              Donate, request signs, invite TJ, or join the list so the campaign can keep you close
              to what matters in District 24.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href="/donate">Donate</ButtonLink>
              <ButtonLink href="/campaign-merch" variant="secondary">
                Request signs
              </ButtonLink>
              <ButtonLink href={actionLinks.speakEmail} variant="ghost">
                Invite TJ
              </ButtonLink>
            </div>
          </div>
          <SupporterCaptureForm
            description="Join the campaign list for district updates, event invites, and volunteer asks."
            source="about_page_capture"
            sourcePage="/about-tj"
            title="Stay connected"
          />
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

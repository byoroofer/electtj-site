"use client";

import { ArrowRight, CalendarDays, MapPinned, ShieldCheck, Sparkles } from "lucide-react";
import { motion, type Variants } from "framer-motion";

import {
  campaignCredibilityStrip,
  campaignProfile,
  districtSignals,
  finalCampaignCTA,
  homepageActionCards,
  homepageHeroMetrics,
  homepageIssueCards,
  homepagePillars,
  homepagePressCards,
  tx24Communities,
  videoFeature,
} from "@/lib/campaign-content";
import { ButtonLink } from "@/components/ui/button-link";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";

const revealIn: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
};

export function HomepageExperience() {
  return (
    <div className="page-shell flex flex-col gap-10 sm:gap-14">
      <motion.section
        animate="visible"
        className="grid gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-start"
        initial="hidden"
        variants={revealIn}
      >
        <div className="space-y-8">
          <div className="space-y-5">
            <Badge className="w-fit">
              Official campaign website | {campaignProfile.siteMeta.districtLabel}
            </Badge>
            <div className="space-y-4">
              <h1 className="display-font max-w-5xl text-5xl leading-[0.92] text-white sm:text-6xl lg:text-7xl">
                A serious campaign for TX-24, built on service, truth, and North Texas grit.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
                TJ Ware is running for Congress to give North Texas families a representative who
                shows up, tells the truth, and knows what pressure looks like in real life.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/donate" size="lg">
              Donate now
            </ButtonLink>
            <ButtonLink href="/action/volunteer" size="lg" variant="secondary">
              Join the campaign
            </ButtonLink>
            <ButtonLink href="/media" size="lg" variant="ghost">
              See the proof
            </ButtonLink>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {homepageHeroMetrics.map((metric) => (
              <Card className="border-white/8 bg-[linear-gradient(180deg,rgba(14,23,42,0.82),rgba(8,14,28,0.82))]" key={metric.label}>
                <CardHeader className="gap-3 p-5">
                  <CardTitle className="text-2xl sm:text-3xl">{metric.value}</CardTitle>
                  <CardDescription className="text-sm leading-6 text-slate-300">
                    {metric.label}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {campaignCredibilityStrip.map((item) => (
              <div
                className="rounded-[22px] border border-white/10 bg-white/5 px-4 py-4 text-sm font-medium leading-6 text-slate-100"
                key={item}
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="grid gap-4">
          <Card className="overflow-hidden border-[rgba(242,205,142,0.18)]">
            <div className="relative">
              <img
                alt="TJ Ware campaign portrait"
                className="h-[24rem] w-full object-cover sm:h-[30rem]"
                src={campaignProfile.heroImage}
              />
              <div className="absolute inset-x-0 bottom-0 bg-[linear-gradient(180deg,transparent,rgba(6,11,22,0.94))] p-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-[22px] border border-white/10 bg-[rgba(7,16,31,0.82)] px-4 py-4 backdrop-blur">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                      Campaign posture
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      Premium, disciplined, and district-first.
                    </p>
                  </div>
                  <div className="rounded-[22px] border border-white/10 bg-[rgba(7,16,31,0.82)] px-4 py-4 backdrop-blur">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                      Immediate path
                    </p>
                    <p className="mt-2 text-base font-semibold text-white">
                      Give, volunteer, invite TJ, or join the list.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="border-white/10 bg-[linear-gradient(180deg,rgba(12,21,40,0.96),rgba(7,14,27,0.96))]">
            <CardContent className="p-6 sm:p-7">
              <SupporterCaptureForm
                description="Get campaign updates, event invites, and the next actions that matter across TX-24."
                source="homepage_capture"
                sourcePage="/"
                title="Join the campaign list"
              />
            </CardContent>
          </Card>
        </div>
      </motion.section>

      <motion.section
        animate="visible"
        className="grid gap-6 lg:grid-cols-[1.02fr_0.98fr]"
        initial="hidden"
        variants={revealIn}
      >
        <div className="grid gap-6 md:grid-cols-3">
          {homepagePillars.map((pillar) => (
            <Card key={pillar.title}>
              <CardHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                  {pillar.eyebrow}
                </p>
                <CardTitle className="text-2xl leading-tight">{pillar.title}</CardTitle>
                <CardDescription>{pillar.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
        <Card className="overflow-hidden border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
          <CardHeader>
            <Badge variant="light" className="w-fit">
              {videoFeature.eyebrow}
            </Badge>
            <CardTitle className="display-font text-4xl leading-none text-slate-950">
              {videoFeature.title}
            </CardTitle>
            <CardDescription className="text-base leading-7 text-slate-600">
              {videoFeature.description}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="overflow-hidden rounded-[24px] border border-slate-200 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                className="aspect-video w-full"
                referrerPolicy="strict-origin-when-cross-origin"
                src={videoFeature.embedUrl}
                title="TJ Ware for Congress YouTube video feed"
              />
            </div>
            <ButtonLink href={videoFeature.ctaHref} variant="light">
              {videoFeature.ctaLabel}
            </ButtonLink>
          </CardContent>
        </Card>
      </motion.section>

      <motion.section
        animate="visible"
        className="grid gap-8"
        initial="hidden"
        variants={revealIn}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-3">
            <Badge>Campaign priorities</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              A cleaner public argument for why TJ is running and what he will fight for.
            </h2>
            <p className="text-base leading-8 text-slate-300">
              The strongest campaign sites keep the homepage tight: a persuasive story, a few
              memorable priorities, and obvious next steps.
            </p>
          </div>
          <ButtonLink href="/policy" variant="secondary">
            Explore the policy agenda
          </ButtonLink>
        </div>

        <div className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
          {homepageIssueCards.map((card) => (
            <Card key={card.title}>
              <CardHeader>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                  {card.eyebrow}
                </p>
                <CardTitle>{card.title}</CardTitle>
                <CardDescription>{card.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </motion.section>

      <motion.section
        animate="visible"
        className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]"
        initial="hidden"
        variants={revealIn}
      >
        <Card className="overflow-hidden">
          <img
            alt="TJ Ware meeting supporters and community leaders"
            className="h-full min-h-[24rem] w-full object-cover"
            src={campaignProfile.workingImage}
          />
        </Card>

        <div className="grid gap-6">
          <div className="space-y-3">
            <Badge>Built for TX-24</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              A congressional campaign that feels local, present, and impossible to confuse with a template.
            </h2>
            <p className="text-base leading-8 text-slate-300">
              District credibility comes from real communities, real pressure points, and a campaign
              that behaves like it plans to govern.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {districtSignals.map((signal) => (
              <Card key={signal.title}>
                <CardHeader>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                    {signal.eyebrow}
                  </p>
                  <CardTitle className="text-xl">{signal.title}</CardTitle>
                  <CardDescription>{signal.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>

          <Card className="border-[rgba(242,205,142,0.08)] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))] p-5">
            <div className="flex items-start gap-3">
              <MapPinned className="mt-1 h-5 w-5 text-[var(--gold-soft)]" />
              <div className="space-y-3">
                <p className="text-sm font-semibold uppercase tracking-[0.14em] text-slate-200">
                  Communities across TX-24
                </p>
                <div className="flex flex-wrap gap-2">
                  {tx24Communities.map((community) => (
                    <span
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-slate-200"
                      key={community}
                    >
                      {community}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        </div>
      </motion.section>

      <motion.section
        animate="visible"
        className="grid gap-8"
        initial="hidden"
        variants={revealIn}
      >
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl space-y-3">
            <Badge>Proof and action</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              Show the public record, then make the next action impossible to miss.
            </h2>
            <p className="text-base leading-8 text-slate-300">
              Credibility should rise before pressure does. That is how premium campaign sites earn
              support without feeling desperate.
            </p>
          </div>
          <ButtonLink href="/media" variant="secondary">
            Open media and press
          </ButtonLink>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
          <div className="grid gap-6">
            {homepagePressCards.map((item) => (
              <Card key={item.title}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <Badge variant="muted">{item.outlet}</Badge>
                    <ShieldCheck className="h-5 w-5 text-[var(--gold-soft)]" />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.summary}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ButtonLink href={item.href} variant="ghost">
                    Review source
                    <ArrowRight className="h-4 w-4" />
                  </ButtonLink>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {homepageActionCards.map((card) => (
              <Card key={card.title}>
                <CardHeader>
                  <div className="flex items-center justify-between gap-3">
                    <Badge>{card.eyebrow}</Badge>
                    {card.eyebrow === "Donate" ? (
                      <Sparkles className="h-5 w-5 text-[var(--gold-soft)]" />
                    ) : card.eyebrow === "Volunteer" ? (
                      <CalendarDays className="h-5 w-5 text-[var(--gold-soft)]" />
                    ) : (
                      <ArrowRight className="h-5 w-5 text-[var(--gold-soft)]" />
                    )}
                  </div>
                  <CardTitle>{card.title}</CardTitle>
                  <CardDescription>{card.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ButtonLink href={card.href} variant={card.eyebrow === "Donate" ? "primary" : "secondary"}>
                    {card.ctaLabel}
                  </ButtonLink>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section
        animate="visible"
        className="rounded-[36px] border border-[rgba(242,205,142,0.18)] bg-[linear-gradient(135deg,rgba(18,31,58,0.92),rgba(8,14,28,0.96))] p-8 shadow-[0_34px_90px_rgba(2,8,20,0.44)] sm:p-10"
        initial="hidden"
        variants={revealIn}
      >
        <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div className="space-y-4">
            <Badge>{finalCampaignCTA.eyebrow}</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              {finalCampaignCTA.title}
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              {finalCampaignCTA.description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:justify-end">
            <ButtonLink href="/donate" size="lg">
              Donate
            </ButtonLink>
            <ButtonLink href="/action/volunteer" size="lg" variant="secondary">
              Volunteer
            </ButtonLink>
            <ButtonLink href={campaignProfile.actionLinks.speakEmail} size="lg" variant="ghost">
              Invite TJ
            </ButtonLink>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

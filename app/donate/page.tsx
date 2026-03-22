import { PublicPageShell } from "@/components/site/public-page-shell";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  donationTiers,
  donationTrustPoints,
  donationUses,
  donorPaths,
} from "@/lib/site-content";

const donationNextSteps = [
  {
    title: "Pair your gift with field support",
    description: "Move directly from giving into volunteer shifts, event help, or visibility support.",
    href: "/action/volunteer",
    cta: "Volunteer too",
  },
  {
    title: "Turn support into neighborhood presence",
    description: "Request signs, merch, and local visibility so support is visible in the district.",
    href: "/campaign-merch",
    cta: "Request signs",
  },
  {
    title: "Stay close to campaign momentum",
    description: "Join the supporter list so finance is connected to field, media, and events.",
    href: "/take-action",
    cta: "Join the list",
  },
];

export default function DonatePage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <Badge className="w-fit">Donate</Badge>
          <p className="text-base leading-7 text-slate-300">
            The campaign already has trusted contribution rails in place. This page makes the ask cleaner, more confident, and easier to act on.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={donorPaths[0].href}>{donorPaths[0].ctaLabel}</ButtonLink>
            <ButtonLink href={donorPaths[1].href} variant="secondary">
              {donorPaths[1].ctaLabel}
            </ButtonLink>
          </div>
        </div>
      }
      description="Donation pages should feel direct, high-trust, and friction-light. The rebuild keeps the existing processors but packages them inside a much stronger campaign surface."
      eyebrow="Fund the campaign"
      title="A premium fundraising page with clearer hierarchy and more confidence."
    >
      <section className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {donationTiers.map((tier) => (
          <Card key={tier.amount}>
            <CardHeader>
              <p className="display-font text-4xl leading-none text-white">{tier.amount}</p>
              <CardTitle className="text-xl">{tier.title}</CardTitle>
              <CardDescription>{tier.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ButtonLink className="w-full" href={tier.href} variant="secondary">
                {tier.ctaLabel}
              </ButtonLink>
            </CardContent>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
          <CardHeader>
            <Badge className="w-fit" variant="light">
              Trust and clarity
            </Badge>
            <CardTitle className="display-font text-4xl leading-none text-slate-950">
              Support should feel secure, clear, and connected to real campaign work.
            </CardTitle>
            <CardDescription className="text-base leading-7 text-slate-600">
              Fundraising gets stronger when supporters understand where the money goes and why the experience feels trustworthy.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {donationTrustPoints.map((item) => (
                <div
                  className="rounded-[20px] border border-slate-200 bg-white px-4 py-4 text-sm leading-7 text-slate-600 shadow-[0_12px_28px_rgba(15,23,42,0.06)]"
                  key={item}
                >
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 md:grid-cols-2">
          {donationUses.map((item) => (
            <Card key={item}>
              <CardHeader>
                <Badge className="w-fit">Campaign use</Badge>
                <CardDescription className="text-base leading-7 text-slate-200">{item}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {donationNextSteps.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <ButtonLink href={item.href} variant="secondary">
                {item.cta}
              </ButtonLink>
            </CardContent>
          </Card>
        ))}
      </section>

      <Card className="border-[rgba(242,205,142,0.16)]">
        <CardContent className="flex flex-col gap-6 p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <Badge>Support now</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              Help the campaign move faster, communicate better, and show up stronger across the district.
            </h2>
            <p className="text-base leading-8 text-slate-300">
              A premium fundraising experience should never hide the ask. It should make the ask feel more trustworthy and easier to act on.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={donorPaths[0].href} size="lg">
              {donorPaths[0].ctaLabel}
            </ButtonLink>
            <ButtonLink href={donorPaths[1].href} size="lg" variant="secondary">
              {donorPaths[1].ctaLabel}
            </ButtonLink>
            <ButtonLink href="/action/volunteer" size="lg" variant="ghost">
              Volunteer instead
            </ButtonLink>
          </div>
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

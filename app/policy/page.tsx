import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  actionLinks,
  featuredPolicies,
  opposePoints,
  policyThemes,
  supportPoints,
} from "@/lib/site-content";

const policyFrames = [
  {
    title: "Grounded in lived experience",
    description:
      "The strongest parts of this platform are the ones that connect directly to TJ’s work, service, and advocacy background.",
  },
  {
    title: "Built for scanability",
    description:
      "Voters should be able to understand the whole agenda without wading through one long, builder-style wall of policy text.",
  },
  {
    title: "Open to civic input",
    description:
      "A serious campaign site should make it easy for supporters to share legislative ideas and stay close to issue updates.",
  },
];

export default function PolicyPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <Badge className="w-fit">Policy architecture</Badge>
          <p className="text-base leading-7 text-slate-300">
            The agenda is organized around a few disciplined themes, sharper featured proposals, and a cleaner public contrast.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/donate">Fuel the campaign</ButtonLink>
            <ButtonLink href={actionLinks.email} variant="secondary">
              Share an idea
            </ButtonLink>
          </div>
        </div>
      }
      description="The live site already carries a substantial legislative slate. The real upgrade is turning that substance into a clearer, more premium public information system."
      eyebrow="Issues and policy"
      title="Policy depth that feels authored, organized, and campaign-grade."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {policyFrames.map((frame) => (
          <Card key={frame.title}>
            <CardHeader>
              <CardTitle className="text-xl">{frame.title}</CardTitle>
              <CardDescription>{frame.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2 xl:grid-cols-4">
        {policyThemes.map((theme) => (
          <Card key={theme.title}>
            <CardHeader>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
                {theme.eyebrow}
              </p>
              <CardTitle className="text-xl">{theme.title}</CardTitle>
              <CardDescription>{theme.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.96fr_1.04fr]">
        <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
          <CardHeader>
            <Badge className="w-fit" variant="light">
              Publicly supports
            </Badge>
            <CardTitle className="display-font text-4xl leading-none text-slate-950">
              A working-family platform anchored in fairness, healthcare, education, and accountability.
            </CardTitle>
            <CardDescription className="text-base leading-7 text-slate-600">
              The support side of the platform should feel broad, legible, and rooted in real district stakes.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {supportPoints.map((item) => (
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

        <Card>
          <CardHeader>
            <Badge className="w-fit">Publicly rejects</Badge>
            <CardTitle className="display-font text-4xl leading-none">
              A cleaner contrast with corruption, extremism, and political gaslighting.
            </CardTitle>
            <CardDescription className="text-base leading-7">
              The contrast side of the platform should sound disciplined, values-driven, and harder to confuse with generic campaign noise.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-3">
              {opposePoints.map((item) => (
                <div className="rounded-[20px] border border-white/10 bg-white/5 px-4 py-4 text-sm leading-7 text-slate-300" key={item}>
                  {item}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {featuredPolicies.map((policy) => (
          <Card key={policy.title}>
            <CardHeader>
              <Badge className="w-fit">Featured proposal</Badge>
              <CardTitle>{policy.title}</CardTitle>
              <CardDescription>{policy.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card className="border-[rgba(242,205,142,0.16)]">
        <CardContent className="grid gap-8 p-8 sm:p-10 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Badge>Issue updates</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              Have a legislative suggestion the campaign should hear?
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              Send the campaign your idea directly, or join the list so policy updates and district
              issue briefings come to you first.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={actionLinks.email}>Share your idea</ButtonLink>
              <ButtonLink href="/donate" variant="secondary">
                Donate
              </ButtonLink>
            </div>
          </div>
          <SupporterCaptureForm
            description="Join for issue updates, district briefings, and policy-specific action asks."
            source="policy_page_capture"
            sourcePage="/policy"
            title="Get issue updates"
          />
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

import { PublicPageShell } from "@/components/site/public-page-shell";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  actionLinks,
  imageUrls,
  mediaMoments,
  pressHighlights,
  siteMeta,
} from "@/lib/site-content";

const mediaAngles = [
  {
    title: "Service over theater",
    description:
      "The best coverage reinforces a candidate who is visible in moments of public pressure, not just present when politics gets performative.",
  },
  {
    title: "Operator fluency",
    description:
      "Long-form interviews matter because they make the campaign sound comfortable with details, tradeoffs, and real-world problem solving.",
  },
  {
    title: "Local relevance",
    description:
      "The media story gets stronger when it stays tied to North Texas concerns, community pressure points, and district-level realities.",
  },
];

export default function MediaPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <img
            alt={`${siteMeta.title} media and campaign event photography`}
            className="h-[20rem] w-full rounded-[24px] object-cover"
            src={imageUrls.summit}
          />
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={actionLinks.pressEmail}>Press inquiry</ButtonLink>
            <ButtonLink href={actionLinks.liveMediaHub} variant="secondary">
              Open live archive
            </ButtonLink>
          </div>
        </div>
      }
      description="The public archive is deeper than the old presentation suggested. This version turns it into a more useful credibility surface for press, donors, and undecided visitors."
      eyebrow="Media and press"
      title="A cleaner stage for coverage, interviews, and campaign proof."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {mediaAngles.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {pressHighlights.map((item) => (
          <Card key={item.label}>
            <CardHeader className="gap-3">
              <Badge className="w-fit">{item.label}</Badge>
              <CardTitle className="text-3xl">{item.value}</CardTitle>
              <CardDescription>{item.detail}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        {mediaMoments.map((moment) => (
          <Card key={moment.title}>
            <CardHeader>
              <Badge className="w-fit">{moment.outlet}</Badge>
              <CardTitle>{moment.title}</CardTitle>
              <CardDescription>{moment.summary}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
        <CardContent className="flex flex-col gap-6 p-8 sm:p-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl space-y-4">
            <Badge className="w-fit" variant="light">
              Press ready
            </Badge>
            <h2 className="display-font text-4xl leading-none text-slate-950 sm:text-5xl">
              Need a quote, booking, or background conversation?
            </h2>
            <p className="text-base leading-8 text-slate-600">
              The redesigned media page keeps outreach friction low while preserving a clear path to the campaign&apos;s live archive and public record.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={actionLinks.pressEmail} variant="light">
              Email the campaign
            </ButtonLink>
            <ButtonLink href={actionLinks.liveMediaHub} variant="secondary">
              Open live archive
            </ButtonLink>
            <ButtonLink href={actionLinks.speakEmail} variant="ghost">
              Invite TJ
            </ButtonLink>
          </div>
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

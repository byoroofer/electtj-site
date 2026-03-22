import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { actionLinks, volunteerSteps, volunteerTracks } from "@/lib/site-content";

const volunteerBenefits = [
  {
    title: "Clear lane selection",
    description: "Supporters should know immediately whether they fit best in field, digital, events, or staffing support.",
  },
  {
    title: "Fast next-step clarity",
    description: "A premium volunteer page lowers hesitation by making the application and follow-up path obvious.",
  },
  {
    title: "Campaign-grade seriousness",
    description: "The page should make joining the team feel organized and real, not like a loose volunteer request.",
  },
];

export default function VolunteerPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <Badge className="w-fit">Volunteer</Badge>
          <p className="text-base leading-7 text-slate-300">
            The live site already has a volunteer and staff application. This rebuild gives it a higher-trust wrapper and a much clearer picture of where people fit.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={actionLinks.volunteer}>Apply now</ButtonLink>
            <ButtonLink href="/events" variant="secondary">
              Support events
            </ButtonLink>
          </div>
        </div>
      }
      description="A stronger volunteer funnel starts with clearer roles, stronger hierarchy, and a more premium first impression."
      eyebrow="Volunteer"
      title="A better volunteer funnel starts with clearer roles and a sharper campaign entry point."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {volunteerBenefits.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <div className="grid gap-4">
          {volunteerSteps.map((step, index) => (
            <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]" key={step.title}>
              <CardHeader>
                <Badge className="w-fit" variant="light">
                  Step {index + 1}
                </Badge>
                <CardTitle className="text-2xl text-slate-950">{step.title}</CardTitle>
                <CardDescription className="text-slate-600">{step.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {volunteerTracks.map((track) => (
            <Card key={track.title}>
              <CardHeader>
                <Badge className="w-fit">Volunteer lane</Badge>
                <CardTitle className="text-xl">{track.title}</CardTitle>
                <CardDescription>{track.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <Card className="border-[rgba(242,205,142,0.16)]">
        <CardContent className="grid gap-8 p-8 sm:p-10 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Badge>Join the team</Badge>
            <h2 className="display-font text-4xl leading-none text-white sm:text-5xl">
              Ready to help build visibility, momentum, and turnout?
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-300">
              Open the application now, or join the list so the campaign can route you into the right volunteer lane when timing is right.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={actionLinks.volunteer}>Open application</ButtonLink>
              <ButtonLink href="/donate" variant="secondary">
                Can&apos;t volunteer? Donate
              </ButtonLink>
            </div>
          </div>
          <SupporterCaptureForm
            description="Join for volunteer updates, field asks, and event staffing opportunities."
            source="volunteer_page_capture"
            sourcePage="/volunteer"
            title="Get volunteer updates"
          />
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

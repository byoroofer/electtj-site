import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { Badge } from "@/components/ui/badge";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { actionLinks } from "@/lib/site-content";

const hostingOptions = [
  {
    title: "Invite TJ to speak",
    description:
      "Community organizations, civic groups, neighborhood hosts, and coalitions should be able to request a conversation quickly.",
  },
  {
    title: "Host a supporter gathering",
    description:
      "Small house events and district meetups help the campaign feel present, local, and easier to trust.",
  },
  {
    title: "Coordinate volunteers",
    description:
      "Use the volunteer page to pair event attendance with outreach, visibility, and post-event follow-through.",
  },
];

const eventFormats = [
  {
    title: "Listening sessions",
    description: "Smaller gatherings focused on district pressure points and policy feedback.",
  },
  {
    title: "Neighborhood meetups",
    description: "Community-facing stops that build familiarity, signs, and volunteer momentum.",
  },
  {
    title: "Coalition conversations",
    description: "Targeted meetings with local leaders, operators, and civic hosts.",
  },
];

export default function EventsPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-4">
          <Badge className="w-fit">Current status</Badge>
          <p className="text-base leading-7 text-slate-300">
            Public event calendar coming soon. Until that is fully publishing, the strongest CTA is still an invite, volunteer offer, or local host request.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={actionLinks.speakEmail}>Invite TJ</ButtonLink>
            <ButtonLink href="/action/volunteer" variant="secondary">
              Volunteer for events
            </ButtonLink>
          </div>
        </div>
      }
      description="A premium events page should work even before a public calendar is packed. It still needs to feel alive, useful, and conversion-ready."
      eyebrow="Events"
      title="A smarter campaign events page that still works when the public calendar is light."
    >
      <section className="grid gap-6 md:grid-cols-3">
        {hostingOptions.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <Badge className="w-fit">Coalition building</Badge>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {eventFormats.map((item) => (
          <Card key={item.title}>
            <CardHeader>
              <CardTitle className="text-xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>

      <Card className="border-[rgba(242,205,142,0.12)] bg-[linear-gradient(180deg,rgba(248,244,237,0.98),rgba(243,239,231,0.96))]">
        <CardContent className="grid gap-8 p-8 sm:p-10 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="space-y-4">
            <Badge className="w-fit" variant="light">
              Event alerts
            </Badge>
            <h2 className="display-font text-4xl leading-none text-slate-950 sm:text-5xl">
              No public event listed yet does not mean there is no next step.
            </h2>
            <p className="max-w-2xl text-base leading-8 text-slate-600">
              Ask for a speaking appearance, offer to host a gathering, or join the events list so the next calendar drop lands with momentum.
            </p>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={actionLinks.speakEmail} variant="light">
                Invite TJ
              </ButtonLink>
              <ButtonLink href="/action/volunteer" variant="secondary">
                Join event volunteers
              </ButtonLink>
            </div>
          </div>
          <SupporterCaptureForm
            description="Join for event alerts, town hall invitations, and local campaign gatherings."
            source="events_page_capture"
            sourcePage="/events"
            title="Get event updates"
          />
        </CardContent>
      </Card>
    </PublicPageShell>
  );
}

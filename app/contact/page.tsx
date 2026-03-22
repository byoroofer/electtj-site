import { Mail, Mic, Phone } from "lucide-react";

import { PublicPageShell } from "@/components/site/public-page-shell";
import { SupporterCaptureForm } from "@/components/site/supporter-capture-form";
import { ButtonLink } from "@/components/ui/button-link";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { campaignProfile } from "@/lib/campaign-content";

export default function ContactPage() {
  return (
    <PublicPageShell
      aside={
        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--gold-soft)]">
            Contact lanes
          </p>
          <p className="text-base leading-7 text-slate-300">
            Use the campaign inbox for press, speaking invites, volunteer follow-up, and supporter questions.
          </p>
        </div>
      }
      description="Make it easy for supporters, press, coalition partners, and event hosts to reach the campaign without friction."
      eyebrow="Contact"
      title="One clear front door for campaign communication."
    >
      <div className="grid gap-6 xl:grid-cols-[0.94fr_1.06fr]">
        <div className="grid gap-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-[var(--gold-soft)]" />
                <CardTitle className="text-xl">General campaign contact</CardTitle>
              </div>
              <CardDescription>
                Best for supporter questions, district requests, and basic campaign communication.
              </CardDescription>
              <ButtonLink href={`mailto:${campaignProfile.siteMeta.email}`} variant="secondary">
                {campaignProfile.siteMeta.email}
              </ButtonLink>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Mic className="h-5 w-5 text-[var(--gold-soft)]" />
                <CardTitle className="text-xl">Press and speaking requests</CardTitle>
              </div>
              <CardDescription>
                Use the press lane for interviews, media inquiries, public remarks, and community invitations.
              </CardDescription>
              <div className="flex flex-wrap gap-3">
                <ButtonLink href={campaignProfile.actionLinks.pressEmail}>Press inquiry</ButtonLink>
                <ButtonLink href={campaignProfile.actionLinks.speakEmail} variant="secondary">
                  Invite TJ
                </ButtonLink>
              </div>
            </CardHeader>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-[var(--gold-soft)]" />
                <CardTitle className="text-xl">Campaign phone</CardTitle>
              </div>
              <CardDescription>
                For urgent coordination and direct campaign follow-up.
              </CardDescription>
              <ButtonLink href={campaignProfile.siteMeta.phoneHref} variant="ghost">
                {campaignProfile.siteMeta.phoneLabel}
              </ButtonLink>
            </CardHeader>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">Stay on the campaign list</CardTitle>
            <CardDescription>
              Join the supporter list here so the campaign can route you into updates, volunteer asks, and local events.
            </CardDescription>
          </CardHeader>
          <div className="px-6 pb-6 sm:px-7 sm:pb-7">
            <SupporterCaptureForm
              description="Supporter capture on the public site feeds the same campaign operating system used by staff."
              source="contact_page_capture"
              sourcePage="/contact"
              title="Join the campaign list"
            />
          </div>
        </Card>
      </div>
    </PublicPageShell>
  );
}

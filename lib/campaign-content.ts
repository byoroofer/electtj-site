import { actionLinks, imageUrls, siteMeta, socialLinks } from "@/lib/site-content";

export type CampaignNavItem = {
  href: string;
  label: string;
};

export type HeroMetric = {
  label: string;
  value: string;
};

export type FeatureCard = {
  eyebrow: string;
  title: string;
  description: string;
};

export type ActionCard = FeatureCard & {
  href: string;
  ctaLabel: string;
};

export type PressCard = {
  outlet: string;
  title: string;
  summary: string;
  href: string;
};

export const campaignPrimaryNavigation: CampaignNavItem[] = [
  { href: "/about-tj", label: "Meet TJ" },
  { href: "/policy", label: "Issues" },
  { href: "/cd-24", label: "TX-24" },
  { href: "/events", label: "Events" },
  { href: "/media", label: "Media" },
  { href: "/take-action", label: "Take Action" },
];

export const campaignSecondaryNavigation: CampaignNavItem[] = [
  { href: "/contact", label: "Contact" },
  { href: "/volunteer", label: "Volunteer" },
];

export const campaignFooterNavigation: CampaignNavItem[] = [
  ...campaignPrimaryNavigation,
  ...campaignSecondaryNavigation,
  { href: "/campaign-merch", label: "Merch" },
  { href: "/donate", label: "Donate" },
];

export const campaignCredibilityStrip = [
  "Marine Corps Iraq veteran",
  "Pilot, electrician, roofer, and small-business operator",
  "Consumer advocate and father of ten",
  "Local TV, radio, and long-form issue proof already in market",
];

export const homepageHeroMetrics: HeroMetric[] = [
  { value: "TX-24", label: "focused on one district and the communities inside it" },
  { value: "10", label: "children and a direct stake in the future of North Texas families" },
  { value: "2", label: "trusted contribution rails already live for supporters" },
  { value: "CBS + NBCDFW", label: "major public proof signals already on the record" },
];

export const homepagePillars: FeatureCard[] = [
  {
    eyebrow: "Credibility before ask",
    title: "Lead with service, work, and public trust instead of campaign theater.",
    description:
      "The homepage should make voters feel that TJ has lived a real life, taken real risks, and understands real pressure before it asks them for anything.",
  },
  {
    eyebrow: "District first",
    title: "Tie every message back to North Texas families, employers, and neighborhoods.",
    description:
      "Affordability, preparedness, healthcare, and accountability all land harder when they are grounded in TX-24 instead of generic national talking points.",
  },
  {
    eyebrow: "High-conviction action",
    title: "Make donating, volunteering, events, and supporter capture feel organized and premium.",
    description:
      "A serious campaign site turns momentum into clear next steps without looking desperate, cluttered, or consultant-made.",
  },
];

export const homepageIssueCards: FeatureCard[] = [
  {
    eyebrow: "Affordability",
    title: "Ease the pressure on housing, healthcare, and everyday family costs.",
    description:
      "Position TJ as a practical advocate for middle-class breathing room, fair housing, and real healthcare access instead of slogans.",
  },
  {
    eyebrow: "Accountability",
    title: "Push back on corruption, insider abuse, and public deception.",
    description:
      "Term limits, anti-stock-trading rules, truth in government, and clean campaign practices sharpen the trust contrast immediately.",
  },
  {
    eyebrow: "Preparedness",
    title: "Treat infrastructure, disaster response, and food security like governing responsibilities.",
    description:
      "The public record already supports this lane. Use it to show TJ as an operator who shows up when conditions get hard.",
  },
  {
    eyebrow: "North Texas growth",
    title: "Support builders, workers, and employers without selling out the public.",
    description:
      "The economic message works best when it sounds grounded in work, logistics, small business, and responsible district growth.",
  },
];

export const homepageActionCards: ActionCard[] = [
  {
    eyebrow: "Donate",
    title: "Fund field, digital, events, and district visibility.",
    description:
      "Use a clean donor path that feels trusted, direct, and serious instead of aggressive or spammy.",
    href: "/donate",
    ctaLabel: "Donate now",
  },
  {
    eyebrow: "Volunteer",
    title: "Join neighborhood outreach, digital response, and coalition organizing.",
    description:
      "Make it easy for supporters to move from passive interest to meaningful campaign work in one step.",
    href: "/action/volunteer",
    ctaLabel: "Join the campaign",
  },
  {
    eyebrow: "Stay informed",
    title: "Get campaign updates, action asks, and event invites built around TX-24.",
    description:
      "The list-building surface should feel premium and useful, not like a low-trust lead trap.",
    href: "/take-action",
    ctaLabel: "Join the list",
  },
];

export const homepagePressCards: PressCard[] = [
  {
    outlet: "CBS News Texas",
    title: "Flood coverage showed TJ on the ground when communities were under pressure.",
    summary:
      "The most persuasive proof is not campaign copy. It is public evidence of visible action during real district stress.",
    href: "/media",
  },
  {
    outlet: "NBCDFW",
    title: "Storm response reinforced a preparedness and service-oriented public profile.",
    summary:
      "Those clips help the campaign sound like a serious operating organization rather than a fundraising wrapper.",
    href: "/media",
  },
  {
    outlet: "YouTube",
    title: "Long-form conversations add depth on insurance, advocacy, and policy.",
    summary:
      "The campaign already has enough long-form material to support a richer media and persuasion layer across the site.",
    href: "https://www.youtube.com/@TJWareForCongress",
  },
];

export const tx24Communities = [
  "Addison",
  "Arlington",
  "Carrollton",
  "Coppell",
  "Dallas",
  "Euless",
  "Fort Worth",
  "Frisco",
  "Grapevine",
  "Lewisville",
  "Richardson",
  "Southlake",
];

export const districtSignals: FeatureCard[] = [
  {
    eyebrow: "Families under pressure",
    title: "North Texas households need relief that feels practical, not performative.",
    description:
      "Frame the campaign around rent, mortgages, insurance, childcare, healthcare, and the cost of simply staying afloat.",
  },
  {
    eyebrow: "Employers and operators",
    title: "District growth should reward builders and workers, not just insiders.",
    description:
      "TJ’s background lets the economic message sound more grounded in work and execution than in consultant rhetoric.",
  },
  {
    eyebrow: "Prepared communities",
    title: "Weather, infrastructure, and emergency readiness are credibility issues.",
    description:
      "Use the public-service proof to reinforce that governing competence matters in everyday life, not only in crisis.",
  },
];

export const finalCampaignCTA = {
  eyebrow: "Join the campaign",
  title: "Build the most disciplined congressional campaign in North Texas.",
  description:
    "Donate, volunteer, invite TJ, or join the list. The site should make every next step feel real, organized, and worth trusting.",
};

export const videoFeature = {
  eyebrow: "Featured campaign video",
  title: "A sharper introduction to TJ, his story, and why this race matters now.",
  description:
    "Use the official channel as a living proof surface so voters can hear TJ speak in full sentences, not just in slogans.",
  embedUrl:
    "https://www.youtube-nocookie.com/embed?listType=user_uploads&list=UC1MfrxD6P_ZtXzWq35UoriA",
  ctaHref: "https://www.youtube.com/@TJWareForCongress",
  ctaLabel: "Open the channel",
};

export const supporterCaptureInterests = [
  "General updates",
  "Volunteer opportunities",
  "Events and town halls",
  "Rapid response actions",
  "Policy and district updates",
];

export const footerActionLinks = [
  { href: "/donate", label: "Donate" },
  { href: "/action/volunteer", label: "Volunteer" },
  { href: actionLinks.survey, label: "Take the voter survey" },
  { href: actionLinks.requestSign, label: "Request yard signs" },
  { href: actionLinks.speakEmail, label: "Invite TJ" },
];

export const footerLegalLinks = [
  { href: "/contact", label: "Contact" },
  { href: actionLinks.pressEmail, label: "Press" },
];

export const campaignProfile = {
  heroImage: imageUrls.hero,
  workingImage: imageUrls.summit,
  districtImage: imageUrls.district,
  logo: imageUrls.logo,
  socials: socialLinks,
  siteMeta,
  actionLinks,
};

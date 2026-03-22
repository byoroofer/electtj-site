import { actionLinks } from "@/lib/site-content";

export type ActionLandingPage = {
  slug: string;
  eyebrow: string;
  title: string;
  description: string;
  summary: string;
  bullets: string[];
  proofPoints: string[];
  primaryAction: {
    href: string;
    label: string;
  };
  secondaryAction?: {
    href: string;
    label: string;
  };
};

export const actionLandingPages: ActionLandingPage[] = [
  {
    slug: "volunteer",
    eyebrow: "Volunteer",
    title: "Join the field, digital, and community work that moves a modern campaign.",
    description:
      "The campaign needs disciplined help across outreach, events, signs, coalition support, and rapid-response communication.",
    summary:
      "Make the volunteer path feel like joining an organized team, not dropping a name into a black box.",
    bullets: [
      "Neighborhood canvassing and voter contact",
      "Event staffing and coalition logistics",
      "Digital distribution and rapid response",
      "Paid staff interest and campaign operations support",
    ],
    proofPoints: [
      "Existing volunteer application already live",
      "District-first campaign with visible event and outreach needs",
      "Clear lane for both field and digital contributors",
    ],
    primaryAction: {
      href: actionLinks.volunteer,
      label: "Open the volunteer application",
    },
    secondaryAction: {
      href: "/take-action",
      label: "See more ways to help",
    },
  },
  {
    slug: "survey",
    eyebrow: "Voter survey",
    title: "Tell the campaign what matters most where you live in TX-24.",
    description:
      "A strong district campaign listens visibly. The survey is one of the cleanest low-friction ways for supporters and undecided voters to shape the conversation.",
    summary:
      "Use the survey landing page as a persuasion surface, not just a utility link.",
    bullets: [
      "Collect neighborhood-level issue priorities",
      "Capture supporter data with clear consent",
      "Route respondents into follow-up segments and invites",
      "Keep the campaign visibly responsive to district concerns",
    ],
    proofPoints: [
      "Lower friction than donation or volunteer asks",
      "Useful for both persuasion and supporter segmentation",
      "Natural follow-up into email, events, and volunteer lanes",
    ],
    primaryAction: {
      href: actionLinks.survey,
      label: "Take the voter survey",
    },
    secondaryAction: {
      href: "/contact",
      label: "Contact the campaign",
    },
  },
  {
    slug: "invite-tj",
    eyebrow: "Invite TJ",
    title: "Bring TJ into the rooms, neighborhoods, and coalitions that shape this race.",
    description:
      "Speaking invitations and community requests signal seriousness. They also help the campaign meet voters in trusted environments.",
    summary:
      "This route should feel civic and premium, not like a generic contact form buried in the footer.",
    bullets: [
      "Speaking requests",
      "Community meetings and neighborhood visits",
      "Coalition conversations and town halls",
      "Faith, civic, and business-community invitations",
    ],
    proofPoints: [
      "Direct tie to district presence and earned trust",
      "Useful for both voter contact and local press moments",
      "Reinforces campaign legitimacy beyond donation asks",
    ],
    primaryAction: {
      href: actionLinks.speakEmail,
      label: "Invite TJ",
    },
    secondaryAction: {
      href: "/events",
      label: "View campaign events",
    },
  },
  {
    slug: "yard-signs",
    eyebrow: "Yard signs",
    title: "Turn support into visible district presence across North Texas.",
    description:
      "Signs, merch, and neighborhood visibility matter more when they feel coordinated, timely, and campaign-grade.",
    summary:
      "Treat sign requests like a real organizing lane, not an afterthought.",
    bullets: [
      "Request free or supported sign delivery in DFW",
      "Coordinate neighborhood visibility with events",
      "Pair visible support with volunteer follow-up",
      "Encourage small-dollar contributions without pressure",
    ],
    proofPoints: [
      "Connects donor and volunteer momentum",
      "Improves district visibility in the real world",
      "Creates a clean operational handoff for staff",
    ],
    primaryAction: {
      href: actionLinks.requestSign,
      label: "Request yard signs",
    },
    secondaryAction: {
      href: "/campaign-merch",
      label: "Explore campaign merch",
    },
  },
];

export function getActionLandingPage(slug: string) {
  return actionLandingPages.find((page) => page.slug === slug);
}

import type { LucideIcon } from "lucide-react";
import {
  Archive,
  ClipboardList,
  Database,
  FileStack,
  FolderKanban,
  Gauge,
  Mail,
  Megaphone,
  MessagesSquare,
  Search,
  Settings,
  ShieldCheck,
  Users,
  UserRoundPlus,
} from "lucide-react";

export type AdminSection = {
  slug: string;
  label: string;
  description: string;
  icon: LucideIcon;
};

export const adminSections: AdminSection[] = [
  {
    slug: "supporters",
    label: "Supporters / CRM",
    description: "Master supporter records, segmentation, notes, and district relevance.",
    icon: Users,
  },
  {
    slug: "email-subscribers",
    label: "Email Subscribers",
    description: "TX-24 list health, Mailchimp sync state, and signup quality.",
    icon: Mail,
  },
  {
    slug: "volunteers",
    label: "Volunteers",
    description: "Volunteer pipeline, staffing interest, and deployment status.",
    icon: UserRoundPlus,
  },
  {
    slug: "outreach",
    label: "Outreach",
    description: "Campaigns, timelines, follow-ups, and contact-level activity.",
    icon: MessagesSquare,
  },
  {
    slug: "research",
    label: "Research",
    description: "Targets, findings, sources, and exportable research memos.",
    icon: Search,
  },
  {
    slug: "opposition-research",
    label: "Opposition Research",
    description: "Entity tracking, source capture, and contrast preparation.",
    icon: ShieldCheck,
  },
  {
    slug: "archive",
    label: "Archive / Wayback",
    description: "Archived pages, snapshot comparisons, and source preservation.",
    icon: Archive,
  },
  {
    slug: "social-publishing",
    label: "Social Publishing",
    description: "Drafts, approvals, rapid response, and channel-ready posts.",
    icon: Megaphone,
  },
  {
    slug: "content-library",
    label: "Content Library",
    description: "Reusable assets, document sets, media, and issue kits.",
    icon: FolderKanban,
  },
  {
    slug: "events",
    label: "Events",
    description: "Calendar, RSVP signals, event ops, and turnout monitoring.",
    icon: ClipboardList,
  },
  {
    slug: "imports",
    label: "Imports",
    description: "CSV ingestion, validation, dedupe, and import health.",
    icon: Database,
  },
  {
    slug: "settings",
    label: "Settings",
    description: "Roles, sync settings, campaign defaults, and environment status.",
    icon: Settings,
  },
  {
    slug: "audit-logs",
    label: "Audit Logs",
    description: "Operational visibility across edits, syncs, imports, and research.",
    icon: FileStack,
  },
];

export function getAdminSection(slug: string) {
  return adminSections.find((section) => section.slug === slug);
}

export const adminOverviewLink = {
  slug: "",
  label: "Overview",
  description: "Campaign operations pulse, critical queues, and system health.",
  icon: Gauge,
};

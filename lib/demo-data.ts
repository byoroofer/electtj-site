export type DashboardMetric = {
  label: string;
  value: string;
  detail: string;
};

export type DashboardCard = {
  title: string;
  description: string;
  points: string[];
};

export type TimelineItem = {
  title: string;
  detail: string;
  time: string;
  tone?: "default" | "success" | "warning" | "danger";
};

export type DataCell = {
  label: string;
  tone?: "default" | "success" | "warning" | "danger" | "muted";
};

export type TableColumn = {
  key: string;
  label: string;
};

export type TableRow = {
  id: string;
  cells: Record<string, DataCell>;
};

export type AdminModuleContent = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction: string;
  secondaryAction: string;
  metrics: DashboardMetric[];
  highlights: DashboardCard[];
  filters: string[];
  columns: TableColumn[];
  rows: TableRow[];
};

export const adminOverviewMetrics: DashboardMetric[] = [
  {
    label: "Supporters in active universe",
    value: "14,286",
    detail: "Healthy top-of-funnel list with room for cleaner segmentation and follow-up.",
  },
  {
    label: "Volunteer prospects",
    value: "312",
    detail: "The new action architecture should push this higher without sacrificing quality.",
  },
  {
    label: "Open research targets",
    value: "47",
    detail: "District issues, stakeholders, and contrast work already have meaningful volume.",
  },
  {
    label: "Recent import accuracy",
    value: "98.1%",
    detail: "Dedupe and cleanup are working, but manual review still matters.",
  },
];

export const adminOverviewBoards: DashboardCard[] = [
  {
    title: "Conversion system",
    description: "Public capture, events, volunteer asks, and donations should flow into one CRM.",
    points: ["Premium supporter form", "Action landing pages", "Source attribution"],
  },
  {
    title: "Research system",
    description: "Research, archived pages, and findings should stay source-backed and exportable.",
    points: ["Target ownership", "Archive links", "Timeline-ready notes"],
  },
  {
    title: "Publishing system",
    description: "Draft once, adapt by channel, and keep approval state obvious.",
    points: ["Rapid response queue", "Asset reuse", "Scheduling-ready metadata"],
  },
];

export const adminOverviewTimeline: TimelineItem[] = [
  {
    title: "Mailchimp sync review queued",
    detail: "126 fresh TX-24 emails ready for normalization and sync.",
    time: "9 minutes ago",
    tone: "warning",
  },
  {
    title: "Flood response clip approved",
    detail: "Three caption variants are ready for publishing.",
    time: "21 minutes ago",
    tone: "success",
  },
  {
    title: "New housing finding linked",
    detail: "Research attached source notes and issue tags.",
    time: "43 minutes ago",
  },
  {
    title: "Volunteer follow-up due",
    detail: "18 recent volunteer leads still need assignment.",
    time: "1 hour ago",
    tone: "danger",
  },
];

const commonColumns = {
  owner: { key: "owner", label: "Owner" },
  status: { key: "status", label: "Status" },
  updated: { key: "updated", label: "Updated" },
};

export const adminModuleContent: Record<string, AdminModuleContent> = {};

Object.assign(adminModuleContent, {
  supporters: {
    eyebrow: "CRM",
    title: "Supporter records, segmentation, and local context.",
    description:
      "The supporter module is the operational source of truth for donors, volunteers, notes, tags, and district relevance.",
    primaryAction: "Add supporter",
    secondaryAction: "Export segment",
    metrics: [
      { label: "Active supporters", value: "14,286", detail: "Core supporter universe after dedupe." },
      { label: "TX-24 matched", value: "82%", detail: "District relevance present on most records." },
      { label: "High-priority notes", value: "74", detail: "Records requiring organizer attention." },
    ],
    highlights: [
      {
        title: "Segment builder ready",
        description: "Use geography, tags, source, and consent state to build campaign lists.",
        points: ["City, ZIP, county", "Source attribution", "Consent and subscription status"],
      },
      {
        title: "Notes stay contextual",
        description: "Staff notes should travel with the supporter record instead of spreadsheets.",
        points: ["Organizer notes", "Donor context", "District annotations"],
      },
    ],
    filters: ["All supporters", "Likely donors", "TX-24 only", "Needs follow-up"],
    columns: [
      { key: "name", label: "Supporter" },
      { key: "location", label: "Location" },
      { key: "source", label: "Source" },
      commonColumns.status,
      commonColumns.owner,
    ],
    rows: [
      {
        id: "supporter-1",
        cells: {
          name: { label: "Ari Mendoza" },
          location: { label: "Irving, TX 75061" },
          source: { label: "Homepage capture" },
          status: { label: "Subscribed", tone: "success" },
          owner: { label: "Field" },
        },
      },
      {
        id: "supporter-2",
        cells: {
          name: { label: "Naomi Chen" },
          location: { label: "Carrollton, TX 75007" },
          source: { label: "Town hall sign-in" },
          status: { label: "Needs volunteer follow-up", tone: "warning" },
          owner: { label: "Organizing" },
        },
      },
      {
        id: "supporter-3",
        cells: {
          name: { label: "Micah Lawson" },
          location: { label: "Grapevine, TX 76051" },
          source: { label: "Policy landing page" },
          status: { label: "Major donor prospect" },
          owner: { label: "Finance" },
        },
      },
    ],
  },
  "email-subscribers": {
    eyebrow: "Email pipeline",
    title: "List health, Mailchimp sync state, and audience quality.",
    description:
      "This surface shows what subscribed cleanly, what needs manual review, and what is ready for campaign sends.",
    primaryAction: "Import CSV",
    secondaryAction: "Run sync",
    metrics: [
      { label: "Subscribed", value: "9,814", detail: "Confirmed deliverable audience." },
      { label: "Pending review", value: "126", detail: "Recent records flagged for cleanup." },
      { label: "Sync success", value: "99.2%", detail: "Last seven days of Mailchimp pushes." },
    ],
    highlights: [
      {
        title: "Source tagging matters",
        description: "Track whether growth is coming from events, homepage capture, surveys, or imports.",
        points: ["Homepage capture", "Survey", "Field signup", "Manual import"],
      },
      {
        title: "Compliance stays visible",
        description: "Surface unsubscribe state and consent clearly.",
        points: ["Subscribed", "Pending", "Unsubscribed"],
      },
    ],
    filters: ["Healthy", "Pending", "Sync errors", "Recent joins"],
    columns: [
      { key: "email", label: "Email" },
      { key: "source", label: "Source" },
      { key: "segment", label: "Segment" },
      commonColumns.status,
      { key: "lastSync", label: "Last sync" },
    ],
    rows: [
      {
        id: "email-1",
        cells: {
          email: { label: "shonda.b@sample.com" },
          source: { label: "Homepage capture" },
          segment: { label: "Dallas persuadables" },
          status: { label: "Subscribed", tone: "success" },
          lastSync: { label: "7 minutes ago" },
        },
      },
      {
        id: "email-2",
        cells: {
          email: { label: "trent.m@sample.com" },
          source: { label: "CSV import" },
          segment: { label: "Volunteer prospects" },
          status: { label: "Pending dedupe", tone: "warning" },
          lastSync: { label: "Not yet synced", tone: "muted" },
        },
      },
    ],
  },
  volunteers: {
    eyebrow: "Volunteer ops",
    title: "Pipeline volunteers into real work with visible ownership.",
    description:
      "Volunteer records should show interest, assignment state, and the next action so interest does not decay in the inbox.",
    primaryAction: "Assign volunteers",
    secondaryAction: "Create field shift",
    metrics: [
      { label: "New leads", value: "42", detail: "Captured in the last seven days." },
      { label: "Ready for assignment", value: "18", detail: "Qualified and waiting for outreach." },
      { label: "Field weekend staffed", value: "76%", detail: "Coverage for the next event cycle." },
    ],
    highlights: [
      {
        title: "Role clarity reduces drop-off",
        description: "People stay engaged when the next step is concrete and timely.",
        points: ["Field", "Digital", "Events", "Paid staff interest"],
      },
      {
        title: "Follow-up should be owned",
        description: "Every volunteer lead needs a named organizer or operator assigned.",
        points: ["Assigned owner", "Follow-up date", "Status notes"],
      },
    ],
    filters: ["All leads", "Unassigned", "Field ready", "Digital support"],
    columns: [
      { key: "name", label: "Volunteer" },
      { key: "lane", label: "Lane" },
      commonColumns.status,
      { key: "nextStep", label: "Next step" },
      commonColumns.owner,
    ],
    rows: [
      {
        id: "volunteer-1",
        cells: {
          name: { label: "Jillian Santos" },
          lane: { label: "Field + events" },
          status: { label: "Ready to assign", tone: "warning" },
          nextStep: { label: "Call before Saturday canvass" },
          owner: { label: "North Dallas field" },
        },
      },
      {
        id: "volunteer-2",
        cells: {
          name: { label: "Cedric Nguyen" },
          lane: { label: "Digital rapid response" },
          status: { label: "Active", tone: "success" },
          nextStep: { label: "Approve caption pack access" },
          owner: { label: "Content" },
        },
      },
    ],
  },
  outreach: {
    eyebrow: "Outreach system",
    title: "Track direct outreach, templates, and replies without losing the timeline.",
    description:
      "Campaign outreach should be searchable by contact, owner, campaign, and status so follow-ups actually happen.",
    primaryAction: "Create outreach campaign",
    secondaryAction: "Queue follow-ups",
    metrics: [
      { label: "Active campaigns", value: "8", detail: "Community, supporter, and leader outreach in flight." },
      { label: "Follow-up due", value: "27", detail: "High-signal records waiting on next touch." },
      { label: "Reply rate", value: "18.4%", detail: "Healthy response rate on recent batches." },
    ],
    highlights: [
      {
        title: "Status clarity matters",
        description: "Queued, sent, replied, and follow-up due should be visible per contact.",
        points: ["Owner assignment", "Template used", "Timeline context"],
      },
      {
        title: "One-off and batch work belong together",
        description: "Staff should not need two systems for targeted outreach vs larger pushes.",
        points: ["Templates", "Scheduling", "Searchable logs"],
      },
    ],
    filters: ["Queued", "Sent", "Replied", "Follow-up due"],
    columns: [
      { key: "contact", label: "Contact" },
      { key: "campaign", label: "Campaign" },
      commonColumns.status,
      commonColumns.owner,
      commonColumns.updated,
    ],
    rows: [
      {
        id: "outreach-1",
        cells: {
          contact: { label: "Grace Holloway" },
          campaign: { label: "TX-24 local leader meetings" },
          status: { label: "Follow-up due", tone: "warning" },
          owner: { label: "TJ + scheduler" },
          updated: { label: "32 minutes ago" },
        },
      },
      {
        id: "outreach-2",
        cells: {
          contact: { label: "Eddie Shah" },
          campaign: { label: "Volunteer recruiter series" },
          status: { label: "Replied", tone: "success" },
          owner: { label: "Organizing" },
          updated: { label: "1 hour ago" },
        },
      },
    ],
  },
});

Object.assign(adminModuleContent, {
  "content-library": {
    eyebrow: "Asset system",
    title: "Keep reusable creative, issue kits, and source docs searchable.",
    description:
      "A premium campaign needs one content library for photos, graphics, docs, quote sheets, and media-ready files.",
    primaryAction: "Upload asset",
    secondaryAction: "Create collection",
    metrics: [
      { label: "Stored assets", value: "486", detail: "Photos, clips, PDFs, and documents." },
      { label: "Issue kits", value: "12", detail: "Reusable issue-specific bundles." },
      { label: "Needs tagging", value: "21", detail: "Assets imported without clear taxonomy." },
    ],
    highlights: [
      {
        title: "Reuse beats rework",
        description: "Store evergreen campaign assets once and surface them everywhere.",
        points: ["Photos", "Graphics", "Docs"],
      },
      {
        title: "Taxonomy matters",
        description: "Tags and collections should make the right asset easy to find quickly.",
        points: ["Issue tags", "Event tags", "Press kits"],
      },
    ],
    filters: ["All assets", "Needs tagging", "Press-ready", "Video"],
    columns: [
      { key: "asset", label: "Asset" },
      { key: "type", label: "Type" },
      { key: "collection", label: "Collection" },
      commonColumns.status,
      commonColumns.updated,
    ],
    rows: [
      {
        id: "asset-1",
        cells: {
          asset: { label: "TJ portrait set" },
          type: { label: "Photo library" },
          collection: { label: "Homepage + press" },
          status: { label: "Approved", tone: "success" },
          updated: { label: "Yesterday" },
        },
      },
      {
        id: "asset-2",
        cells: {
          asset: { label: "Housing issue brief" },
          type: { label: "PDF" },
          collection: { label: "Policy kits" },
          status: { label: "Needs tagging", tone: "warning" },
          updated: { label: "Today" },
        },
      },
    ],
  },
  events: {
    eyebrow: "Events ops",
    title: "Calendar, RSVPs, turnout, and staff logistics in one view.",
    description:
      "The events module should support public listings and internal turnout operations without splitting the workflow.",
    primaryAction: "Create event",
    secondaryAction: "Review RSVPs",
    metrics: [
      { label: "Upcoming events", value: "7", detail: "Public and private events in the next two weeks." },
      { label: "Open RSVPs", value: "183", detail: "Current count across published events." },
      { label: "Invite requests", value: "9", detail: "Community requests waiting on confirmation." },
    ],
    highlights: [
      {
        title: "Events are trust surfaces",
        description: "Use event pages and RSVPs to show the campaign is active and local.",
        points: ["Public event cards", "Invite TJ path", "RSVP status"],
      },
      {
        title: "Operations stay close to the record",
        description: "The team should see hosts, RSVPs, and staffing context in the same place.",
        points: ["Capacity", "Location", "Owner"],
      },
    ],
    filters: ["Upcoming", "Published", "Draft", "Invite requests"],
    columns: [
      { key: "event", label: "Event" },
      { key: "city", label: "City" },
      commonColumns.status,
      { key: "rsvps", label: "RSVPs" },
      commonColumns.owner,
    ],
    rows: [
      {
        id: "event-1",
        cells: {
          event: { label: "North Irving meet-and-greet" },
          city: { label: "Irving" },
          status: { label: "Published", tone: "success" },
          rsvps: { label: "48 / 75" },
          owner: { label: "Field + schedule" },
        },
      },
      {
        id: "event-2",
        cells: {
          event: { label: "Small business listening roundtable" },
          city: { label: "Carrollton" },
          status: { label: "Draft", tone: "warning" },
          rsvps: { label: "Not open" },
          owner: { label: "Policy" },
        },
      },
    ],
  },
  imports: {
    eyebrow: "Import pipeline",
    title: "Bring CSVs and manual lists into the system with validation and dedupe.",
    description:
      "Import operations should show exactly what came in, what cleaned successfully, and what needs human review.",
    primaryAction: "Start import",
    secondaryAction: "Review failed rows",
    metrics: [
      { label: "Recent imports", value: "12", detail: "Completed in the last 30 days." },
      { label: "Rows flagged", value: "54", detail: "Records waiting on cleanup." },
      { label: "Import success", value: "98.1%", detail: "Rows processed without intervention." },
    ],
    highlights: [
      {
        title: "Operators need clarity",
        description: "Every import should expose file, source, row counts, and cleanup status.",
        points: ["Source tagging", "Validation", "Dedupe pipeline"],
      },
      {
        title: "Build for repeatability",
        description: "Imports should feel like a controlled workflow, not a risky one-off.",
        points: ["Sync logs", "Error review", "Audit trail"],
      },
    ],
    filters: ["All jobs", "Pending", "Completed", "Failed rows"],
    columns: [
      { key: "job", label: "Import job" },
      { key: "source", label: "Source" },
      commonColumns.status,
      { key: "rows", label: "Rows" },
      { key: "completed", label: "Completed" },
    ],
    rows: [
      {
        id: "import-1",
        cells: {
          job: { label: "Volunteer fair sign-ins" },
          source: { label: "CSV upload" },
          status: { label: "Completed", tone: "success" },
          rows: { label: "188 / 188" },
          completed: { label: "Today 10:04 AM" },
        },
      },
      {
        id: "import-2",
        cells: {
          job: { label: "Legacy TX-24 contact sheet" },
          source: { label: "Manual import" },
          status: { label: "Needs review", tone: "warning" },
          rows: { label: "452 / 506" },
          completed: { label: "In progress" },
        },
      },
    ],
  },
  settings: {
    eyebrow: "Configuration",
    title: "Roles, sync defaults, campaign metadata, and environment health.",
    description:
      "This surface keeps privileged configuration in one place, with clear visibility into what is ready or still in scaffold mode.",
    primaryAction: "Manage roles",
    secondaryAction: "Review integrations",
    metrics: [
      { label: "Admin roles", value: "6", detail: "Current scoped access roles configured." },
      { label: "Live integrations", value: "3", detail: "Supabase, donation links, and content feed." },
      { label: "Needs setup", value: "2", detail: "Mailchimp and archive sync credentials pending." },
    ],
    highlights: [
      {
        title: "Security stays explicit",
        description: "Make role scopes and service integrations obvious so operators understand risk.",
        points: ["Role-based access", "Server-only secrets", "Audit coverage"],
      },
      {
        title: "Production readiness is visible",
        description: "The team should know which modules are live and which are still in scaffold mode.",
        points: ["Env health", "Feature status", "Sync readiness"],
      },
    ],
    filters: ["Roles", "Integrations", "Environment", "Feature status"],
    columns: [
      { key: "setting", label: "Setting" },
      { key: "scope", label: "Scope" },
      commonColumns.status,
      commonColumns.owner,
      commonColumns.updated,
    ],
    rows: [
      {
        id: "setting-1",
        cells: {
          setting: { label: "Mailchimp audience sync" },
          scope: { label: "Email subscribers" },
          status: { label: "Needs credentials", tone: "warning" },
          owner: { label: "Operations" },
          updated: { label: "Setup pending" },
        },
      },
      {
        id: "setting-2",
        cells: {
          setting: { label: "Supabase auth + RLS" },
          scope: { label: "Admin portal" },
          status: { label: "Ready", tone: "success" },
          owner: { label: "Engineering" },
          updated: { label: "Today" },
        },
      },
    ],
  },
  "audit-logs": {
    eyebrow: "Operational audit",
    title: "Track the edits, imports, syncs, and research actions that matter.",
    description:
      "A campaign operating system needs a durable audit trail so staff can trust what changed and why.",
    primaryAction: "Filter logs",
    secondaryAction: "Export activity",
    metrics: [
      { label: "Events recorded", value: "2,184", detail: "Edits, syncs, imports, and research actions." },
      { label: "High-sensitivity actions", value: "34", detail: "Deletes, role changes, and source updates." },
      { label: "Retention", value: "90 days", detail: "Current demo retention window." },
    ],
    highlights: [
      {
        title: "Trust the system",
        description: "Critical admin actions should always produce a searchable record.",
        points: ["Imports", "Deletes", "Syncs", "Research actions"],
      },
      {
        title: "Useful, not noisy",
        description: "Logs should be filterable by module, actor, and action type.",
        points: ["Actor", "Module", "Result"],
      },
    ],
    filters: ["All activity", "Imports", "Research", "Role changes"],
    columns: [
      { key: "action", label: "Action" },
      { key: "module", label: "Module" },
      { key: "actor", label: "Actor" },
      commonColumns.status,
      { key: "time", label: "Time" },
    ],
    rows: [
      {
        id: "audit-1",
        cells: {
          action: { label: "CSV import completed" },
          module: { label: "Imports" },
          actor: { label: "Demo Operator" },
          status: { label: "Success", tone: "success" },
          time: { label: "10:04 AM" },
        },
      },
      {
        id: "audit-2",
        cells: {
          action: { label: "Archive note edited" },
          module: { label: "Archive / Wayback" },
          actor: { label: "Research desk" },
          status: { label: "Saved" },
          time: { label: "9:43 AM" },
        },
      },
    ],
  },
});

Object.assign(adminModuleContent, {
  research: {
    eyebrow: "Research workspace",
    title: "Targets, findings, sources, and attachments structured for use.",
    description:
      "Research should stay readable, exportable, and tied to sources so staff can build messaging from evidence, not memory.",
    primaryAction: "Create research target",
    secondaryAction: "Add finding",
    metrics: [
      { label: "Active targets", value: "47", detail: "District stakeholders and issues under review." },
      { label: "Fresh findings", value: "13", detail: "Added in the last three days." },
      { label: "Unlinked sources", value: "5", detail: "Need target assignment or cleanup." },
    ],
    highlights: [
      {
        title: "Evidence needs structure",
        description: "Every finding should store a source URL, summary, tags, and ownership.",
        points: ["Target link", "Timeline dates", "Attachment support"],
      },
      {
        title: "Use it for publishing too",
        description: "Strong research can flow directly into press prep and issue messaging.",
        points: ["Tags", "Exportable memo layout", "Cross-link to assets"],
      },
    ],
    filters: ["Active", "Needs review", "High priority", "Recent findings"],
    columns: [
      { key: "target", label: "Target" },
      { key: "finding", label: "Latest finding" },
      { key: "priority", label: "Priority" },
      commonColumns.owner,
      { key: "captured", label: "Captured" },
    ],
    rows: [
      {
        id: "research-1",
        cells: {
          target: { label: "Regional housing pressure" },
          finding: { label: "Institutional ownership trend summary added" },
          priority: { label: "High", tone: "warning" },
          owner: { label: "Research desk" },
          captured: { label: "Today" },
        },
      },
      {
        id: "research-2",
        cells: {
          target: { label: "Flood preparedness record" },
          finding: { label: "TV coverage and response notes linked" },
          priority: { label: "Active", tone: "success" },
          owner: { label: "Policy + press" },
          captured: { label: "Yesterday" },
        },
      },
    ],
  },
  "opposition-research": {
    eyebrow: "Contrast prep",
    title: "Opposition entities, sources, and archive-backed evidence.",
    description:
      "This module keeps contrast research organized without mixing it into the broader campaign knowledge base.",
    primaryAction: "Track entity",
    secondaryAction: "Save source",
    metrics: [
      { label: "Tracked entities", value: "19", detail: "Primary and adjacent contrast targets." },
      { label: "Open source reviews", value: "11", detail: "Items waiting on analysis." },
      { label: "Archive-linked notes", value: "34", detail: "Findings with historical context attached." },
    ],
    highlights: [
      {
        title: "Keep evidence durable",
        description: "Store snapshots, source URLs, and notes together so the context does not decay.",
        points: ["Entity summary", "Source links", "Research notes"],
      },
      {
        title: "Separate from public content",
        description: "This system should support staff work without leaking raw material into public pages.",
        points: ["Admin-only", "Tagged findings", "Controlled export"],
      },
    ],
    filters: ["Entities", "Sources", "Needs review", "Archived evidence"],
    columns: [
      { key: "entity", label: "Entity" },
      { key: "source", label: "Source" },
      commonColumns.status,
      commonColumns.owner,
      commonColumns.updated,
    ],
    rows: [
      {
        id: "oppo-1",
        cells: {
          entity: { label: "Opponent public statements" },
          source: { label: "Archived campaign page" },
          status: { label: "Tagged for memo", tone: "warning" },
          owner: { label: "Contrast research" },
          updated: { label: "3 hours ago" },
        },
      },
      {
        id: "oppo-2",
        cells: {
          entity: { label: "Outside group mailer" },
          source: { label: "Screenshot + PDF stored" },
          status: { label: "Captured", tone: "success" },
          owner: { label: "Archive desk" },
          updated: { label: "Today" },
        },
      },
    ],
  },
  archive: {
    eyebrow: "Archive / Wayback",
    title: "Public-web archival research with source preservation and comparison.",
    description:
      "Track URLs, saved snapshots, and current-vs-archived comparisons for campaign research and fact checking.",
    primaryAction: "Fetch snapshots",
    secondaryAction: "Save archive note",
    metrics: [
      { label: "Tracked URLs", value: "62", detail: "Public pages under active archive monitoring." },
      { label: "Saved snapshots", value: "214", detail: "Historical pages stored with context." },
      { label: "Comparison jobs", value: "9", detail: "Current vs archived checks in queue." },
    ],
    highlights: [
      {
        title: "Source preservation first",
        description: "Keep screenshots, PDFs, archived pages, and notes tied together cleanly.",
        points: ["Wayback snapshots", "URL history", "Research tags"],
      },
      {
        title: "Useful for messaging and verification",
        description: "Archived materials should support both rapid response and longer memos.",
        points: ["Date browsing", "Link to entities", "Current vs historical compare"],
      },
    ],
    filters: ["Tracked", "Needs compare", "Saved", "Tagged"],
    columns: [
      { key: "url", label: "URL" },
      { key: "snapshot", label: "Snapshot" },
      commonColumns.status,
      { key: "linkedTo", label: "Linked to" },
      { key: "saved", label: "Saved" },
    ],
    rows: [
      {
        id: "archive-1",
        cells: {
          url: { label: "Opponent campaign page" },
          snapshot: { label: "2025-11-14 snapshot" },
          status: { label: "Compared", tone: "success" },
          linkedTo: { label: "Opposition entity" },
          saved: { label: "PDF + screenshot" },
        },
      },
      {
        id: "archive-2",
        cells: {
          url: { label: "Regional issue microsite" },
          snapshot: { label: "2026-02-01 snapshot" },
          status: { label: "Needs notes", tone: "warning" },
          linkedTo: { label: "Housing research" },
          saved: { label: "Snapshot only" },
        },
      },
    ],
  },
  "social-publishing": {
    eyebrow: "Publishing ops",
    title: "Draft, review, and schedule campaign content without losing speed.",
    description:
      "Social publishing should support evergreen storytelling, rapid response, and issue explainers from one workspace.",
    primaryAction: "Draft post",
    secondaryAction: "Open calendar",
    metrics: [
      { label: "Drafts in review", value: "14", detail: "Posts waiting on approval or revision." },
      { label: "Rapid response queue", value: "5", detail: "Time-sensitive content needing attention." },
      { label: "Assets ready", value: "38", detail: "Photos, clips, and graphics approved for use." },
    ],
    highlights: [
      {
        title: "Draft once, adapt everywhere",
        description: "Build caption variants and channel selection into the authoring model.",
        points: ["Caption variants", "Channel selection", "Approval state"],
      },
      {
        title: "Speed with control",
        description: "Rapid response should be fast, but the operator should still see approvals.",
        points: ["Approval flow", "Scheduling fields", "Performance tracking"],
      },
    ],
    filters: ["Drafts", "Approved", "Scheduled", "Rapid response"],
    columns: [
      { key: "title", label: "Post" },
      { key: "channel", label: "Channel" },
      commonColumns.status,
      commonColumns.owner,
      { key: "scheduled", label: "Scheduled" },
    ],
    rows: [
      {
        id: "social-1",
        cells: {
          title: { label: "Affordability explainer clip" },
          channel: { label: "Instagram + TikTok" },
          status: { label: "In review", tone: "warning" },
          owner: { label: "Content lead" },
          scheduled: { label: "Pending" },
        },
      },
      {
        id: "social-2",
        cells: {
          title: { label: "Flood response reel" },
          channel: { label: "X + Facebook" },
          status: { label: "Approved", tone: "success" },
          owner: { label: "Rapid response" },
          scheduled: { label: "Tonight 6:30 PM" },
        },
      },
    ],
  },
});

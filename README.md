# ElectTJ Campaign Platform

ElectTJ is a full rebuild of `electtj.com` into a premium public campaign website plus a private campaign operating system for supporter management, research, outreach, publishing, events, and archival work.

This repository is intended to stand on its own for GitHub + Vercel deployment. It does not depend on a larger monorepo.

## Public information architecture

The rebuilt public campaign site includes:

- `/`
- `/about-tj`
- `/policy`
- `/cd-24`
- `/events`
- `/volunteer`
- `/donate`
- `/media`
- `/contact`
- `/take-action`
- `/action/[slug]`
- `/campaign-merch`

## Admin information architecture

The private campaign operating system is organized around:

- `Overview`
- `Supporters / CRM`
- `Email Subscribers`
- `Volunteers`
- `Outreach`
- `Research`
- `Opposition Research`
- `Archive / Wayback`
- `Social Publishing`
- `Content Library`
- `Events`
- `Imports`
- `Settings`
- `Audit Logs`

## Data model foundation

The first foundation migration creates these core tables:

- `profiles`
- `admin_roles`
- `supporters`
- `volunteers`
- `donors`
- `contacts_raw`
- `contacts_clean`
- `email_subscribers`
- `mailchimp_sync_log`
- `tags`
- `supporter_tags`
- `segments`
- `outreach_campaigns`
- `outreach_messages`
- `outreach_activity`
- `research_targets`
- `research_findings`
- `opposition_entities`
- `opposition_sources`
- `archived_pages`
- `archived_snapshots`
- `social_accounts`
- `social_posts`
- `content_assets`
- `import_jobs`
- `events`
- `event_rsvps`
- `audit_logs`

## App architecture

- `app/` for public and admin routes
- `components/ui/` for reusable UI primitives
- `components/site/` for public campaign sections and page shells
- `components/admin/` for dashboard shells, cards, forms, and module surfaces
- `lib/` for campaign content, admin access rules, demo data, helpers, and Supabase clients
- `supabase/migrations/` for database changes

## Environment variables

Create `.env.local` from `.env.example` with:

- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `SUPABASE_SERVICE_ROLE_KEY`
- `MAILCHIMP_API_KEY`
- `MAILCHIMP_AUDIENCE_ID`
- `MAILCHIMP_SERVER_PREFIX`
- `WAYBACK_API_BASE`
- `WAYBACK_AVAILABILITY_API`

## Local setup

1. Run `npm install`.
2. Create `.env.local` from `.env.example`.
3. Apply the SQL migration in `supabase/migrations/`.
4. Run `npm run dev`.

## Deployment notes

- import this repository into Vercel as its own project
- set the framework preset to Next.js
- configure environment variables in the Vercel project
- keep `SUPABASE_SERVICE_ROLE_KEY` server-only
- do not expose Mailchimp credentials to client code
- do not update `electtj.com` DNS until the rebuild is ready to replace the current live site

## Status note

Anything operating without Supabase configuration should be treated as demo-mode scaffolding until environment variables and migrations are applied.

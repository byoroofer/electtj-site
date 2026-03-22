create extension if not exists "pgcrypto";
create extension if not exists "citext";

create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  email citext unique,
  full_name text,
  avatar_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.admin_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(id) on delete cascade,
  role text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (user_id, role)
);

create or replace function public.current_user_is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.admin_roles
    where user_id = auth.uid()
      and role in ('owner', 'admin', 'research', 'operations', 'finance', 'content')
  );
$$;

create table if not exists public.supporters (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references public.profiles(id) on delete set null,
  first_name text,
  last_name text,
  email citext,
  phone text,
  city text,
  zip text,
  county text,
  source text,
  district_relevance text,
  consent_email boolean not null default false,
  consent_sms boolean not null default false,
  subscription_status text not null default 'pending',
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists supporters_email_unique on public.supporters (email) where email is not null;

create table if not exists public.volunteers (
  id uuid primary key default gen_random_uuid(),
  supporter_id uuid not null references public.supporters(id) on delete cascade,
  status text not null default 'new',
  interests text[] not null default '{}'::text[],
  availability jsonb not null default '{}'::jsonb,
  owner_id uuid references public.profiles(id) on delete set null,
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (supporter_id)
);

create table if not exists public.donors (
  id uuid primary key default gen_random_uuid(),
  supporter_id uuid not null references public.supporters(id) on delete cascade,
  latest_contribution_amount numeric(12,2),
  latest_contribution_at timestamptz,
  lifetime_total numeric(12,2) not null default 0,
  donor_source text,
  notes text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (supporter_id)
);

create table if not exists public.import_jobs (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references public.profiles(id) on delete set null,
  job_type text not null,
  source_label text,
  file_name text,
  status text not null default 'pending',
  rows_total integer not null default 0,
  rows_processed integer not null default 0,
  rows_failed integer not null default 0,
  started_at timestamptz,
  completed_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contacts_raw (
  id uuid primary key default gen_random_uuid(),
  import_job_id uuid references public.import_jobs(id) on delete set null,
  source text,
  raw_email text,
  raw_phone text,
  raw_payload jsonb not null default '{}'::jsonb,
  status text not null default 'received',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.contacts_clean (
  id uuid primary key default gen_random_uuid(),
  import_job_id uuid references public.import_jobs(id) on delete set null,
  supporter_id uuid references public.supporters(id) on delete set null,
  normalized_email citext,
  normalized_phone text,
  dedupe_key text,
  city text,
  zip text,
  county text,
  source text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create unique index if not exists contacts_clean_email_unique
  on public.contacts_clean (normalized_email)
  where normalized_email is not null;

create table if not exists public.email_subscribers (
  id uuid primary key default gen_random_uuid(),
  supporter_id uuid references public.supporters(id) on delete set null,
  email citext not null unique,
  status text not null default 'pending',
  source text,
  mailchimp_member_id text,
  last_synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.mailchimp_sync_log (
  id uuid primary key default gen_random_uuid(),
  subscriber_id uuid references public.email_subscribers(id) on delete cascade,
  action text not null,
  status text not null default 'queued',
  request_payload jsonb not null default '{}'::jsonb,
  response_payload jsonb not null default '{}'::jsonb,
  attempted_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  color text,
  scope text not null default 'supporter',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.supporter_tags (
  supporter_id uuid not null references public.supporters(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (supporter_id, tag_id)
);

create table if not exists public.segments (
  id uuid primary key default gen_random_uuid(),
  created_by uuid references public.profiles(id) on delete set null,
  name text not null unique,
  description text,
  rules jsonb not null default '{}'::jsonb,
  is_dynamic boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.outreach_campaigns (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  channel text not null,
  status text not null default 'draft',
  template_subject text,
  template_body text,
  send_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.outreach_messages (
  id uuid primary key default gen_random_uuid(),
  campaign_id uuid references public.outreach_campaigns(id) on delete cascade,
  supporter_id uuid references public.supporters(id) on delete set null,
  owner_id uuid references public.profiles(id) on delete set null,
  channel text not null,
  subject text,
  body text,
  status text not null default 'queued',
  provider_message_id text,
  scheduled_for timestamptz,
  sent_at timestamptz,
  replied_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.outreach_activity (
  id uuid primary key default gen_random_uuid(),
  message_id uuid references public.outreach_messages(id) on delete cascade,
  supporter_id uuid references public.supporters(id) on delete set null,
  actor_id uuid references public.profiles(id) on delete set null,
  activity_type text not null,
  details jsonb not null default '{}'::jsonb,
  occurred_at timestamptz not null default now()
);

create table if not exists public.research_targets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  entity_type text not null,
  summary text,
  website_url text,
  city text,
  state text,
  priority text not null default 'normal',
  status text not null default 'active',
  tags text[] not null default '{}'::text[],
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.research_findings (
  id uuid primary key default gen_random_uuid(),
  target_id uuid references public.research_targets(id) on delete cascade,
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  summary text,
  content text,
  source_url text,
  source_type text,
  captured_at timestamptz,
  tags text[] not null default '{}'::text[],
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.opposition_entities (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  name text not null,
  entity_type text not null,
  summary text,
  website_url text,
  status text not null default 'active',
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.opposition_sources (
  id uuid primary key default gen_random_uuid(),
  opposition_entity_id uuid references public.opposition_entities(id) on delete cascade,
  owner_id uuid references public.profiles(id) on delete set null,
  title text,
  source_url text not null,
  archive_url text,
  notes text,
  captured_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.archived_pages (
  id uuid primary key default gen_random_uuid(),
  research_target_id uuid references public.research_targets(id) on delete set null,
  opposition_entity_id uuid references public.opposition_entities(id) on delete set null,
  url text not null unique,
  domain text not null,
  current_title text,
  current_status_code integer,
  last_captured_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.archived_snapshots (
  id uuid primary key default gen_random_uuid(),
  archived_page_id uuid not null references public.archived_pages(id) on delete cascade,
  snapshot_timestamp timestamptz not null,
  snapshot_url text not null,
  source text not null default 'wayback',
  notes text,
  storage_path text,
  html_text text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  unique (archived_page_id, snapshot_timestamp)
);

create table if not exists public.social_accounts (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  channel text not null,
  handle text not null,
  platform_account_id text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (channel, handle)
);

create table if not exists public.social_posts (
  id uuid primary key default gen_random_uuid(),
  account_id uuid references public.social_accounts(id) on delete set null,
  owner_id uuid references public.profiles(id) on delete set null,
  title text,
  body text,
  caption_variants jsonb not null default '[]'::jsonb,
  status text not null default 'draft',
  scheduled_for timestamptz,
  published_at timestamptz,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.content_assets (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  file_name text not null,
  storage_path text not null,
  mime_type text,
  file_size bigint,
  alt_text text,
  purpose text,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.events (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid references public.profiles(id) on delete set null,
  title text not null,
  slug text not null unique,
  summary text,
  details text,
  starts_at timestamptz not null,
  ends_at timestamptz,
  location_name text,
  city text,
  county text,
  is_public boolean not null default true,
  capacity integer,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.event_rsvps (
  id uuid primary key default gen_random_uuid(),
  event_id uuid not null references public.events(id) on delete cascade,
  supporter_id uuid references public.supporters(id) on delete set null,
  first_name text,
  last_name text,
  email citext,
  phone text,
  status text not null default 'going',
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.audit_logs (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references public.profiles(id) on delete set null,
  action text not null,
  entity_type text not null,
  entity_id uuid,
  summary text,
  details jsonb not null default '{}'::jsonb,
  ip_address text,
  user_agent text,
  created_at timestamptz not null default now()
);

do $$
declare
  table_name text;
  tracked_tables text[] := array[
    'profiles','admin_roles','supporters','volunteers','donors','import_jobs',
    'contacts_raw','contacts_clean','email_subscribers','tags','segments',
    'outreach_campaigns','outreach_messages','research_targets','research_findings',
    'opposition_entities','opposition_sources','archived_pages','social_accounts',
    'social_posts','content_assets','events','event_rsvps'
  ];
begin
  foreach table_name in array tracked_tables loop
    execute format('drop trigger if exists set_%1$s_updated_at on public.%1$s;', table_name);
    execute format('create trigger set_%1$s_updated_at before update on public.%1$s for each row execute procedure public.set_updated_at();', table_name);
  end loop;
end $$;

do $$
declare
  table_name text;
  admin_tables text[] := array[
    'admin_roles','supporters','volunteers','donors','import_jobs','contacts_raw',
    'contacts_clean','email_subscribers','mailchimp_sync_log','tags','supporter_tags',
    'segments','outreach_campaigns','outreach_messages','outreach_activity',
    'research_targets','research_findings','opposition_entities','opposition_sources',
    'archived_pages','archived_snapshots','social_accounts','social_posts',
    'content_assets','events','event_rsvps','audit_logs'
  ];
begin
  execute 'alter table public.profiles enable row level security';
  execute 'drop policy if exists profiles_select_self on public.profiles';
  execute 'create policy profiles_select_self on public.profiles for select to authenticated using (id = auth.uid() or public.current_user_is_admin())';
  execute 'drop policy if exists profiles_update_self on public.profiles';
  execute 'create policy profiles_update_self on public.profiles for update to authenticated using (id = auth.uid() or public.current_user_is_admin()) with check (id = auth.uid() or public.current_user_is_admin())';
  execute 'drop policy if exists profiles_insert_self on public.profiles';
  execute 'create policy profiles_insert_self on public.profiles for insert to authenticated with check (id = auth.uid() or public.current_user_is_admin())';

  foreach table_name in array admin_tables loop
    execute format('alter table public.%1$s enable row level security', table_name);
    execute format('drop policy if exists admin_only on public.%1$s', table_name);
    execute format(
      'create policy admin_only on public.%1$s for all to authenticated using (public.current_user_is_admin()) with check (public.current_user_is_admin())',
      table_name
    );
  end loop;
end $$;

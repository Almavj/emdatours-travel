create extension if not exists pgcrypto;

create or replace function public.is_emda_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin';
$$;

create table if not exists public.emda_destinations (
  slug text primary key check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  data jsonb not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.emda_site_settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table if not exists public.emda_media (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  alt_text text not null,
  storage_path text not null unique,
  public_url text not null,
  media_type text not null check (media_type in ('image', 'video')),
  destination_slug text references public.emda_destinations(slug) on delete set null,
  status text not null default 'published' check (status in ('draft', 'published')),
  uploaded_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);

create table if not exists public.emda_contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  subject text not null default 'General Inquiry',
  message text not null,
  status text not null default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz not null default now()
);

create table if not exists public.emda_email_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  status text not null default 'subscribed' check (status in ('subscribed', 'unsubscribed')),
  created_at timestamptz not null default now()
);

create index if not exists emda_destinations_status_order_idx
  on public.emda_destinations (status, sort_order);
create index if not exists emda_media_published_idx
  on public.emda_media (status, created_at desc);
create index if not exists emda_contact_messages_created_idx
  on public.emda_contact_messages (created_at desc);

alter table public.emda_destinations enable row level security;
alter table public.emda_site_settings enable row level security;
alter table public.emda_media enable row level security;
alter table public.emda_contact_messages enable row level security;
alter table public.emda_email_subscribers enable row level security;

drop policy if exists "public reads published Emda destinations" on public.emda_destinations;
create policy "public reads published Emda destinations"
  on public.emda_destinations for select to anon, authenticated
  using (status = 'published');
drop policy if exists "Emda admins manage destinations" on public.emda_destinations;
create policy "Emda admins manage destinations"
  on public.emda_destinations for all to authenticated
  using (public.is_emda_admin()) with check (public.is_emda_admin());

drop policy if exists "public reads catalog initialization setting" on public.emda_site_settings;
create policy "public reads catalog initialization setting"
  on public.emda_site_settings for select to anon, authenticated
  using (key = 'destination_catalog_initialized');
drop policy if exists "Emda admins manage site settings" on public.emda_site_settings;
create policy "Emda admins manage site settings"
  on public.emda_site_settings for all to authenticated
  using (public.is_emda_admin()) with check (public.is_emda_admin());

drop policy if exists "public reads published Emda media" on public.emda_media;
create policy "public reads published Emda media"
  on public.emda_media for select to anon, authenticated
  using (status = 'published');
drop policy if exists "Emda admins manage media" on public.emda_media;
create policy "Emda admins manage media"
  on public.emda_media for all to authenticated
  using (public.is_emda_admin()) with check (public.is_emda_admin());

drop policy if exists "Emda admins manage contact messages" on public.emda_contact_messages;
create policy "Emda admins manage contact messages"
  on public.emda_contact_messages for all to authenticated
  using (public.is_emda_admin()) with check (public.is_emda_admin());
drop policy if exists "Emda admins manage email subscribers" on public.emda_email_subscribers;
create policy "Emda admins manage email subscribers"
  on public.emda_email_subscribers for all to authenticated
  using (public.is_emda_admin()) with check (public.is_emda_admin());

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'emda-site-media',
  'emda-site-media',
  true,
  104857600,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif', 'video/mp4', 'video/webm', 'video/quicktime']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "public views Emda site media" on storage.objects;
create policy "public views Emda site media"
  on storage.objects for select to public
  using (bucket_id = 'emda-site-media');
drop policy if exists "Emda admins upload site media" on storage.objects;
create policy "Emda admins upload site media"
  on storage.objects for insert to authenticated
  with check (bucket_id = 'emda-site-media' and public.is_emda_admin());
drop policy if exists "Emda admins update site media" on storage.objects;
create policy "Emda admins update site media"
  on storage.objects for update to authenticated
  using (bucket_id = 'emda-site-media' and public.is_emda_admin())
  with check (bucket_id = 'emda-site-media' and public.is_emda_admin());
drop policy if exists "Emda admins delete site media" on storage.objects;
create policy "Emda admins delete site media"
  on storage.objects for delete to authenticated
  using (bucket_id = 'emda-site-media' and public.is_emda_admin());

-- Create admin accounts in Supabase Auth and set app_metadata.role to "admin".
-- Keep the service-role key server-side; never expose it as a VITE_ variable.

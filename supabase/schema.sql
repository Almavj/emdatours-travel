-- Emda Tours & Travels production schema
-- Run in Supabase SQL editor after creating the project.

create extension if not exists "pgcrypto";

do $$ begin
  create type inquiry_status as enum ('New', 'In Discussion', 'Confirmed');
exception when duplicate_object then null; end $$;

do $$ begin
  create type publish_status as enum ('draft', 'published');
exception when duplicate_object then null; end $$;

create table if not exists public.destinations (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text unique not null,
  eyebrow text,
  region text not null,
  ecosystem text not null,
  coordinates text,
  elevation text,
  duration text,
  price_usd numeric(10, 2) not null default 0,
  excerpt text,
  overview text,
  image_url text,
  gallery jsonb not null default '[]'::jsonb,
  wildlife text[] not null default '{}',
  highlights text[] not null default '{}',
  best_months text,
  season_note text,
  packing text[] not null default '{}',
  itinerary jsonb not null default '[]'::jsonb,
  featured boolean not null default false,
  status publish_status not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.packages (
  id uuid primary key default gen_random_uuid(),
  destination_id uuid references public.destinations(id) on delete set null,
  title text not null,
  duration text,
  price_usd numeric(10, 2) not null default 0,
  highlights text[] not null default '{}',
  status publish_status not null default 'draft',
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  travel_dates text,
  guests integer not null default 2,
  accommodation_style text,
  destinations text[] not null default '{}',
  notes text,
  status inquiry_status not null default 'New',
  created_at timestamptz not null default now()
);

create table if not exists public.wildlife_media (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  image_url text not null,
  alt_text text not null,
  wildlife_tags text[] not null default '{}',
  status publish_status not null default 'draft',
  uploaded_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (
    select 1 from auth.users u
    where u.id = auth.uid()
      and coalesce(u.raw_app_meta_data->>'role', '') = 'admin'
  );
$$;

alter table public.destinations enable row level security;
alter table public.packages enable row level security;
alter table public.inquiries enable row level security;
alter table public.wildlife_media enable row level security;

-- Published discovery is public; all mutations are admin-only.
drop policy if exists "published destinations are public" on public.destinations;
create policy "published destinations are public" on public.destinations for select to anon, authenticated using (status = 'published');
drop policy if exists "admins manage destinations" on public.destinations;
create policy "admins manage destinations" on public.destinations for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "published packages are public" on public.packages;
create policy "published packages are public" on public.packages for select to anon, authenticated using (status = 'published');
drop policy if exists "admins manage packages" on public.packages;
create policy "admins manage packages" on public.packages for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "tourists can submit inquiries" on public.inquiries;
create policy "tourists can submit inquiries" on public.inquiries for insert to anon, authenticated with check (true);
drop policy if exists "admins manage inquiries" on public.inquiries;
create policy "admins manage inquiries" on public.inquiries for all to authenticated using (public.is_admin()) with check (public.is_admin());

drop policy if exists "published media is public" on public.wildlife_media;
create policy "published media is public" on public.wildlife_media for select to anon, authenticated using (status = 'published');
drop policy if exists "admins manage media" on public.wildlife_media;
create policy "admins manage media" on public.wildlife_media for all to authenticated using (public.is_admin()) with check (public.is_admin());

insert into storage.buckets (id, name, public) values ('emda-media', 'emda-media', true) on conflict (id) do nothing;
drop policy if exists "public can view emda media" on storage.objects;
create policy "public can view emda media" on storage.objects for select to public using (bucket_id = 'emda-media');
drop policy if exists "admins upload emda media" on storage.objects;
create policy "admins upload emda media" on storage.objects for insert, update, delete to authenticated with check (bucket_id = 'emda-media' and public.is_admin());

-- Disable public sign-ups in Supabase Auth settings; provision admins manually and add app_metadata.role = 'admin'.

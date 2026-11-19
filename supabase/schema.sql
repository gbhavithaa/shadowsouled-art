-- Shadow Souled catalogue schema. Run this in Supabase SQL Editor.
create extension if not exists pgcrypto;

create table if not exists public.artworks (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null,
  description text not null default '',
  price_inr integer not null check (price_inr >= 0),
  category text not null check (category in ('original', 'postcard', 'bookmark')),
  status text not null default 'available' check (status in ('available', 'sold', 'reserved')),
  featured boolean not null default false,
  is_published boolean not null default true,
  year integer check (year is null or year between 1000 and 9999),
  medium text,
  dimensions text,
  product_type text not null default 'single' check (product_type in ('single', 'set')),
  image_paths text[] not null default '{}',
  image_urls text[] not null default '{}',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists artworks_category_published_idx on public.artworks (category, is_published);
create index if not exists artworks_featured_idx on public.artworks (featured) where featured = true;
create unique index if not exists artworks_category_slug_idx on public.artworks (category, slug);

-- RLS controls which rows are visible; table grants allow the public API role to run SELECT.
grant select on public.artworks to anon, authenticated;

create or replace function public.set_artworks_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists artworks_updated_at on public.artworks;
create trigger artworks_updated_at before update on public.artworks
for each row execute function public.set_artworks_updated_at();

alter table public.artworks enable row level security;

-- Set { "role": "admin" } in a user's Supabase Auth app_metadata to grant admin access.
create or replace function public.is_catalogue_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

drop policy if exists "Public can read published artworks" on public.artworks;
create policy "Public can read published artworks" on public.artworks
for select to anon, authenticated
using (is_published = true);

drop policy if exists "Authenticated admins can insert artworks" on public.artworks;
create policy "Authenticated admins can insert artworks" on public.artworks
for insert to authenticated
with check (public.is_catalogue_admin());

drop policy if exists "Authenticated admins can update artworks" on public.artworks;
create policy "Authenticated admins can update artworks" on public.artworks
for update to authenticated
using (public.is_catalogue_admin())
with check (public.is_catalogue_admin());

drop policy if exists "Authenticated admins can delete artworks" on public.artworks;
create policy "Authenticated admins can delete artworks" on public.artworks
for delete to authenticated
using (public.is_catalogue_admin());

-- Run manually in the Supabase SQL Editor after reviewing.
-- Lets admins list and edit unpublished records; public readers remain limited
-- to published rows by the existing policy in schema.sql.
-- PostgreSQL privileges are required in addition to RLS. RLS below still limits
-- insert/update/delete to app_metadata.role = 'admin'.
grant insert, update, delete on public.artworks to authenticated;

alter table public.artworks
  add column if not exists featured_order integer
  check (featured_order is null or featured_order > 0);

create index if not exists artworks_featured_order_idx
  on public.artworks (featured_order)
  where featured = true;

drop policy if exists "Admins can read all artworks" on public.artworks;
create policy "Admins can read all artworks" on public.artworks
for select to authenticated
using (public.is_catalogue_admin());

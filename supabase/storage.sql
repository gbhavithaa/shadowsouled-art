-- Public artwork image storage. Upload files under originals/, postcards/, or bookmarks/.
insert into storage.buckets (id, name, public)
values ('artwork', 'artwork', true)
on conflict (id) do update set public = true;

drop policy if exists "Public can view artwork images" on storage.objects;
create policy "Public can view artwork images" on storage.objects
for select to anon, authenticated
using (bucket_id = 'artwork');

drop policy if exists "Authenticated users can upload artwork images" on storage.objects;
create policy "Authenticated users can upload artwork images" on storage.objects
for insert to authenticated
with check (bucket_id = 'artwork' and (select public.is_catalogue_admin()));

drop policy if exists "Authenticated users can update artwork images" on storage.objects;
create policy "Authenticated users can update artwork images" on storage.objects
for update to authenticated
using (bucket_id = 'artwork' and (select public.is_catalogue_admin()))
with check (bucket_id = 'artwork' and (select public.is_catalogue_admin()));

drop policy if exists "Authenticated users can delete artwork images" on storage.objects;
create policy "Authenticated users can delete artwork images" on storage.objects
for delete to authenticated
using (bucket_id = 'artwork' and (select public.is_catalogue_admin()));

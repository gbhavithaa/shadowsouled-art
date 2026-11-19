# Supabase migration

For an existing Shadow Souled Supabase project, do not run `schema.sql`, `storage.sql`, or `seed.sql` again: they are setup references and must not be used to recreate the catalogue.

Run this reviewable migration in the Supabase SQL Editor:

1. `migrations/20260910_admin_catalogue_access.sql`

This migration grants table write privileges to authenticated requests, while the
existing RLS policies continue to permit writes only when
`app_metadata.role = 'admin'`.

If the table was created before the current schema file included the public read grant, run this once in the SQL Editor:

```sql
grant select on public.artworks to anon, authenticated;
```

Before managing products or uploading files, create an Auth user and set that user's Supabase Auth `app_metadata` to:

```json
{ "role": "admin" }
```

Only users with that metadata role can modify rows or Storage objects. Public visitors can read published rows and view artwork images.

The existing `artwork` bucket and existing image paths are left unchanged. New images uploaded through the admin use category folders:

```txt
originals/<artwork-id>/<filename>
postcards/<artwork-id>/<filename>
bookmarks/<artwork-id>/<filename>
```

The frontend reads published products exclusively from Supabase. If Supabase is not configured or a query fails, the collection is empty rather than using a hardcoded local catalogue.

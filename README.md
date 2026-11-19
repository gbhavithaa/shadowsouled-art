# Shadow Souled

Portfolio and original-art storefront for Ronit, built around handmade paintings and small paper goods.

The current design has two visual worlds: a dark, editorial presentation for original paintings and a warmer, gift-like presentation for postcards and bookmarks.

## Supabase migration

Supabase support is scaffolded but does not require credentials to run locally. Copy `.env.example` to `.env.local`, add the Supabase URL and anon/publishable key, then run the SQL files in `supabase/` in the order described in `supabase/README.md`.

The app reads published catalogue rows exclusively from Supabase. The Supabase project and public `artwork` Storage bucket must be configured for products to appear.

## Run locally

You need [Node.js](https://nodejs.org/) installed (the current LTS version is recommended).

In the project folder, install the dependencies once:

```bash
npm install
```

Then start the development server:

```bash
npm start
```

The site will open at [http://localhost:3000](http://localhost:3000). Changes to files in `src/` refresh automatically in the browser.

To stop the server, return to the terminal and press `Control + C`.

## Create a production build

```bash
npm run build
```

This creates an optimized `build/` folder ready to deploy. The `build/` folder is generated output and should not be edited by hand.

## Main files

- `src/Homepage.js` — homepage content, opening statement, and featured artwork.
- `src/index.css` — global styling, colours, responsive layout, and Fraunces typography.
- `src/data/catalogueApi.js` — the only catalogue data access layer.
- `src/lib/supabase.js` — Supabase client configuration.
- `src/CollectionPage.js` — collection pages for originals, postcards, and bookmarks.
- `src/ProductPage.js` — individual product detail pages.
- `supabase/` — database schema, seed, Storage policies, and migration notes.

## Collection URLs

- `/originals`
- `/postcards`
- `/bookmarks`
- `/about`
- `/contact`

Each product also has its own URL, such as `/originals/skull-smoke` or `/postcards/hozier`.

The product pages currently show an **Add to bag** placeholder. Cart, checkout, and payment are not connected yet.

## Opening authorship statement

The “No AI was used in the creation of this work” statement appears once when the app is launched or refreshed. It does not reappear when navigating back to the homepage within the same app session.

## Update artwork

Add or edit products in the Supabase `public.artworks` table and upload corresponding files to the public `artwork` Storage bucket. Set `image_paths` to the exact Storage object paths. Featured homepage work is controlled by the database `featured` field.

## Common problem

If `npm start` says a port is already in use, another development server is running. Stop it with `Control + C`, or accept the prompt to use a different port.

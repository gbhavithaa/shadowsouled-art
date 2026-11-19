-- Catalogue seed data. Run after schema.sql.
-- image_paths refer to objects that should be uploaded to the artwork bucket.
insert into public.artworks
  (title, slug, description, price_inr, category, status, featured, is_published, medium, image_paths, product_type)
values
  ('Cats', 'cats', 'An original piece by Ronit.', 12000, 'original', 'available', true, true, 'Original work on paper', array['originals/cats-page-1.jpg'], 'single'),
  ('Mango', 'mango', 'An original piece by Ronit.', 12000, 'original', 'available', true, true, 'Original work on paper', array['originals/mango-page-1.jpg'], 'single'),
  ('Skull Smoke', 'skull-smoke', 'An original piece by Ronit.', 15000, 'original', 'available', true, true, 'Original work on paper', array['originals/skull-smoke-page-1.jpg'], 'single'),
  ('Tibet', 'tibet', 'An original piece by Ronit.', 12000, 'original', 'available', false, true, 'Original work on paper', array['originals/tibet-page-1.jpg'], 'single'),
  ('Blue Tokai', 'tokai', 'An original piece by Ronit.', 12000, 'original', 'available', false, true, 'Original work on paper', array['originals/tokai-page-1.jpg'], 'single'),
  ('Hozier', 'hozier', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/hozier-page-1.jpg'], 'single'),
  ('Cats', 'cats', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/cats-page-1.jpg'], 'single'),
  ('Coffee', 'coffee', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/coffee-page-1.jpg'], 'single'),
  ('Drown', 'drown', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/drown-page-1.jpg'], 'single'),
  ('Flower Girl', 'flowergirl', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/flowergirl-page-1.jpg'], 'single'),
  ('Mango', 'mango', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/mango-page-1.jpg'], 'single'),
  ('Skull Smoke', 'skull-smoke', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/skull-smoke-page-1.jpg'], 'single'),
  ('Blue Tokai', 'tokai', 'A print of Ronit’s original work on heavyweight paper, with a blank back for a message.', 250, 'postcard', 'available', false, true, 'High-GSM art print postcard', array['postcards/tokai-page-1.jpg'], 'single'),
  ('Croí', 'croi', 'A little piece of art to keep between the pages.', 180, 'bookmark', 'available', false, true, 'Art bookmark', array['bookmarks/croi-page-1.jpg'], 'single')
on conflict (category, slug) do update set
  title = excluded.title,
  description = excluded.description,
  price_inr = excluded.price_inr,
  category = excluded.category,
  medium = excluded.medium,
  image_paths = excluded.image_paths,
  product_type = excluded.product_type,
  updated_at = now();

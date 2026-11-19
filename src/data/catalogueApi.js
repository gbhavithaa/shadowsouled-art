import { supabase } from '../lib/supabase';

const databaseCategory = { originals: 'original', postcards: 'postcard', bookmarks: 'bookmark' };

function formatPrice(value) {
  if (typeof value !== 'number') return value || '';
  return `₹${value.toLocaleString('en-IN')}`;
}

function publicImageUrl(path) {
  if (!path) return '';
  if (/^https?:\/\//.test(path)) return path;
  if (!supabase) return '';
  return supabase.storage.from('artwork').getPublicUrl(path).data.publicUrl;
}

export function mapArtwork(row) {
  const storageImages = (Array.isArray(row.image_paths) ? row.image_paths : []).map(publicImageUrl).filter(Boolean);
  const imageUrls = storageImages.length ? storageImages : (Array.isArray(row.image_urls) ? row.image_urls.filter(Boolean) : []);
  return {
    id: row.slug,
    slug: row.slug,
    title: row.title,
    medium: row.medium || '',
    price: formatPrice(row.price_inr),
    description: row.description || '',
    image: imageUrls[0] || '',
    images: imageUrls,
    category: row.category,
    status: row.status,
    year: row.year,
    dimensions: row.dimensions,
    featured: row.featured,
    productType: row.product_type || 'single',
  };
}

export async function fetchCollection(type) {
  if (!supabase) return [];
  const { data, error } = await supabase.from('artworks').select('*').eq('category', databaseCategory[type] || type).eq('is_published', true).order('created_at', { ascending: false });
  if (error) { console.error('Unable to load artwork collection from Supabase.', error); return []; }
  return (data || []).map(mapArtwork);
}

export async function fetchArtwork(type, slug) {
  if (!supabase) return null;
  const { data, error } = await supabase.from('artworks').select('*').eq('category', databaseCategory[type] || type).eq('slug', slug).eq('is_published', true).maybeSingle();
  if (error) { console.error('Unable to load artwork from Supabase.', error); return null; }
  return data ? mapArtwork(data) : null;
}

export async function fetchFeaturedOriginals() {
  if (!supabase) return [];
  const { data, error } = await supabase.from('artworks').select('*').eq('category', 'original').eq('featured', true).eq('is_published', true).order('featured_order', { ascending: true, nullsFirst: false }).order('created_at', { ascending: false }).limit(3);
  if (error) { console.error('Unable to load featured artwork from Supabase.', error); return []; }
  return (data || []).map(mapArtwork);
}

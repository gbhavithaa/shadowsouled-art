import { supabase } from '../lib/supabase';

export const categories = [
  { value: 'original', label: 'Originals', folder: 'originals' },
  { value: 'postcard', label: 'Postcards', folder: 'postcards' },
  { value: 'bookmark', label: 'Bookmarks', folder: 'bookmarks' },
];

export const imageUrl = (path) => path && supabase
  ? supabase.storage.from('artwork').getPublicUrl(path).data.publicUrl
  : '';

export const makeSlug = (title) => title.toLowerCase().trim()
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 90);

export async function getArtworks() {
  const { data, error } = await supabase.from('artworks').select('*').order('updated_at', { ascending: false });
  if (error) throw error;
  return data || [];
}

export async function getArtwork(id) {
  const { data, error } = await supabase.from('artworks').select('*').eq('id', id).maybeSingle();
  if (error) throw error;
  return data;
}

export async function slugIsAvailable(slug, category, currentId) {
  let query = supabase.from('artworks').select('id').eq('slug', slug).eq('category', category);
  if (currentId) query = query.neq('id', currentId);
  const { data, error } = await query;
  if (error) throw error;
  return !data || data.length === 0;
}

const safeName = (name) => name.toLowerCase().replace(/[^a-z0-9._-]+/g, '-').replace(/^-+|-+$/g, '');

export async function uploadImages(files, category, artworkId) {
  if (!files.length) return [];
  const folder = categories.find((item) => item.value === category)?.folder || 'originals';
  const paths = [];
  for (const file of files) {
    const path = `${folder}/${artworkId}/${Date.now()}-${crypto.randomUUID()}-${safeName(file.name)}`;
    const { error } = await supabase.storage.from('artwork').upload(path, file, { upsert: false });
    if (error) {
      if (paths.length) await supabase.storage.from('artwork').remove(paths);
      throw error;
    }
    paths.push(path);
  }
  return paths;
}

export async function removeExclusiveImages(paths, artworkId) {
  const removable = [];
  for (const path of paths) {
    const { data, error } = await supabase.from('artworks').select('id').contains('image_paths', [path]).neq('id', artworkId);
    if (error) throw error;
    if (!data || data.length === 0) removable.push(path);
  }
  if (removable.length) {
    const { error } = await supabase.storage.from('artwork').remove(removable);
    if (error) throw error;
  }
}

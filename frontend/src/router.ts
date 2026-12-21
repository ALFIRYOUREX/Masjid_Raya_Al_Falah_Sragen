import { matchRoutes } from 'react-router-dom';
export type MatchedRoute =
  | { name: 'beranda' }
  | { name: 'profil' }
  | { name: 'layanan' }
  | { name: 'layanan-detail'; slug: string }
  | { name: 'berita'; page: number; q: string }
  | { name: 'berita-detail'; slug: string }
  | { name: 'agenda'; waktu: 'akan-datang' | 'selesai' }
  | { name: 'fasilitas' }
  | { name: 'galeri' }
  | { name: 'kontak' }
  | { name: 'masuk' }
  | { name: 'kelola' }
  | { name: 'not-found'; path: string };

const routes = [
  { path: '/', id: 'beranda' },
  { path: '/profil', id: 'profil' },
  { path: '/layanan', id: 'layanan' },
  { path: '/program', id: 'layanan' },
  { path: '/layanan/:slug', id: 'layanan-detail' },
  { path: '/berita', id: 'berita' },
  { path: '/berita/:slug', id: 'berita-detail' },
  { path: '/agenda', id: 'agenda' },
  { path: '/kontak', id: 'kontak' },
  { path: '/masuk', id: 'masuk' },
  { path: '/kelola', id: 'kelola' },
  { path: '/admin', id: 'kelola' },
  { path: '/galeri', id: 'galeri' },
  { path: '/fasilitas', id: 'fasilitas' },
] as const;

export function parseRoute(pathname: string, search: string): MatchedRoute {
  const missing = { name: 'not-found', path: pathname } as const;
  try {
    decodeURI(pathname);
  } catch {
    return missing;
  }
  const match = matchRoutes([...routes], pathname)?.[0];
  if (!match) return missing;
  const name = match.route.id;
  const query = new URLSearchParams(search);
  if (name === 'berita') {
    const page = Number(query.get('page'));
    return {
      name,
      page: Number.isSafeInteger(page) && page > 0 ? page : 1,
      q: query.get('q') || '',
    };
  }
  if (name === 'agenda')
    return { name, waktu: query.get('waktu') === 'selesai' ? 'selesai' : 'akan-datang' };
  if (name === 'layanan-detail' || name === 'berita-detail') {
    const slug = match.params.slug;
    return slug && !/[/?#\\]/.test(slug) && slug !== '..' && slug !== '.'
      ? { name, slug }
      : missing;
  }
  return { name };
}

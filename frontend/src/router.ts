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

function decodeSlug(value: string) {
  try {
    return decodeURIComponent(value);
  } catch {
    return '';
  }
}

export function parseRoute(pathname: string, search: string): MatchedRoute {
  const cleanPath = (pathname || '/').replace(/\/+$/, '') || '/';
  const params = new URLSearchParams(search);

  if (cleanPath === '/') return { name: 'beranda' };
  if (cleanPath === '/profil') return { name: 'profil' };
  if (cleanPath === '/layanan' || cleanPath === '/program') return { name: 'layanan' };
  if (cleanPath.startsWith('/layanan/')) {
    const slug = decodeSlug(cleanPath.slice('/layanan/'.length));
    if (slug && !slug.includes('/')) {
      return { name: 'layanan-detail', slug };
    }
  }
  if (cleanPath === '/berita') {
    const rawPage = parseInt(params.get('page') || '1', 10);
    const page = Number.isFinite(rawPage) && rawPage > 0 ? rawPage : 1;
    const q = params.get('q') || '';
    return { name: 'berita', page, q };
  }
  if (cleanPath.startsWith('/berita/')) {
    const slug = decodeSlug(cleanPath.slice('/berita/'.length));
    if (slug && !slug.includes('/')) {
      return { name: 'berita-detail', slug };
    }
  }
  if (cleanPath === '/agenda') {
    const rawWaktu = params.get('waktu');
    return {
      name: 'agenda',
      waktu: rawWaktu === 'selesai' ? 'selesai' : 'akan-datang',
    };
  }
  if (cleanPath === '/fasilitas') return { name: 'fasilitas' };
  if (cleanPath === '/galeri') return { name: 'galeri' };
  if (cleanPath === '/kontak') return { name: 'kontak' };
  if (cleanPath === '/masuk') return { name: 'masuk' };
  if (cleanPath === '/kelola' || cleanPath === '/admin') return { name: 'kelola' };

  return { name: 'not-found', path: cleanPath };
}


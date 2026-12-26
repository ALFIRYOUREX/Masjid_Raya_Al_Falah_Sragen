import type { SiteData } from '../types';
import { IMAGES, INITIAL_SITE_DATA as current, resolveContactEmail } from './initialData';

// Both saved versions used platform homepages. Keep any custom account links.
function refreshProfile(profile = current.profile) {
  const socials = (profile.socials ?? current.profile.socials).map(item => {
    const platform = /^https?:\/\/(?:www\.)?(instagram|youtube|facebook)\.com\/?$/i.exec(item.url);
    if (!platform) return item;
    return current.profile.socials.find(s => s.label.toLowerCase() === platform[1].toLowerCase()) ?? item;
  });
  return { ...profile, email: resolveContactEmail(profile.email), socials };
}

// The old editor created timestamp IDs. Only the bundled examples used single digits.
// Keep the v2 copy untouched, including any edits to the original example articles.
export function upgradeLocal(data: Partial<SiteData>): SiteData {
  const custom = <T extends { id: string }>(items: T[] = [], sample: RegExp) =>
    items.filter(item => !sample.test(item.id));
  return {
    ...current,
    ...data,
    profile: refreshProfile(data.profile),
    programs: [...current.programs, ...custom(data.programs, /^prg-[1-6]$/)],
    articles: [...custom(data.articles, /^art-[1-8]$/), ...current.articles],
    agendas: [...custom(data.agendas, /^agd-[1-7]$/), ...current.agendas],
    facilities: [...current.facilities, ...custom(data.facilities, /^fac-[1-7]$/)],
    gallery: [...custom(data.gallery, /^gal-[1-8]$/), ...current.gallery],
  };
}

// Update only the previous bundled covers. Preserve uploaded images and deleted rows.
const previousCover: Record<string, string> = {
  'layanan-makan': IMAGES.freeMeal,
  'layanan-ahad': IMAGES.studySession,
  'layanan-malam': IMAGES.prayerHall,
  'layanan-quran': IMAGES.tower,
  'layanan-berbuka': IMAGES.hero,
  'layanan-umkm': IMAGES.sign,
  'layanan-muslimah': IMAGES.prayerHall,
  'layanan-ramadhan': IMAGES.studySession,
  'fasilitas-jamaah': IMAGES.sign,
  'berita-lari': IMAGES.hero,
  'berita-bazar': IMAGES.freeMeal,
  'berita-ramadhan': IMAGES.studySession,
  'berita-kesehatan': IMAGES.tower,
  'berita-kelas': IMAGES.prayerHall,
  'berita-malam': IMAGES.sign,
  'berita-jadwal': IMAGES.hero,
  'acara-lari': IMAGES.hero,
  'acara-bazar': IMAGES.freeMeal,
  'acara-kesehatan': IMAGES.tower,
  'rutin-umkm': IMAGES.sign,
  'rutin-ahad': IMAGES.studySession,
  'rutin-malam': IMAGES.prayerHall,
  'rutin-muslimah': IMAGES.hero,
};

export function refreshCovers(saved: Partial<SiteData>): SiteData {
  const data = { ...current, ...saved };
  function update<T extends { id: string; image?: string }>(entries: T[], defaults: T[]): T[] {
    return entries.map(entry => {
      if (!Object.hasOwn(previousCover, entry.id) || entry.image !== previousCover[entry.id]) return entry;
      const replacement = defaults.find(item => item.id === entry.id);
      return replacement ? { ...entry, image: replacement.image } : entry;
    });
  }
  return {
    ...data,
    profile: refreshProfile(data.profile),
    programs: update(data.programs, current.programs),
    articles: update(data.articles, current.articles),
    agendas: update(data.agendas, current.agendas),
    facilities: update(data.facilities, current.facilities),
  };
}

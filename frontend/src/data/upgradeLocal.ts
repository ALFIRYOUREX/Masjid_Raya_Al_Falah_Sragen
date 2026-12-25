import type { SiteData } from '../types';
import { INITIAL_SITE_DATA as current } from './initialData';

// The old editor created timestamp IDs. Only the bundled examples used single digits.
// Keep the v2 copy untouched, including any edits to the original example articles.
export function upgradeLocal(data: Partial<SiteData>): SiteData {
  const custom = <T extends { id: string }>(items: T[] = [], sample: RegExp) =>
    items.filter(item => !sample.test(item.id));
  return {
    ...current,
    ...data,
    programs: [...current.programs, ...custom(data.programs, /^prg-[1-6]$/)],
    articles: [...custom(data.articles, /^art-[1-8]$/), ...current.articles],
    agendas: [...custom(data.agendas, /^agd-[1-7]$/), ...current.agendas],
    facilities: [...current.facilities, ...custom(data.facilities, /^fac-[1-7]$/)],
    gallery: [...custom(data.gallery, /^gal-[1-8]$/), ...current.gallery],
  };
}

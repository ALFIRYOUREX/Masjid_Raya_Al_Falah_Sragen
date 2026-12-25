import { SourceLink } from '../components/SourceLink';
import { useState } from 'react';
import { Check, Clock, Users, Coffee, Wifi } from 'lucide-react';
import { FacilityCategory, FacilityItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';

interface FacilitiesPageProps {
  facilities: FacilityItem[];
}

const CATEGORIES: ('Semua' | FacilityCategory)[] = [
  'Semua',
  'Ruang Salat',
  'Tempat Wudu',
  'Toilet',
  'Area Parkir',
  'Ruang Istirahat',
  'Ramah Anak',
  'Lainnya',
];

export function FacilitiesPage({ facilities }: FacilitiesPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | FacilityCategory>(
    'Semua'
  );

  const filtered =
    selectedCategory === 'Semua'
      ? facilities
      : facilities.filter((f) => f.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Kenyamanan & Aksesibilitas"
        title="Fasilitas Masjid Raya Al Falah Sragen"
        subtitle="Kenali ruang ibadah, tempat singgah musafir, dan fasilitas yang dapat digunakan saat berkunjung."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {/* Interactive Filter */}
        <div
          role="tablist"
          aria-label="Filter fasilitas masjid"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-line mb-10"
        >
          {CATEGORIES.filter(c => c === 'Semua' || facilities.some(item => item.category === c)).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-action text-[#FBF9F5]'
                    : 'bg-surface-muted text-secondary hover:bg-recess hover:text-heading'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="space-y-8">
          {filtered.map((facility, idx) => (
            <article
              key={facility.id}
              className="bg-surface border border-line rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-5 min-h-[260px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                {facility.id === 'fasilitas-jamaah' && !facility.image ? (
                  <div className="h-full bg-[#103D30] text-[#FBF9F5] grid grid-cols-2 items-center px-4 py-10 text-center">
                    <div className="border-r border-white/20">
                      <Coffee aria-hidden="true" className="size-10 mx-auto mb-3 text-[#E8C47B]" />
                      Teh jahe gratis
                    </div>
                    <div>
                      <Wifi aria-hidden="true" className="size-10 mx-auto mb-3 text-[#E8C47B]" />
                      Wi-Fi
                    </div>
                  </div>
                ) : (
                  <SmartImage src={facility.image ?? ''} alt={facility.name} className="w-full h-full object-cover" />
                )}
              </div>
              <div
                className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <p className="text-xs font-medium text-accent">
                  <span>{facility.category}</span>
                </p>
                <h2 className="font-serif text-3xl font-semibold text-heading mt-1.5">
                  {facility.name}
                </h2>
                {(facility.capacity || facility.availability) && (
                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs text-ink-muted">
                    {facility.capacity && <span className="inline-flex items-center gap-1.5">
                      <Users className="w-3.5 h-3.5 text-link" />
                      {facility.capacity}
                    </span>}
                    {facility.availability && <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-link" />
                      {facility.availability}
                    </span>}
                  </div>
                )}
                <p className="text-sm sm:text-[15px] text-secondary mt-4 leading-relaxed">
                  {facility.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-line-soft grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {facility.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-ink"
                    >
                      <Check className="w-4 h-4 text-link shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-5"><SourceLink source={facility.source} /></div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}


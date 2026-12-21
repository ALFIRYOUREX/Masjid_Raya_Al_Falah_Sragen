import { useState } from 'react';
import { Check, Clock, Users } from 'lucide-react';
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
        subtitle="Seluruh fasilitas dirancang bersih, aman, ramah anak maupun lansia, dan siap digunakan oleh jamaah serta musafir sepanjang hari."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {/* Interactive Filter */}
        <div
          role="tablist"
          aria-label="Filter fasilitas masjid"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-[#E4DED2] mb-10"
        >
          {CATEGORIES.map((category) => {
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
                    ? 'bg-[#0D2F24] text-[#FBF9F5]'
                    : 'bg-[#F3EFE6] text-[#4A544E] hover:bg-[#E8E2D6] hover:text-[#0D2F24]'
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
              className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
            >
              <div
                className={`lg:col-span-5 min-h-[260px] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <SmartImage
                  src={facility.image}
                  alt={facility.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className={`lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center ${
                  idx % 2 === 1 ? 'lg:order-1' : ''
                }`}
              >
                <p className="text-xs font-medium text-[#B58938]">
                  <span>{facility.category}</span>
                </p>
                <h2 className="font-serif text-3xl font-semibold text-[#0D2F24] mt-1.5">
                  {facility.name}
                </h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-3 text-xs text-[#5A635E]">
                  <span className="inline-flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-[#14533C]" />
                    {facility.capacity}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-[#14533C]" />
                    {facility.availability}
                  </span>
                </div>
                <p className="text-sm sm:text-[15px] text-[#4A544E] mt-4 leading-relaxed">
                  {facility.description}
                </p>

                <ul className="mt-5 pt-5 border-t border-[#EFEAE0] grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {facility.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-2 text-sm text-[#1E2421]"
                    >
                      <Check className="w-4 h-4 text-[#14533C] shrink-0 mt-0.5" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

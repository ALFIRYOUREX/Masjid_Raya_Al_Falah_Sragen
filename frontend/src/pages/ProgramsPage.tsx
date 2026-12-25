import { useState } from 'react';
import { ArrowRight, Clock, MapPin, Users } from 'lucide-react';
import { ProgramCategory, ProgramItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';

interface ProgramsPageProps {
  programs: ProgramItem[];
  onNavigate: (path: string) => void;
}

const CATEGORIES: ('Semua' | ProgramCategory)[] = [
  'Semua',
  'Sosial & Kemanusiaan',
  'Layanan Musafir',
  'Dakwah & Kajian',
  'Pendidikan',
  'Ramadan',
];

export function ProgramsPage({ programs, onNavigate }: ProgramsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ProgramCategory>(
    'Semua'
  );

  const ordered = [...programs].sort((a, b) => a.order - b.order);
  const filtered =
    selectedCategory === 'Semua'
      ? ordered
      : ordered.filter((p) => p.category === selectedCategory);

  return (
    <div>
      <PageHeader
        kicker="Layanan & Program Umat"
        title="Program Unggulan untuk Jamaah & Masyarakat"
        subtitle="Lihat jadwal makan siang, tempat singgah musafir, kelas Al-Qur’an, dan kajian mingguan."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div
          role="tablist"
          aria-label="Filter kategori layanan"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-line mb-10"
        >
          {CATEGORIES.filter(c => c === 'Semua' || programs.some(item => item.category === c)).map((category) => {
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

        {filtered.length === 0 ? (
          <div className="bg-surface border border-line rounded-lg p-12 text-center">
            <p className="font-serif text-2xl text-heading">
              Belum ada layanan pada kategori ini
            </p>
            <p className="text-sm text-ink-muted mt-2">
              Pilih kategori lain atau tambahkan layanan baru melalui halaman Kelola.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((program) => (
              <a
                key={program.id}
                href={`/layanan/${program.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/layanan/${program.slug}`);
                }}
                className="group bg-surface border border-line rounded-lg overflow-hidden flex flex-col hover:border-[#B58938] transition-colors"
              >
                <div className="aspect-[16/9] overflow-hidden bg-recess">
                  <SmartImage
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-accent font-medium">
                    {program.category}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-heading mt-1.5 leading-snug group-hover:text-link transition-colors">
                    {program.title}
                  </h2>
                  <p className="text-sm text-secondary mt-2.5 leading-relaxed flex-1">
                    {program.shortDescription}
                  </p>

                  <div className="mt-5 pt-4 border-t border-line-soft space-y-1.5 text-xs text-ink-muted">
                    <div className="flex items-start gap-2">
                      <Clock className="w-3.5 h-3.5 text-link shrink-0 mt-0.5" />
                      <span>{program.schedule}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-link shrink-0 mt-0.5" />
                      <span>{program.location}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <Users className="w-3.5 h-3.5 text-link shrink-0 mt-0.5" />
                      <span>{program.beneficiaries}</span>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 flex items-center justify-between text-xs font-semibold text-link">
                    <span>Buka Detail Layanan</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


import { SourceLink } from '../components/SourceLink';
import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Play, X } from 'lucide-react';
import { GalleryCategory, GalleryItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';

interface GalleryPageProps {
  gallery: GalleryItem[];
}

const CATEGORIES: ('Semua' | GalleryCategory)[] = [
  'Semua',
  'Bangunan',
  'Fasilitas',
  'Kegiatan',
  'Pengurus',
  'Video',
];

export function GalleryPage({ gallery }: GalleryPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | GalleryCategory>(
    'Semua'
  );
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const filtered =
    selectedCategory === 'Semua'
      ? gallery
      : gallery.filter((g) => g.category === selectedCategory);

  const activeItem = activeIndex !== null ? filtered[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % filtered.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + filtered.length) % filtered.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, filtered.length]);

  return (
    <div>
      <PageHeader
        kicker="Arsip Visual & Dokumentasi"
        title="Galeri Masjid Raya Al Falah Sragen"
        subtitle="Foto bangunan dan fasilitas masjid serta poster kegiatan. Pilih gambar untuk melihat ukuran penuh dan sumbernya."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        <div
          role="tablist"
          aria-label="Filter galeri"
          className="flex flex-wrap items-center gap-2 pb-8 border-b border-line mb-10"
        >
          {CATEGORIES.filter(c => c === 'Semua' || gallery.some(item => item.category === c)).map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedCategory(category);
                  setActiveIndex(null);
                }}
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

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filtered.map((item, idx) => (
            <figure
              key={item.id}
              onClick={() => setActiveIndex(idx)}
              className="group cursor-pointer bg-surface border border-line rounded-lg overflow-hidden hover:border-[#B58938] transition-colors flex flex-col"
            >
              <button
                type="button"
                aria-label={`Perbesar ${item.title}`}
                className="relative aspect-[4/3] overflow-hidden bg-recess cursor-zoom-in"
              >
                <SmartImage
                  src={item.image}
                  alt={item.title}
                  className={item.poster ? 'w-full h-full object-contain!' : 'w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300'}
                />
                {item.mediaType === 'video' && (
                  <div className="absolute inset-0 bg-[#0D2F24]/40 flex flex-col items-center justify-center text-[#FBF9F5]">
                    <div className="w-14 h-14 rounded-full bg-[#B58938] text-[#FFFFFF] flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                      <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
                    </div>
                    {item.videoDuration && (
                      <span className="mt-2 text-xs font-semibold tabular-nums tracking-wider bg-[#0D2F24]/80 px-2.5 py-1 rounded">
                        {item.videoDuration}
                      </span>
                    )}
                  </div>
                )}
              </button>
              <figcaption className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-ink-muted">
                  <span className="text-accent font-medium">{item.category}</span>
                  <span className="mx-2">·</span>
                  <span>{item.date}</span>
                </p>
                <h2 className="font-serif text-xl font-semibold text-heading mt-1.5 leading-snug group-hover:text-link transition-colors">
                  {item.title}
                </h2>
                <p className="text-xs sm:text-sm text-secondary mt-1.5 leading-relaxed">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-[#081A14]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[94dvh] overflow-y-auto bg-[#0D2F24] border border-[#245240] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className={activeItem.poster ? 'h-14' : ''} />
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Tutup pratinjau"
              className="absolute top-2 right-3 z-10 w-10 h-10 rounded-full bg-[#0D2F24]/80 text-[#FBF9F5] hover:bg-[#B58938] transition-colors flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className={`relative bg-[#081A14] ${activeItem.poster ? 'h-[min(125vw,59dvh)]' : 'aspect-[16/10] max-h-[65dvh]'}`}>
              <SmartImage
                src={activeItem.image}
                alt={activeItem.title}
                className="w-full h-full object-contain!"
              />
              {activeItem.mediaType === 'video' && (
                <div className="absolute inset-0 bg-[#081A14]/55 flex flex-col items-center justify-center text-center p-6 text-[#FBF9F5]">
                  <div className="w-16 h-16 rounded-full bg-[#B58938] flex items-center justify-center mb-4">
                    <Play className="w-7 h-7 ml-0.5" fill="currentColor" />
                  </div>
                  <p className="font-serif text-2xl font-semibold">
                    Pratinjau Video Dokumentasi ({activeItem.videoDuration || 'Video'})
                  </p>
                  <p className="text-sm text-[#FBF9F5]/80 max-w-md mt-2 leading-relaxed">
                    {activeItem.videoNote ||
                      'Dokumentasi resmi Masjid Raya Al Falah Sragen.'}
                  </p>
                </div>
              )}

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + filtered.length) % filtered.length
                      )
                    }
                    aria-label="Item sebelumnya"
                    className={`absolute ${activeItem.poster ? 'left-3 -top-12' : 'left-3 top-1/2 -translate-y-1/2'} w-10 h-10 rounded-full bg-[#0D2F24]/80 text-[#FBF9F5] hover:bg-[#B58938] transition-colors flex items-center justify-center cursor-pointer`}
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % filtered.length)
                    }
                    aria-label="Item berikutnya"
                    className={`absolute ${activeItem.poster ? 'left-16 -top-12' : 'right-3 top-1/2 -translate-y-1/2'} w-10 h-10 rounded-full bg-[#0D2F24]/80 text-[#FBF9F5] hover:bg-[#B58938] transition-colors flex items-center justify-center cursor-pointer`}
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 text-[#FBF9F5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs text-[#D5B166]">
                  {activeItem.category} · {activeItem.date} · {activeIndex + 1} /{' '}
                  {filtered.length}
                </p>
                <h3 className="font-serif text-2xl font-semibold mt-1">
                  {activeItem.title}
                </h3>
                <p className="text-sm text-[#FBF9F5]/80 mt-1">{activeItem.caption}</p>
                <div className="mt-2 flex gap-x-5 gap-y-2 flex-wrap items-center">
                  <SourceLink source={activeItem.source} inverse />
                  {activeItem.poster && (
                    <a className="text-sm underline" href={activeItem.image} target="_blank" rel="noopener noreferrer">
                      Buka poster ukuran penuh
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


import { wibDay } from '../utils/wib';
import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Search } from 'lucide-react';
import { ArticleCategory, ArticleItem } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';

interface NewsPageProps {
  articles: ArticleItem[];
  serverCount?: number;
  page: number;
  searchQuery: string;
  onUpdateUrl: (nextPage: number, nextQuery: string) => void;
  onNavigate: (path: string) => void;
}

const PAGE_SIZE = 6; // Sesuai ketentuan DRF PageNumberPagination (6 berita per halaman)

const CATEGORIES: ('Semua' | ArticleCategory)[] = [
  'Semua',
  'Berita Terbaru',
  'Kegiatan Sosial',
  'Hari Besar Islam',
  'Artikel Keislaman',
  'Pengumuman Resmi',
];

export function NewsPage({
  serverCount,
  articles,
  page,
  searchQuery,
  onUpdateUrl,
  onNavigate,
}: NewsPageProps) {
  const [selectedCategory, setSelectedCategory] = useState<'Semua' | ArticleCategory>(
    'Semua'
  );
  const [draftQuery, setDraftQuery] = useState(searchQuery);

  useEffect(() => {
    setDraftQuery(searchQuery);
  }, [searchQuery]);

  // Hanya berita berstatus terbit yang tampil di halaman publik
  const published = articles
    .filter((item) => item.status === 'terbit' && (!item.isoDate || item.isoDate <= wibDay()))
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  const filtered = published.filter((item) => {
    const matchCategory =
      selectedCategory === 'Semua' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.summary.toLowerCase().includes(q) ||
      item.content.join(' ').toLowerCase().includes(q) ||
      item.author.toLowerCase().includes(q);
    return matchCategory && matchQuery;
  });

  const totalPages = Math.max(1, Math.ceil((serverCount ?? filtered.length) / PAGE_SIZE));
  const safePage = Math.min(Math.max(1, page), totalPages);
  const startIndex = (safePage - 1) * PAGE_SIZE;
  const pageItems = serverCount !== undefined ? published : filtered.slice(startIndex, startIndex + PAGE_SIZE);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUrl(1, draftQuery.trim());
  };

  return (
    <div>
      <PageHeader
        kicker="Publikasi & Dokumentasi"
        title="Berita dan Pengumuman"
        subtitle="Temukan kabar kegiatan masjid, jadwal acara, dan pengumuman dari panitia."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {/* Filter Kategori & Pencarian URL */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-line mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {serverCount === undefined && CATEGORIES.filter(c => c === 'Semua' || published.some(item => item.category === c)).map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(category);
                    onUpdateUrl(1, searchQuery);
                  }}
                  className={`px-3.5 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-2 w-full lg:w-80 shrink-0"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={draftQuery}
                onChange={(e) => {
                  const val = e.target.value;
                  setDraftQuery(val);
                  if (val === '') onUpdateUrl(1, '');
                }}
                placeholder="Cari berita (Enter)..."
                aria-label="Cari berita atau artikel"
                className="w-full pl-10 pr-3 py-2 text-sm bg-surface border border-line-strong rounded-md text-ink placeholder:text-hint focus:outline-none focus:border-link"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-action text-[#FBF9F5] text-xs font-semibold hover:bg-action-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Cari
            </button>
          </form>
        </div>

        {/* Ringkasan Hasil Pencarian */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted mb-6">
          <p className="tabular-nums">
            Menampilkan {pageItems.length} dari {serverCount ?? filtered.length} berita terbit
            {searchQuery.trim() ? ` untuk kata kunci "${searchQuery.trim()}"` : ''}
            <span className="mx-2">·</span>
            Halaman {safePage} dari {totalPages}
          </p>
          {searchQuery.trim() && (
            <button
              type="button"
              onClick={() => {
                setDraftQuery('');
                onUpdateUrl(1, '');
              }}
              className="text-link font-semibold hover:underline cursor-pointer"
            >
              Hapus Pencarian
            </button>
          )}
        </div>

        {pageItems.length === 0 ? (
          <div className="bg-surface border border-line rounded-lg p-12 text-center">
            <p className="font-serif text-2xl text-heading">
              Tidak ditemukan berita yang sesuai
            </p>
            <p className="text-sm text-ink-muted mt-2">
              Coba gunakan kata kunci yang lebih singkat.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pageItems.map((item) => (
              <a
                key={item.id}
                href={`/berita/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/berita/${item.slug}`);
                }}
                className="group bg-surface border border-line rounded-lg overflow-hidden hover:border-[#B58938] transition-colors flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-recess">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-ink-muted">
                    <span className="text-accent font-medium">
                      {item.category}
                    </span>
                    <span className="mx-2">·</span>
                    <span>{item.date}</span>
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-heading mt-2 leading-snug group-hover:text-link transition-colors">
                    {item.title}
                  </h2>
                  <p className="text-sm text-secondary mt-2.5 leading-relaxed flex-1">
                    {item.summary}
                  </p>
                  <div className="mt-5 pt-4 border-t border-line-soft flex items-center justify-between text-xs">
                    <span className="text-ink-muted">{item.readTime}</span>
                    <span className="font-semibold text-link inline-flex items-center gap-1">
                      Baca Detail
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Pagination Controls (6 per halaman, tersinkron URL ?page=...) */}
        {totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman berita"
            className="mt-12 pt-8 border-t border-line flex items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => onUpdateUrl(safePage - 1, searchQuery)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-md text-xs font-semibold border border-line-strong bg-surface text-heading disabled:opacity-40 disabled:cursor-not-allowed hover:border-link transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
              Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((num) => (
              <button
                key={num}
                type="button"
                aria-current={num === safePage ? 'page' : undefined}
                onClick={() => onUpdateUrl(num, searchQuery)}
                className={`w-10 h-10 rounded-md text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                  num === safePage
                    ? 'bg-action text-[#FBF9F5]'
                    : 'bg-surface border border-line-strong text-ink hover:border-link'
                }`}
              >
                {num}
              </button>
            ))}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => onUpdateUrl(safePage + 1, searchQuery)}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-md text-xs font-semibold border border-line-strong bg-surface text-heading disabled:opacity-40 disabled:cursor-not-allowed hover:border-link transition-colors cursor-pointer"
            >
              Berikutnya
              <ChevronRight className="w-4 h-4" />
            </button>
          </nav>
        )}
      </section>
    </div>
  );
}


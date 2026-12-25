import { SourceLink } from '../components/SourceLink';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { ArticleItem } from '../types';
import { SmartImage } from '../components/SmartImage';

interface ArticleDetailPageProps {
  article: ArticleItem;
  relatedArticles: ArticleItem[];
  onNavigate: (path: string) => void;
}

export function ArticleDetailPage({
  article,
  relatedArticles,
  onNavigate,
}: ArticleDetailPageProps) {
  return (
    <article className="bg-canvas">
      <div className="bg-[#0D2F24] text-[#FBF9F5] border-b border-[#1C4737]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
          <button
            type="button"
            onClick={() => onNavigate('/berita')}
            className="inline-flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#D5B166] hover:text-[#FBF9F5] transition-colors mb-6 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Kembali ke Daftar Berita
          </button>
          <p className="text-xs text-[#FBF9F5]/80">
            <span className="text-[#D5B166] font-semibold">{article.category}</span>
            <span className="mx-2">·</span>
            <span>{article.date}</span>
            <span className="mx-2">·</span>
            <span>{article.readTime}</span>
          </p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] mt-3 text-[#FBF9F5]">
            {article.title}
          </h1>
          <p className="text-sm text-[#FBF9F5]/75 mt-4">Oleh {article.author}</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <div className={`rounded-lg overflow-hidden border border-line bg-recess ${
          article.image.startsWith('/alfalah/poster/') ? 'h-[clamp(225px,52vw,520px)]' : 'aspect-[16/9]'
        }`}>
          <SmartImage
            src={article.image}
            alt={article.title}
            className="w-full h-full object-cover"
          />
        </div>

        <p className="mt-8 font-serif italic text-xl sm:text-2xl text-heading leading-relaxed border-b border-line pb-8">
          {article.summary}
        </p>

        <div className="mt-8 space-y-5 text-[16px] sm:text-[17px] text-ink leading-[1.8] max-w-prose">
          {article.content.map((para, idx) => (
            <p
              key={idx}
              className={
                idx === 0
                  ? 'first-letter:float-left first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:pr-3 first-letter:pt-1 first-letter:text-heading'
                  : ''
              }
            >
              {para}
            </p>
          ))}
        </div>

        {article.source && (
          <div className="mt-8 border-t border-line pt-5">
            <SourceLink source={article.source} />
            {article.image.startsWith('/alfalah/poster/') && (
              <p className="mt-2 text-xs text-ink-muted">Sampul diambil dari poster pada unggahan di atas.</p>
            )}
          </div>
        )}

        {/* Berita Lainnya */}
        {relatedArticles.length > 0 && (
          <section className="mt-16 pt-12 border-t border-line">
            <div className="flex items-end justify-between gap-4 mb-8">
              <h2 className="font-serif text-3xl font-semibold text-heading">
                Berita &amp; Artikel Lainnya
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('/berita')}
                className="text-sm font-semibold text-link hover:text-heading inline-flex items-center gap-1 cursor-pointer"
              >
                Semua Berita
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {relatedArticles.slice(0, 3).map((item) => (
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
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="text-xs text-ink-muted">
                      {item.category} · {item.date}
                    </p>
                    <h3 className="font-serif text-lg font-semibold text-heading mt-1.5 leading-snug group-hover:text-link">
                      {item.title}
                    </h3>
                  </div>
                </a>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}


import { SourceLink } from './SourceLink';
import { useEffect } from 'react';
import { Calendar, Clock, MapPin, User, Users, X } from 'lucide-react';
import { AgendaItem, ArticleItem, ProgramItem } from '../types';
import { SmartImage } from './SmartImage';

interface ArticleModalProps {
  article: ArticleItem | null;
  onClose: () => void;
}

export function ArticleModal({ article, onClose }: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [article, onClose]);

  if (!article) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={article.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#081A14]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-3xl bg-canvas border border-line rounded-lg overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup artikel"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0D2F24]/85 text-[#FBF9F5] hover:bg-[#B58938] transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="aspect-[16/9] bg-recess">
            <SmartImage
              src={article.image}
              alt={article.title}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-6 sm:p-10">
            <p className="text-xs text-ink-muted">
              <span className="text-accent font-semibold">{article.category}</span>
              <span className="mx-2">·</span>
              <span>{article.date}</span>
              <span className="mx-2">·</span>
              <span>{article.readTime}</span>
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-heading mt-2 leading-tight">
              {article.title}
            </h2>
            <p className="text-xs text-ink-muted mt-2 pb-6 border-b border-line">
              Ditulis oleh {article.author}
            </p>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-ink leading-relaxed">
              {article.content.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProgramModalProps {
  program: ProgramItem | null;
  onClose: () => void;
}

export function ProgramModal({ program, onClose }: ProgramModalProps) {
  useEffect(() => {
    if (!program) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [program, onClose]);

  if (!program) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={program.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#081A14]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-2xl bg-canvas border border-line rounded-lg overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail program"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0D2F24]/85 text-[#FBF9F5] hover:bg-[#B58938] transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="aspect-[16/9] bg-recess">
            <SmartImage
              src={program.image}
              alt={program.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="p-6 sm:p-8">
            <p className="text-xs font-semibold text-accent">{program.category}</p>
            <h2 className="font-serif text-3xl font-semibold text-heading mt-1.5">
              {program.title}
            </h2>
            <p className="text-sm sm:text-[15px] text-body mt-4 leading-relaxed">
              {program.fullDescription}
            </p>
            <div className="mt-6 pt-5 border-t border-line space-y-2.5 text-sm text-ink">
              <div className="flex items-start gap-2.5">
                <Clock className="w-4 h-4 text-link shrink-0 mt-0.5" />
                <span>{program.schedule}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-link shrink-0 mt-0.5" />
                <span>{program.location}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Users className="w-4 h-4 text-link shrink-0 mt-0.5" />
                <span>{program.beneficiaries}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface AgendaModalProps {
  agenda: AgendaItem | null;
  onClose: () => void;
}

export function AgendaModal({ agenda, onClose }: AgendaModalProps) {
  useEffect(() => {
    if (!agenda) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [agenda, onClose]);

  if (!agenda) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={agenda.title}
      onClick={onClose}
      className="fixed inset-0 z-50 bg-[#081A14]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-xl bg-canvas border border-line rounded-lg overflow-hidden shadow-2xl max-h-[90vh] flex flex-col"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup detail agenda"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#0D2F24]/85 text-[#FBF9F5] hover:bg-[#B58938] transition-colors flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-y-auto">
          <div className="relative aspect-[4/3] bg-[#0D2F24]">
            <SmartImage
              src={agenda.image}
              alt={agenda.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D2F24]/90 via-[#0D2F24]/30 to-transparent" />
            <div className="absolute bottom-5 left-6 right-6 text-[#FBF9F5]">
              <p className="text-xs tracking-[0.18em] uppercase text-[#D5B166] font-semibold">
                {agenda.type} · Masjid Raya Al Falah Sragen
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold mt-1 leading-snug">
                {agenda.title}
              </h2>
            </div>
          </div>

          <div className="p-6 sm:p-8 space-y-4">
            <p className="text-sm sm:text-[15px] text-body leading-relaxed">
              {agenda.description}
            </p>
            <div className="pt-4 border-t border-line space-y-2.5 text-sm text-ink">
              {agenda.speaker && <div className="flex items-start gap-2.5">
                <User className="w-4 h-4 text-link shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold">Pemateri / Khatib:</strong>{' '}
                  {agenda.speaker}
                </span>
              </div>}
              <div className="flex items-center gap-2.5 tabular-nums">
                <Calendar className="w-4 h-4 text-link shrink-0" />
                <span>{agenda.dateLabel}</span>
              </div>
              <div className="flex items-center gap-2.5 tabular-nums">
                <Clock className="w-4 h-4 text-link shrink-0" />
                <span>{agenda.time}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-link shrink-0 mt-0.5" />
                <span>{agenda.location}</span>
              </div>
            </div>
            {agenda.weekdays && (
              <p className="text-sm text-ink-muted">
                Tanggal mengikuti pola jadwal rutin. Konfirmasikan pertemuan pekan ini dengan pengurus.
              </p>
            )}
            <SourceLink source={agenda.source} />
          </div>
        </div>
      </div>
    </div>
  );
}


import { agendaSchedule } from '../utils/agenda';
import { useEffect, useState } from 'react';
import { Calendar, Clock, MapPin, Search, User } from 'lucide-react';
import { AgendaItem, AgendaType } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';

interface AgendaPageProps {
  agendas: AgendaItem[];
  activeWaktu: 'akan-datang' | 'selesai';
  onChangeWaktu: (waktu: 'akan-datang' | 'selesai') => void;
  onOpenAgenda: (agenda: AgendaItem) => void;
}

export function AgendaPage({
  agendas,
  activeWaktu,
  onChangeWaktu,
  onOpenAgenda,
}: AgendaPageProps) {
  const [selectedType, setSelectedType] = useState<'Semua' | AgendaType>('Semua');
  const [query, setQuery] = useState('');

  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const refresh = () => setNow(new Date());
    const timer = window.setInterval(refresh, 15000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  const { upcoming, past } = agendaSchedule(agendas, now);
  const pool = activeWaktu === 'akan-datang' ? upcoming : past;
  const types = new Set<'Semua' | AgendaType>(['Semua']);
  for (const item of pool) if (item.type) types.add(item.type);

  useEffect(() => setSelectedType('Semua'), [activeWaktu]);

  const filtered = pool.filter((item) => {
    const matchType = !types.has(selectedType) || selectedType === 'Semua' || item.type === selectedType;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.speaker?.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    return matchType && matchQuery;
  });

  return (
    <div>
      <PageHeader
        kicker="Jadwal & Dakwah"
        title="Agenda Masjid"
        subtitle="Tanggal kegiatan rutin mengikuti jadwal mingguan. Buka detail agenda untuk memeriksa pengumuman penyelenggara."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {/* Pemisah Utama: Akan Datang vs Agenda Lalu (sinkron URL ?waktu=...) */}
        <div className="inline-flex max-w-full p-1 bg-recess rounded-lg mb-8">
          <button
            type="button"
            onClick={() => onChangeWaktu('akan-datang')}
            className={`px-2 sm:px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeWaktu === 'akan-datang'
                ? 'bg-action text-[#FBF9F5] shadow-sm'
                : 'text-secondary hover:text-heading'
            }`}
          >
            Akan Datang ({upcoming.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeWaktu('selesai')}
            className={`px-2 sm:px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
              activeWaktu === 'selesai'
                ? 'bg-action text-[#FBF9F5] shadow-sm'
                : 'text-secondary hover:text-heading'
            }`}
          >
            Agenda Lalu ({past.length})
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-line mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {[...types].map((tab) => {
              const active = (types.has(selectedType) ? selectedType : 'Semua') === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedType(tab)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14533C] text-[#FBF9F5]'
                      : 'bg-surface-muted text-secondary hover:bg-recess hover:text-heading'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-ink-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari kegiatan atau lokasi…"
              aria-label="Cari agenda atau pemateri"
              className="w-full pl-10 pr-4 py-2 text-sm bg-surface border border-line-strong rounded-md text-ink placeholder:text-hint focus:outline-none focus:border-link"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-surface border border-line rounded-lg p-12 text-center">
            <p className="font-serif text-2xl text-heading">
              Tidak ada agenda pada kategori ini
            </p>
            <p className="text-sm text-ink-muted mt-2">
              Silakan pilih tab waktu atau filter jenis kegiatan yang lain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((agenda) => (
              <article
                key={agenda.id}
                onClick={() => onOpenAgenda(agenda)}
                className="group bg-surface border border-line rounded-lg overflow-hidden flex flex-col cursor-pointer hover:border-[#B58938] transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0D2F24]">
                  <SmartImage
                    src={agenda.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2F24]/85 via-[#0D2F24]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#FBF9F5]">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#D5B166]">
                      {agenda.type} ·{' '}
                      {activeWaktu === 'akan-datang'
                        ? (agenda.weekdays ? 'Perkiraan' : 'Akan Datang')
                        : 'Agenda Lalu'}
                    </p>
                    <p className="text-sm font-semibold mt-0.5 tabular-nums">
                      {agenda.dateLabel}
                    </p>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="font-serif text-2xl font-semibold text-heading leading-snug group-hover:text-link transition-colors">
                    <button type="button" className="cursor-pointer text-left" aria-haspopup="dialog">{agenda.title}</button>
                  </h2>
                  <p className="text-sm text-secondary mt-2.5 leading-relaxed flex-1">
                    {agenda.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-line-soft space-y-2 text-xs text-ink-muted">
                    {agenda.speaker && <div className="flex items-start gap-2">
                      <User className="w-3.5 h-3.5 text-link shrink-0 mt-0.5" />
                      <span className="font-medium text-ink">
                        {agenda.speaker}
                      </span>
                    </div>}
                    <div className="flex items-center gap-2 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-link shrink-0" />
                      <span>{agenda.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-link shrink-0" />
                      <span>{agenda.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-link shrink-0 mt-0.5" />
                      <span>{agenda.location}</span>
                    </div>
                    <p className="mt-4 text-sm font-semibold text-link">Lihat detail{agenda.source ? ' dan sumber' : ''} →</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}


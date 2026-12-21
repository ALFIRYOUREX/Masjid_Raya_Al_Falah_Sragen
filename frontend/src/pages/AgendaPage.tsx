import { useState } from 'react';
import { Calendar, Clock, MapPin, Search, User } from 'lucide-react';
import { AgendaItem, AgendaType } from '../types';
import { PageHeader } from '../components/PageHeader';
import { SmartImage } from '../components/SmartImage';

interface AgendaPageProps {
  todayIso: string;
  agendas: AgendaItem[];
  activeWaktu: 'akan-datang' | 'selesai';
  onChangeWaktu: (waktu: 'akan-datang' | 'selesai') => void;
  onOpenAgenda: (agenda: AgendaItem) => void;
}

const TYPE_TABS: ('Semua' | AgendaType)[] = [
  'Semua',
  'Kajian Rutin',
  'Khatib Jumat',
  'Kegiatan Rutin',
];

export function AgendaPage({
  todayIso,
  agendas,
  activeWaktu,
  onChangeWaktu,
  onOpenAgenda,
}: AgendaPageProps) {
  const [selectedType, setSelectedType] = useState<'Semua' | AgendaType>('Semua');
  const [query, setQuery] = useState('');

  const upcoming = agendas
    .filter((a) => a.upcoming ?? (a.isoDate >= todayIso))
    .sort((a, b) => a.isoDate.localeCompare(b.isoDate));

  const past = agendas
    .filter((a) => !(a.upcoming ?? (a.isoDate >= todayIso)))
    .sort((a, b) => b.isoDate.localeCompare(a.isoDate));

  const pool = activeWaktu === 'akan-datang' ? upcoming : past;

  const filtered = pool.filter((item) => {
    const matchType = selectedType === 'Semua' || item.type === selectedType;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.speaker.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    return matchType && matchQuery;
  });

  return (
    <div>
      <PageHeader
        kicker="Jadwal & Dakwah"
        title="Agenda Masjid & Jadwal Khatib"
        subtitle="Dipisahkan antara agenda yang akan datang (diurutkan terdekat) dan kegiatan yang sudah terlaksana (diurutkan terbaru)."
      />

      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-14 lg:py-20">
        {/* Pemisah Utama: Akan Datang vs Sudah Terlaksana (sinkron URL ?waktu=...) */}
        <div className="inline-flex p-1 bg-[#EAE4D8] rounded-lg mb-8">
          <button
            type="button"
            onClick={() => onChangeWaktu('akan-datang')}
            className={`px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeWaktu === 'akan-datang'
                ? 'bg-[#0D2F24] text-[#FBF9F5] shadow-sm'
                : 'text-[#4A544E] hover:text-[#0D2F24]'
            }`}
          >
            Akan Datang ({upcoming.length})
          </button>
          <button
            type="button"
            onClick={() => onChangeWaktu('selesai')}
            className={`px-5 py-2.5 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeWaktu === 'selesai'
                ? 'bg-[#0D2F24] text-[#FBF9F5] shadow-sm'
                : 'text-[#4A544E] hover:text-[#0D2F24]'
            }`}
          >
            Sudah Terlaksana ({past.length})
          </button>
        </div>

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 border-b border-[#E4DED2] mb-10">
          <div className="flex flex-wrap items-center gap-2">
            {TYPE_TABS.map((tab) => {
              const active = selectedType === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedType(tab)}
                  className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#14533C] text-[#FBF9F5]'
                      : 'bg-[#F3EFE6] text-[#4A544E] hover:bg-[#E8E2D6] hover:text-[#0D2F24]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-[#5A635E] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Cari tema atau pemateri..."
              aria-label="Cari agenda atau pemateri"
              className="w-full pl-10 pr-4 py-2 text-sm bg-[#FFFFFF] border border-[#D8D1C4] rounded-md text-[#1E2421] placeholder:text-[#868E89] focus:outline-none focus:border-[#14533C]"
            />
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-12 text-center">
            <p className="font-serif text-2xl text-[#0D2F24]">
              Tidak ada agenda pada kategori ini
            </p>
            <p className="text-sm text-[#5A635E] mt-2">
              Silakan pilih tab waktu atau filter jenis kegiatan yang lain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((agenda) => (
              <article
                key={agenda.id}
                onClick={() => onOpenAgenda(agenda)}
                className="group bg-[#FFFFFF] border border-[#E4DED2] rounded-lg overflow-hidden flex flex-col cursor-pointer hover:border-[#B58938] transition-colors"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-[#0D2F24]">
                  <SmartImage
                    src={agenda.image}
                    alt={`Poster ${agenda.title}`}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D2F24]/85 via-[#0D2F24]/25 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 text-[#FBF9F5]">
                    <p className="text-xs font-medium tracking-wider uppercase text-[#D5B166]">
                      {agenda.type} ·{' '}
                      {activeWaktu === 'akan-datang'
                        ? 'Akan Datang'
                        : 'Sudah Terlaksana'}
                    </p>
                    <p className="text-sm font-semibold mt-0.5 tabular-nums">
                      {agenda.dateLabel}
                    </p>
                  </div>
                </div>

                <div className="p-6 flex flex-col flex-1">
                  <h2 className="font-serif text-2xl font-semibold text-[#0D2F24] leading-snug group-hover:text-[#14533C] transition-colors">
                    {agenda.title}
                  </h2>
                  <p className="text-sm text-[#4A544E] mt-2.5 leading-relaxed flex-1">
                    {agenda.description}
                  </p>

                  <div className="mt-5 pt-4 border-t border-[#EFEAE0] space-y-2 text-xs text-[#5A635E]">
                    <div className="flex items-start gap-2">
                      <User className="w-3.5 h-3.5 text-[#14533C] shrink-0 mt-0.5" />
                      <span className="font-medium text-[#1E2421]">
                        {agenda.speaker}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <Calendar className="w-3.5 h-3.5 text-[#14533C] shrink-0" />
                      <span>{agenda.dateLabel}</span>
                    </div>
                    <div className="flex items-center gap-2 tabular-nums">
                      <Clock className="w-3.5 h-3.5 text-[#14533C] shrink-0" />
                      <span>{agenda.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#14533C] shrink-0 mt-0.5" />
                      <span>{agenda.location}</span>
                    </div>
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

import { agendaSchedule } from '../utils/agenda';
import { wibDay } from '../utils/wib';
import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import {
  AgendaItem,
  PrayerScheduleResult,
  SiteData,
} from '../types';
import { SmartImage } from '../components/SmartImage';
import { IMAGES } from '../data/initialData';
import { getNextPrayerInfo } from '../utils/prayerTimes';

interface HomePageProps {
  data: SiteData;
  prayerSchedule: PrayerScheduleResult;
  tomorrowSchedule?: PrayerScheduleResult;
  onNavigate: (path: string) => void;
  onOpenAgenda: (agenda: AgendaItem) => void;
}

export function HomePage({
  data,
  prayerSchedule,
  tomorrowSchedule,
  onNavigate,
  onOpenAgenda,
}: HomePageProps) {
  const { profile, programs, articles, agendas } = data;
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const nextPrayer = getNextPrayerInfo(prayerSchedule.entries, now, tomorrowSchedule?.entries);
  const keyStats = profile.stats.slice(0, 3);
  const featuredPrograms = programs.filter((p) => p.featured).slice(0, 3);
  const displayPrograms =
    [...featuredPrograms, ...programs.filter(p => !p.featured)].slice(0, 3);

  const publishedArticles = articles.filter((a) => a.status === 'terbit' && (!a.isoDate || a.isoDate <= wibDay(now))).sort((a,b) => b.isoDate.localeCompare(a.isoDate));
  const leadArticle = publishedArticles[0];
  const secondaryArticles = publishedArticles.slice(1, 3);

  const upcomingAgendas = agendaSchedule(agendas, now).upcoming.slice(0, 3);

  return (
    <div>
      {/* A1. Hero Utama */}
      <section className="relative bg-[#0D2F24] text-[#FBF9F5] overflow-hidden">
        <div className="absolute inset-0">
          <SmartImage
            src={profile.hero ?? IMAGES.hero}
            alt="Masjid Raya Al Falah Sragen"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D2F24]/95 via-[#071D16]/70 to-[#071D16]/55 lg:bg-[linear-gradient(90deg,rgba(5,24,17,0.85),rgba(5,24,17,0.55)_53%,rgba(5,24,17,0.12)),linear-gradient(0deg,#0D2F24,transparent_35%)]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 pt-24 pb-20 sm:pt-32 sm:pb-28 lg:pt-36 lg:pb-32">
          <div className="max-w-3xl">
            <p className="text-xs sm:text-sm font-medium tracking-[0.2em] uppercase text-[#D5B166] mb-4">
              {profile.orgType} · {profile.parentOrgName}
            </p>
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-[4.25rem] font-semibold leading-[1.06] tracking-tight text-[#FBF9F5]">
              {profile.name}
            </h1>
            <p className="mt-4 font-serif italic text-2xl sm:text-3xl text-[#E5C989]">
              “{profile.slogan}”
            </p>
            <p className="mt-5 text-base sm:text-lg text-[#FBF9F5]/85 max-w-2xl leading-relaxed">
              {profile.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onNavigate('/layanan')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-[#B58938] text-[#FFFFFF] text-sm font-semibold hover:bg-[#9E752E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Jelajahi Layanan
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/kontak')}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-[#FBF9F5]/35 text-[#FBF9F5] text-sm font-medium hover:bg-surface/10 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MapPin className="w-4 h-4" />
                Lokasi &amp; Jam Layanan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* A2. Jadwal Salat Otomatis Wilayah Sragen */}
      <section className="bg-[#0D2F24] text-[#FBF9F5] border-t border-[#1C4737]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-7">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#1C4737]">
            <div>
              <p className="text-xs tracking-[0.15em] uppercase text-[#D5B166] font-medium">
                Jadwal Salat Hari Ini · {prayerSchedule.sourceLabel}
              </p>
              <p className="text-sm text-[#FBF9F5]/85 mt-1">
                {prayerSchedule.dateLabel}
                <span className="mx-2 text-[#FBF9F5]/40">·</span>
                <span>{prayerSchedule.hijriLabel}</span>
              </p>
            </div>

            <div className="flex items-center gap-3 bg-[#14533C]/70 px-4 py-2.5 rounded-md border border-[#246A50] self-start lg:self-auto">
              <Clock className="w-4 h-4 text-[#D5B166] shrink-0" />
              <div className="text-sm">
                <span className="text-[#FBF9F5]/75">Menuju {nextPrayer.nextLabel}: </span>
                <span className="font-semibold text-[#D5B166] tabular-nums tracking-wide">
                  {nextPrayer.countdown}
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 pt-5">
            {prayerSchedule.entries.map((entry) => {
              const isNext = entry.key === nextPrayer.nextKey;
              return (
                <div
                  key={entry.key}
                  className={`px-4 py-3 rounded-md transition-colors ${
                    isNext
                      ? 'bg-[#B58938] text-[#FFFFFF]'
                      : 'bg-[#123B2D] text-[#FBF9F5]'
                  }`}
                >
                  <p
                    className={`text-xs font-medium tracking-wide ${
                      isNext ? 'text-[#FFFFFF]/90' : 'text-[#FBF9F5]/65'
                    }`}
                  >
                    {entry.label}
                  </p>
                  <p className="text-xl font-semibold mt-0.5 tabular-nums">
                    {entry.time}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* A3. Tiga Angka Penting (sesuai model Profil Tugas 2 TIF1336) */}
      <section className="bg-surface border-b border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x divide-line">
            {keyStats.map((stat) => (
              <div key={stat.id} className="sm:px-8 first:sm:pl-0 last:sm:pr-0">
                <p className="font-serif text-4xl sm:text-5xl font-semibold text-heading tabular-nums">
                  {stat.value}
                </p>
                <p className="text-sm font-semibold text-ink mt-1.5">
                  {stat.label}
                </p>
                <p className="text-xs text-ink-muted mt-1">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* A4. Sambutan Ketua Takmir */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <div className="lg:col-span-5">
            <div className="h-full min-h-[320px] rounded-lg overflow-hidden border border-line">
              <SmartImage
                src={profile.hero ?? IMAGES.prayerHall}
                alt="Masjid Raya Al Falah Sragen"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-3">
              Sambutan Ketua Takmir
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-heading leading-[1.15]">
              {profile.greetingTitle}
            </h2>

            <div className="mt-6 space-y-4 text-[15px] sm:text-base text-body leading-relaxed max-w-2xl">
              {profile.greetingParagraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-line flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="font-serif text-xl font-semibold text-heading">
                  {profile.chairpersonName}
                </p>
                <p className="text-xs text-ink-muted mt-0.5">
                  {profile.chairpersonTitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/profil')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:text-heading transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Baca Profil &amp; Sejarah Lengkap
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* A5. 3 Layanan / Program Unggulan */}
      <section className="bg-surface-muted border-y border-line">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-2">
                Khidmat untuk Jamaah &amp; Musafir
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-heading">
                Layanan &amp; Program Unggulan
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('/layanan')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-link hover:text-heading transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              Lihat Semua Layanan
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {displayPrograms.map((program) => (
              <a
                key={program.id}
                href={`/layanan/${program.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/layanan/${program.slug}`);
                }}
                className="group bg-surface border border-line rounded-lg overflow-hidden hover:border-[#B58938] transition-colors flex flex-col"
              >
                <div className="aspect-[16/9] overflow-hidden bg-recess">
                  <SmartImage
                    src={program.image}
                    alt={program.title}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs text-ink-muted">
                    <span>{program.category}</span>
                    <span className="mx-2">·</span>
                    <span>{program.location.split(',')[0]}</span>
                  </p>
                  <h3 className="font-serif text-2xl font-semibold text-heading mt-2 leading-snug group-hover:text-link transition-colors">
                    {program.title}
                  </h3>
                  <p className="text-sm text-secondary mt-2.5 leading-relaxed flex-1">
                    {program.shortDescription}
                  </p>
                  <div className="mt-5 pt-4 border-t border-line flex items-center justify-between text-xs font-semibold text-link">
                    <span>Detail Layanan</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* A6. 3 Berita Terbaru & 3 Agenda Mendatang */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14">
          {/* 3 Berita Terbaru */}
          <div className="lg:col-span-7">
            <div className="flex items-end justify-between gap-4 pb-5 border-b border-line mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-1">
                  Kabar Umat
                </p>
                <h2 className="font-serif text-3xl font-semibold text-heading">
                  Berita Terbaru
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/berita')}
                className="text-sm font-semibold text-link hover:text-heading inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Semua Berita
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {leadArticle && (
              <a
                href={`/berita/${leadArticle.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(`/berita/${leadArticle.slug}`);
                }}
                className="group block mb-8"
              >
                <div className="aspect-[16/9] rounded-lg overflow-hidden border border-line mb-4">
                  <SmartImage
                    src={leadArticle.image}
                    alt={leadArticle.title}
                    className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </div>
                <p className="text-xs text-ink-muted">
                  <span>{leadArticle.category}</span>
                  <span className="mx-2">·</span>
                  <span>{leadArticle.date}</span>
                  <span className="mx-2">·</span>
                  <span>{leadArticle.readTime}</span>
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-heading mt-2 leading-snug group-hover:text-link transition-colors">
                  {leadArticle.title}
                </h3>
                <p className="text-sm sm:text-[15px] text-secondary mt-2 leading-relaxed">
                  {leadArticle.summary}
                </p>
              </a>
            )}

            <div className="divide-y divide-line border-t border-line">
              {secondaryArticles.map((item) => (
                <a
                  key={item.id}
                  href={`/berita/${item.slug}`}
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate(`/berita/${item.slug}`);
                  }}
                  className="py-5 group flex items-start justify-between gap-4"
                >
                  <div>
                    <p className="text-xs text-ink-muted">
                      <span>{item.category}</span>
                      <span className="mx-2">·</span>
                      <span>{item.date}</span>
                    </p>
                    <h4 className="font-serif text-xl font-semibold text-heading mt-1 group-hover:text-link transition-colors leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <ArrowRight className="w-4 h-4 text-accent shrink-0 mt-6 group-hover:translate-x-1 transition-transform" />
                </a>
              ))}
            </div>
          </div>

          {/* 3 Agenda Mendatang */}
          <div className="lg:col-span-5">
            <div className="flex items-end justify-between gap-4 pb-5 border-b border-line mb-8">
              <div>
                <p className="text-xs font-semibold tracking-[0.18em] uppercase text-accent mb-1">
                  Jadwal Terdekat
                </p>
                <h2 className="font-serif text-3xl font-semibold text-heading">
                  Agenda Mendatang
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/agenda')}
                className="text-sm font-semibold text-link hover:text-heading inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                Semua
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              {!upcomingAgendas.length && <p className="text-sm text-ink-muted">Belum ada jadwal baru.</p>}
              {upcomingAgendas.map((agenda) => (
                <article
                  key={agenda.id}
                  onClick={() => onOpenAgenda(agenda)}
                  className="bg-surface border border-line rounded-lg p-5 hover:border-[#B58938] transition-colors cursor-pointer group"
                >
                  <p className="text-xs font-medium text-accent">
                    {agenda.weekdays ? 'Jadwal rutin · Perkiraan' : agenda.type}
                    <span className="mx-2 text-[#C8C0B1]">·</span>
                    <span className="text-ink-muted">{agenda.dateLabel}</span>
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-heading mt-1.5 leading-snug group-hover:text-link transition-colors">
                    <button type="button" className="text-left cursor-pointer" aria-haspopup="dialog">{agenda.title}</button>
                  </h3>
                  <div className="mt-3 pt-3 border-t border-line-soft flex flex-col gap-1 text-xs text-ink-muted">
                    {agenda.speaker && <span>
                      Pemateri:{' '}
                      <strong className="font-medium text-ink">
                        {agenda.speaker}
                      </strong>
                    </span>}
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="inline-flex items-center gap-1 tabular-nums">
                        <Calendar className="w-3.5 h-3.5 text-link" />
                        {agenda.time}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-link" />
                        {agenda.location}
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 bg-[#0D2F24] text-[#FBF9F5] rounded-lg p-6">
              <p className="font-serif text-2xl font-semibold">
                Singgah atau Butuh Informasi Layanan?
              </p>
              <p className="text-sm text-[#FBF9F5]/80 mt-2 leading-relaxed">
                Jelajahi fasilitas istirahat, ruang salat, maupun galeri dokumentasi kegiatan kami.
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-5">
                <button
                  type="button"
                  onClick={() => onNavigate('/fasilitas')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D5B166] hover:text-[#FBF9F5] transition-colors cursor-pointer"
                >
                  Fasilitas Masjid
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/galeri')}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#FBF9F5]/80 hover:text-[#D5B166] transition-colors cursor-pointer"
                >
                  Galeri Dokumentasi
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}


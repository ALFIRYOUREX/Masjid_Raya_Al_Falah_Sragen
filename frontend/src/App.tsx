import { wibDay } from './utils/wib';
import { useCallback, useEffect, useState } from 'react';
import {
  AgendaItem,
  AuthSession,
  ContactMessage,
  PrayerScheduleResult,
  SiteData,
} from './types';
import { INITIAL_SITE_DATA } from './data/initialData';
import { parseRoute } from './router';
import {
  HAS_REMOTE_API,
  loadAuthSession,
  probeRemoteApi,
  saveAuthSession,
  setPageMeta,
} from './services/api';
import {
  calculateSragenPrayerTimes,
  fetchSragenPrayerTimes,
} from './utils/prayerTimes';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { AgendaModal } from './components/DetailModals';
import { ErrorBanner, LoadingState } from './components/StatusStates';
import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { ProgramsPage } from './pages/ProgramsPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { FacilitiesPage } from './pages/FacilitiesPage';
import { NewsPage } from './pages/NewsPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { AgendaPage } from './pages/AgendaPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { LoginPage } from './pages/LoginPage';
import { AdminPage } from './pages/AdminPage';
import { NotFoundPage } from './pages/NotFoundPage';

const STORAGE_KEY = 'alfalah_sragen_site_data_v2';

function loadSiteData(): SiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_SITE_DATA;
    const parsed = JSON.parse(raw) as Partial<SiteData>;
    if (parsed?.profile && Array.isArray(parsed.articles)) {
      return {
        ...INITIAL_SITE_DATA,
        ...parsed,
      };
    }
    return INITIAL_SITE_DATA;
  } catch {
    return INITIAL_SITE_DATA;
  }
}

export default function App() {
  const [data, setData] = useState<SiteData>(loadSiteData);
  const [session, setSession] = useState<AuthSession | null>(loadAuthSession);
  const [locationState, setLocationState] = useState(() => ({
    pathname: window.location.pathname,
    search: window.location.search,
  }));
  const [today, setToday] = useState(() => wibDay());
  const [tomorrowSchedule, setTomorrowSchedule] = useState<PrayerScheduleResult>();
  const [prayerSchedule, setPrayerSchedule] = useState<PrayerScheduleResult>(() =>
    calculateSragenPrayerTimes()
  );
  const [apiLoading, setApiLoading] = useState(HAS_REMOTE_API);
  const [apiError, setApiError] = useState<string | null>(null);

  const [activeAgenda, setActiveAgenda] = useState<AgendaItem | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const route = parseRoute(locationState.pathname, locationState.search);

  const navigate = useCallback((to: string, replace = false) => {
    const url = new URL(to, window.location.origin);
    if (replace) {
      window.history.replaceState({}, '', `${url.pathname}${url.search}`);
    } else {
      window.history.pushState({}, '', `${url.pathname}${url.search}`);
    }
    setLocationState({ pathname: url.pathname, search: url.search });
    if (!replace) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  // Proteksi rute /kelola: jika belum login, alihkan otomatis ke /masuk
  useEffect(() => {
    if (route.name === 'kelola' && !session) {
      navigate('/masuk', true);
    }
  }, [route.name, session, navigate]);

  // Cek ketersediaan API jika VITE_API_URL diisi
  const runApiProbe = useCallback(async () => {
    if (!HAS_REMOTE_API) {
      setApiLoading(false);
      setApiError(null);
      return;
    }
    setApiLoading(true);
    const ok = await probeRemoteApi();
    setApiLoading(false);
    setApiError(
      ok
        ? null
        : 'Server API DRF belum dapat dijangkau; menampilkan data cadangan lokal agar antarmuka tetap dapat ditinjau.'
    );
  }, []);

  useEffect(() => {
    runApiProbe();
  }, [runApiProbe]);

  useEffect(() => {
    const refresh = () => setToday(wibDay());
    const timer = window.setInterval(refresh, 1000);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener('visibilitychange', refresh);
    };
  }, []);

  useEffect(() => {
    let mounted = true;
    const date = new Date(today + 'T00:00:00+07:00');
    const tomorrow = new Date(date.getTime() + 86400000);
    setPrayerSchedule(calculateSragenPrayerTimes(date));
    setTomorrowSchedule(calculateSragenPrayerTimes(tomorrow));
    fetchSragenPrayerTimes(date).then((res) => {
      if (mounted) setPrayerSchedule(res);
    });
    fetchSragenPrayerTimes(tomorrow).then((res) => {
      if (mounted) setTomorrowSchedule(res);
    });
    return () => {
      mounted = false;
    };
  }, [today]);

  useEffect(() => {
    const onPopState = () => {
      setLocationState({
        pathname: window.location.pathname,
        search: window.location.search,
      });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Judul halaman (<title>) & meta description dinamis per halaman/slug
  useEffect(() => {
    const base = data.profile.name;
    switch (route.name) {
      case 'beranda':
        setPageMeta(
          `${base} — ${data.profile.slogan}`,
          data.profile.tagline
        );
        break;
      case 'profil':
        setPageMeta(
          `Profil & Pengurus — ${base}`,
          data.profile.historyLead
        );
        break;
      case 'layanan':
        setPageMeta(
          `Layanan & Program — ${base}`,
          'Daftar layanan umat, makan gratis, penginapan musafir, kajian rutin, dan pendidikan Al-Qur’an.'
        );
        break;
      case 'layanan-detail': {
        const svc = data.programs.find((p) => p.slug === route.slug);
        setPageMeta(
          svc ? `${svc.title} — ${base}` : `Layanan Tidak Ditemukan — ${base}`,
          svc?.shortDescription || 'Halaman tidak tersedia.'
        );
        break;
      }
      case 'berita':
        setPageMeta(
          route.q
            ? `Cari "${route.q}" (Hal. ${route.page}) — Berita ${base}`
            : `Berita & Kegiatan (Hal. ${route.page}) — ${base}`,
          'Kabar terbaru, laporan kegiatan sosial, artikel keislaman, dan pengumuman resmi masjid.'
        );
        break;
      case 'berita-detail': {
        const art = data.articles.find(
          (a) => a.slug === route.slug && a.status === 'terbit'
        );
        setPageMeta(
          art ? `${art.title} — ${base}` : `Berita Tidak Ditemukan — ${base}`,
          art?.summary || 'Berita tidak tersedia atau masih berupa draf.'
        );
        break;
      }
      case 'agenda':
        setPageMeta(
          `Agenda Masjid — ${base}`,
          'Jadwal kajian rutin, khatib Jumat, dan kegiatan yang sudah terlaksana.'
        );
        break;
      case 'fasilitas':
        setPageMeta(
          `Fasilitas Masjid — ${base}`,
          'Ruang salat utama, tempat wudu, toilet bersih, area parkir, sleeping box, dan sudut ramah anak.'
        );
        break;
      case 'galeri':
        setPageMeta(
          `Galeri Dokumentasi — ${base}`,
          'Arsip foto bangunan, fasilitas, kegiatan, pengurus, dan video dokumentasi.'
        );
        break;
      case 'kontak':
        setPageMeta(
          `Kontak & Lokasi — ${base}`,
          'Alamat lengkap, jam pelayanan 24 jam, peta lokasi, dan formulir pesan resmi.'
        );
        break;
      case 'masuk':
        setPageMeta(`Masuk Pengurus — ${base}`, 'Halaman login dashboard pengurus.');
        break;
      case 'kelola':
        setPageMeta(
          `Dashboard Kelola — ${base}`,
          'Pengelolaan berita, draf, unggah gambar, agenda, layanan, dan pesan masuk.'
        );
        break;
      default:
        setPageMeta(`404 Tidak Ditemukan — ${base}`, 'Halaman tidak ditemukan.');
        break;
    }
  }, [route, data.profile, data.programs, data.articles]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleUpdateData = (updater: (prev: SiteData) => SiteData) => {
    const next = updater(data);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      setToast('Gagal menyimpan. Periksa izin penyimpanan atau kosongkan ruang di browser.');
      return false;
    }
    setData(next);
    return true;
  };

  const handleResetData = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      setToast('Data gagal direset. Periksa izin penyimpanan browser.');
      return;
    }
    setData(INITIAL_SITE_DATA);
    setToast('Seluruh data berhasil dikembalikan ke data awal.');
  };

  const handleSaveLocalMessage = (
    payload: Pick<ContactMessage, 'name' | 'email' | 'contact' | 'subject' | 'body'>
  ) => {
    const timestamp = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date());

    const newMessage: ContactMessage = {
      id: `msg-${Date.now()}`,
      ...payload,
      createdAt: timestamp,
      isRead: false,
      status: 'baru',
    };

    return handleUpdateData((prev) => ({
      ...prev,
      messages: [newMessage, ...prev.messages],
    }));
  };

  const handleLoginSuccess = (newSession: AuthSession) => {
    setSession(newSession);
    saveAuthSession(newSession);
    setToast(`Selamat datang, ${newSession.displayName}.`);
    navigate('/kelola', true);
  };

  const handleLogout = () => {
    setSession(null);
    saveAuthSession(null);
    setToast('Anda telah keluar dari dashboard pengurus.');
    navigate('/masuk', true);
  };

  const handleUpdateNewsUrl = (nextPage: number, nextQuery: string) => {
    const params = new URLSearchParams();
    if (nextPage > 1) params.set('page', String(nextPage));
    if (nextQuery.trim()) params.set('q', nextQuery.trim());
    const qs = params.toString();
    navigate(qs ? `/berita?${qs}` : '/berita');
  };

  const handleAgendaWaktuChange = (waktu: 'akan-datang' | 'selesai') => {
    navigate(waktu === 'selesai' ? '/agenda?waktu=selesai' : '/agenda');
  };

  const renderContent = () => {
    if (apiLoading) {
      return <LoadingState label="Menghubungkan ke layanan data..." />;
    }

    switch (route.name) {
      case 'beranda':
        return (
          <HomePage
            data={data}
            prayerSchedule={prayerSchedule}
            tomorrowSchedule={tomorrowSchedule}
            onNavigate={navigate}
            onOpenAgenda={setActiveAgenda}
          />
        );
      case 'profil':
        return <ProfilePage profile={data.profile} takmir={data.takmir} />;
      case 'layanan':
        return <ProgramsPage programs={data.programs} onNavigate={navigate} />;
      case 'layanan-detail': {
        const program = data.programs.find((p) => p.slug === route.slug);
        if (!program) {
          return (
            <NotFoundPage
              reason={`Layanan dengan slug "${route.slug}" tidak ditemukan.`}
              onNavigate={navigate}
            />
          );
        }
        return (
          <ServiceDetailPage
            program={program}
            otherPrograms={data.programs.filter((p) => p.id !== program.id)}
            onNavigate={navigate}
          />
        );
      }
      case 'berita':
        return (
          <NewsPage
            articles={data.articles}
            page={route.page}
            searchQuery={route.q}
            onUpdateUrl={handleUpdateNewsUrl}
            onNavigate={navigate}
          />
        );
      case 'berita-detail': {
        const article = data.articles.find(
          (a) => a.slug === route.slug && a.status === 'terbit'
        );
        if (!article) {
          return (
            <NotFoundPage
              reason={`Berita "${route.slug}" tidak ditemukan atau masih berstatus draf.`}
              onNavigate={navigate}
            />
          );
        }
        const related = data.articles.filter(
          (a) => a.id !== article.id && a.status === 'terbit'
        );
        return (
          <ArticleDetailPage
            article={article}
            relatedArticles={related}
            onNavigate={navigate}
          />
        );
      }
      case 'agenda':
        return (
          <AgendaPage
            todayIso={today}
            agendas={data.agendas}
            activeWaktu={route.waktu}
            onChangeWaktu={handleAgendaWaktuChange}
            onOpenAgenda={setActiveAgenda}
          />
        );
      case 'fasilitas':
        return <FacilitiesPage facilities={data.facilities} />;
      case 'galeri':
        return <GalleryPage gallery={data.gallery} />;
      case 'kontak':
        return (
          <ContactPage
            profile={data.profile}
            onSaveLocalMessage={handleSaveLocalMessage}
          />
        );
      case 'masuk':
        return (
          <LoginPage
            onSuccess={handleLoginSuccess}
            onNavigate={navigate}
          />
        );
      case 'kelola':
        if (!session) return null;
        return (
          <AdminPage
            data={data}
            session={session}
            onUpdateData={handleUpdateData}
            onResetData={handleResetData}
            onLogout={handleLogout}
            onNavigate={navigate}
            onToast={setToast}
          />
        );
      case 'not-found':
      default:
        return (
          <NotFoundPage
            missingPath={locationState.pathname}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1E2421]">
      <Navbar
        currentPath={locationState.pathname}
        session={session}
        onNavigate={navigate}
        shortName={data.profile.shortName}
      />

      {apiError && <ErrorBanner message={apiError} onRetry={runApiProbe} />}

      <main className="flex-1">{renderContent()}</main>

      <Footer profile={data.profile} onNavigate={navigate} />

      <AgendaModal
        agenda={activeAgenda}
        onClose={() => setActiveAgenda(null)}
      />

      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 right-6 z-50 max-w-sm bg-[#0D2F24] text-[#FBF9F5] border border-[#B58938] rounded-md px-5 py-3.5 text-sm shadow-xl"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

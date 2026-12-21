import { wibDay } from '../utils/wib';
import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Edit3,
  ImagePlus,
  LogOut,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react';
import {
  AgendaItem,
  AgendaType,
  ArticleCategory,
  ArticleItem,
  ArticleStatus,
  AuthSession,
  GalleryCategory,
  GalleryItem,
  ProgramCategory,
  ProgramItem,
  SiteData,
} from '../types';
import { IMAGES } from '../data/initialData';
import { makeUniqueSlug } from '../services/api';

interface AdminPageProps {
  data: SiteData;
  session: AuthSession;
  onUpdateData: (updater: (prev: SiteData) => SiteData) => boolean;
  onResetData: () => void;
  onLogout: () => void;
  onNavigate: (path: string) => void;
  onToast: (message: string) => void;
}

type AdminTab =
  | 'ringkasan'
  | 'berita'
  | 'agenda'
  | 'layanan'
  | 'galeri'
  | 'profil'
  | 'pesan';

const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

const IMAGE_CHOICES = [
  { label: 'Eksterior Masjid', value: IMAGES.hero },
  { label: 'Ruang Salat Utama', value: IMAGES.prayerHall },
  { label: 'Sleeping Box Musafir', value: IMAGES.sleepingBox },
  { label: 'Warung Makan Gratis', value: IMAGES.freeMeal },
  { label: 'Suasana Kajian', value: IMAGES.studySession },
  { label: 'Tempat Wudu & Taman', value: IMAGES.wuduGarden },
];

export function AdminPage({
  data,
  session,
  onUpdateData,
  onResetData,
  onLogout,
  onNavigate,
  onToast,
}: AdminPageProps) {
  const [activeTab, setActiveTab] = useState<AdminTab>('berita');
  const [confirmDeleteKey, setConfirmDeleteKey] = useState<string | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);

  // Berita form (mendukung tambah, ubah, draf/terbit, dan unggah gambar <= 4 MB)
  const [editingArticleId, setEditingArticleId] = useState<string | null>(null);
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState<ArticleCategory>('Berita Terbaru');
  const [newsStatus, setNewsStatus] = useState<ArticleStatus>('terbit');
  const [newsAuthor, setNewsAuthor] = useState('Humas Masjid Raya Al Falah');
  const [newsSummary, setNewsSummary] = useState('');
  const [newsContent, setNewsContent] = useState('');
  const [newsImage, setNewsImage] = useState<string>(IMAGES.hero);
  const imageRequest = useRef(0);
  const [processingImage, setProcessingImage] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Agenda form
  const [agendaTitle, setAgendaTitle] = useState('');
  const [agendaType, setAgendaType] = useState<AgendaType>('Kajian Rutin');
  const [agendaSpeaker, setAgendaSpeaker] = useState('');
  const [agendaDateLabel, setAgendaDateLabel] = useState('');
  const [agendaIsoDate, setAgendaIsoDate] = useState('2026-12-28');
  const [agendaTime, setAgendaTime] = useState('05.00 – 06.15 WIB');
  const [agendaLocation, setAgendaLocation] = useState('Ruang Salat Utama');
  const [agendaImage, setAgendaImage] = useState<string>(IMAGES.studySession);

  // Layanan/Program form
  const [progTitle, setProgTitle] = useState('');
  const [progCategory, setProgCategory] = useState<ProgramCategory>('Sosial & Kemanusiaan');
  const [progSchedule, setProgSchedule] = useState('');
  const [progLocation, setProgLocation] = useState('');
  const [progDesc, setProgDesc] = useState('');
  const [progImage, setProgImage] = useState<string>(IMAGES.freeMeal);

  // Galeri form
  const [galTitle, setGalTitle] = useState('');
  const [galCategory, setGalCategory] = useState<GalleryCategory>('Kegiatan');
  const [galCaption, setGalCaption] = useState('');
  const [galImage, setGalImage] = useState<string>(IMAGES.prayerHall);

  // Profil form
  const [profileName, setProfileName] = useState(data.profile.name);
  const [profileSlogan, setProfileSlogan] = useState(data.profile.slogan);
  const [profileGreeting, setProfileGreeting] = useState(data.profile.greetingTitle);
  const [profileAddress, setProfileAddress] = useState(data.profile.address);
  const [profileWa, setProfileWa] = useState(data.profile.whatsappDisplay);
  const [profileEmail, setProfileEmail] = useState(data.profile.email);
  const [profileStats, setProfileStats] = useState(data.profile.stats.slice(0, 3));

  const unreadCount = data.messages.filter((m) => !m.isRead).length;
  const draftCount = data.articles.filter((a) => a.status === 'draf').length;

  const resetArticleForm = () => {
    imageRequest.current++;
    setProcessingImage(false);
    setEditingArticleId(null);
    setNewsTitle('');
    setNewsCategory('Berita Terbaru');
    setNewsStatus('terbit');
    setNewsAuthor('Humas Masjid Raya Al Falah');
    setNewsSummary('');
    setNewsContent('');
    setNewsImage(IMAGES.hero);
    setUploadError('');
  };

  const handleEditArticle = (item: ArticleItem) => {
    imageRequest.current++;
    setProcessingImage(false);
    setEditingArticleId(item.id);
    setNewsTitle(item.title);
    setNewsCategory(item.category);
    setNewsStatus(item.status);
    setNewsAuthor(item.author);
    setNewsSummary(item.summary);
    setNewsContent(item.content.join('\n\n'));
    setNewsImage(item.image);
    setUploadError('');
  };

  const handleImageFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    e.target.value = '';
    const request = ++imageRequest.current;
    setUploadError('');
    setProcessingImage(false);
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setUploadError('Pilih gambar JPG, PNG, atau WebP.');
      return;
    }
    if (file.size > MAX_UPLOAD_BYTES) {
      setUploadError('Ukuran gambar melebihi batas 4 MB.');
      return;
    }
    setProcessingImage(true);
    try {
      const bitmap = await createImageBitmap(file);
      try {
        if (request !== imageRequest.current) return;
        const scale = Math.min(1, 1280 / Math.max(bitmap.width, bitmap.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(bitmap.width * scale));
        canvas.height = Math.max(1, Math.round(bitmap.height * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Canvas unavailable');
        ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
        const image = canvas.toDataURL('image/webp', 0.8);
        if (image === 'data:,') throw new Error('Empty image');
        setNewsImage(image);
      } finally {
        bitmap.close();
      }
    } catch {
      if (request === imageRequest.current) setUploadError('Gambar gagal dibaca. Pilih file lain.');
    } finally {
      if (request === imageRequest.current) setProcessingImage(false);
    }
  };

  const handleSubmitArticle = (e: FormEvent) => {
    e.preventDefault();
    if (processingImage || uploadError) return;
    if (!newsTitle.trim() || !newsSummary.trim()) {
      onToast('Judul dan ringkasan berita wajib diisi.');
      return;
    }

    const paragraphs = (newsContent.trim() || newsSummary.trim())
      .split(/\n{2,}/)
      .map((p) => p.trim())
      .filter(Boolean);

    if (editingArticleId) {
      if (!onUpdateData((prev) => ({
        ...prev,
        articles: prev.articles.map((art) =>
          art.id === editingArticleId
            ? {
                ...art,
                title: newsTitle.trim(),
                category: newsCategory,
                status: newsStatus,
                author: newsAuthor.trim() || art.author,
                summary: newsSummary.trim(),
                content: paragraphs,
                image: newsImage,
              }
            : art
        ),
      }))) return;
      onToast('Perubahan berita berhasil disimpan.');
      resetArticleForm();
      return;
    }

    const now = new Date();
    const todayLabel = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }).format(now);
    const existingSlugs = data.articles.map((a) => a.slug);
    const newItem: ArticleItem = {
      id: `art-${Date.now()}`,
      slug: makeUniqueSlug(newsTitle.trim(), existingSlugs),
      title: newsTitle.trim(),
      category: newsCategory,
      date: todayLabel,
      isoDate: wibDay(now),
      author: newsAuthor.trim() || 'Sekretariat Takmir',
      readTime: '3 menit baca',
      summary: newsSummary.trim(),
      content: paragraphs,
      image: newsImage,
      featured: false,
      status: newsStatus,
    };
    if (!onUpdateData((prev) => ({ ...prev, articles: [newItem, ...prev.articles] }))) return;
    onToast(
      newsStatus === 'terbit'
        ? 'Berita baru berhasil diterbitkan dan langsung tampil di beranda.'
        : 'Draf berita tersimpan di tabel kelola.'
    );
    resetArticleForm();
  };

  const handleAddAgenda = (e: FormEvent) => {
    e.preventDefault();
    if (!agendaTitle.trim() || !agendaSpeaker.trim() || !agendaDateLabel.trim()) {
      onToast('Judul, pemateri, dan label tanggal agenda wajib diisi.');
      return;
    }
    const newItem: AgendaItem = {
      id: `agd-${Date.now()}`,
      title: agendaTitle.trim(),
      type: agendaType,
      speaker: agendaSpeaker.trim(),
      dateLabel: agendaDateLabel.trim(),
      isoDate: agendaIsoDate || wibDay(),
      time: agendaTime.trim() || '05.00 – 06.15 WIB',
      location: agendaLocation.trim() || 'Ruang Salat Utama',
      description: `Agenda ${agendaType.toLowerCase()} bersama ${agendaSpeaker.trim()} bertempat di ${agendaLocation.trim() || 'Ruang Salat Utama'}.`,
      image: agendaImage,
    };
    if (!onUpdateData((prev) => ({ ...prev, agendas: [newItem, ...prev.agendas] }))) return;
    setAgendaTitle('');
    setAgendaSpeaker('');
    setAgendaDateLabel('');
    onToast('Agenda baru berhasil ditambahkan.');
  };

  const handleAddProgram = (e: FormEvent) => {
    e.preventDefault();
    if (!progTitle.trim() || !progDesc.trim()) {
      onToast('Nama dan deskripsi layanan wajib diisi.');
      return;
    }
    const existingSlugs = data.programs.map((p) => p.slug);
    const newItem: ProgramItem = {
      id: `prg-${Date.now()}`,
      slug: makeUniqueSlug(progTitle.trim(), existingSlugs),
      title: progTitle.trim(),
      category: progCategory,
      schedule: progSchedule.trim() || 'Sesuai jadwal takmir',
      location: progLocation.trim() || 'Lingkungan Masjid Raya Al Falah',
      shortDescription: progDesc.trim(),
      fullDescription: progDesc.trim(),
      beneficiaries: 'Jamaah & masyarakat umum',
      featured: false,
      image: progImage,
      order: data.programs.length + 1,
    };
    if (!onUpdateData((prev) => ({ ...prev, programs: [...prev.programs, newItem] }))) return;
    setProgTitle('');
    setProgSchedule('');
    setProgLocation('');
    setProgDesc('');
    onToast('Layanan baru berhasil ditambahkan.');
  };

  const handleAddGallery = (e: FormEvent) => {
    e.preventDefault();
    if (!galTitle.trim()) {
      onToast('Judul dokumentasi wajib diisi.');
      return;
    }
    const monthYear = new Intl.DateTimeFormat('id-ID', {
      timeZone: 'Asia/Jakarta',
      month: 'long',
      year: 'numeric',
    }).format(new Date());

    const newItem: GalleryItem = {
      id: `gal-${Date.now()}`,
      title: galTitle.trim(),
      category: galCategory,
      date: monthYear,
      caption: galCaption.trim() || 'Dokumentasi resmi Masjid Raya Al Falah Sragen.',
      mediaType: galCategory === 'Video' ? 'video' : 'image',
      image: galImage,
      videoDuration: galCategory === 'Video' ? '03:15' : undefined,
    };
    if (!onUpdateData((prev) => ({ ...prev, gallery: [newItem, ...prev.gallery] }))) return;
    setGalTitle('');
    setGalCaption('');
    onToast('Dokumentasi galeri berhasil ditambahkan.');
  };

  const handleSaveProfile = (e: FormEvent) => {
    e.preventDefault();
    if (!onUpdateData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        name: profileName.trim() || prev.profile.name,
        slogan: profileSlogan.trim() || prev.profile.slogan,
        greetingTitle: profileGreeting.trim() || prev.profile.greetingTitle,
        address: profileAddress.trim() || prev.profile.address,
        whatsappDisplay: profileWa.trim() || prev.profile.whatsappDisplay,
        email: profileEmail.trim() || prev.profile.email,
        stats: profileStats.slice(0, 3),
      },
    }))) return;
    onToast('Perubahan profil & 3 angka penting berhasil disimpan.');
  };

  const handleMarkMessageRead = (id: string) => {
    if (!onUpdateData((prev) => ({
      ...prev,
      messages: prev.messages.map((m) =>
        m.id === id ? { ...m, isRead: true, status: 'dibaca' } : m
      ),
    }))) return;
    onToast('Pesan ditandai sudah dibaca.');
  };

  const tabs: { id: AdminTab; label: string }[] = [
    { id: 'ringkasan', label: 'Ringkasan' },
    { id: 'berita', label: draftCount > 0 ? `Berita (${data.articles.length})` : 'Berita' },
    { id: 'pesan', label: unreadCount > 0 ? `Pesan Masuk (${unreadCount})` : 'Pesan Masuk' },
    { id: 'agenda', label: 'Agenda' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'profil', label: 'Profil' },
  ];

  return (
    <div className="min-h-[80vh] bg-[#F3EFE6]">
      <div className="bg-[#0D2F24] text-[#FBF9F5] border-b border-[#1C4737]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#D5B166] mb-2">
              Dashboard Pengurus (/kelola) · {session.displayName}
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold">
              Kelola Konten &amp; Pesan Masuk
            </h1>
            <p className="text-sm text-[#FBF9F5]/80 mt-2 max-w-2xl">
              Kelola berita termasuk draf &amp; unggah gambar sampul, tinjau pesan masuk dari formulir kontak, serta perbarui agenda, layanan, galeri, dan profil masjid.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('/')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md border border-[#FBF9F5]/30 text-xs font-semibold text-[#FBF9F5] hover:bg-[#FBF9F5]/10 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Beranda
            </button>
            {confirmReset ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onResetData();
                    setConfirmReset(false);
                  }}
                  className="px-3 py-2 rounded-md bg-[#8F2A2A] text-white text-xs font-semibold cursor-pointer"
                >
                  Ya, Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="px-3 py-2 rounded-md border border-[#FBF9F5]/30 text-xs text-[#FBF9F5] cursor-pointer"
                >
                  Batal
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#14533C] text-xs font-semibold text-[#FBF9F5] hover:bg-[#1B6B4E] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Reset Data
              </button>
            )}
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[#B58938] text-xs font-semibold text-[#FFFFFF] hover:bg-[#9D752D] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Keluar
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8">
        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Menu dashboard kelola"
          className="flex flex-wrap items-center gap-2 pb-6 border-b border-[#D8D1C4] mb-8"
        >
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  setConfirmDeleteKey(null);
                }}
                className={`px-4 py-2 rounded-md text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0D2F24] text-[#FBF9F5]'
                    : 'bg-[#FFFFFF] border border-[#E4DED2] text-[#4A544E] hover:text-[#0D2F24]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Ringkasan */}
        {activeTab === 'ringkasan' && (
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              { label: 'Total Berita (incl. Draf)', count: data.articles.length, tab: 'berita' as AdminTab },
              { label: 'Berita Draf', count: draftCount, tab: 'berita' as AdminTab },
              { label: 'Layanan Aktif', count: data.programs.length, tab: 'layanan' as AdminTab },
              { label: 'Pesan Belum Dibaca', count: unreadCount, tab: 'pesan' as AdminTab },
            ].map((stat) => (
              <button
                key={stat.label}
                type="button"
                onClick={() => setActiveTab(stat.tab)}
                className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 text-left hover:border-[#B58938] transition-colors cursor-pointer"
              >
                <p className="font-serif text-4xl font-semibold text-[#0D2F24] tabular-nums">
                  {stat.count}
                </p>
                <p className="text-sm font-medium text-[#5A635E] mt-1">{stat.label}</p>
              </button>
            ))}
          </div>
        )}

        {/* Berita (CRUD Lengkap + Draf/Terbit + Unggah Gambar) */}
        {activeTab === 'berita' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleSubmitArticle}
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 space-y-4"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold text-[#0D2F24]">
                  {editingArticleId ? 'Ubah Berita' : 'Tambah Berita Baru'}
                </h2>
                {editingArticleId && (
                  <button
                    type="button"
                    onClick={resetArticleForm}
                    className="text-xs font-semibold text-[#5A635E] hover:text-[#0D2F24] cursor-pointer"
                  >
                    Batal Edit
                  </button>
                )}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                  Judul Berita
                </label>
                <input
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  placeholder="Judul berita atau artikel"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                    Kategori
                  </label>
                  <select
                    value={newsCategory}
                    onChange={(e) => setNewsCategory(e.target.value as ArticleCategory)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    <option>Berita Terbaru</option>
                    <option>Kegiatan Sosial</option>
                    <option>Hari Besar Islam</option>
                    <option>Artikel Keislaman</option>
                    <option>Pengumuman Resmi</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                    Status Terbit
                  </label>
                  <select
                    value={newsStatus}
                    onChange={(e) => setNewsStatus(e.target.value as ArticleStatus)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    <option value="terbit">Terbit (Tampil Publik)</option>
                    <option value="draf">Draf (Disembunyikan)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                  Unggah Gambar Sampul (Maks. 4 MB)
                </label>
                <div className="flex items-center gap-3">
                  <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-md border border-[#14533C] text-xs font-semibold text-[#14533C] hover:bg-[#F3EFE6] transition-colors cursor-pointer">
                    <ImagePlus className="w-4 h-4" />
                    Pilih File Gambar
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageFileChange}
                      className="sr-only"
                    />
                  </label>
                  <select
                    value={IMAGE_CHOICES.some((c) => c.value === newsImage) ? newsImage : ''}
                    onChange={(e) => {
                      if (!e.target.value) return;
                      imageRequest.current++;
                      setProcessingImage(false);
                      setUploadError('');
                      setNewsImage(e.target.value);
                    }}
                    aria-label="Pilih foto bawaan"
                    className="flex-1 px-2.5 py-2 text-xs bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    <option value="">Atau pakai foto bawaan...</option>
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.label} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
                {processingImage && <p role="status">Memproses gambar…</p>}
                {uploadError && (
                  <p className="text-xs text-[#8F2A2A] mt-1.5">{uploadError}</p>
                )}
                <div className="mt-2.5 aspect-[16/9] rounded-md overflow-hidden border border-[#E4DED2] bg-[#EAE4D8]">
                  <img
                    src={newsImage}
                    alt="Pratinjau sampul berita"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                  Penulis
                </label>
                <input
                  value={newsAuthor}
                  onChange={(e) => setNewsAuthor(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                  Ringkasan
                </label>
                <textarea
                  rows={2}
                  value={newsSummary}
                  onChange={(e) => setNewsSummary(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  placeholder="Ringkasan singkat satu kalimat..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">
                  Isi Lengkap Berita (pisahkan paragraf dengan baris kosong)
                </label>
                <textarea
                  rows={4}
                  value={newsContent}
                  onChange={(e) => setNewsContent(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  placeholder="Isi artikel lengkap..."
                />
              </div>

              <button
                type="submit"
                disabled={processingImage || !!uploadError}
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] transition-colors cursor-pointer"
              >
                {editingArticleId ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                {editingArticleId ? 'Simpan Perubahan Berita' : 'Simpan Berita'}
              </button>
            </form>

            {/* Tabel Berita (termasuk Draf) */}
            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg overflow-hidden">
              <div className="px-6 py-5 border-b border-[#E4DED2]">
                <h2 className="font-serif text-2xl font-semibold text-[#0D2F24]">
                  Tabel Berita ({data.articles.length})
                </h2>
                <p className="text-xs text-[#5A635E] mt-0.5">
                  Berita berstatus Draf hanya tampil di sini dan menghasilkan 404 jika dibuka di halaman publik.
                </p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[#FBF9F5] border-b border-[#E4DED2] text-xs font-semibold text-[#5A635E]">
                    <tr>
                      <th className="px-5 py-3">Judul &amp; Tanggal</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-5 py-3 text-right">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFEAE0]">
                    {data.articles.map((item) => {
                      const delKey = `art-${item.id}`;
                      return (
                        <tr key={item.id} className="align-top">
                          <td className="px-5 py-4">
                            <div className="flex items-start gap-3">
                              <img
                                src={item.image}
                                alt={item.title}
                                referrerPolicy="no-referrer"
                                className="w-14 h-10 object-cover rounded border border-[#E4DED2] shrink-0 hidden sm:block"
                              />
                              <div>
                                <p className="font-semibold text-[#0D2F24] leading-snug">
                                  {item.title}
                                </p>
                                <p className="text-xs text-[#5A635E] mt-1">
                                  {item.category} · {item.date} · /{item.slug}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 whitespace-nowrap text-xs font-semibold">
                            <span
                              className={
                                item.status === 'terbit'
                                  ? 'text-[#14533C]'
                                  : 'text-[#8A641E]'
                              }
                            >
                              {item.status === 'terbit' ? 'Terbit' : 'Draf'}
                            </span>
                          </td>
                          <td className="px-5 py-4 whitespace-nowrap text-right">
                            {confirmDeleteKey === delKey ? (
                              <div className="inline-flex items-center gap-2">
                                <button
                                  type="button"
                                  onClick={() => {
                                    if (!onUpdateData((prev) => ({
                                      ...prev,
                                      articles: prev.articles.filter(
                                        (a) => a.id !== item.id
                                      ),
                                    }))) return;
                                    setConfirmDeleteKey(null);
                                    onToast('Berita berhasil dihapus.');
                                  }}
                                  className="px-2.5 py-1 text-xs font-semibold bg-[#8F2A2A] text-white rounded cursor-pointer"
                                >
                                  Hapus
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteKey(null)}
                                  className="px-2.5 py-1 text-xs border border-[#D8D1C4] rounded cursor-pointer"
                                >
                                  Batal
                                </button>
                              </div>
                            ) : (
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleEditArticle(item)}
                                  aria-label={`Ubah ${item.title}`}
                                  className="p-2 text-[#5A635E] hover:text-[#14533C] cursor-pointer"
                                >
                                  <Edit3 className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteKey(delKey)}
                                  aria-label={`Hapus ${item.title}`}
                                  className="p-2 text-[#5A635E] hover:text-[#8F2A2A] cursor-pointer"
                                >
                                  <Trash2 className="w-4 h-4" />
                                </button>
                              </div>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Pesan Masuk (dengan penanda belum dibaca & tombol tandai sudah dibaca) */}
        {activeTab === 'pesan' && (
          <div className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 sm:p-8">
            <h2 className="font-serif text-2xl font-semibold text-[#0D2F24] mb-5">
              Daftar Pesan Masuk ({data.messages.length})
            </h2>
            {data.messages.length === 0 ? (
              <p className="text-sm text-[#5A635E] py-8 text-center">
                Belum ada pesan masuk. Kirim pesan melalui halaman /kontak.
              </p>
            ) : (
              <div className="divide-y divide-[#EFEAE0]">
                {data.messages.map((msg) => {
                  const delKey = `msg-${msg.id}`;
                  return (
                    <article
                      key={msg.id}
                      className={`py-5 px-4 -mx-4 rounded-md space-y-2.5 ${
                        !msg.isRead ? 'bg-[#FBF9F5]' : ''
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <p className="text-sm font-semibold text-[#0D2F24]">
                            {msg.subject}
                          </p>
                          <p className="text-xs text-[#5A635E] mt-0.5">
                            {msg.name} · {msg.email} · {msg.createdAt}
                          </p>
                        </div>
                        <span
                          className={`text-xs font-semibold ${
                            !msg.isRead ? 'text-[#8F2A2A]' : 'text-[#14533C]'
                          }`}
                        >
                          {!msg.isRead ? 'Belum Dibaca' : 'Sudah Dibaca'}
                        </span>
                      </div>
                      <p className="text-sm text-[#3D4641] leading-relaxed">
                        {msg.body}
                      </p>
                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        {!msg.isRead && (
                          <button
                            type="button"
                            onClick={() => handleMarkMessageRead(msg.id)}
                            className="px-3.5 py-1.5 text-xs font-semibold rounded bg-[#14533C] text-[#FBF9F5] hover:bg-[#0D2F24] cursor-pointer"
                          >
                            Tandai Sudah Dibaca
                          </button>
                        )}
                        {confirmDeleteKey === delKey ? (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                if (!onUpdateData((prev) => ({
                                  ...prev,
                                  messages: prev.messages.filter((m) => m.id !== msg.id),
                                }))) return;
                                setConfirmDeleteKey(null);
                                onToast('Pesan dihapus.');
                              }}
                              className="px-2.5 py-1 text-xs font-semibold bg-[#8F2A2A] text-white rounded cursor-pointer"
                            >
                              Ya, Hapus
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteKey(null)}
                              className="px-2.5 py-1 text-xs border border-[#D8D1C4] rounded cursor-pointer"
                            >
                              Batal
                            </button>
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(delKey)}
                            className="px-3 py-1.5 text-xs font-medium rounded text-[#8F2A2A] hover:bg-[#FBF2F2] cursor-pointer"
                          >
                            Hapus
                          </button>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* Agenda */}
        {activeTab === 'agenda' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddAgenda}
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#0D2F24]">
                Tambah Agenda Masjid
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Judul Agenda</label>
                <input
                  value={agendaTitle}
                  onChange={(e) => setAgendaTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  placeholder="Contoh: Kajian Tafsir Juz Amma"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Jenis</label>
                  <select
                    value={agendaType}
                    onChange={(e) => setAgendaType(e.target.value as AgendaType)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    <option>Kajian Rutin</option>
                    <option>Khatib Jumat</option>
                    <option>Kegiatan Rutin</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Poster</label>
                  <select
                    value={agendaImage}
                    onChange={(e) => setAgendaImage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.label} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Pemateri / Khatib</label>
                <input
                  value={agendaSpeaker}
                  onChange={(e) => setAgendaSpeaker(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Label Tanggal</label>
                  <input
                    value={agendaDateLabel}
                    onChange={(e) => setAgendaDateLabel(e.target.value)}
                    placeholder="Senin, 28 Des 2026"
                    className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Tanggal Sistem</label>
                  <input
                    type="date"
                    value={agendaIsoDate}
                    onChange={(e) => setAgendaIsoDate(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Waktu</label>
                  <input
                    value={agendaTime}
                    onChange={(e) => setAgendaTime(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Lokasi</label>
                  <input
                    value={agendaLocation}
                    onChange={(e) => setAgendaLocation(e.target.value)}
                    className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Simpan Agenda
              </button>
            </form>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#0D2F24] mb-4">
                Daftar Agenda ({data.agendas.length})
              </h2>
              <div className="divide-y divide-[#EFEAE0]">
                {data.agendas.map((item) => {
                  const delKey = `agd-${item.id}`;
                  return (
                    <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#5A635E]">
                          {item.type} · {item.dateLabel} · {item.time}
                        </p>
                        <p className="font-semibold text-sm text-[#0D2F24] mt-0.5">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#5A635E] mt-0.5">{item.speaker}</p>
                      </div>
                      {confirmDeleteKey === delKey ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (!onUpdateData((prev) => ({
                                ...prev,
                                agendas: prev.agendas.filter((a) => a.id !== item.id),
                              }))) return;
                              setConfirmDeleteKey(null);
                              onToast('Agenda berhasil dihapus.');
                            }}
                            className="px-2.5 py-1 text-xs font-semibold bg-[#8F2A2A] text-white rounded cursor-pointer"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(null)}
                            className="px-2.5 py-1 text-xs border border-[#D8D1C4] rounded cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteKey(delKey)}
                          aria-label={`Hapus ${item.title}`}
                          className="p-2 text-[#5A635E] hover:text-[#8F2A2A] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Layanan */}
        {activeTab === 'layanan' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddProgram}
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#0D2F24]">
                Tambah Layanan / Program
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Nama Layanan</label>
                <input
                  value={progTitle}
                  onChange={(e) => setProgTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Kategori</label>
                  <select
                    value={progCategory}
                    onChange={(e) => setProgCategory(e.target.value as ProgramCategory)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    <option>Sosial &amp; Kemanusiaan</option>
                    <option>Layanan Musafir</option>
                    <option>Dakwah &amp; Kajian</option>
                    <option>Pendidikan</option>
                    <option>Ramadan</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Foto</label>
                  <select
                    value={progImage}
                    onChange={(e) => setProgImage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.label} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Jadwal</label>
                <input
                  value={progSchedule}
                  onChange={(e) => setProgSchedule(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Lokasi</label>
                <input
                  value={progLocation}
                  onChange={(e) => setProgLocation(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Deskripsi</label>
                <textarea
                  rows={3}
                  value={progDesc}
                  onChange={(e) => setProgDesc(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Simpan Layanan
              </button>
            </form>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#0D2F24] mb-4">
                Daftar Layanan ({data.programs.length})
              </h2>
              <div className="divide-y divide-[#EFEAE0]">
                {data.programs.map((item) => {
                  const delKey = `prg-${item.id}`;
                  return (
                    <div key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#5A635E]">
                          {item.category} · /layanan/{item.slug}
                        </p>
                        <p className="font-semibold text-sm text-[#0D2F24] mt-0.5">
                          {item.title}
                        </p>
                      </div>
                      {confirmDeleteKey === delKey ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (!onUpdateData((prev) => ({
                                ...prev,
                                programs: prev.programs.filter((p) => p.id !== item.id),
                              }))) return;
                              setConfirmDeleteKey(null);
                              onToast('Layanan berhasil dihapus.');
                            }}
                            className="px-2.5 py-1 text-xs font-semibold bg-[#8F2A2A] text-white rounded cursor-pointer"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(null)}
                            className="px-2.5 py-1 text-xs border border-[#D8D1C4] rounded cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteKey(delKey)}
                          aria-label={`Hapus ${item.title}`}
                          className="p-2 text-[#5A635E] hover:text-[#8F2A2A] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Galeri */}
        {activeTab === 'galeri' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <form
              onSubmit={handleAddGallery}
              className="lg:col-span-5 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 space-y-4"
            >
              <h2 className="font-serif text-2xl font-semibold text-[#0D2F24]">
                Tambah Item Galeri
              </h2>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Judul Dokumentasi</label>
                <input
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Kategori</label>
                  <select
                    value={galCategory}
                    onChange={(e) => setGalCategory(e.target.value as GalleryCategory)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    <option>Bangunan</option>
                    <option>Fasilitas</option>
                    <option>Kegiatan</option>
                    <option>Pengurus</option>
                    <option>Video</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1E2421] mb-1">Pilihan Foto</label>
                  <select
                    value={galImage}
                    onChange={(e) => setGalImage(e.target.value)}
                    className="w-full px-3 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                  >
                    {IMAGE_CHOICES.map((img) => (
                      <option key={img.label} value={img.value}>
                        {img.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Keterangan</label>
                <textarea
                  rows={3}
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                Tambahkan ke Galeri
              </button>
            </form>

            <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6">
              <h2 className="font-serif text-2xl font-semibold text-[#0D2F24] mb-4">
                Daftar Dokumentasi ({data.gallery.length})
              </h2>
              <div className="divide-y divide-[#EFEAE0]">
                {data.gallery.map((item) => {
                  const delKey = `gal-${item.id}`;
                  return (
                    <div key={item.id} className="py-4 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-16 h-12 object-cover rounded border border-[#E4DED2] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs text-[#5A635E]">
                            {item.category} · {item.date}
                          </p>
                          <p className="font-semibold text-sm text-[#0D2F24] truncate">
                            {item.title}
                          </p>
                        </div>
                      </div>
                      {confirmDeleteKey === delKey ? (
                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (!onUpdateData((prev) => ({
                                ...prev,
                                gallery: prev.gallery.filter((g) => g.id !== item.id),
                              }))) return;
                              setConfirmDeleteKey(null);
                              onToast('Dokumentasi berhasil dihapus.');
                            }}
                            className="px-2.5 py-1 text-xs font-semibold bg-[#8F2A2A] text-white rounded cursor-pointer"
                          >
                            Hapus
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteKey(null)}
                            className="px-2.5 py-1 text-xs border border-[#D8D1C4] rounded cursor-pointer"
                          >
                            Batal
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteKey(delKey)}
                          aria-label={`Hapus ${item.title}`}
                          className="p-2 text-[#5A635E] hover:text-[#8F2A2A] transition-colors shrink-0 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Profil & 3 Angka Penting */}
        {activeTab === 'profil' && (
          <form
            onSubmit={handleSaveProfile}
            className="bg-[#FFFFFF] border border-[#E4DED2] rounded-lg p-6 sm:p-8 max-w-4xl space-y-6"
          >
            <h2 className="font-serif text-2xl font-semibold text-[#0D2F24]">
              Sunting Profil &amp; Tiga Angka Penting
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Nama Masjid</label>
                <input
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Slogan</label>
                <input
                  value={profileSlogan}
                  onChange={(e) => setProfileSlogan(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Judul Sambutan Ketua</label>
                <input
                  value={profileGreeting}
                  onChange={(e) => setProfileGreeting(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Alamat Lengkap</label>
                <input
                  value={profileAddress}
                  onChange={(e) => setProfileAddress(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">WhatsApp</label>
                <input
                  value={profileWa}
                  onChange={(e) => setProfileWa(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1E2421] mb-1">Email Resmi</label>
                <input
                  value={profileEmail}
                  onChange={(e) => setProfileEmail(e.target.value)}
                  className="w-full px-3.5 py-2 text-sm bg-[#FBF9F5] border border-[#D8D1C4] rounded-md"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-[#E4DED2]">
              <h3 className="text-sm font-semibold text-[#0D2F24] mb-3">
                Tiga Angka Penting Beranda
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {profileStats.map((st, idx) => (
                  <div key={st.id} className="space-y-2 p-3 bg-[#FBF9F5] rounded-md border border-[#E4DED2]">
                    <input
                      value={st.value}
                      onChange={(e) => {
                        const next = [...profileStats];
                        next[idx] = { ...next[idx], value: e.target.value };
                        setProfileStats(next);
                      }}
                      className="w-full px-2.5 py-1.5 text-sm font-semibold bg-[#FFFFFF] border border-[#D8D1C4] rounded tabular-nums"
                    />
                    <input
                      value={st.label}
                      onChange={(e) => {
                        const next = [...profileStats];
                        next[idx] = { ...next[idx], label: e.target.value };
                        setProfileStats(next);
                      }}
                      className="w-full px-2.5 py-1 text-xs bg-[#FFFFFF] border border-[#D8D1C4] rounded"
                    />
                  </div>
                ))}
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-md bg-[#0D2F24] text-[#FBF9F5] text-sm font-semibold hover:bg-[#14533C] transition-colors cursor-pointer"
            >
              <Check className="w-4 h-4" />
              Simpan Perubahan Profil
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

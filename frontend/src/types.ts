export interface StatItem {
  id: string;
  label: string;
  value: string;
  detail: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

export interface RelatedLink {
  id: string;
  name: string;
  url: string;
  order: number;
}

export interface MosqueProfile {
  hero?: string;
  about?: string;
  credits?: string;
  name: string;
  shortName: string;
  orgType: 'PRM' | 'AUM Pendidikan' | 'AUM Kesehatan' | 'AUM Sosial' | 'AUM Ekonomi' | 'AUM Lainnya';
  slogan: string;
  sloganMeaning: string;
  tagline: string;
  parentOrgName: string;
  parentOrgDescription: string;
  establishedYear: string;
  chairpersonName: string;
  chairpersonTitle: string;
  greetingTitle: string;
  greetingParagraphs: string[];
  historyLead: string;
  historyParagraphs: string[];
  vision: string;
  missions: string[];
  philosophies: { title: string; description: string }[];
  stats: StatItem[];
  timeline: TimelineItem[];
  relatedLinks: RelatedLink[];
  address: string;
  city: string;
  postalCode: string;
  whatsapp: string;
  whatsappDisplay: string;
  email: string;
  serviceHours: string;
  mapsUrl: string;
  mapsEmbedUrl: string;
  socials: { label: string; handle: string; url: string }[];
}

export interface TakmirMember {
  id: string;
  name: string;
  role: string;
  division: string;
  tenure: string;
  bio: string;
  photo?: string;
  order: number;
}

export interface ContentSource {
  label: string;
  url: string;
}

export type ProgramCategory =
  | 'Sosial & Kemanusiaan'
  | 'Layanan Musafir'
  | 'Dakwah & Kajian'
  | 'Pendidikan'
  | 'Ramadan';

export interface ProgramItem {
  source?: ContentSource;
  id: string;
  slug: string;
  title: string;
  category: ProgramCategory;
  schedule: string;
  location: string;
  shortDescription: string;
  fullDescription: string;
  beneficiaries: string;
  featured: boolean;
  image: string;
  order: number;
}

export type FacilityCategory =
  | 'Ruang Salat'
  | 'Tempat Wudu'
  | 'Toilet'
  | 'Area Parkir'
  | 'Ruang Istirahat'
  | 'Ramah Anak'
  | 'Lainnya';

export interface FacilityItem {
  source?: ContentSource;
  id: string;
  name: string;
  category: FacilityCategory;
  capacity?: string;
  availability?: string;
  description: string;
  highlights: string[];
  image?: string;
}

export type ArticleCategory =
  | 'Berita Terbaru'
  | 'Kegiatan Sosial'
  | 'Hari Besar Islam'
  | 'Artikel Keislaman'
  | 'Pengumuman Resmi';

export type ArticleStatus = 'terbit' | 'draf';

export interface ArticleItem {
  source?: ContentSource;
  id: string;
  slug: string;
  title: string;
  category: ArticleCategory;
  date: string;
  isoDate: string;
  author: string;
  readTime: string;
  summary: string;
  content: string[];
  image: string;
  featured: boolean;
  status: ArticleStatus;
}

export type AgendaType = 'Kajian Rutin' | 'Khatib Jumat' | 'Kegiatan Rutin' | 'Olahraga' | 'Bazar' | 'Bakti Sosial';

export interface AgendaItem {
  source?: ContentSource;
  upcoming?: boolean;
  id: string;
  title: string;
  type: AgendaType;
  speaker?: string;
  weekdays?: number[];
  startTime?: string;
  endDate?: string;
  dateLabel: string;
  isoDate: string;
  time: string;
  location: string;
  description: string;
  image: string;
}

export type GalleryCategory =
  | 'Bangunan'
  | 'Fasilitas'
  | 'Kegiatan'
  | 'Pengurus'
  | 'Video';

export interface GalleryItem {
  source?: ContentSource;
  id: string;
  title: string;
  category: GalleryCategory;
  date: string;
  caption: string;
  mediaType: 'image' | 'video';
  image: string;
  videoDuration?: string;
  videoNote?: string;
  poster?: boolean;
}

export type MessageStatus = 'baru' | 'dibaca' | 'selesai';

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  contact: string;
  subject: string;
  body: string;
  createdAt: string;
  isRead: boolean;
  status: MessageStatus;
}

export interface SiteData {
  articleCount?: number;
  profile: MosqueProfile;
  takmir: TakmirMember[];
  programs: ProgramItem[];
  facilities: FacilityItem[];
  articles: ArticleItem[];
  agendas: AgendaItem[];
  gallery: GalleryItem[];
  messages: ContactMessage[];
}

export interface PrayerTimeEntry {
  key: 'Imsak' | 'Fajr' | 'Sunrise' | 'Dhuhr' | 'Asr' | 'Maghrib' | 'Isha';
  label: string;
  time: string;
}

export interface PrayerScheduleResult {
  dateLabel: string;
  hijriLabel: string;
  sourceLabel: string;
  entries: PrayerTimeEntry[];
}

export interface AuthSession {
  origin?: string;
  accessToken: string;
  username: string;
  displayName: string;
  mode: 'api' | 'local';
  loggedInAt: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  subject?: string;
  body?: string;
}



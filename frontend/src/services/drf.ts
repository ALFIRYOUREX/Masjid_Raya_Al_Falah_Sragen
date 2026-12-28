
import { API_BASE_URL } from "./api";
import { MASJID_SOCIALS, resolveContactEmail } from "../data/initialData";
import type { MatchedRoute } from "../router";
import type {
  SiteData,
  MosqueProfile,
  ArticleItem,
  ProgramItem,
  AgendaItem,
  ContactMessage,
  FacilityItem,
} from "../types";
import { wibDay } from "../utils/wib";

// Field mapping for the Indonesian DRF serializers.
// Keep optional data empty instead of mixing demo
// content into the public API response.

type Row = Record<string, any>;

const missing = "Belum tersedia";

const lines = (v: unknown): string[] =>
  Array.isArray(v)
    ? v.map(String)
    : String(v || "")
        .split(/\r?\n/)
        .filter(Boolean);

const dateLabel = (s: string) =>
  s && !Number.isNaN(Date.parse(s))
    ? new Date(s).toLocaleDateString("id-ID", {
        dateStyle: "long",
        timeZone: "Asia/Jakarta",
      })
    : missing;

const iso = (s: string) =>
  s && !Number.isNaN(Date.parse(s))
    ? wibDay(new Date(s))
    : "";

// Docker proxies /api and /media on the current origin,
// including its port.

const apiOrigin = API_BASE_URL || globalThis.location?.origin;

function url(value?: string) {
  if (!value) return "";

  try {
    const u = new URL(value, apiOrigin);

    return ["https:", "http:"].includes(u.protocol)
      ? u.href
      : "";
  } catch {
    return "";
  }
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
  }
}

export async function request(
  path: string,
  signal: AbortSignal,
  token?: string,
  init: RequestInit = {},
) {
  const headers = new Headers(init.headers);

  if (token) {
    headers.set(
      "Authorization",
      (import.meta.env?.VITE_AUTH_SCHEME === "Token"
        ? "Token "
        : "Bearer ") + token,
    );
  }

  const response = await fetch(
    API_BASE_URL + "/api/" + path,
    {
      ...init,
      headers,
      signal: AbortSignal.any([
        signal,
        AbortSignal.timeout(20000),
      ]),
    },
  );

  if (response.status === 204) return null;

  const body = await response.json().catch(() => null);

  if (
    !body &&
    response.headers.get("content-type")?.includes("text/html")
  ) {
    throw new ApiError(
      502,
      "Alamat API mengembalikan HTML. Periksa VITE_API_URL dan rute /api/.",
    );
  }

  if (!response.ok) {
    const detail =
      body?.detail ||
      (body &&
        Object.entries(body)
          .map(([k, v]) => k + ": " + String(v))
          .join(" "));

    throw new ApiError(
      response.status,
      detail ||
        "Permintaan gagal (" + response.status + ").",
    );
  }

  if (!body) {
    throw new ApiError(
      502,
      "Respons API tidak berbentuk JSON. Periksa VITE_API_URL.",
    );
  }

  return body;
}

export async function allRows(
  path: string,
  signal: AbortSignal,
  token?: string,
): Promise<Row[]> {
  const result: Row[] = [];
  const seen = new Set<string>();

  while (path) {
    if (seen.has(path)) {
      throw new Error("Pagination API berulang.");
    }

    seen.add(path);

    const page = await request(path, signal, token);

    if (Array.isArray(page)) {
      return result.concat(page);
    }

    if (!Array.isArray(page.results)) {
      throw new Error("Format daftar API tidak sesuai.");
    }

    result.push(...page.results);

    if (!page.next) break;

    // Only reuse the query. Never forward credentials
    // to a URL supplied by an API.

    path =
      path.split("?")[0] +
      new URL(page.next, apiOrigin).search;
  }

  return result;
}

// ============================================
// PROFIL MASJID
// ============================================

function profile(
  p: Row,
  links: Row[],
): MosqueProfile {
  const stats =
    p.angka_penting ??
    p.stats ??
    [1, 2, 3].map((i) => ({
      label:
        p["angka_" + i + "_label"] ??
        p["angka" + i + "_label"],
      nilai:
        p["angka_" + i + "_nilai"] ??
        p["angka" + i + "_nilai"],
    }));

  const phone = String(p.telepon || "");

  return {
    name: p.nama || "Masjid Raya Al Falah Sragen",
    shortName: p.nama_singkat || "Al Falah Sragen",

    orgType: p.jenis || missing,

    parentOrgName:
      p.organisasi_induk || missing,

    parentOrgDescription:
      p.deskripsi_induk || "",

    about: p.tentang || missing,

    hero: url(p.gambar_utama || p.hero),

    credits: p.kredit_foto || "",

    slogan:
      p.slogan || p.tagline || missing,

    tagline: p.tagline || "",

    sloganMeaning: p.makna_slogan || "",

    historyLead:
      lines(p.sejarah)[0] || missing,

    historyParagraphs:
      lines(p.sejarah || missing),

    vision: p.visi || missing,

    missions: lines(p.misi || missing),

    establishedYear:
      p.tahun_berdiri || missing,

    chairpersonName: "",

    chairpersonTitle: "",

    greetingTitle: "Tentang Kami",

    greetingParagraphs:
      lines(p.tentang || missing),

    timeline: [],

    philosophies: [],

    socials: MASJID_SOCIALS,

    address: p.alamat || missing,

    city: p.kota || "",

    postalCode: p.kode_pos || "",

    whatsapp: phone
      .replace(/\D/g, "")
      .replace(/^0/, "62"),

    whatsappDisplay: phone || missing,

    email: resolveContactEmail(p.email),

    serviceHours: p.jam_layanan || missing,

    mapsUrl: url(p.peta_url),

    mapsEmbedUrl: url(p.peta_embed),

    stats: stats
      .slice(0, 3)
      .map((s: Row, i: number) => ({
        id: String(i),
        label: s.label || missing,
        value: String(s.nilai ?? s.value ?? "—"),
        detail: s.detail || "",
      })),

    relatedLinks: links
      .map((l) => ({
        id: String(l.id),
        name: l.nama,
        url: url(l.url),
        order: l.urutan || 0,
      }))
      .filter((l) => l.url),
  };
}

// ============================================
// INITIAL EMPTY DATA
// ============================================

export const emptySite: SiteData = {
  profile: profile({}, []),
  takmir: [],
  articles: [],
  agendas: [],
  messages: [],
  programs: [],
  facilities: [],
  gallery: [],
};

// ============================================
// BERITA
// ============================================

export function article(a: Row): ArticleItem {
  return {
    id: String(a.id),

    title: a.judul,

    slug: a.slug,

    summary: a.ringkasan || "",

    content: lines(a.isi),

    image: url(a.gambar_sampul || a.gambar),

    author: a.penulis || "",

    category: a.kategori || "Berita Terbaru",

    date: dateLabel(a.tanggal_terbit),

    isoDate: iso(a.tanggal_terbit),

    status: a.status || "terbit",

    readTime: "",

    featured: false,
  };
}

// ============================================
// PESAN MASUK
// ============================================

export function message(m: Row): ContactMessage {
  return {
    id: String(m.id),

    name: m.nama,

    email: m.email,

    contact: m.email,

    body: m.pesan,

    subject: m.subjek,

    createdAt: dateLabel(m.waktu_kirim),

    isRead: !!m.sudah_dibaca,

    status: m.sudah_dibaca
      ? "dibaca"
      : "baru",
  };
}

// ============================================
// PROGRAM DAN LAYANAN
// ============================================

function program(p: Row): ProgramItem {
  return {
    id: String(p.id),

    title: p.nama,

    slug: p.slug,

    shortDescription: p.ringkasan || "",

    fullDescription: p.deskripsi || "",

    order: p.urutan || 0,

    image: url(p.gambar),

    category: p.kategori || "",

    schedule: p.jadwal || missing,

    location: p.lokasi || missing,

    beneficiaries: p.sasaran || missing,

    featured: !!p.unggulan,
  };
}

// ============================================
// AGENDA
// ============================================

function agenda(
  a: Row,
  upcoming: boolean,
): AgendaItem {
  const start = a.waktu_mulai;

  return {
    id: String(a.id),

    title: a.nama_kegiatan || a.nama,

    type: a.jenis || "",

    speaker: a.pemateri || "",

    upcoming,

    isoDate: iso(start),

    dateLabel: dateLabel(start),

    location: a.tempat,

    description: a.keterangan || "",

    image: url(a.gambar),

    time: iso(start)
      ? new Date(start).toLocaleTimeString(
          "id-ID",
          {
            timeZone: "Asia/Jakarta",
            timeStyle: "short",
          },
        ) + " WIB"
      : missing,
  };
}

// ============================================
// FASILITAS MASJID
// ============================================

function facility(f: Row): FacilityItem {
  const sourceUrl = url(f.sumber_url);

  return {
    id: String(f.slug || f.id),

    name: f.nama,

    category: f.kategori || "Lainnya",

    capacity: f.kapasitas || "",

    availability: f.ketersediaan || "",

    description: f.deskripsi || "",

    highlights: lines(f.keunggulan)
      .map((item) => item.trim())
      .filter(Boolean),

    image: url(f.gambar),

    source:
      f.sumber_label && sourceUrl
        ? {
            label: f.sumber_label,
            url: sourceUrl,
          }
        : undefined,
  };
}

// ============================================
// LOAD PUBLIC API
// ============================================

// ============================================
// GALERI DOKUMENTASI MASJID
// ============================================

function galleryItem(g: Row): import("../types").GalleryItem {
  const sourceUrl = url(g.sumber_url);

  return {
    id: String(g.slug || g.id),
    title: g.judul,
    category: g.kategori,
    date: g.tanggal ? dateLabel(g.tanggal) : "Tanggal tidak diketahui",
    caption: g.deskripsi || "",
    mediaType: "image",
    image: url(g.gambar),
    source:
      g.sumber_label && sourceUrl
        ? {
            label: g.sumber_label,
            url: sourceUrl,
          }
        : undefined,
  };
}

export async function loadPublic(
  route: MatchedRoute,
  signal: AbortSignal,
): Promise<SiteData> {
  const data = { ...emptySite };

  const list = (path: string) =>
    allRows(path, signal);

  const get = (path: string) =>
    request(path, signal);

  const detail = async (path: string) => {
    try {
      return await get(path);
    } catch (e) {
      if (e instanceof ApiError && e.status === 404) {
        return null;
      }

      throw e;
    }
  };

  const tasks: Promise<void>[] = [
    Promise.all([
      get("profil/"),
      list("tautan/"),
    ]).then(([p, links]) => {
      data.profile = profile(p, links);
    }),
  ];

  // Pengurus masjid

  if (route.name === "profil") {
    tasks.push(
      list("pengurus/").then((rows) => {
        data.takmir = rows
          .map((m) => ({
            id: String(m.id),
            name: m.nama,
            role: m.jabatan,
            tenure: m.periode,
            photo: url(m.foto),
            bio: m.bio || "",
            division: m.bidang || "",
            order: m.urutan || 0,
          }))
          .sort((a, b) => a.order - b.order);
      }),
    );
  }

  // Fasilitas masjid

  // Galeri dokumentasi masjid
  if (route.name === "galeri") {
    tasks.push(
      list("galeri/").then((rows) => {
        data.gallery = rows.map(galleryItem);
      }),
    );
  }

  if (route.name === "fasilitas") {
    tasks.push(
      list("fasilitas/").then((rows) => {
        data.facilities = rows.map(facility);
      }),
    );
  }

  // Program dan layanan

  if (
    route.name === "beranda" ||
    route.name === "layanan" ||
    route.name === "layanan-detail"
  ) {
    tasks.push(
      list("layanan/").then((rows) => {
        data.programs = rows
          .map(program)
          .sort((a, b) => a.order - b.order);
      }),
    );
  }

  // Berita

  if (
    route.name === "beranda" ||
    route.name === "berita" ||
    route.name === "berita-detail"
  ) {
    const params = new URLSearchParams({
      page:
        route.name === "berita"
          ? String(route.page)
          : "1",
    });

    if (route.name === "berita" && route.q) {
      params.set("search", route.q);
    }

    tasks.push(
      get("berita/?" + params).then((page) => {
        if (!Array.isArray(page.results)) {
          throw new Error(
            "Berita memerlukan pagination DRF.",
          );
        }

        data.articleCount = page.count;

        data.articles = page.results.map(article);
      }),
    );
  }

  // Agenda mendatang

  if (
    route.name === "beranda" ||
    route.name === "agenda"
  ) {
    tasks.push(
      list("agenda/?waktu=akan-datang").then(
        (rows) => {
          data.agendas = rows.map((a) =>
            agenda(a, true),
          );
        },
      ),
    );
  }

  // Detail layanan dan berita

  if (
    route.name === "layanan-detail" ||
    route.name === "berita-detail"
  ) {
    const kind =
      route.name === "layanan-detail"
        ? "layanan"
        : "berita";

    const [item] = await Promise.all([
      detail(
        kind +
          "/" +
          encodeURIComponent(route.slug) +
          "/",
      ),
      ...tasks,
    ]);

    if (kind === "layanan") {
      data.programs = [
        ...(item ? [program(item)] : []),

        ...data.programs.filter(
          (p) => p.slug !== route.slug,
        ),
      ];
    } else {
      data.articles = [
        ...(item ? [article(item)] : []),

        ...data.articles.filter(
          (a) => a.slug !== route.slug,
        ),
      ];
    }
  } else if (route.name === "agenda") {
    const [past] = await Promise.all([
      list("agenda/?waktu=selesai"),
      ...tasks,
    ]);

    data.agendas.push(
      ...past.map((a) => agenda(a, false)),
    );
  } else {
    await Promise.all(tasks);
  }

  return data;
}

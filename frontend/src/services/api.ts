import { AuthSession, ContactFormErrors, ContactMessage } from "../types";

// An empty production URL means the Docker nginx proxy. Simulation is dev-only.
export function normalizeApiBase(value = "") {
  return value.trim().replace(/\/+$/, "").replace(/\/api$/, "");
}
export const API_BASE_URL = normalizeApiBase(import.meta.env?.VITE_API_URL);
export const HAS_REMOTE_API = Boolean(import.meta.env?.PROD) || Boolean(API_BASE_URL);

export const TOKEN_STORAGE_KEY = "alfalah_auth_session_v2";

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .slice(0, 72);
}

export function makeUniqueSlug(title: string, existingSlugs: string[]): string {
  const base = slugify(title) || "item";
  if (!existingSlugs.includes(base)) return base;
  let counter = 2;
  while (existingSlugs.includes(`${base}-${counter}`)) {
    counter += 1;
  }
  return `${base}-${counter}`;
}

export function setPageMeta(title: string, description?: string): void {
  document.title = title;
  if (!description) return;
  let meta = document.querySelector('meta[name="description"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "description");
    document.head.appendChild(meta);
  }
  meta.setAttribute("content", description);
}

export function loadAuthSession(): AuthSession | null {
  try {
    const raw = sessionStorage.getItem(TOKEN_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as AuthSession;
    return parsed?.accessToken && parsed.mode === (HAS_REMOTE_API ? "api" : "local") && parsed.origin === API_BASE_URL ? parsed : null;
  } catch {
    return null;
  }
}

export function saveAuthSession(session: AuthSession | null): void {
  try {
    if (!session) {
      sessionStorage.removeItem(TOKEN_STORAGE_KEY);
    } else {
      sessionStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(session));
    }
  } catch {
    // Ignore storage restrictions
  }
}

export function validateContactInput(input: { name: string; email: string; subject: string; body: string }): ContactFormErrors {
  const errors: ContactFormErrors = {};
  if (!input.name.trim()) {
    errors.name = "Nama lengkap wajib diisi.";
  } else if (input.name.trim().length < 2) {
    errors.name = "Nama minimal terdiri dari 2 karakter.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!input.email.trim()) {
    errors.email = "Alamat email resmi wajib diisi.";
  } else if (!emailPattern.test(input.email.trim())) {
    errors.email = "Format email tidak valid (contoh: nama@domain.id).";
  }

  if (!input.subject.trim()) {
    errors.subject = "Subjek atau perihal pesan wajib diisi.";
  } else if (input.subject.trim().length < 4) {
    errors.subject = "Subjek minimal terdiri dari 4 karakter.";
  }

  if (!input.body.trim()) {
    errors.body = "Isi pesan wajib ditulis.";
  } else if (input.body.trim().length < 20) {
    errors.body = "Isi pesan minimal 20 karakter sesuai standar validasi layanan.";
  }
  return errors;
}

export async function loginWithApi(username: string, password: string): Promise<{ ok: true; session: AuthSession } | { ok: false; error: string }> {
  const cleanUser = username.trim();
  const cleanPass = password;

  if (!cleanUser || !cleanPass) {
    return { ok: false, error: "Username dan kata sandi wajib diisi." };
  }

  if (HAS_REMOTE_API) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/token/`, {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: cleanUser, password: cleanPass }),
      });
      if (!res.ok) {
        return {
          ok: false,
          error: res.status === 401 ? "Username atau kata sandi tidak sesuai." : `Gagal masuk ke server API (${res.status}).`,
        };
      }
      const data = await res.json();
      if (!(data.access || data.token)) return { ok: false, error: "Server tidak mengembalikan token." };
      return {
        ok: true,
        session: {
          origin: API_BASE_URL,
          accessToken: data.access || data.token || "",
          username: cleanUser,
          displayName: cleanUser,
          mode: "api",
          loggedInAt: new Date().toISOString(),
        },
      };
    } catch {
      return {
        ok: false,
        error: "Server API tidak dapat dihubungi. Periksa nilai VITE_API_URL atau koneksi jaringan.",
      };
    }
  }

  return { ok: false, error: "Masuk ke server membutuhkan VITE_API_URL." };
}

export async function submitContactMessage(
  payload: Pick<ContactMessage, "name" | "email" | "subject" | "body">,
): Promise<{ ok: true; remote: boolean } | { ok: false; fieldErrors?: ContactFormErrors; message: string }> {
  const localErrors = validateContactInput(payload);
  if (Object.keys(localErrors).length > 0) {
    return {
      ok: false,
      fieldErrors: localErrors,
      message: "Periksa kembali kolom yang masih belum sesuai.",
    };
  }

  if (HAS_REMOTE_API) {
    try {
      const res = await fetch(`${API_BASE_URL}/api/pesan/`, {
        method: "POST",
        signal: AbortSignal.timeout(15000),
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nama: payload.name,
          email: payload.email,
          subjek: payload.subject,
          pesan: payload.body,
        }),
      });
      if (res.status === 400) {
        const errData = await res.json().catch(() => ({}));
        const fieldErrors: ContactFormErrors = {
          name: Array.isArray(errData.nama) ? errData.nama[0] : undefined,
          email: Array.isArray(errData.email) ? errData.email[0] : undefined,
          subject: Array.isArray(errData.subjek) ? errData.subjek[0] : undefined,
          body: Array.isArray(errData.pesan) ? errData.pesan[0] : undefined,
        };
        return {
          ok: false,
          fieldErrors,
          message: "Server menolak data karena belum memenuhi validasi.",
        };
      }
      if (res.status === 429) {
        return { ok: false, message: "Batas pengiriman pesan tercapai. Silakan coba lagi nanti." };
      }
      if (res.status !== 201) {
        return {
          ok: false,
          message: `Pengiriman gagal (status ${res.status}). Silakan coba beberapa saat lagi.`,
        };
      }
      return { ok: true, remote: true };
    } catch {
      return {
        ok: false,
        message: "Tidak dapat menghubungi server API untuk mengirim pesan.",
      };
    }
  }

  return { ok: true, remote: false };
}

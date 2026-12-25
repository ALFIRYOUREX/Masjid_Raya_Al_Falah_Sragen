import { ArrowLeft, Compass } from 'lucide-react';

interface NotFoundPageProps {
  missingPath?: string;
  reason?: string;
  onNavigate: (path: string) => void;
}

export function NotFoundPage({
  missingPath,
  reason,
  onNavigate,
}: NotFoundPageProps) {
  return (
    <section className="max-w-3xl mx-auto px-5 sm:px-8 py-24 sm:py-32 text-center">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface-muted border border-line text-heading mb-6">
        <Compass className="w-6 h-6 text-accent" />
      </div>
      <p className="text-xs font-semibold tracking-[0.2em] uppercase text-accent">
        Halaman Tidak Ditemukan · 404
      </p>
      <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-heading mt-3 leading-tight">
        Maaf, Alamat yang Anda Cari Tidak Tersedia
      </h1>
      <p className="text-sm sm:text-base text-secondary mt-4 leading-relaxed max-w-xl mx-auto">
        {reason ||
          `Alamat "${missingPath || ''}" mungkin telah dipindahkan, belum diterbitkan, atau tidak ada dalam portal Masjid Raya Al Falah Sragen.`}
      </p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => onNavigate('/')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md bg-action text-[#FBF9F5] text-sm font-semibold hover:bg-action-hover transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </button>
        <button
          type="button"
          onClick={() => onNavigate('/berita')}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-md border border-link text-link text-sm font-semibold hover:bg-surface-muted transition-colors cursor-pointer"
        >
          Lihat Daftar Berita
        </button>
      </div>
    </section>
  );
}

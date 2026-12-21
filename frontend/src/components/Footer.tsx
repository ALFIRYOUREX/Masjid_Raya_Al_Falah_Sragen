import { ExternalLink, Mail, MapPin, Phone } from 'lucide-react';
import { MosqueProfile } from '../types';

interface FooterProps {
  profile: MosqueProfile;
  onNavigate: (path: string) => void;
}

export function Footer({ profile, onNavigate }: FooterProps) {
  const orderedLinks = [...profile.relatedLinks].sort((a, b) => a.order - b.order);

  return (
    <footer className="bg-[#0D2F24] text-[#FBF9F5] border-t border-[#1C4737]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          <div className="space-y-4">
            <h2 className="font-serif text-3xl font-semibold text-[#FBF9F5] tracking-tight">
              {profile.name}
            </h2>
            <p className="text-xs font-medium tracking-wider uppercase text-[#D5B166]">
              {profile.orgType} · {profile.parentOrgName}
            </p>
            <p className="text-sm text-[#FBF9F5]/75 leading-relaxed">
              {profile.slogan} — {profile.tagline}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#D5B166] mb-4">
              Navigasi Portal
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FBF9F5]/80">
              {[
                { path: '/', label: 'Beranda' },
                { path: '/profil', label: 'Profil & Pengurus' },
                { path: '/layanan', label: 'Layanan & Program' },
                { path: '/fasilitas', label: 'Fasilitas Masjid' },
                { path: '/berita', label: 'Berita & Kegiatan' },
                { path: '/agenda', label: 'Agenda Masjid' },
                { path: '/galeri', label: 'Galeri Dokumentasi' },
                { path: '/kontak', label: 'Kontak & Lokasi' },
              ].map((link) => (
                <li key={link.path}>
                  <a
                    href={link.path}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.path);
                    }}
                    className="hover:text-[#D5B166] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#D5B166] mb-4">
              Tautan Terkait
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FBF9F5]/80">
              {orderedLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#D5B166] transition-colors"
                  >
                    <span>{link.name}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6 pt-5 border-t border-[#1C4737]">
              <button
                type="button"
                onClick={() => onNavigate('/kelola')}
                className="text-xs font-semibold text-[#D5B166] hover:text-[#FBF9F5] transition-colors cursor-pointer"
              >
                Dashboard Pengurus (/kelola)
              </button>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-widest uppercase text-[#D5B166] mb-4">
              Alamat &amp; Kontak Resmi
            </h3>
            <div className="space-y-3 text-sm text-[#FBF9F5]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D5B166] shrink-0 mt-0.5" />
                <p className="leading-relaxed">
                  {profile.address} {profile.city} {profile.postalCode}
                </p>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#D5B166] shrink-0" />
                <span className="tabular-nums">{profile.whatsappDisplay}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D5B166] shrink-0" />
                <span>{profile.email}</span>
              </div>
              <p className="text-xs text-[#FBF9F5]/60 pt-1">
                {profile.serviceHours}
              </p>
            </div>
          </div>
        </div>

        {/* Keterangan Tugas Kuliah & Atribusi Wajib (Tugas 2 TIF1336) */}
        <div className="mt-12 pt-6 border-t border-[#1C4737] space-y-2 text-xs text-[#FBF9F5]/70 leading-relaxed">
          <p>
            Website ini dibuat untuk tugas kuliah Pemrograman Web berbasis Framework (TIF1336) Universitas Muhammadiyah Surakarta dan bukan website resmi Masjid Raya Al Falah Sragen.
          </p>
          <p className="text-[#FBF9F5]/55">
            Logo Muhammadiyah: K. H. Siradj Dahlan, vektor oleh Hibensis, via <a className="underline" href="https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg">Wikimedia Commons</a>, lisensi <a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
            {profile.credits ? ' Kredit foto: ' + profile.credits : profile.hero === undefined ? ' Ilustrasi simulasi dari aset proyek mahasiswa.' : ''}
          </p>
          <p className="text-[#FBF9F5]/55 pt-1">
            © {new Date().getFullYear()} {profile.name}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}

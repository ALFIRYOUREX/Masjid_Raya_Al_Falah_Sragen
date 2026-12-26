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
                {profile.whatsapp === '6287854429107'
                  ? <a className="tabular-nums hover:underline" href="https://wa.me/6287854429107">WhatsApp Admin {profile.whatsappDisplay}</a>
                  : <span className="tabular-nums">{profile.whatsappDisplay}</span>}
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#D5B166] shrink-0" />
                <a href={`mailto:${profile.email}`} className="min-w-0 wrap-anywhere hover:underline">
                  {profile.email}
                </a>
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
          <div className="flex items-center gap-3 py-2">
            <img
              src="/Muhammadiyah.svg"
              alt="Logo Muhammadiyah"
              width={64}
              height={64}
              className="shrink-0 rounded-full bg-white p-1.5 object-contain"
            />
            <p>
              <strong className="block text-sm font-semibold text-[#FBF9F5]">Logo Muhammadiyah:</strong>
              K. H. Siradj Dahlan, vektor oleh Hibensis, via{' '}
              <a className="underline hover:text-[#D5B166]" href="https://commons.wikimedia.org/wiki/File:Muhammadiyah.svg">Wikimedia Commons</a>, lisensi{' '}
              <a className="whitespace-nowrap underline hover:text-[#D5B166]" href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.
            </p>
          </div>
          <p className="text-[#FBF9F5]/70">
            Logo masjid dari Instagram <a className="underline" href="https://www.instagram.com/masjidrayaalfalah_/">@masjidrayaalfalah_</a>.
            {profile.credits && ' Kredit foto: ' + profile.credits}
          </p>
          {profile.hero === undefined && (
            <details>
              <summary className="cursor-pointer">Sumber foto dokumentasi</summary>
              <ul className="mt-2 space-y-1">
                <li><a className="underline" href="https://www.kompasiana.com/miftahalkhadadi1555/646d969b37cb2a75e17b97f2/masjid-raya-alfalah-memberdayakan-umat-dengan-melakukan-pengelolaan-umkm">Fasad · Kompasiana</a></li>
                <li><a className="underline" href="https://rejogja.republika.co.id/berita/rtf4rs291/terinspirasi-dari-jepang-400-jamaah-pemudik-transit-di-fasilitas-masjid-raya-alfalah">Ruang salat · Binti Sholikah/Republika</a></li>
                <li><a className="underline" href="https://solopos.espos.id/salat-tarawih-lebih-awal-ini-deretan-program-ramadan-di-masjid-al-falah-sragen-1880118">Jamaah · Solopos/Espos</a></li>
                <li><a className="underline" href="https://travel.detik.com/fototravel/d-6681830/asyik-masjid-di-sragen-sediakan-tempat-menginap-gratis-bagi-pemudik">Bilik musafir · Mohammad Ayudha/ANTARA via detikTravel</a></li>
                <li><a className="underline" href="https://eprints.walisongo.ac.id/id/eprint/21334/1/Skripsi_1801036041_Vivin_Andriani_compressed.pdf#page=84">Menara dan area parkir · Vivin Andriani, UIN Walisongo</a></li>
              </ul>
            </details>
          )}
          <p className="text-[#FBF9F5]/55 pt-1">
            © {new Date().getFullYear()} {profile.name}. Seluruh hak cipta dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
}

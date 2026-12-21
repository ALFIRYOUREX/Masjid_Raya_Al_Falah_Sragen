import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { AuthSession } from '../types';

interface NavbarProps {
  currentPath: string;
  session: AuthSession | null;
  onNavigate: (path: string) => void;
  shortName: string;
}

export function Navbar({
  currentPath,
  session,
  onNavigate,
  shortName,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'layanan' | 'informasi' | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (path: string) => {
    onNavigate(path);
    setOpenDropdown(null);
    setMobileOpen(false);
  };

  const isHome = currentPath === '/';
  const isProfil = currentPath === '/profil';
  const isLayananGroup =
    currentPath.startsWith('/layanan') || currentPath === '/fasilitas';
  const isInfoGroup =
    currentPath.startsWith('/berita') ||
    currentPath === '/agenda' ||
    currentPath === '/galeri';
  const isKontak = currentPath === '/kontak';
  const isAdmin = currentPath === '/kelola' || currentPath === '/masuk';

  return (
    <header className="sticky top-0 z-40 bg-[#FBF9F5]/95 backdrop-blur-md border-b border-[#E4DED2]">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8"
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('/');
          }}
          className="font-serif text-2xl font-semibold tracking-tight text-[#0D2F24] hover:text-[#14533C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58938] rounded-sm"
        >
          <img alt="Muhammadiyah" width="36" height="36" className="inline-block mr-2 w-8 h-8" src="https://upload.wikimedia.org/wikipedia/commons/5/50/Muhammadiyah.svg" />
          {shortName}
        </a>

        {/* Zone 2: 5 concise single-line links covering all public routes */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#5A635E]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('/');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
              isHome ? 'text-[#0D2F24] font-semibold' : 'hover:text-[#0D2F24]'
            }`}
          >
            Beranda
            {isHome && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B58938]" />
            )}
          </a>

          <a
            href="/profil"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('/profil');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
              isProfil ? 'text-[#0D2F24] font-semibold' : 'hover:text-[#0D2F24]'
            }`}
          >
            Profil
            {isProfil && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B58938]" />
            )}
          </a>

          {/* Dropdown: Layanan & Fasilitas */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'layanan' ? null : 'layanan')
              }
              aria-expanded={openDropdown === 'layanan'}
              className={`relative flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isLayananGroup
                  ? 'text-[#0D2F24] font-semibold'
                  : 'hover:text-[#0D2F24]'
              }`}
            >
              Layanan
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'layanan' ? 'rotate-180' : ''
                }`}
              />
              {isLayananGroup && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B58938]" />
              )}
            </button>
            {openDropdown === 'layanan' && (
              <div className="absolute left-0 top-full mt-3 w-56 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg shadow-lg py-2 z-50">
                <a
                  href="/layanan"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/layanan');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath.startsWith('/layanan')
                      ? 'bg-[#F3EFE6] text-[#0D2F24] font-semibold'
                      : 'text-[#1E2421] hover:bg-[#F3EFE6]'
                  }`}
                >
                  Layanan &amp; Program
                </a>
                <a
                  href="/fasilitas"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/fasilitas');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath === '/fasilitas'
                      ? 'bg-[#F3EFE6] text-[#0D2F24] font-semibold'
                      : 'text-[#1E2421] hover:bg-[#F3EFE6]'
                  }`}
                >
                  Fasilitas Masjid
                </a>
              </div>
            )}
          </div>

          {/* Dropdown: Informasi */}
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                setOpenDropdown(openDropdown === 'informasi' ? null : 'informasi')
              }
              aria-expanded={openDropdown === 'informasi'}
              className={`relative flex items-center gap-1 py-1 whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                isInfoGroup
                  ? 'text-[#0D2F24] font-semibold'
                  : 'hover:text-[#0D2F24]'
              }`}
            >
              Informasi
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  openDropdown === 'informasi' ? 'rotate-180' : ''
                }`}
              />
              {isInfoGroup && (
                <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B58938]" />
              )}
            </button>
            {openDropdown === 'informasi' && (
              <div className="absolute left-0 top-full mt-3 w-56 bg-[#FFFFFF] border border-[#E4DED2] rounded-lg shadow-lg py-2 z-50">
                <a
                  href="/berita"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/berita');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath.startsWith('/berita')
                      ? 'bg-[#F3EFE6] text-[#0D2F24] font-semibold'
                      : 'text-[#1E2421] hover:bg-[#F3EFE6]'
                  }`}
                >
                  Berita &amp; Kegiatan
                </a>
                <a
                  href="/agenda"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/agenda');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath === '/agenda'
                      ? 'bg-[#F3EFE6] text-[#0D2F24] font-semibold'
                      : 'text-[#1E2421] hover:bg-[#F3EFE6]'
                  }`}
                >
                  Agenda Masjid
                </a>
                <a
                  href="/galeri"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/galeri');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath === '/galeri'
                      ? 'bg-[#F3EFE6] text-[#0D2F24] font-semibold'
                      : 'text-[#1E2421] hover:bg-[#F3EFE6]'
                  }`}
                >
                  Galeri Dokumentasi
                </a>
              </div>
            )}
          </div>

          <a
            href="/kontak"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('/kontak');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
              isKontak ? 'text-[#0D2F24] font-semibold' : 'hover:text-[#0D2F24]'
            }`}
          >
            Kontak
            {isKontak && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B58938]" />
            )}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect(session ? '/kelola' : '/masuk')}
            className={`hidden sm:inline-flex items-center px-4 py-2 rounded-md text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58938] ${
              isAdmin
                ? 'bg-[#B58938] text-[#FFFFFF]'
                : 'bg-[#0D2F24] text-[#FBF9F5] hover:bg-[#14533C]'
            }`}
          >
            {session ? 'Kelola' : 'Masuk'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0D2F24] hover:bg-[#F3EFE6] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#FBF9F5] border-t border-[#E4DED2] px-5 py-4 space-y-1">
          {[
            { path: '/', label: 'Beranda' },
            { path: '/profil', label: 'Profil Masjid' },
            { path: '/layanan', label: 'Layanan & Program' },
            { path: '/fasilitas', label: 'Fasilitas Masjid' },
            { path: '/berita', label: 'Berita & Kegiatan' },
            { path: '/agenda', label: 'Agenda Masjid' },
            { path: '/galeri', label: 'Galeri Dokumentasi' },
            { path: '/kontak', label: 'Kontak & Lokasi' },
          ].map((item) => {
            const active =
              item.path === '/'
                ? currentPath === '/'
                : currentPath.startsWith(item.path);
            return (
              <a
                key={item.path}
                href={item.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleSelect(item.path);
                }}
                className={`block w-full text-left px-3 py-3 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#0D2F24] text-[#FBF9F5]'
                    : 'text-[#1E2421] hover:bg-[#F3EFE6]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#E4DED2]">
            <button
              type="button"
              onClick={() => handleSelect(session ? '/kelola' : '/masuk')}
              className="w-full py-3 rounded-md text-sm font-semibold bg-[#B58938] text-[#FFFFFF] hover:bg-[#9D752D] transition-colors cursor-pointer"
            >
              {session ? 'Dashboard Kelola' : 'Masuk Pengurus'}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, Moon, Sun, X } from 'lucide-react';
import { AuthSession } from '../types';

interface NavbarProps {
  currentPath: string;
  session: AuthSession | null;
  onNavigate: (path: string) => void;
  shortName: string;
}

function ThemeToggle() {
  const [dark, setDark] = useState(() => document.documentElement.dataset.theme === 'dark');
  const label = dark ? 'Gunakan mode terang' : 'Gunakan mode gelap';
  const Icon = dark ? Sun : Moon;

  function toggleTheme() {
    const next = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    setDark(next === 'dark');
    try {
      localStorage.setItem('alfalah-theme', next);
    } catch {
      // Keep the current theme even when browser storage is disabled.
    }
  }

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggleTheme}
      className="inline-flex size-11 shrink-0 items-center justify-center rounded-full border border-line-strong bg-surface text-heading hover:bg-surface-muted hover:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold cursor-pointer motion-safe:transition-colors"
    >
      <Icon aria-hidden="true" className={dark ? 'size-5 text-gold-light' : 'size-5'} />
    </button>
  );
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
    <header className="sticky top-0 z-40 bg-canvas/95 backdrop-blur-md border-b border-line">
      <div
        ref={navRef}
        className="max-w-7xl mx-auto px-3 min-[370px]:px-5 sm:px-8 h-16 flex items-center justify-between gap-1 sm:gap-4 lg:gap-6"
      >
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleSelect('/');
          }}
          className="inline-flex items-center min-w-0 font-serif text-xl min-[370px]:text-2xl font-semibold tracking-tight text-heading hover:text-link transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58938] rounded-sm"
        >
          <img alt="Logo Masjid Raya Al Falah" width="40" height="40" className="shrink-0 mr-2 size-9 min-[370px]:size-10 rounded-full" src="/alfalah/logo.webp" />
          <span className="truncate">{shortName}</span>
        </a>

        {/* Zone 2: 5 concise single-line links covering all public routes */}
        <nav
          aria-label="Navigasi utama"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              handleSelect('/');
            }}
            className={`relative py-1 whitespace-nowrap shrink-0 transition-colors ${
              isHome ? 'text-heading font-semibold' : 'hover:text-heading'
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
              isProfil ? 'text-heading font-semibold' : 'hover:text-heading'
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
                  ? 'text-heading font-semibold'
                  : 'hover:text-heading'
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
              <div className="absolute left-0 top-full mt-3 w-56 bg-surface border border-line rounded-lg shadow-lg py-2 z-50">
                <a
                  href="/layanan"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/layanan');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath.startsWith('/layanan')
                      ? 'bg-surface-muted text-heading font-semibold'
                      : 'text-ink hover:bg-surface-muted'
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
                      ? 'bg-surface-muted text-heading font-semibold'
                      : 'text-ink hover:bg-surface-muted'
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
                  ? 'text-heading font-semibold'
                  : 'hover:text-heading'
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
              <div className="absolute left-0 top-full mt-3 w-56 bg-surface border border-line rounded-lg shadow-lg py-2 z-50">
                <a
                  href="/berita"
                  onClick={(e) => {
                    e.preventDefault();
                    handleSelect('/berita');
                  }}
                  className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                    currentPath.startsWith('/berita')
                      ? 'bg-surface-muted text-heading font-semibold'
                      : 'text-ink hover:bg-surface-muted'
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
                      ? 'bg-surface-muted text-heading font-semibold'
                      : 'text-ink hover:bg-surface-muted'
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
                      ? 'bg-surface-muted text-heading font-semibold'
                      : 'text-ink hover:bg-surface-muted'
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
              isKontak ? 'text-heading font-semibold' : 'hover:text-heading'
            }`}
          >
            Kontak
            {isKontak && (
              <span className="absolute inset-x-0 -bottom-0.5 h-[1.5px] bg-[#B58938]" />
            )}
          </a>
        </nav>

        <div className="flex items-center gap-0.5 sm:gap-3 shrink-0">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => handleSelect(session ? '/kelola' : '/masuk')}
            className={`hidden sm:inline-flex items-center px-4 py-2 rounded-md text-xs font-semibold tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B58938] ${
              isAdmin
                ? 'bg-[#B58938] text-[#FFFFFF]'
                : 'bg-action text-[#FBF9F5] hover:bg-action-hover'
            }`}
          >
            {session ? 'Kelola' : 'Masuk'}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-heading hover:bg-surface-muted transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-canvas border-t border-line px-5 py-4 space-y-1">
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
                    ? 'bg-action text-[#FBF9F5]'
                    : 'text-ink hover:bg-surface-muted'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-line">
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

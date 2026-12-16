import { useEffect, useState } from 'react';
import { Menu, Terminal, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('tentang');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 140;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }

      // Pastikan item terakhir aktif saat mencapai bagian paling bawah halaman
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-slate-800/80 bg-[#090D16]/85 backdrop-blur-xl shadow-lg shadow-black/20'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Navigasi Utama"
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#tentang"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-100"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-[#2563EB]/20 to-[#06B6D4]/20 text-cyan-400 transition-transform duration-300 group-hover:scale-105 group-hover:border-cyan-400/60">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-display text-base font-bold text-white">
              {PROFILE.initials}
              <span className="text-[#06B6D4]">.</span>
            </span>
            <span className="font-mono text-[10px] tracking-wider text-slate-400">
              PORTFOLIO
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 rounded-full border border-slate-800/80 bg-slate-900/70 p-1 backdrop-blur-md md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                aria-current={isActive ? 'page' : undefined}
                className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-blue-600/25'
                    : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        {/* Desktop Quick CTA + Mobile Toggle */}
        <div className="flex items-center gap-2">
          <a
            href="#kontak"
            className="hidden rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2 text-xs font-semibold text-cyan-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-400/60 hover:bg-cyan-500/20 hover:text-white md:inline-flex"
          >
            Hubungi Saya
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Tutup menu' : 'Buka menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900/80 text-slate-200 transition-colors hover:border-cyan-500/50 hover:text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div className="border-b border-slate-800/90 bg-[#090D16]/95 px-4 pb-5 pt-2 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-1.5">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? 'border border-cyan-500/30 bg-gradient-to-r from-[#2563EB]/20 to-[#06B6D4]/15 text-cyan-300'
                      : 'text-slate-300 hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="h-2 w-2 rounded-full bg-[#06B6D4] shadow-[0_0_8px_#06B6D4]" />
                  )}
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}


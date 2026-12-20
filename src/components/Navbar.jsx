import { useEffect, useState } from 'react';
import { Languages, Menu, Moon, Sun, X } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT, SHARED_PROFILE } from '../data/portfolioData';

export default function Navbar() {
  const { theme, toggleTheme, lang, toggleLang } = usePreferences();
  const t = CONTENT[lang];
  const navItems = t.nav;

  const [activeSection, setActiveSection] = useState('tentang');
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 16);

      const scrollPosition = window.scrollY + 140;
      let current = navItems[0].id;

      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          current = item.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
        current = navItems[navItems.length - 1].id;
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${isScrolled
          ? 'border-b border-slate-200/80 bg-white/85 backdrop-blur-xl shadow-sm dark:border-slate-800/80 dark:bg-[#090D16]/85 dark:shadow-lg dark:shadow-black/20'
          : 'bg-transparent'
        }`}
    >
      <nav
        aria-label={lang === 'id' ? 'Navigasi Utama' : 'Main Navigation'}
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8"
      >
        {/* Brand */}
        <a
          href="#tentang"
          className="group flex items-center gap-2.5 text-sm font-semibold tracking-tight text-slate-900 dark:text-slate-100"
        >
            <span className="flex h-9 w-9 shrink-0 overflow-hidden rounded-full bg-gradient-to-tr from-[#2563EB] to-[#06B6D4] p-[1.5px] shadow-sm transition-transform duration-300 group-hover:scale-105">
              {!avatarError ? (
                <img
                  src={SHARED_PROFILE.photoUrl}
                  alt={SHARED_PROFILE.name}
                  onError={() => setAvatarError(true)}
                  className="h-full w-full scale-105 rounded-full object-cover object-top"
                />
              ) : (
                <span className="flex h-full w-full items-center justify-center rounded-full bg-white font-display text-xs font-bold text-blue-600 dark:bg-[#090D16] dark:text-cyan-300">
                  N
                </span>
              )}
            </span>
            </a>

            {/* Desktop Nav Links (Dynamic Island Liquid Glass Pill) */}
            <div className="glass-subcard hidden items-center gap-1 rounded-full p-1 md:flex">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    aria-current={isActive ? 'page' : undefined}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-all duration-200 ${isActive
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-blue-600/20'
                        : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/70 dark:hover:text-white'
                      }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>

            {/* Right Controls: Language Toggle, Theme Toggle, Quick CTA, Mobile Menu */}
            <div className="flex items-center gap-2">
              {/* Language Switcher (ID / EN) */}
              <button
                type="button"
                onClick={toggleLang}
                aria-label={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
                title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
                className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-slate-200 bg-white/90 px-2.5 font-mono text-xs font-semibold text-slate-700 transition-all hover:border-cyan-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
              >
                <Languages className="h-3.5 w-3.5 text-[#06B6D4]" />
                <span>{lang.toUpperCase()}</span>
              </button>

              {/* Theme Toggle (Dark / Light) */}
              <button
                type="button"
                onClick={toggleTheme}
                aria-label={
                  theme === 'dark'
                    ? lang === 'id'
                      ? 'Aktifkan mode terang'
                      : 'Switch to light mode'
                    : lang === 'id'
                      ? 'Aktifkan mode gelap'
                      : 'Switch to dark mode'
                }
                title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 transition-all hover:border-cyan-500/50 hover:text-blue-600 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300"
              >
                {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-blue-600" />}
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                aria-expanded={mobileOpen}
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/90 text-slate-700 transition-colors hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-200 dark:hover:text-white md:hidden"
              >
                {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
              </button>
            </div>
          </nav>

          {/* Mobile Dropdown Menu */}
          {mobileOpen && (
            <div className="border-b border-slate-200 bg-white/95 px-4 pb-5 pt-2 backdrop-blur-xl dark:border-slate-800/90 dark:bg-[#090D16]/95 md:hidden">
              <div className="flex flex-col gap-1.5">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <a
                      key={item.id}
                      href={`#${item.id}`}
                      onClick={() => setMobileOpen(false)}
                      className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium transition-colors ${isActive
                          ? 'border border-cyan-500/30 bg-gradient-to-r from-[#2563EB]/15 to-[#06B6D4]/15 text-blue-700 dark:text-cyan-300'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/60 dark:hover:text-white'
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

import { ArrowUp } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT, SHARED_PROFILE } from '../data/portfolioData';

export default function Footer() {
  const { lang } = usePreferences();
  const t = CONTENT[lang];

  return (
    <footer className="border-t border-slate-200/80 bg-white/70 transition-colors dark:border-slate-800/80 dark:bg-[#070A11]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-slate-900 dark:text-white">
            {SHARED_PROFILE.name}
            <span className="text-[#06B6D4]">.</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            &copy; {new Date().getFullYear()} — {t.footer.tagline}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600 dark:text-slate-400">
          {t.nav.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition-colors hover:text-blue-600 dark:hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#tentang"
            aria-label={t.footer.backToTop}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-600 transition-colors hover:border-cyan-500/50 hover:text-slate-900 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

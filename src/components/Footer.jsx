import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#070A11]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-4 py-8 sm:flex-row sm:px-6 lg:px-8">
        <div className="text-center sm:text-left">
          <p className="font-display text-sm font-bold text-white">
            {PROFILE.name}
            <span className="text-[#06B6D4]">.</span>
          </p>
          <p className="mt-1 text-xs text-slate-500">
            &copy; {new Date().getFullYear()} — Dibangun dengan React, Tailwind CSS &amp; Clean Engineering Aesthetic.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-400">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="transition-colors hover:text-cyan-300"
            >
              {item.label}
            </a>
          ))}
          <a
            href="#tentang"
            aria-label="Kembali ke atas"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-500/50 hover:text-white"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}


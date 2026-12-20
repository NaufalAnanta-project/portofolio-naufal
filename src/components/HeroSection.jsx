import { useState } from 'react';
import { ArrowDownRight, Mail, MapPin, Radio, Sparkles } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT, SHARED_PROFILE } from '../data/portfolioData';
import Reveal from './Reveal';

export default function HeroSection() {
  const { lang } = usePreferences();
  const hero = CONTENT[lang].hero;
  const [imgError, setImgError] = useState(false);

  return (
    <section id="tentang" className="relative pt-28 pb-16 sm:pt-32 sm:pb-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Bento Grid Hero */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Main Identity Card */}
          <Reveal className="lg:col-span-8">
            <div className="glass-card relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition-colors duration-300 hover:border-blue-500/40 sm:p-9">
              {/* Subtle Corner Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-gradient-to-br from-[#2563EB]/15 to-[#06B6D4]/10 blur-3xl dark:from-[#2563EB]/20"
              />

              <div>
                {/* Status Badge */}
                <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-500/35 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-700 dark:text-cyan-300">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#06B6D4]" />
                  </span>
                  <span>{hero.availabilityBadge}</span>
                </div>

                {/* Name & Tagline */}
                <h1 className="font-display text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                  {SHARED_PROFILE.name}
                </h1>
                <p className="mt-3 max-w-2xl bg-gradient-to-r from-blue-600 via-cyan-600 to-slate-700 bg-clip-text font-tech text-base font-medium text-transparent dark:from-blue-300 dark:via-cyan-300 dark:to-slate-200 sm:text-lg">
                  {hero.tagline}
                </p>

                {/* Tentang Saya / About Me */}
                <div className="glass-subcard mt-7 rounded-2xl p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
                      <Sparkles className="h-3.5 w-3.5" />
                      {hero.aboutLabel}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                    {hero.aboutMe}
                  </p>
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#pengalaman"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-cyan-500/30"
                >
                  <span>{hero.ctaExperience}</span>
                  <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                </a>

                <a
                  href="#kontak"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-cyan-500/60 hover:bg-slate-50 hover:text-slate-900 dark:border-slate-700/90 dark:bg-slate-900/90 dark:text-slate-200 dark:hover:border-cyan-500/50 dark:hover:bg-slate-800 dark:hover:text-white"
                >
                  <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                  <span>{hero.ctaContact}</span>
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Profile Portrait + Quick Telemetry */}
          <Reveal delay={120} className="lg:col-span-4">
            <div className="flex h-full flex-col justify-between gap-5">
              {/* Circular Profile Card */}
              <div className="glass-card group relative flex flex-col items-center justify-center overflow-hidden rounded-3xl p-7 text-center transition-colors duration-300 hover:border-cyan-500/40">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-b from-blue-600/5 via-transparent to-cyan-500/5 opacity-70 dark:from-blue-600/10"
                />

                {/* Modern Circular Accent Frame */}
                <div className="relative">
                  <div
                    aria-hidden="true"
                    className="absolute -inset-2 rounded-full bg-gradient-to-tr from-[#2563EB] via-[#06B6D4] to-blue-400 opacity-50 blur-md transition-opacity duration-300 group-hover:opacity-85 dark:opacity-60 dark:group-hover:opacity-90"
                  />
                  <div className="relative rounded-full bg-gradient-to-tr from-[#2563EB] via-[#06B6D4] to-blue-400 p-[3px] shadow-xl shadow-blue-950/20 dark:shadow-blue-950/60">
                    <div className="h-40 w-40 overflow-hidden rounded-full bg-white p-1 dark:bg-[#090D16] sm:h-44 sm:w-44">
                      {!imgError ? (
                        <img
                          src={SHARED_PROFILE.photoUrl}
                          alt={`Foto profil ${SHARED_PROFILE.name}`}
                          onError={() => setImgError(true)}
                          className="h-full w-full scale-105 rounded-full object-cover object-top transition-transform duration-500 group-hover:scale-110"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center rounded-full bg-gradient-to-br from-slate-100 to-slate-200 font-display text-3xl font-bold text-blue-600 dark:from-slate-800 dark:to-slate-900 dark:text-cyan-300">
                          {SHARED_PROFILE.initials}
                        </div>
                      )}
                    </div>
                  </div>
                  {/* Floating Engineering Badge */}
                  <span className="absolute -bottom-1 right-2 inline-flex items-center gap-1 rounded-full border border-cyan-500/40 bg-white/95 px-2.5 py-1 font-mono text-[10px] font-medium text-cyan-700 shadow-md dark:border-cyan-400/40 dark:bg-[#090D16]/95 dark:text-cyan-300">
                    <Radio className="h-3 w-3 text-[#06B6D4]" />
                    D3 TELKOM
                  </span>
                </div>

                <div className="relative mt-5">
                  <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                    {SHARED_PROFILE.name}
                  </p>
                  <p className="mt-1 inline-flex items-center justify-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
                    <MapPin className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
                    <span>{hero.locationShort}</span>
                  </p>
                </div>
              </div>

              {/* Compact Quick Facts Bento Card */}
              <div className="glass-card rounded-3xl p-5">
                <div className="mb-3 flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {hero.summaryTitle}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB]" />
                </div>
                <dl className="space-y-2.5">
                  {hero.quickFacts.map((fact) => (
                    <div
                      key={fact.label}
                      className="glass-subcard flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5 text-xs"
                    >
                      <dt className="text-slate-500 dark:text-slate-400">{fact.label}</dt>
                      <dd className="text-right font-medium text-slate-800 dark:text-slate-100">
                        {fact.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

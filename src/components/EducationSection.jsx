import { Calendar, GraduationCap } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/portfolioData';
import Reveal from './Reveal';

export default function EducationSection() {
  const { lang } = usePreferences();
  const section = CONTENT[lang].educationSection;

  return (
    <section id="pendidikan" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-600 dark:text-[#06B6D4]">
                {section.eyebrow}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {section.title}
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
              {section.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Timeline Grid */}
        <div className="relative space-y-5 pl-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-gradient-to-b before:from-[#2563EB] before:via-[#06B6D4]/70 before:to-slate-300 dark:before:to-slate-800 sm:pl-8">
          {section.items.map((item, idx) => {
            const isCurrent = item.id === 'polinema';
            const colors = item.gradientColors || ['#2563EB', '#06B6D4', '#38BDF8', '#2563EB'];
            const gradientStyle = {
              backgroundImage: `linear-gradient(120deg, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[3]}, ${colors[0]})`,
            };

            return (
              <Reveal key={item.id} delay={idx * 90}>
                {/* 4-Color Animated Gradient Outer Wrap */}
                <div className="group relative">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-7 z-20 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[33px] ${
                      isCurrent
                        ? 'border-cyan-500 bg-white shadow-[0_0_12px_rgba(6,182,212,0.45)] dark:border-cyan-400 dark:bg-[#090D16]'
                        : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-[#090D16]'
                    }`}
                  >
                    <span
                      className="h-2.5 w-2.5 rounded-full animate-slow-gradient"
                      style={gradientStyle}
                    />
                  </span>

                  {/* Exclusive Animated 4-Color Border Frame */}
                  <div
                    className="animate-slow-gradient rounded-2xl p-[2px] shadow-md transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:shadow-xl"
                    style={gradientStyle}
                  >
                    <div className="relative overflow-hidden rounded-[14px] bg-white/75 p-6 backdrop-blur-xl dark:bg-[#090D16]/70 sm:p-6">
                      {/* Vivid Animated 4-Color Gradient Fill */}
                      <div
                        aria-hidden="true"
                        className="animate-slow-gradient pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-300 group-hover:opacity-45 dark:opacity-45 dark:group-hover:opacity-55"
                        style={gradientStyle}
                      />
                      {/* Subtle readability scrim */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/40 via-white/30 to-white/50 dark:from-[#090D16]/45 dark:via-[#090D16]/35 dark:to-[#090D16]/55"
                      />

                      <div className="relative z-10 flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3.5">
                          <div
                            className="animate-slow-gradient flex h-11 w-11 shrink-0 items-center justify-center rounded-xl p-[1.5px] shadow-sm"
                            style={gradientStyle}
                          >
                            <div className="flex h-full w-full items-center justify-center rounded-[10.5px] bg-white text-slate-900 dark:bg-[#090D16] dark:text-white">
                              <GraduationCap className="h-5 w-5" />
                            </div>
                          </div>
                          <div>
                            <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white sm:text-xl">
                              {item.institution}
                            </h3>
                            <p className="mt-0.5 text-sm font-medium text-cyan-700 dark:text-cyan-300">
                              {item.major}
                            </p>
                            {item.highlight && (
                              <p className="mt-1.5 inline-flex items-center rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs text-blue-700 dark:text-blue-300">
                                {item.highlight}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/90 px-3 py-1 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-[#090D16]/85 dark:text-slate-300">
                            <Calendar className="h-3.5 w-3.5 text-[#06B6D4]" />
                            {item.period}
                          </span>
                          <span
                            className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${
                              isCurrent
                                ? 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-700 dark:text-cyan-300'
                                : 'border border-slate-200 bg-slate-100 text-slate-600 dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-300'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                      </div>

                      <p className="relative z-10 mt-4 text-sm leading-relaxed text-slate-800 dark:text-slate-100 sm:pl-[58px]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

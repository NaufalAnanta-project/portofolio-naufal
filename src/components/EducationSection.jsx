import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/portfolioData';
import Reveal from './Reveal';

export default function EducationSection() {
  return (
    <section id="pendidikan" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#06B6D4]">
                01 // Latar Belakang Akademik
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Pendidikan
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Perjalanan pendidikan formal di bidang teknik dan rekayasa telekomunikasi.
            </p>
          </div>
        </Reveal>

        {/* Timeline Grid */}
        <div className="relative space-y-5 pl-6 before:absolute before:bottom-4 before:left-[11px] before:top-4 before:w-px before:bg-gradient-to-b before:from-[#2563EB] before:via-[#06B6D4]/70 before:to-slate-800 sm:pl-8">
          {EDUCATION.map((item, idx) => {
            const isCurrent = item.status === 'Aktif';
            return (
              <Reveal key={item.id} delay={idx * 100}>
                <div className="group relative rounded-2xl border border-slate-800/90 bg-slate-900/55 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:bg-slate-900/80">
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-[25px] top-7 flex h-5 w-5 items-center justify-center rounded-full border sm:-left-[33px] ${isCurrent
                      ? 'border-cyan-400 bg-[#090D16] shadow-[0_0_12px_rgba(6,182,212,0.5)]'
                      : 'border-slate-600 bg-[#090D16]'
                      }`}
                  >
                    <span
                      className={`h-2 w-2 rounded-full ${isCurrent ? 'bg-[#06B6D4]' : 'bg-slate-400'
                        }`}
                    />
                  </span>

                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-3.5">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400 transition-colors group-hover:border-cyan-400/50 group-hover:text-cyan-300">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                          {item.institution}
                        </h3>
                        <p className="mt-0.5 text-sm font-medium text-cyan-300">
                          {item.major}
                        </p>
                        {item.highlight && (
                          <p className="mt-1.5 inline-flex items-center rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-0.5 font-mono text-xs text-blue-300">
                            {item.highlight}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#090D16]/80 px-3 py-1 font-mono text-xs text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-[#06B6D4]" />
                        {item.period}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-medium ${isCurrent
                          ? 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
                          : 'border border-slate-700 bg-slate-800/80 text-slate-300'
                          }`}
                      >
                        {item.status}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400 sm:pl-[58px]">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


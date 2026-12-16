import {
  Award,
  CheckCircle2,
  Code2,
  Cpu,
  Database,
  PackageCheck,
  Presentation,
  ShieldCheck,
  Sparkles,
  Workflow,
} from 'lucide-react';
import { CERTIFICATIONS, SKILLS } from '../data/portfolioData';
import Reveal from './Reveal';

const ICON_MAP = {
  Code2,
  Database,
  Workflow,
  Sparkles,
  PackageCheck,
  Presentation,
};

export default function SkillsSection() {
  return (
    <section id="kemampuan" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#06B6D4]">
                03 // Kompetensi &amp; Prestasi
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Kemampuan &amp; Sertifikasi
              </h2>
            </div>
            <p className="max-w-md text-sm text-slate-400">
              Kompetensi pengembangan sistem informasi, basis data, operasional logistik SAP, serta komunikasi tim.
            </p>
          </div>
        </Reveal>

        {/* 6 Skill Cards Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, idx) => {
            const IconComponent = ICON_MAP[skill.icon] || Cpu;
            const isTech = skill.category === 'Teknis';

            return (
              <Reveal key={skill.id} delay={idx * 70}>
                <div className="group flex h-full flex-col justify-between rounded-2xl border border-slate-800/90 bg-slate-900/55 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/45 hover:bg-slate-900/85 hover:shadow-lg hover:shadow-cyan-950/30">
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl border transition-transform duration-300 group-hover:scale-105 ${isTech
                          ? 'border-blue-500/35 bg-blue-500/15 text-blue-400'
                          : 'border-cyan-500/35 bg-cyan-500/15 text-cyan-400'
                          }`}
                      >
                        <IconComponent className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-medium ${isTech
                          ? 'border border-blue-500/30 bg-blue-500/10 text-blue-300'
                          : 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-300'
                          }`}
                      >
                        {skill.category}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-base font-bold text-white">
                      {skill.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {skill.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-slate-800/80 pt-3">
                    <span className="font-mono text-[11px] text-slate-400">
                      {skill.tag}
                    </span>
                    <span className="h-1.5 w-6 rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] opacity-60 transition-opacity group-hover:opacity-100" />
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        {/* Certifications Showcase */}
        <Reveal delay={180} className="mt-8">
          <div className="relative overflow-hidden rounded-3xl border border-cyan-500/30 bg-gradient-to-br from-slate-900/90 via-[#0F172A]/85 to-blue-950/35 p-6 backdrop-blur-md sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl"
            />

            <div className="mb-5 flex items-center gap-2.5">
              <Award className="h-5 w-5 text-[#06B6D4]" />
              <h3 className="font-display text-lg font-bold text-white sm:text-xl">
                Sertifikasi &amp; Penghargaan
              </h3>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.id}
                  className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800/90 bg-[#090D16]/80 p-5 transition-colors hover:border-cyan-500/40 sm:p-6"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyan-400/40 bg-gradient-to-br from-[#2563EB]/25 to-[#06B6D4]/25 text-cyan-300 shadow-inner">
                      <ShieldCheck className="h-6 w-6" />
                    </div>
                    <div>
                      <span className="font-mono text-xs text-cyan-400">
                        {cert.issuer}
                      </span>
                      <h4 className="mt-1 font-display text-lg font-bold text-white">
                        {cert.title}
                      </h4>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {cert.description}
                      </p>
                    </div>
                  </div>

                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {cert.year}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

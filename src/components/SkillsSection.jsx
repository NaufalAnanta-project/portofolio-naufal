import { useState } from 'react';
import {
  BrainCircuit,
  ChevronDown,
  Clock,
  Code2,
  Cpu,
  Database,
  Network,
  PackageCheck,
  Presentation,
  ShieldCheck,
  Sparkles,
  Video,
  Workflow,
} from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/portfolioData';
import Reveal from './Reveal';

const ICON_MAP = {
  Code2,
  Cpu,
  Database,
  Network,
  Sparkles,
  BrainCircuit,
  Clock,
  Workflow,
  PackageCheck,
  Presentation,
  Video,
};

export default function SkillsSection() {
  const { lang } = usePreferences();
  const section = CONTENT[lang].skillsSection;

  const [openSkills, setOpenSkills] = useState({});
  const [openCerts, setOpenCerts] = useState({});

  const toggleSkill = (id) => {
    setOpenSkills((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleCert = (id) => {
    setOpenCerts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="kemampuan" className="py-16 sm:py-20">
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

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Skills Accordion List */}
          <Reveal className="lg:col-span-7">
            <div className="glass-card rounded-3xl p-5 sm:p-6">
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {lang === 'id' ? 'Daftar Kemampuan' : 'Skills List'}
                </h3>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Klik item untuk detail' : 'Click item for details'}
                </span>
              </div>

              <div className="space-y-2.5">
                {section.skills.map((skill) => {
                  const IconComponent = ICON_MAP[skill.icon] || Cpu;
                  const isOpen = !!openSkills[skill.id];
                  const isTech =
                    skill.category === 'Teknis' || skill.category === 'Technical';

                  return (
                    <div
                      key={skill.id}
                      className={`glass-subcard overflow-hidden rounded-2xl transition-colors duration-200 ${
                        isOpen
                          ? 'border-cyan-500/50 dark:border-cyan-500/45'
                          : 'hover:border-cyan-500/30'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleSkill(skill.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left transition-colors"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span
                            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                              isTech
                                ? 'border-blue-500/35 bg-blue-500/15 text-blue-600 dark:text-blue-400'
                                : 'border-cyan-500/35 bg-cyan-500/15 text-cyan-600 dark:text-cyan-400'
                            }`}
                          >
                            <IconComponent className="h-4 w-4" />
                          </span>
                          <span className="truncate font-display text-sm font-semibold text-slate-900 dark:text-white sm:text-[15px]">
                            {skill.title}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span
                            className={`hidden rounded-full px-2.5 py-0.5 font-mono text-[10px] font-medium sm:inline-flex ${
                              isTech
                                ? 'border border-blue-500/30 bg-blue-500/10 text-blue-700 dark:text-blue-300'
                                : 'border border-cyan-500/30 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                            }`}
                          >
                            {skill.category}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-cyan-500' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {/* Smooth Expandable Content */}
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-slate-200/70 px-4 pb-4 pt-3 dark:border-slate-800/70 sm:pl-16">
                            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {skill.description}
                            </p>
                            <span className="mt-2 inline-block font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                              {skill.tag}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* Certifications Accordion List */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="glass-card relative overflow-hidden rounded-3xl p-5 sm:p-6">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-cyan-500/10 blur-3xl"
              />

              <div className="mb-4 flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {section.certTitle}
                </h3>
                <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                  {lang === 'id' ? 'Klik item untuk detail' : 'Click item for details'}
                </span>
              </div>

              <div className="space-y-2.5">
                {section.certifications.map((cert) => {
                  const isOpen = !!openCerts[cert.id];

                  return (
                    <div
                      key={cert.id}
                      className={`glass-subcard overflow-hidden rounded-2xl transition-colors duration-200 ${
                        isOpen
                          ? 'border-cyan-500/50 dark:border-cyan-500/45'
                          : 'hover:border-cyan-500/35'
                      }`}
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => toggleCert(cert.id)}
                        className="flex w-full items-center justify-between gap-3 px-4 py-3.5 text-left"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-cyan-500/35 bg-gradient-to-br from-[#2563EB]/15 to-[#06B6D4]/20 text-blue-600 dark:border-cyan-400/40 dark:from-[#2563EB]/25 dark:to-[#06B6D4]/25 dark:text-cyan-300">
                            <ShieldCheck className="h-4 w-4" />
                          </span>
                          <span className="truncate font-display text-sm font-semibold text-slate-900 dark:text-white sm:text-[15px]">
                            {cert.title}
                          </span>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <ChevronDown
                            className={`h-4 w-4 text-slate-400 transition-transform duration-300 ${
                              isOpen ? 'rotate-180 text-cyan-500' : ''
                            }`}
                          />
                        </div>
                      </button>

                      {/* Smooth Expandable Content */}
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="border-t border-slate-200/70 px-4 pb-4 pt-3 dark:border-slate-800/70 sm:pl-16">
                            <p className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                              {cert.issuer}
                            </p>
                            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                              {cert.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

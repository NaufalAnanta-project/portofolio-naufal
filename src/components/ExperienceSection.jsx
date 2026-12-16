import { useState } from 'react';
import { Briefcase, Building2, Calendar, CheckCircle2, Layers, Users } from 'lucide-react';
import { EXPERIENCES } from '../data/portfolioData';
import Reveal from './Reveal';

const TABS = [
  { id: 'Semua', label: 'Semua' },
  { id: 'Magang', label: 'Magang' },
  { id: 'Organisasi', label: 'Organisasi' },
];

export default function ExperienceSection() {
  const [activeTab, setActiveTab] = useState('Semua');

  const filteredExperiences =
    activeTab === 'Semua'
      ? EXPERIENCES
      : EXPERIENCES.filter((exp) => exp.category === activeTab);

  const getCount = (tabId) =>
    tabId === 'Semua'
      ? EXPERIENCES.length
      : EXPERIENCES.filter((exp) => exp.category === tabId).length;

  return (
    <section id="pengalaman" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-[#06B6D4]">
                02 // Rekam Jejak
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Pengalaman Magang &amp; Organisasi
              </h2>
            </div>

            {/* Interactive Tab Filter */}
            <div
              role="tablist"
              aria-label="Filter pengalaman"
              className="inline-flex w-full items-center gap-1 rounded-2xl border border-slate-800 bg-slate-900/80 p-1.5 backdrop-blur-md sm:w-auto"
            >
              {TABS.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:flex-initial ${
                      isSelected
                        ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-blue-600/25'
                        : 'text-slate-400 hover:bg-slate-800/70 hover:text-slate-100'
                    }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                        isSelected
                          ? 'bg-white/20 text-white'
                          : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {getCount(tab.id)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </Reveal>

        {/* Experience Bento Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {filteredExperiences.map((exp, idx) => {
            const isInternship = exp.category === 'Magang';
            const spanFull = exp.roles.length > 1;

            return (
              <Reveal
                key={exp.id}
                delay={idx * 90}
                className={spanFull ? 'lg:col-span-2' : ''}
              >
                <article className="group flex h-full flex-col justify-between rounded-3xl border border-slate-800/90 bg-slate-900/55 p-6 backdrop-blur-md transition-all duration-300 hover:border-blue-500/40 hover:bg-slate-900/80 sm:p-7">
                  {/* Card Header */}
                  <div>
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                      <div className="flex items-start gap-3.5">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${
                            isInternship
                              ? 'border-blue-500/35 bg-blue-500/15 text-blue-400'
                              : 'border-cyan-500/35 bg-cyan-500/15 text-cyan-400'
                          }`}
                        >
                          {isInternship ? (
                            <Building2 className="h-5 w-5" />
                          ) : (
                            <Users className="h-5 w-5" />
                          )}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${
                                isInternship
                                  ? 'border border-blue-500/40 bg-blue-500/15 text-blue-300'
                                  : 'border border-cyan-500/40 bg-cyan-500/15 text-cyan-300'
                              }`}
                            >
                              {exp.category}
                            </span>
                            <span className="text-xs text-slate-400">{exp.badge}</span>
                          </div>
                          <h3 className="mt-1.5 font-display text-xl font-bold text-white">
                            {exp.organization}
                          </h3>
                        </div>
                      </div>

                      <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-700/80 bg-[#090D16]/80 px-3.5 py-1.5 font-mono text-xs text-slate-300">
                        <Calendar className="h-3.5 w-3.5 text-[#06B6D4]" />
                        {exp.period}
                      </span>
                    </div>

                    {/* Roles Container */}
                    <div
                      className={`mt-6 grid grid-cols-1 gap-4 ${
                        exp.roles.length > 1 ? 'md:grid-cols-2' : ''
                      }`}
                    >
                      {exp.roles.map((role) => (
                        <div
                          key={role.title}
                          className="rounded-2xl border border-slate-800/80 bg-[#090D16]/75 p-5 transition-colors duration-200 hover:border-slate-700"
                        >
                          <div className="mb-3.5 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              {isInternship ? (
                                <Briefcase className="h-4 w-4 text-blue-400" />
                              ) : (
                                <Layers className="h-4 w-4 text-cyan-400" />
                              )}
                              <h4 className="font-display text-base font-semibold text-slate-100">
                                {role.title}
                              </h4>
                            </div>
                            <span className="rounded-md border border-slate-700/80 bg-slate-800/60 px-2 py-0.5 font-mono text-[10px] text-slate-400">
                              {role.tag}
                            </span>
                          </div>

                          <ul className="space-y-2.5">
                            {role.responsibilities.map((point, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                              >
                                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#06B6D4]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}


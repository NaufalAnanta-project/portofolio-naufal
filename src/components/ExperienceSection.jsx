import { useState } from 'react';
import { Briefcase, Building2, Calendar, CheckCircle2, Layers, Users } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ExperienceSection() {
  const { lang } = usePreferences();
  const section = CONTENT[lang].experienceSection;
  const [activeTab, setActiveTab] = useState('all');

  const filteredExperiences =
    activeTab === 'all'
      ? section.items
      : section.items.filter((exp) => exp.type === activeTab);

  const getCount = (tabId) =>
    tabId === 'all'
      ? section.items.length
      : section.items.filter((exp) => exp.type === tabId).length;

  return (
    <section id="pengalaman" className="py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Filter Tabs */}
        <Reveal>
          <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="font-mono text-xs font-medium uppercase tracking-widest text-cyan-600 dark:text-[#06B6D4]">
                {section.eyebrow}
              </span>
              <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                {section.title}
              </h2>
            </div>

            {/* Interactive Tab Filter */}
            <div
              role="tablist"
              aria-label={section.title}
              className="inline-flex w-full items-center gap-1 rounded-2xl border border-slate-200 bg-white/85 p-1.5 backdrop-blur-md dark:border-slate-800 dark:bg-slate-900/80 sm:w-auto"
            >
              {section.tabs.map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:flex-initial ${isSelected
                      ? 'bg-gradient-to-r from-[#2563EB] to-[#06B6D4] text-white shadow-md shadow-blue-600/20'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800/70 dark:hover:text-slate-100'
                      }`}
                  >
                    <span>{tab.label}</span>
                    <span
                      className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400'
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
            const isInternship = exp.type === 'internship';
            const spanFull = exp.roles.length > 1;
            const colors = exp.gradientColors || ['#2563EB', '#06B6D4', '#38BDF8', '#2563EB'];
            const gradientStyle = {
              backgroundImage: `linear-gradient(120deg, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[3]}, ${colors[0]})`,
            };

            return (
              <Reveal
                key={exp.id}
                delay={idx * 90}
                className={spanFull ? 'lg:col-span-2' : ''}
              >
                {/* Exclusive Animated 4-Color Gradient Border Wrap */}
                <div
                  className="animate-slow-gradient group h-full rounded-3xl p-[2px] shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl"
                  style={gradientStyle}
                >
                  <article className="relative flex h-full flex-col justify-between overflow-hidden rounded-[22px] bg-white/50 p-6 backdrop-blur-xl dark:bg-[#090D16]/40 sm:p-7">
                    {/* Vivid Animated 4-Color Gradient Fill */}
                    <div
                      aria-hidden="true"
                      className="animate-slow-gradient pointer-events-none absolute inset-0 opacity-70 transition-opacity duration-300 group-hover:opacity-75 dark:opacity-75 dark:group-hover:opacity-80"
                      style={gradientStyle}
                    />
                    {/* Gentle contrast scrim */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-white/25 dark:from-[#090D16]/25 dark:via-[#090D16]/15 dark:to-[#090D16]/30"
                    />

                    {/* Top Animated 4-Color Accent Ribbon */}
                    <div
                      aria-hidden="true"
                      className="animate-slow-gradient absolute inset-x-0 top-0 h-1.5"
                      style={gradientStyle}
                    />

                    <div className="relative z-10 pt-1">
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="flex items-start gap-3.5">
                          <div
                            className="animate-slow-gradient flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl p-[1.5px] shadow-sm"
                            style={gradientStyle}
                          >
                            <div className="flex h-full w-full items-center justify-center rounded-[14.5px] bg-white text-slate-900 dark:bg-[#090D16] dark:text-white">
                              {isInternship ? (
                                <Building2 className="h-5 w-5" />
                              ) : (
                                <Users className="h-5 w-5" />
                              )}
                            </div>
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-medium ${isInternship
                                  ? 'border border-blue-500/40 bg-blue-500/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300'
                                  : 'border border-cyan-500/40 bg-cyan-500/10 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300'
                                  }`}
                              >
                                {exp.categoryLabel}
                              </span>
                              <span className="text-xs text-slate-500 dark:text-slate-400">
                                {exp.badge}
                              </span>
                            </div>
                            <h3 className="mt-1.5 font-display text-xl font-bold text-slate-900 dark:text-white">
                              {exp.organization}
                            </h3>
                          </div>
                        </div>

                        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-slate-200 bg-slate-100/90 px-3.5 py-1.5 font-mono text-xs text-slate-700 dark:border-slate-700/80 dark:bg-[#090D16]/85 dark:text-slate-300">
                          <Calendar className="h-3.5 w-3.5 text-[#06B6D4]" />
                          {exp.period}
                        </span>
                      </div>

                      {/* Roles Container */}
                      <div
                        className={`mt-6 grid grid-cols-1 gap-4 ${exp.roles.length > 1 ? 'md:grid-cols-2' : ''
                          }`}
                      >
                        {exp.roles.map((role) => (
                          <div
                            key={role.title}
                            className="glass-subcard rounded-2xl p-5 transition-colors duration-200 hover:border-white/80 dark:hover:border-white/20"
                          >
                            <div className="mb-3.5 flex items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                {isInternship ? (
                                  <Briefcase className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                                ) : (
                                  <Layers className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                                )}
                                <h4 className="font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                                  {role.title}
                                </h4>
                              </div>
                              <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[10px] text-slate-500 dark:border-slate-700/80 dark:bg-slate-800/60 dark:text-slate-400">
                                {role.tag}
                              </span>
                            </div>

                            <ul className="space-y-2.5">
                              {role.responsibilities.map((point, i) => (
                                <li
                                  key={i}
                                  className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300"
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
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

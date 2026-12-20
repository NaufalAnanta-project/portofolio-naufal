import { useState } from 'react';
import { Clock, ExternalLink, FolderGit2, Github, Maximize2, X } from 'lucide-react';
import { usePreferences } from '../context/PreferencesContext';
import { CONTENT } from '../data/portfolioData';
import Reveal from './Reveal';

export default function ProjectsSection() {
  const { lang } = usePreferences();
  const section = CONTENT[lang].projectsSection;
  const [previewProject, setPreviewProject] = useState(null);

  return (
    <section id="projek" className="py-16 sm:py-20">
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-5">
          {section.items.map((project, idx) => {
            const isInProgress = !!project.inProgress;
            return (
              <Reveal key={project.id} delay={idx * 90}>
                <article
                  className={`glass-card group relative overflow-hidden rounded-3xl p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-6 ${
                    isInProgress
                      ? '!border-amber-400/55 !bg-amber-500/[0.08] hover:!border-amber-400/80 dark:!border-amber-400/40 dark:!bg-amber-500/[0.11] dark:hover:!border-amber-400/70'
                      : 'hover:border-cyan-500/45'
                  }`}
                >
                  {/* Subtle accent glow */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl ${
                      isInProgress
                        ? 'bg-gradient-to-br from-amber-400/25 to-yellow-500/15'
                        : 'bg-gradient-to-br from-[#2563EB]/15 to-[#06B6D4]/15'
                    }`}
                  />

                  <div className="relative z-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
                    {/* Left: Project Overview & Tech Stack */}
                    <div className="flex flex-col justify-between lg:col-span-7">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <span
                            className={`flex h-10 w-10 items-center justify-center rounded-xl border ${
                              isInProgress
                                ? 'border-amber-500/45 bg-amber-500/15 text-amber-600 dark:text-amber-300'
                                : 'border-cyan-500/35 bg-gradient-to-br from-[#2563EB]/15 to-[#06B6D4]/20 text-blue-600 dark:text-cyan-300'
                            }`}
                          >
                            {isInProgress ? (
                              <Clock className="h-5 w-5" />
                            ) : (
                              <FolderGit2 className="h-5 w-5" />
                            )}
                          </span>
                          <span
                            className={`rounded-full border px-3 py-1 font-mono text-[11px] font-medium ${
                              isInProgress
                                ? 'border-amber-500/45 bg-amber-500/15 text-amber-800 dark:text-amber-200'
                                : 'border-cyan-500/35 bg-cyan-500/10 text-cyan-700 dark:text-cyan-300'
                            }`}
                          >
                            {project.category}
                          </span>
                          <span
                            className={`rounded-full border px-2.5 py-1 font-mono text-[11px] ${
                              isInProgress
                                ? 'border-amber-500/45 bg-amber-500/20 font-semibold text-amber-800 dark:text-amber-200'
                                : 'border-slate-200/80 bg-white/60 text-slate-600 dark:border-slate-700/80 dark:bg-slate-900/60 dark:text-slate-300'
                            }`}
                          >
                            {project.period}
                          </span>
                        </div>

                        <h3 className="mt-4 font-display text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
                          {project.title}
                        </h3>

                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-[15px]">
                          {project.description}
                        </p>
                      </div>

                      <div>
                        {/* Tech Stack Badges */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.techStack.map((tech) => (
                            <span
                              key={tech}
                              className="glass-subcard rounded-lg px-3 py-1 font-mono text-xs font-medium text-slate-700 dark:text-slate-200"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        {/* Optional Links */}
                        {(project.demoUrl || project.repoUrl) && (
                          <div className="mt-5 flex flex-wrap items-center gap-3">
                            {project.demoUrl ? (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-4 py-2 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-transform hover:-translate-y-0.5"
                              >
                                <ExternalLink className="h-3.5 w-3.5" />
                                <span>{section.demoLabel}</span>
                              </a>
                            ) : null}

                            {project.repoUrl ? (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-subcard inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-cyan-500/50 dark:text-slate-200"
                              >
                                <Github className="h-3.5 w-3.5" />
                                <span>{section.repoLabel}</span>
                              </a>
                            ) : null}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Right: Compact Project Screenshot Capture or In-Progress Placeholder */}
                    <div className="lg:col-span-5">
                      {project.imageUrl ? (
                        <button
                          type="button"
                          onClick={() => setPreviewProject(project)}
                          aria-label={`${section.zoomLabel} — ${project.title}`}
                          className="glass-subcard group/img relative block w-full overflow-hidden rounded-2xl p-2 text-left transition-all duration-300 hover:border-cyan-500/50"
                        >
                          <div className="relative overflow-hidden rounded-xl bg-slate-900/10 dark:bg-black/30">
                            <img
                              src={project.imageUrl}
                              alt={project.imageAlt || project.title}
                              className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.03]"
                            />
                            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover/img:opacity-100" />
                            <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-slate-950/75 px-3 py-1 font-mono text-[11px] text-white opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover/img:opacity-100">
                              <Maximize2 className="h-3 w-3 text-cyan-400" />
                              {section.zoomLabel}
                            </span>
                          </div>
                          <div className="mt-2 flex items-center justify-between px-1.5 pb-0.5">
                            <span className="font-mono text-[11px] text-cyan-700 dark:text-cyan-400">
                              {section.previewLabel}
                            </span>
                            <span className="font-mono text-[10px] text-slate-500 dark:text-slate-400">
                              {section.zoomLabel}
                            </span>
                          </div>
                        </button>
                      ) : (
                        <div className="flex aspect-[16/9] w-full flex-col items-center justify-center rounded-2xl border border-dashed border-amber-500/45 bg-amber-500/[0.06] p-6 text-center dark:border-amber-400/35 dark:bg-amber-500/[0.08]">
                          <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-2xl border border-amber-500/40 bg-amber-500/15 text-amber-600 dark:text-amber-300">
                            <Clock className="h-5 w-5" />
                          </span>
                          <span className="font-mono text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-300">
                            {section.inProgressLabel}
                          </span>
                          <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                            {section.inProgressCaptureText}
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Full Screenshot Preview */}
      {previewProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewProject.title}
          onClick={() => setPreviewProject(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-md"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="glass-card relative max-h-[90vh] w-full max-w-5xl overflow-hidden rounded-3xl p-3 sm:p-4"
          >
            <div className="mb-3 flex items-center justify-between gap-3 px-2">
              <div>
                <h4 className="font-display text-base font-bold text-slate-900 dark:text-white sm:text-lg">
                  {previewProject.title}
                </h4>
                <p className="font-mono text-xs text-cyan-700 dark:text-cyan-400">
                  {previewProject.category}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewProject(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-700 transition-colors hover:border-cyan-500/50 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-200"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-hidden rounded-2xl">
              <img
                src={previewProject.imageUrl}
                alt={previewProject.imageAlt || previewProject.title}
                className="max-h-[75vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

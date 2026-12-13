"use client";

import React from "react";
import {
  ArrowUpRight,
  CheckCircle2,
  FolderGit2,
  Layers,
  Lock,
  Sparkles,
} from "lucide-react";
import { GitHubIcon } from "@/components/icons/brand-icons";
import { useLanguage } from "@/context/language-context";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";

export function ProjectsSection() {
  const { t } = useLanguage();
  const featuredProject = t.projects.items.find((p) => p.featured);
  const otherProjects = t.projects.items.filter((p) => !p.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.projects.eyebrow}
          title={t.projects.title}
          description={t.projects.description}
        />

        {/* Featured Project (AgendaFlow) */}
        {featuredProject && (
          <Reveal className="mb-8">
            <article className="group relative overflow-hidden rounded-2xl border border-violet-500/30 bg-gradient-to-br from-[#0f1224] via-[#0b0e18] to-[#090d1a] p-6 shadow-[0_0_50px_rgba(124,58,237,0.1)] transition-all duration-300 hover:border-violet-400/50 sm:p-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-violet-600/15 blur-[80px] transition-opacity duration-300 group-hover:opacity-90"
              />

              <div className="relative flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-violet-600/25 to-blue-600/25 px-3 py-1 font-mono text-xs font-semibold text-violet-200 ring-1 ring-violet-400/30">
                    <Sparkles className="h-3.5 w-3.5 text-violet-300" />
                    {t.projects.featuredBadge}
                  </span>
                  <span className="font-mono text-xs text-slate-400">
                    {featuredProject.category}
                  </span>
                </div>

                <span className="rounded-lg border border-sky-400/25 bg-sky-500/10 px-2.5 py-1 font-mono text-xs text-sky-300">
                  {featuredProject.statusLabel}
                </span>
              </div>

              <div className="relative mt-6 grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-7">
                  <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {featuredProject.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-slate-300">
                    {featuredProject.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {featuredProject.architectureHighlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-sky-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-black/30 p-5 lg:col-span-5">
                  <div>
                    <div className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
                      <Layers className="h-3.5 w-3.5 text-violet-400" />
                      Stack &amp; Architecture
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {featuredProject.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-200"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                    {featuredProject.githubUrl && (
                      <a
                        href={featuredProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:border-violet-400/50 hover:bg-white/[0.1]"
                      >
                        <GitHubIcon className="h-4 w-4" />
                        {t.projects.githubLabel}
                      </a>
                    )}
                    {featuredProject.demoUrl && (
                      <a
                        href={featuredProject.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                      >
                        {t.projects.demoLabel}
                        <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        )}

        {/* Secondary Projects Grid */}
        <StaggerGrid className="grid gap-6 md:grid-cols-2">
          {otherProjects.map((project) => (
            <StaggerItem key={project.id}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0e18]/80 p-6 backdrop-blur-sm transition-all duration-300 hover:border-blue-500/35 hover:bg-[#0e1220]">
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sky-400">
                        {project.isConfidential ? (
                          <Lock className="h-4 w-4 text-violet-300" />
                        ) : (
                          <FolderGit2 className="h-4 w-4 text-sky-400" />
                        )}
                      </div>
                      <span className="font-mono text-xs text-slate-400">
                        {project.category}
                      </span>
                    </div>

                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-slate-300">
                      {project.statusLabel}
                    </span>
                  </div>

                  <h3 className="mt-5 text-xl font-bold text-white">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.architectureHighlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs leading-relaxed text-slate-400 sm:text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400/80" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    {project.isConfidential ? (
                      <span className="inline-flex items-center gap-1.5 font-mono text-xs text-slate-400">
                        <Lock className="h-3.5 w-3.5 text-violet-400" />
                        {t.projects.confidentialLabel}
                      </span>
                    ) : (
                      <>
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.04] px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors hover:border-violet-400/45 hover:text-white"
                          >
                            <GitHubIcon className="h-3.5 w-3.5" />
                            {t.projects.githubLabel}
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600/90 to-blue-600/90 px-3.5 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                          >
                            {t.projects.demoLabel}
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import { Building2, MapPin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { SectionHeading } from "@/components/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function ExperienceSection() {
  const { t } = useLanguage();

  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.experience.eyebrow}
          title={t.experience.title}
          description={t.experience.description}
        />

        <div className="space-y-8">
          {t.experience.items.map((exp) => (
            <Reveal key={exp.company}>
              <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#0b0e18]/85 p-6 backdrop-blur-sm sm:p-8">
                {/* Subtle left accent line */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-violet-500 via-indigo-500 to-sky-400" />

                <div className="flex flex-col gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-violet-300">
                      <Building2 className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {exp.role}
                      </h3>
                      <p className="mt-0.5 bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-sm font-semibold text-transparent">
                        {exp.company}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
                    <span className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-slate-300">
                      {exp.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono">
                      <MapPin className="h-3.5 w-3.5 text-sky-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <p className="mt-6 text-base leading-relaxed text-slate-300">
                  {exp.summary}
                </p>

                <ul className="mt-5 space-y-3">
                  {exp.highlights.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-[15px]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-sky-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-xs text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-6 flex items-start gap-2.5 rounded-xl border border-indigo-500/20 bg-indigo-500/[0.06] px-4 py-3 text-xs leading-relaxed text-slate-400">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-indigo-400" />
                  <span>{exp.confidentialityNote}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import React from "react";
import {
  Blocks,
  Database,
  Layout,
  Server,
  Sparkles,
} from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { SectionHeading } from "@/components/section-heading";
import { StaggerGrid, StaggerItem } from "@/components/motion/reveal";
import type { SkillGroup } from "@/data/portfolio";

const GROUP_ICONS: Record<string, React.ComponentType<{ className?: string }>> =
  {
    backend: Server,
    frontend: Layout,
    database: Database,
    other: Blocks,
    learning: Sparkles,
  };

const ACCENT_STYLES: Record<
  SkillGroup["accent"],
  {
    border: string;
    iconBox: string;
    pill: string;
  }
> = {
  purple: {
    border: "hover:border-violet-500/40",
    iconBox:
      "border-violet-500/30 bg-violet-500/15 text-violet-300",
    pill: "border-violet-500/20 bg-violet-500/10 text-violet-200 hover:border-violet-400/40",
  },
  blue: {
    border: "hover:border-blue-500/40",
    iconBox: "border-blue-500/30 bg-blue-500/15 text-blue-300",
    pill: "border-blue-500/20 bg-blue-500/10 text-blue-200 hover:border-blue-400/40",
  },
  indigo: {
    border: "hover:border-indigo-500/40",
    iconBox:
      "border-indigo-500/30 bg-indigo-500/15 text-indigo-300",
    pill: "border-indigo-500/20 bg-indigo-500/10 text-indigo-200 hover:border-indigo-400/40",
  },
  slate: {
    border: "hover:border-slate-500/40",
    iconBox: "border-white/15 bg-white/[0.06] text-slate-200",
    pill: "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25",
  },
  learning: {
    border: "hover:border-sky-400/40",
    iconBox: "border-sky-500/30 bg-sky-500/15 text-sky-300",
    pill: "border-sky-500/25 bg-sky-500/10 text-sky-200 hover:border-sky-400/45",
  },
};

export function SkillsSection() {
  const { t } = useLanguage();

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.skills.eyebrow}
          title={t.skills.title}
          description={t.skills.description}
        />

        <StaggerGrid className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {t.skills.groups.map((group) => {
            const Icon = GROUP_ICONS[group.id] ?? Blocks;
            const styles = ACCENT_STYLES[group.accent];
            const spanTwoOnDesktop =
              group.id === "other" ? "lg:col-span-2" : "";

            return (
              <StaggerItem key={group.id} className={spanTwoOnDesktop}>
                <div
                  className={`flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0e18]/80 p-6 backdrop-blur-sm transition-all duration-300 ${styles.border}`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div
                          className={`flex h-10 w-10 items-center justify-center rounded-xl border ${styles.iconBox}`}
                        >
                          <Icon className="h-5 w-5" />
                        </div>
                        <div>
                          <h3 className="text-base font-semibold text-white">
                            {group.title}
                          </h3>
                          <p className="text-xs text-slate-400">
                            {group.subtitle}
                          </p>
                        </div>
                      </div>

                      {group.badge && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
                          {group.badge}
                        </span>
                      )}
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => (
                        <span
                          key={skill}
                          className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium transition-colors ${styles.pill}`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGrid>
      </div>
    </section>
  );
}

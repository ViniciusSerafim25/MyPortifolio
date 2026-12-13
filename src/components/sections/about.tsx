"use client";

import React from "react";
import { Code2, Layers, Server } from "lucide-react";
import { useLanguage } from "@/context/language-context";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";

const CARD_ICONS = [Server, Code2, Layers];

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <Reveal className="space-y-5 lg:col-span-7">
            {t.about.paragraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className="text-base leading-relaxed text-slate-300 sm:text-[17px]"
              >
                {paragraph}
              </p>
            ))}
          </Reveal>

          {/* Highlight Cards */}
          <StaggerGrid className="grid gap-4 lg:col-span-5">
            {t.about.cards.map((card, idx) => {
              const Icon = CARD_ICONS[idx % CARD_ICONS.length];
              return (
                <StaggerItem key={card.title}>
                  <div className="group relative rounded-2xl border border-white/10 bg-[#0b0e18]/80 p-5 backdrop-blur-sm transition-all duration-300 hover:border-violet-500/35 hover:bg-[#0e1220]">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/25 bg-gradient-to-br from-violet-500/15 to-blue-500/15 text-violet-300 transition-transform duration-300 group-hover:scale-105">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-base font-semibold text-white">
                          {card.title}
                        </h3>
                        <p className="mt-1 text-sm leading-relaxed text-slate-400">
                          {card.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </div>
    </section>
  );
}

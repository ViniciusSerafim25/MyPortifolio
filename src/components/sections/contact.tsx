"use client";

import React, { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { useLanguage } from "@/context/language-context";
import { PROFILE_LINKS } from "@/data/portfolio";
import { SectionHeading } from "@/components/section-heading";
import { Reveal, StaggerGrid, StaggerItem } from "@/components/motion/reveal";

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE_LINKS.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored when clipboard API is unavailable.
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          description={t.contact.description}
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#0e1121] via-[#0a0d17] to-[#080a12] p-6 sm:p-10">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 left-1/2 h-64 w-96 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600/20 to-blue-600/20 blur-[90px]"
            />

            <StaggerGrid className="relative grid gap-5 md:grid-cols-3">
              {/* Email Card */}
              <StaggerItem>
                <div className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-black/30 p-6 backdrop-blur-sm transition-colors hover:border-violet-500/40">
                  <div>
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {t.contact.emailCardTitle}
                    </h3>
                    <p className="mt-1 break-all font-mono text-xs text-slate-300 sm:text-sm">
                      {PROFILE_LINKS.email}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-white/15 bg-white/[0.05] px-3 py-2 text-xs font-medium text-slate-200 transition-colors hover:border-violet-400/50 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" />
                          {t.contact.emailActionCopied}
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          {t.contact.emailActionCopy}
                        </>
                      )}
                    </button>

                    <a
                      href={`mailto:${PROFILE_LINKS.email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-violet-600 to-blue-600 px-3 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
                    >
                      {t.contact.emailActionSend}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </StaggerItem>

              {/* LinkedIn Card */}
              <StaggerItem>
                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-black/30 p-6 backdrop-blur-sm transition-all hover:border-blue-500/40 hover:bg-black/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/15 text-blue-300">
                        <LinkedInIcon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-blue-400" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {t.contact.linkedinTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {t.contact.linkedinSubtitle}
                    </p>
                  </div>
                  <span className="mt-6 font-mono text-xs text-blue-300">
                    linkedin.com/in/vinicius-serafim25
                  </span>
                </a>
              </StaggerItem>

              {/* GitHub Card */}
              <StaggerItem>
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-black/30 p-6 backdrop-blur-sm transition-all hover:border-sky-400/40 hover:bg-black/40"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-200">
                        <GitHubIcon className="h-5 w-5" />
                      </div>
                      <ArrowUpRight className="h-4 w-4 text-slate-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
                    </div>
                    <h3 className="mt-4 text-base font-semibold text-white">
                      {t.contact.githubTitle}
                    </h3>
                    <p className="mt-1 text-sm text-slate-400">
                      {t.contact.githubSubtitle}
                    </p>
                  </div>
                  <span className="mt-6 font-mono text-xs text-sky-300">
                    github.com/ViniciusSerafim25
                  </span>
                </a>
              </StaggerItem>
            </StaggerGrid>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

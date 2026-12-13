"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { useLanguage } from "@/context/language-context";
import { PROFILE_LINKS } from "@/data/portfolio";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/10 bg-[#05060b] py-10">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <div className="flex items-center gap-2 font-mono text-sm font-semibold text-white">
            <span>{PROFILE_LINKS.name}</span>
            <span className="text-slate-600">•</span>
            <span className="bg-gradient-to-r from-violet-400 to-sky-400 bg-clip-text text-transparent">
              Full Stack Developer
            </span>
          </div>
          <p className="mt-1.5 text-xs text-slate-500">{t.footer.builtWith}</p>
          <p className="mt-1 text-xs text-slate-600">
            © 2026 {PROFILE_LINKS.name}. {t.footer.rights}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2">
            <a
              href={PROFILE_LINKS.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-violet-400/40 hover:text-white"
            >
              <GitHubIcon className="h-4 w-4" />
            </a>
            <a
              href={PROFILE_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-blue-400/40 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${PROFILE_LINKS.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition-colors hover:border-sky-400/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>

          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5 text-violet-400" />
            {t.footer.backToTop}
          </a>
        </div>
      </div>
    </footer>
  );
}

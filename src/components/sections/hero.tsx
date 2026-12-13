"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Layers,
  Mail,
  Terminal,
} from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { useLanguage } from "@/context/language-context";
import { PROFILE_LINKS } from "@/data/portfolio";

const HERO_STACK = [
  "C# / .NET",
  "ASP.NET Core",
  "React / Next.js",
  "TypeScript",
  "SQL Server",
];

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-24 pb-16"
    >
      {/* Subtle Grid & Ambient Gradient Glows */}
      <div className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/4 h-[460px] w-[460px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/6 h-[400px] w-[400px] rounded-full bg-blue-600/15 blur-[120px]"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Intro & CTAs */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-violet-500/25 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
              </span>
              {t.hero.availability}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.06 }}
              className="font-mono text-sm text-slate-400 sm:text-base"
            >
              {t.hero.greeting}
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12 }}
              className="mt-2 text-4xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
            >
              {t.hero.name}
              <span className="block bg-gradient-to-r from-violet-400 via-indigo-400 to-sky-400 bg-clip-text text-transparent">
                {t.hero.role}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="mt-5 max-w-2xl text-lg font-medium text-slate-200 sm:text-xl"
            >
              {t.hero.headline}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base"
            >
              {t.hero.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_0_25px_rgba(124,58,237,0.35)] transition-all hover:scale-[1.02] hover:shadow-[0_0_32px_rgba(59,130,246,0.45)]"
              >
                {t.hero.ctaProjects}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-200 backdrop-blur-sm transition-colors hover:border-violet-400/40 hover:bg-white/[0.08] hover:text-white"
              >
                {t.hero.ctaContact}
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={PROFILE_LINKS.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-violet-400/40 hover:text-white"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>
                <a
                  href={PROFILE_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-blue-400/40 hover:text-white"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${PROFILE_LINKS.email}`}
                  aria-label="Email"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-slate-300 transition-colors hover:border-sky-400/40 hover:text-white"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>

            {/* Quick Stack Strip */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-10 border-t border-white/10 pt-6"
            >
              <p className="mb-3 font-mono text-xs uppercase tracking-wider text-slate-500">
                {t.hero.stackLabel}
              </p>
              <div className="flex flex-wrap gap-2">
                {HERO_STACK.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-slate-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column: Minimalist Architecture Code Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden lg:col-span-5 lg:block"
          >
            <div className="relative rounded-2xl border border-white/10 bg-[#0b0d17]/90 p-1 shadow-2xl backdrop-blur-xl">
              <div className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/25 via-transparent to-sky-500/25 opacity-60" />

              <div className="relative rounded-[14px] bg-[#090b12] p-6">
                {/* Window Controls */}
                <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full bg-violet-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-indigo-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-sky-400/80" />
                  </div>
                  <span className="flex items-center gap-1.5 font-mono text-xs text-slate-400">
                    <Terminal className="h-3.5 w-3.5 text-violet-400" />
                    developer.profile.ts
                  </span>
                </div>

                {/* Code Preview */}
                <pre className="overflow-x-auto font-mono text-xs leading-6 text-slate-300">
                  <code>
                    <span className="text-violet-400">const</span>{" "}
                    <span className="text-sky-300">vinicius</span> = {"{\n"}
                    {"  "}role:{" "}
                    <span className="text-emerald-300">
                      &quot;Full Stack Developer&quot;
                    </span>
                    ,{"\n"}
                    {"  "}backend: [
                    <span className="text-emerald-300">&quot;C#&quot;</span>,{" "}
                    <span className="text-emerald-300">&quot;.NET&quot;</span>,{" "}
                    <span className="text-emerald-300">
                      &quot;ASP.NET Core&quot;
                    </span>
                    ,{" "}
                    <span className="text-emerald-300">&quot;Dapper&quot;</span>
                    ],{"\n"}
                    {"  "}frontend: [
                    <span className="text-emerald-300">&quot;React&quot;</span>,{" "}
                    <span className="text-emerald-300">&quot;Next.js&quot;</span>
                    ,{" "}
                    <span className="text-emerald-300">
                      &quot;TypeScript&quot;
                    </span>
                    ],{"\n"}
                    {"  "}database:{" "}
                    <span className="text-emerald-300">&quot;SQL Server&quot;</span>
                    ,{"\n"}
                    {"  "}experience:{" "}
                    <span className="text-emerald-300">&quot;DETRAN-PE&quot;</span>
                    ,{"\n"}
                    {"  "}learning: [
                    <span className="text-sky-300">&quot;Blazor&quot;</span>,{" "}
                    <span className="text-sky-300">&quot;Docker&quot;</span>,{" "}
                    <span className="text-sky-300">&quot;PostgreSQL&quot;</span>
                    ]{"\n"}
                    {"}"};
                  </code>
                </pre>

                {/* Bottom Architecture Pill */}
                <div className="mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-4 w-4 text-sky-400" />
                    <span className="text-xs font-medium text-slate-200">
                      Layered Architecture &amp; Clean UI
                    </span>
                  </div>
                  <span className="rounded-md bg-violet-500/20 px-2 py-0.5 font-mono text-[11px] text-violet-300">
                    PT / EN
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
          className="mt-12 inline-flex items-center gap-2 font-mono text-xs text-slate-500 transition-colors hover:text-slate-300 lg:mt-16"
        >
          <ArrowDown className="h-3.5 w-3.5 animate-bounce text-violet-400" />
          {t.hero.scrollHint}
        </motion.a>
      </div>
    </section>
  );
}

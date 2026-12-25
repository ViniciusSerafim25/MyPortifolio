"use client";

import { useEffect } from "react";
import { Download } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { SistemaVivo } from "@/components/sistema-vivo";
import { useLanguage } from "@/context/language-context";
import { PERFIL } from "@/data/portfolio";

export function Abertura() {
  const { t } = useLanguage();

  // Os metadados são gerados em português; o título acompanha o idioma escolhido.
  useEffect(() => {
    document.title = t.abertura.titulo;
  }, [t]);

  return (
    <section className="abertura relative -mt-[4.25rem] overflow-hidden">
      <div className="mx-auto flex max-w-[76rem] flex-col px-4 pt-32 pb-16 sm:px-6 lg:min-h-[min(100svh,58rem)] lg:pt-40 lg:pb-10">
        <div className="pointer-events-none relative z-10 my-auto *:pointer-events-auto">
          <h1 className="iluminado max-w-fit pb-2 text-[clamp(2.35rem,11.5vw,6rem)] !leading-[1.02] lg:text-[clamp(4rem,6.6vw,6rem)]">
            Vinicius
            <br />
            Serafim
          </h1>
          <p className="mt-5 text-xl font-medium sm:text-2xl">{t.abertura.cargo}</p>
          <p className="mt-2 max-w-[27rem] text-lg text-suave">{t.abertura.frase}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projetos" className="botao botao-cheio">{t.abertura.verProjetos}</a>
            <a href={PERFIL.curriculo} download className="botao">
              <Download size={18} aria-hidden="true" />
              {t.abertura.baixar}
            </a>
            <div className="flex gap-3">
              <a href={PERFIL.github} target="_blank" rel="noopener noreferrer" className="botao botao-icone" aria-label="GitHub" title="GitHub">
                <GitHubIcon />
              </a>
              <a href={PERFIL.linkedin} target="_blank" rel="noopener noreferrer" className="botao botao-icone" aria-label="LinkedIn" title="LinkedIn">
                <LinkedInIcon />
              </a>
            </div>
          </div>
          <p className="mt-5 text-suave">{t.abertura.disponivel}</p>
        </div>
        <div className="mt-6 lg:mt-10">
          <SistemaVivo />
          <p className="relative mt-3 px-3 text-sm text-suave lg:px-7">{t.abertura.convite}</p>
        </div>
      </div>
    </section>
  );
}

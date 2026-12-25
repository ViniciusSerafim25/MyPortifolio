"use client";

import { useState } from "react";
import { Check, Copy, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { useLanguage } from "@/context/language-context";
import { PERFIL } from "@/data/portfolio";

export function Contato() {
  const { t } = useLanguage();
  const [copiado, setCopiado] = useState(false);

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(PERFIL.email);
      setCopiado(true);
      setTimeout(() => setCopiado(false), 2200);
    } catch {
      // Sem permissão para copiar: o endereço continua escrito na tela.
    }
  };

  return (
    <section id="contato" className="mx-auto max-w-[76rem] px-4 pt-20 pb-24 sm:px-6">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <div>
        <h2 className="text-3xl sm:text-5xl">{t.contato.titulo}</h2>
        <p className="mt-4 max-w-[26rem] text-lg text-suave">{t.contato.texto}</p>
        </div>
        <div>
        <div className="flex max-w-[32rem] items-center gap-2 rounded-full border border-white/15 bg-black/30 p-1.5 pl-5">
          <span className="min-w-0 flex-1 truncate text-left text-[0.9375rem] sm:text-base">{PERFIL.email}</span>
          <button type="button" onClick={copiar} className="botao !min-h-11 !px-4">
            {copiado ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
            <span className="sr-only sm:not-sr-only" aria-live="polite">{copiado ? t.contato.copiado : t.contato.copiar}</span>
          </button>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href={`mailto:${PERFIL.email}`} className="botao botao-cheio">
            <Mail size={18} aria-hidden="true" /> {t.contato.escrever}
          </a>
          <a href={PERFIL.linkedin} target="_blank" rel="noopener noreferrer" className="botao">
            <LinkedInIcon /> LinkedIn
          </a>
          <a href={PERFIL.github} target="_blank" rel="noopener noreferrer" className="botao">
            <GitHubIcon /> GitHub
          </a>
          <a href={PERFIL.curriculo} download className="botao">
            <Download size={17} aria-hidden="true" /> {t.abertura.baixar}
          </a>
        </div>
        </div>
      </div>
    </section>
  );
}

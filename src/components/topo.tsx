"use client";

import Link from "next/link";
import { useEnergia } from "@/context/energia-context";
import { useLanguage } from "@/context/language-context";
import { PERFIL } from "@/data/portfolio";

export function Topo() {
  const { lang, setLang, t } = useLanguage();
  const { ligada, mudar } = useEnergia();
  const elo = "rounded-full px-1 py-2 transition-colors hover:bg-white/10 min-[23rem]:px-2.5 sm:px-4";

  return (
    <header className="sticky top-0 z-40 px-3 pt-3 sm:px-6">
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-black">
        {t.nav.pular}
      </a>
      <div className="mx-auto flex min-h-14 max-w-[76rem] items-center justify-between gap-2 rounded-full border border-linha bg-fundo/85 pr-2 pl-2 backdrop-blur-xl sm:pl-6">
        <Link href="/" className="nome hidden py-2 text-[0.9375rem] sm:block" aria-label={PERFIL.nome}>
          vinicius<span className="text-destaque">.dev</span>
        </Link>
        <nav className="flex text-sm min-[23rem]:text-[0.9375rem]">
          <Link className={elo} href="/#projetos">{t.nav.projetos}</Link>
          <Link className={`${elo} hidden md:block`} href="/#trajetoria">{t.nav.trajetoria}</Link>
          <Link className={elo} href="/#contato">{t.nav.contato}</Link>
          <a className={elo} href={PERFIL.curriculo} download>{t.nav.curriculo}</a>
        </nav>
        <div role="group" aria-label={t.nav.idioma} className="flex rounded-full bg-white/[0.07] p-1 text-sm font-medium">
          {(["pt", "en"] as const).map((l) => (
            <button
              key={l}
              type="button"
              aria-pressed={lang === l}
              onClick={() => setLang(l)}
              className="min-h-9 min-w-9 cursor-pointer rounded-full text-suave transition-colors aria-pressed:bg-[var(--botao)] aria-pressed:text-white sm:min-w-11"
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
      {!ligada && (
        <div className="absolute inset-x-0 top-full mt-2 flex justify-center">
          <p className="flex items-center gap-4 rounded-full border border-destaque/40 bg-fundo py-1.5 pr-1.5 pl-5 text-destaque">
            {t.sistema.aviso}
            <button type="button" onClick={() => mudar(true)} className="botao botao-cheio !min-h-9 !px-4">
              {t.sistema.religar}
            </button>
          </p>
        </div>
      )}
    </header>
  );
}

"use client";

import { useEffect } from "react";
import { ArrowRight, Download, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/icons/brand-icons";
import { SistemaVivo } from "@/components/sistema-vivo";
import { useLanguage } from "@/context/language-context";
import { PERFIL } from "@/data/portfolio";

const TECNOLOGIAS = ["C# / .NET", "ASP.NET Core", "React / Next.js", "TypeScript", "SQL Server"];

export function Abertura() {
  const { t } = useLanguage();
  const a = t.abertura;

  // Os metadados são gerados em português; o título acompanha o idioma escolhido.
  useEffect(() => {
    document.title = a.titulo;
  }, [a]);

  const icones = [
    { nome: "GitHub", href: PERFIL.github, icone: <GitHubIcon />, externo: true },
    { nome: "LinkedIn", href: PERFIL.linkedin, icone: <LinkedInIcon />, externo: true },
    { nome: t.contato.escrever, href: `mailto:${PERFIL.email}`, icone: <Mail aria-hidden="true" /> },
    { nome: a.baixar, href: PERFIL.curriculo, icone: <Download aria-hidden="true" />, download: true },
  ];

  return (
    <section className="abertura relative -mt-[4.25rem] overflow-hidden">
      <div className="mx-auto flex max-w-[76rem] flex-col px-4 pt-28 pb-16 sm:px-6 lg:pb-10">
        <div className="apresentacao pointer-events-none relative z-10 max-w-[39rem] *:pointer-events-auto">
          <p className="disponivel">
            <i aria-hidden="true" />
            {a.disponivel}
          </p>
          <p className="mono mt-6 max-w-fit text-suave">{a.ola}</p>
          <h1 className="mt-2 max-w-fit">
            {PERFIL.nome}
            <span className="cargo block">{a.cargo}</span>
          </h1>
          <p className="mt-5 text-lg font-medium sm:text-xl">{a.chamada}</p>
          <p className="mt-3 max-w-[36rem] leading-relaxed text-suave">{a.descricao}</p>

          <div className="mt-8 flex flex-wrap items-center gap-x-4 gap-y-3">
            <a href="#projetos" className="acao acao-cheia">
              {a.verProjetos}
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contato" className="acao">{a.falar}</a>
            <div className="flex gap-2">
              {icones.map((i) => (
                <a
                  key={i.href}
                  href={i.href}
                  className="acao acao-icone"
                  aria-label={i.nome}
                  title={i.nome}
                  download={i.download}
                  {...(i.externo && { target: "_blank", rel: "noopener noreferrer" })}
                >
                  {i.icone}
                </a>
              ))}
            </div>
          </div>

          <div className="mt-9 border-t border-linha pt-5">
            <p className="mono mb-3 text-xs tracking-wider text-suave uppercase">{a.stack}</p>
            <ul className="flex flex-wrap gap-2">
              {TECNOLOGIAS.map((n) => (
                <li key={n} className="mono rounded-lg border border-linha bg-white/[0.04] px-3 py-1 text-xs">{n}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-6 lg:mt-9">
          <SistemaVivo />
          <p className="relative mt-3 px-3 text-sm text-suave lg:px-7">{a.convite}</p>
        </div>
      </div>
    </section>
  );
}

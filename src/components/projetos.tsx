"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Anel } from "@/components/anel";
import { ImagemViva } from "@/components/imagem-viva";
import { useLanguage } from "@/context/language-context";
import type { Projeto } from "@/data/portfolio";

export function Projetos() {
  const { t } = useLanguage();
  const [destaque, ...resto] = t.lista;
  const comFoto = resto.filter((p) => p.imagens.length);
  const semFoto = resto.filter((p) => !p.imagens.length);

  return (
    <section id="projetos" className="mx-auto max-w-[76rem] px-4 py-20 sm:px-6 lg:py-28">
      <h2 className="text-3xl sm:text-5xl">{t.projetos.titulo}</h2>

      <article className="mt-10 lg:mt-14">
        <Foto projeto={destaque} sizes="(min-width: 1216px) 1170px, 100vw" />
        <div className="mt-7 grid gap-x-12 lg:grid-cols-2">
          <Nome projeto={destaque} grande />
          <Texto projeto={destaque} />
        </div>
      </article>

      <div className="mt-20 grid gap-x-12 gap-y-20 lg:mt-28 lg:grid-cols-[7fr_5fr]">
        {comFoto.map((p, i) => (
          // O segundo desce um pouco, para os dois não lerem como uma tabela.
          <article key={p.slug} className={i === 1 ? "lg:mt-32" : ""}>
            <Foto projeto={p} sizes="(min-width: 1024px) 660px, 100vw" />
            <div className="mt-6">
              <Nome projeto={p} />
              <Texto projeto={p} />
            </div>
          </article>
        ))}
      </div>

      {semFoto.map((p) => (
        <article key={p.slug} className="mt-20 lg:mt-28">
          <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
            <div>
              <Nome projeto={p} grande />
              <Texto projeto={p} />
            </div>
            <ul className="space-y-6">
              {(["tela", "api", "banco"] as const).map((a, i) => (
                <li key={a} className="flex items-center gap-5">
                  <Anel aceso={i} />
                  <span>
                    <span className="block font-semibold">{t.sistema[a]}</span>
                    <span className="text-suave">{p.andares[a]}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      ))}
    </section>
  );
}

function Foto({ projeto, sizes }: { projeto: Projeto; sizes: string }) {
  return (
    <Link href={`/projetos/${projeto.slug}`} tabIndex={-1} aria-hidden="true">
      <ImagemViva imagem={projeto.imagens[0]} alt="" sizes={sizes} />
    </Link>
  );
}

function Nome({ projeto, grande = false }: { projeto: Projeto; grande?: boolean }) {
  return (
    <h3 className={`nome ${grande ? "text-2xl sm:text-4xl" : "text-2xl"}`}>
      <Link href={`/projetos/${projeto.slug}`}>{projeto.nome}</Link>
    </h3>
  );
}

function Texto({ projeto: p }: { projeto: Projeto }) {
  const { t } = useLanguage();
  return (
    <div className="mt-3 max-w-[36rem]">
      <p className="text-lg text-suave">{p.resumo}</p>
      <p className="mt-3">{p.tecnologias.slice(0, 6).join(", ")}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/projetos/${p.slug}`} className="botao" aria-label={`${t.projetos.abrir}: ${p.nome}`}>
          {t.projetos.abrir}
        </Link>
        {(p.site || p.codigo) && (
          <a href={p.site ?? p.codigo} target="_blank" rel="noopener noreferrer" className="botao">
            {p.site ? t.projetos.site : t.projetos.codigo}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Camadas } from "@/components/camadas";
import { Cartao } from "@/components/cartao";
import { ImagemViva } from "@/components/imagem-viva";
import { useLanguage } from "@/context/language-context";

export function ProjetoPorDentro({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const lista = t.lista;
  const indice = lista.findIndex((p) => p.slug === slug);
  const p = lista[indice];
  const proximo = lista[(indice + 1) % lista.length];
  const [capa, ...outras] = p.imagens;

  return (
    <main id="conteudo" className="mx-auto max-w-[76rem] px-4 pt-10 pb-20 sm:px-6">
      <Link href="/#projetos" className="botao">
        <ArrowLeft size={18} aria-hidden="true" />
        {t.projetos.voltar}
      </Link>
      <h1 className="iluminado mt-8 max-w-fit pb-2 text-[clamp(1.9rem,7vw,4.25rem)]">{p.nome}</h1>
      <p className="mt-4 max-w-[46rem] text-xl leading-snug text-suave">{p.resumo}</p>
      <div className="mt-6 flex flex-wrap gap-3 empty:hidden">
        {p.site && (
          <a href={p.site} target="_blank" rel="noopener noreferrer" className="botao botao-cheio">
            {t.projetos.site}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
        {p.codigo && (
          <a href={p.codigo} target="_blank" rel="noopener noreferrer" className="botao botao-cheio">
            {t.projetos.codigo}
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        )}
      </div>
      {p.nota && <p className="mt-5 max-w-[46rem] text-suave">{p.nota}</p>}

      {capa && (
        <div className="mt-10">
          <ImagemViva imagem={capa} preload sizes="(min-width: 1216px) 1170px, 100vw" />
        </div>
      )}
      <div className={capa ? "mt-10" : "mt-12"}>
        <Camadas andares={p.andares} />
      </div>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <section>
          <h2 className="text-xl">{t.projetos.contexto}</h2>
          <p className="mt-3 max-w-[38rem] text-suave">{p.contexto}</p>
          <h2 className="mt-10 text-xl">{t.projetos.feitos}</h2>
          <ul className="mt-3 max-w-[38rem] text-suave list-disc space-y-2 pl-5">
            {p.feitos.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="text-xl">{t.projetos.desafio}</h2>
          <p className="mt-3 text-xl leading-snug font-medium">{p.desafio.titulo}</p>
          <p className="mt-3 max-w-[38rem] text-suave">{p.desafio.texto}</p>
          <h2 className="mt-10 text-xl">{t.projetos.tecnologias}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {p.tecnologias.map((i) => (
              <li key={i} className="etiqueta">{i}</li>
            ))}
          </ul>
        </section>
      </div>

      {outras.length > 0 && (
        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          {outras.map((i) => (
            <figure key={i.src}>
              <ImagemViva imagem={i} sizes="(min-width: 1024px) 580px, 100vw" />
              <figcaption className="mt-3 text-suave">{i.alt}</figcaption>
            </figure>
          ))}
        </div>
      )}

      <Cartao className="mt-16">
        <Link href={`/projetos/${proximo.slug}`} className="flex items-center justify-between gap-6 p-6 sm:p-8">
          <span>
            <span className="block text-suave">{t.projetos.proximo}</span>
            <span className="nome text-2xl sm:text-3xl">{proximo.nome}</span>
          </span>
          <ArrowRight size={28} aria-hidden="true" className="text-destaque" />
        </Link>
      </Cartao>
    </main>
  );
}

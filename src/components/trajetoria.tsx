"use client";

import { Anel } from "@/components/anel";
import { Cartao } from "@/components/cartao";
import { useLanguage } from "@/context/language-context";

export function Trajetoria() {
  const { trajetoria: tr } = useLanguage().t;
  return (
    <section id="trajetoria" className="mx-auto max-w-[76rem] px-4 py-20 sm:px-6 lg:py-28">
      <h2 className="text-3xl sm:text-5xl">{tr.titulo}</h2>
      <ol className="mt-10 space-y-12">
        {tr.itens.map((i) => (
          <li key={i.onde} className="grid gap-x-12 gap-y-1 lg:grid-cols-[15rem_1fr]">
            <p className="pt-1 text-lg text-suave tabular-nums">{i.quando}</p>
            <div>
              <h3 className="nome text-2xl">{i.onde}</h3>
              <p className="mt-1 text-lg text-destaque">{i.o}</p>
              {i.texto && <p className="mt-2 max-w-[38rem] text-lg text-suave">{i.texto}</p>}
            </div>
          </li>
        ))}
      </ol>

      <Cartao className="mt-20 px-5 py-10 sm:px-10 lg:mt-28 lg:px-14 lg:py-14">
        <h2 className="text-2xl sm:text-4xl">{tr.competencias}</h2>
        <dl className="mt-10 space-y-10">
          {tr.grupos.map((g, i) => (
            <div key={g.nome} className="grid gap-x-12 gap-y-4 lg:grid-cols-[17rem_1fr] lg:items-center">
              <dt className="flex items-center gap-5 text-lg font-semibold">
                <Anel aceso={i} />
                {g.nome}
              </dt>
              <dd className="flex flex-wrap gap-2">
                {g.itens.split(", ").map((item) => (
                  <span key={item} className="etiqueta">{item}</span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Cartao>
    </section>
  );
}

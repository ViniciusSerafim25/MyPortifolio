"use client";

import { useLanguage } from "@/context/language-context";

export function Sobre() {
  const { sobre } = useLanguage().t;
  return (
    <section id="sobre" className="mx-auto max-w-[76rem] px-4 pt-20 sm:px-6 lg:pt-28">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[15rem_1fr]">
        <h2 className="text-3xl sm:text-5xl">{sobre.titulo}</h2>
        <div className="max-w-[44rem] space-y-5 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
          {sobre.texto.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

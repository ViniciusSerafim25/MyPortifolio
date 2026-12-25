"use client";

import { Anel } from "@/components/anel";
import { useLanguage } from "@/context/language-context";
import type { Andares } from "@/data/portfolio";

const ORDEM = ["tela", "api", "banco"] as const;

/** Tela, API e banco de um projeto, cada um com o seu anel da abertura. */
export function Camadas({ andares }: { andares: Andares }) {
  const { t } = useLanguage();
  return (
    <div className="grid gap-8 lg:grid-cols-3 lg:gap-12">
      {ORDEM.map((a, i) => (
        <div key={a}>
          <h2 className="flex items-center gap-4 text-lg">
            <Anel aceso={i} />
            {t.sistema[a]}
          </h2>
          <p className="mt-3 max-w-[26rem] text-suave">{andares[a]}</p>
        </div>
      ))}
    </div>
  );
}

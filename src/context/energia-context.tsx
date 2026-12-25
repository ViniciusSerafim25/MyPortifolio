"use client";

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";

type Energia = { ligada: boolean; mudar: (ligada: boolean) => void };

const Contexto = createContext<Energia | null>(null);

/** A chave do banco na abertura apaga a luz do site inteiro (as cores trocam por data-energia, em globals.css). */
export function EnergiaProvider({ children }: { children: ReactNode }) {
  const [ligada, mudar] = useState(true);

  useEffect(() => {
    document.documentElement.dataset.energia = ligada ? "ligada" : "desligada";
  }, [ligada]);

  const valor = useMemo(() => ({ ligada, mudar }), [ligada]);
  return <Contexto.Provider value={valor}>{children}</Contexto.Provider>;
}

export function useEnergia() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useEnergia precisa estar dentro de EnergiaProvider");
  return valor;
}

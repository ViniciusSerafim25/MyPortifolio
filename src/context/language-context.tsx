"use client";

import { createContext, useCallback, useContext, useEffect, useSyncExternalStore, type ReactNode } from "react";
import { conteudo, type Conteudo, type Language } from "@/data/portfolio";

type Idioma = { lang: Language; setLang: (lang: Language) => void; t: Conteudo };

const CHAVE = "vinicius-portfolio-lang";
const EVENTO = "vinicius-portfolio-lang-change";

function assinar(aviso: () => void) {
  window.addEventListener("storage", aviso);
  window.addEventListener(EVENTO, aviso);
  return () => {
    window.removeEventListener("storage", aviso);
    window.removeEventListener(EVENTO, aviso);
  };
}

function lerIdioma(): Language {
  try {
    return window.localStorage.getItem(CHAVE) === "en" ? "en" : "pt";
  } catch {
    return "pt"; // navegador com armazenamento bloqueado
  }
}

const Contexto = createContext<Idioma | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore<Language>(assinar, lerIdioma, () => "pt");

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const setLang = useCallback((novo: Language) => {
    try {
      window.localStorage.setItem(CHAVE, novo);
    } catch {
      // Sem armazenamento, o idioma continua em português.
    }
    window.dispatchEvent(new Event(EVENTO));
  }, []);

  return <Contexto.Provider value={{ lang, setLang, t: conteudo[lang] }}>{children}</Contexto.Provider>;
}

export function useLanguage() {
  const valor = useContext(Contexto);
  if (!valor) throw new Error("useLanguage precisa estar dentro de LanguageProvider");
  return valor;
}

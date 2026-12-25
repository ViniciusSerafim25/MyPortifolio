"use client";

import Link from "next/link";
import { useLanguage } from "@/context/language-context";

export default function NaoAchou() {
  const { t } = useLanguage();
  return (
    <main id="conteudo" className="mx-auto max-w-[76rem] px-4 py-24 sm:px-8">
      <h1 className="text-4xl">{t.naoAchou}</h1>
      <Link href="/#projetos" className="botao botao-cheio mt-8">
        {t.abertura.verProjetos}
      </Link>
    </main>
  );
}

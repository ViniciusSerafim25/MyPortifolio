import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjetoPorDentro } from "@/components/projeto-por-dentro";
import { conteudo } from "@/data/portfolio";

export function generateStaticParams() {
  return conteudo.pt.lista.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projetos/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const projeto = conteudo.pt.lista.find((p) => p.slug === slug);
  return projeto ? { title: projeto.nome, description: projeto.resumo } : {};
}

export default async function PaginaProjeto({ params }: PageProps<"/projetos/[slug]">) {
  const { slug } = await params;
  if (!conteudo.pt.lista.some((p) => p.slug === slug)) notFound();
  return <ProjetoPorDentro slug={slug} />;
}

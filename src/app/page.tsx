import { Abertura } from "@/components/abertura";
import { Contato } from "@/components/contato";
import { Projetos } from "@/components/projetos";
import { Sobre } from "@/components/sobre";
import { Trajetoria } from "@/components/trajetoria";

export default function Home() {
  return (
    <main id="conteudo">
      <Abertura />
      <Projetos />
      <Sobre />
      <Trajetoria />
      <Contato />
    </main>
  );
}

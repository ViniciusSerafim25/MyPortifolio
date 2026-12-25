"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Nucleo } from "@/components/nucleo";
import { useEnergia } from "@/context/energia-context";
import { useLanguage } from "@/context/language-context";

const HORARIOS = ["09:00", "10:30", "14:00", "16:30"];

/** Fica fora do componente para o pedido na fila sobreviver a uma visita à página de um projeto. */
const memoria = { fila: [] as string[], gravados: [] as string[] };

type Aviso = { tipo: "confirmado" | "ocupado" | "guardado" | "entregue"; hora: string };
/** O que a API está fazendo agora. "tentando" conta de 1 a 3. */
type Api = { passo: number } | { tentando: number } | { fila: true } | null;

/**
 * Um sistema em três níveis. O pedido vai da tela à API e ao banco e volta com a resposta.
 * Sem o banco, a API tenta três vezes e guarda o pedido, que é gravado quando a energia volta.
 */
export function SistemaVivo() {
  const { t } = useLanguage();
  const s = t.sistema;
  const { ligada, mudar } = useEnergia();

  const [nivel, setNivel] = useState(() => (memoria.fila.length ? 1 : 0));
  const [ocupado, setOcupado] = useState(false);
  const [api, setApi] = useState<Api>(() => (memoria.fila.length ? { fila: true } : null));
  const [reservados, setReservados] = useState<string[]>(() => memoria.gravados);
  const [pedida, setPedida] = useState<string | null>(null);
  const [aviso, setAviso] = useState<Aviso | null>(() =>
    memoria.fila.length ? { tipo: "guardado", hora: memoria.fila[memoria.fila.length - 1] } : null,
  );

  const energia = useRef(ligada);
  const rodando = useRef(false);
  const vivo = useRef(true);

  useEffect(() => {
    vivo.current = true;
    return () => {
      vivo.current = false;
    };
  }, []);

  const esperar = useCallback(async (ms: number) => {
    await new Promise((ok) => setTimeout(ok, ms));
    return vivo.current;
  }, []);

  /** Já no nível da API: desce ao banco, grava (ou recusa) e sobe com a resposta. */
  const irAoBanco = useCallback(
    async (hora: string, vindoDaFila: boolean) => {
      setNivel(2);
      if (!(await esperar(750))) return;
      if (!energia.current) return "caiu" as const;
      if (!(await esperar(600))) return;
      if (!energia.current) return "caiu" as const;
      const livre = !memoria.gravados.includes(hora);
      if (livre) {
        memoria.gravados = [...memoria.gravados, hora];
        setReservados(memoria.gravados);
      }
      if (!(await esperar(450))) return;
      setNivel(1);
      setApi({ passo: 3 });
      if (!(await esperar(1000))) return;
      setNivel(0);
      if (!(await esperar(700))) return;
      setAviso({ tipo: livre ? (vindoDaFila ? "entregue" : "confirmado") : "ocupado", hora });
      setApi(null);
      return "ok" as const;
    },
    [esperar],
  );

  /** Leva o pedido ao banco. Sem banco, tenta três vezes e guarda na fila; se ele voltar antes, segue viagem. */
  const entregar = useCallback(
    async (hora: string, vindoDaFila: boolean) => {
      while (vivo.current) {
        if (energia.current && (await irAoBanco(hora, vindoDaFila)) !== "caiu") return;
        setNivel(1);
        for (let n = 1; n <= 3 && !energia.current; n++) {
          setApi({ tentando: n });
          if (!(await esperar(650))) return;
        }
        if (energia.current) {
          setApi({ passo: 2 });
          continue;
        }
        memoria.fila.push(hora);
        setApi({ fila: true });
        setAviso({ tipo: "guardado", hora });
        return;
      }
    },
    [esperar, irAoBanco],
  );

  const esvaziarFila = useCallback(async () => {
    while (memoria.fila.length && energia.current && vivo.current) {
      const hora = memoria.fila.shift()!;
      setAviso(null);
      setPedida(hora);
      setApi({ passo: 2 });
      await entregar(hora, true);
    }
  }, [entregar]);

  const pedir = async (hora: string) => {
    if (rodando.current) return;
    rodando.current = true;
    setOcupado(true);
    setAviso(null);
    setPedida(hora);
    setNivel(1);
    if (await esperar(750)) {
      setApi({ passo: 1 });
      if (await esperar(400)) {
        setApi({ passo: 2 });
        if (await esperar(400)) {
          await entregar(hora, false);
          await esvaziarFila();
        }
      }
    }
    rodando.current = false;
    if (vivo.current) setOcupado(false);
  };

  // Vale também para o botão "Religar" do topo do site.
  useEffect(() => {
    energia.current = ligada;
    if (!ligada) return;
    const espera = setTimeout(async () => {
      // Com um pedido em andamento, é ele que esvazia a fila ao terminar.
      if (rodando.current || !memoria.fila.length) return;
      rodando.current = true;
      setOcupado(true);
      await esvaziarFila();
      rodando.current = false;
      if (vivo.current) setOcupado(false);
    }, 700);
    return () => clearTimeout(espera);
  }, [ligada, esvaziarFila]);

  const naFila = api !== null && "fila" in api;
  let fala = s.escolha;
  if (api && "tentando" in api) fala = s.tentativa(api.tentando);
  else if (aviso) fala = s[aviso.tipo](aviso.hora);
  else if (api && "passo" in api) fala = nivel === 2 ? s.gravando : s.passos[api.passo - 1];
  else if (ocupado) fala = s.enviando;

  return (
    <div role="group" aria-label={s.rotulo}>
      <Nucleo
        nivel={nivel}
        comPedido={ocupado || naFila}
        ligada={ligada}
        reservados={reservados.length}
        nomes={[s.tela, s.api, s.banco]}
      />
      <div className="painel">
        <p role="status" className={`flex min-h-12 items-center px-2 leading-snug lg:px-0 ${aviso?.tipo === "guardado" ? "text-destaque" : ""}`}>
          {fala}
        </p>
        <div className="grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-4 lg:gap-2">
          {HORARIOS.map((h) => (
            <button
              key={h}
              type="button"
              className="hora"
              aria-disabled={ocupado}
              data-pedido={ocupado && pedida === h}
              data-reservado={reservados.includes(h)}
              onClick={() => pedir(h)}
            >
              {h}
              {reservados.includes(h) && <span className="sr-only"> ({s.reservado})</span>}
            </button>
          ))}
        </div>
        <button type="button" role="switch" aria-checked={ligada} className="chave px-2 lg:px-0" onClick={() => mudar(!ligada)}>
          <span>
            {s.chave} <span className="text-suave" aria-hidden="true">{ligada ? s.ligado : s.desligado}</span>
          </span>
          <i aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

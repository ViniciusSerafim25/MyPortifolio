"use client";

import { useEffect, useRef } from "react";

type Props = {
  /** Onde o pedido está: 0 tela, 1 API, 2 banco. */
  nivel: number;
  /** Há um pedido viajando ou esperando na fila. */
  comPedido: boolean;
  ligada: boolean;
  reservados: number;
  nomes: [string, string, string];
};

// Raio de cada anel (o banco é o centro) e o ângulo em que o nome dele fica.
const RAIOS = [0.93, 0.6, 0];
const ANGULOS = [2.5, 0.35, 0];
const ROXO = ["#8b5cf6", "#c084fc", "#f0abfc"];
const VERMELHO = ["#9f1239", "#e11d48", "#fb7185"];

type Ponto = { anel: number; r: number; ang: number; alt: number; vel: number; tam: number; luz: number };

function criarPontos(quantos: number): Ponto[] {
  // Sorteio com semente: o desenho sai igual em toda visita.
  let semente = 7;
  const sorte = () => (semente = (semente * 16807) % 2147483647) / 2147483647;
  return Array.from({ length: quantos }, (_, i) => {
    const anel = i % 20 < 11 ? 0 : i % 20 < 17 ? 1 : 2;
    const luz = 0.35 + sorte() * 0.65;
    const tam = 0.7 + sorte() ** 3 * 1.9;
    const ang = sorte() * Math.PI * 2;
    if (anel === 2) {
      const altura = sorte() * 2 - 1;
      const raio = 0.19 * Math.cbrt(sorte());
      return { anel, r: raio * Math.sqrt(1 - altura * altura), ang, alt: raio * altura, vel: 0.5, tam, luz };
    }
    const espalha = (sorte() + sorte() + sorte() - 1.5) * (anel === 0 ? 0.17 : 0.13);
    return { anel, r: RAIOS[anel] + espalha, ang, alt: (sorte() - 0.5) * 0.05, vel: anel === 0 ? 0.07 : 0.14, tam, luz };
  });
}

/** Dois anéis e um centro de partículas. Reage ao ponteiro, ao caminho do pedido e à energia do banco. */
export function Nucleo(props: Props) {
  const caixa = useRef<HTMLDivElement>(null);
  const tela = useRef<HTMLCanvasElement>(null);
  const nomes = useRef<(HTMLSpanElement | null)[]>([]);
  const estado = useRef(props);

  useEffect(() => {
    estado.current = props;
  });

  useEffect(() => {
    const el = caixa.current!;
    const canvas = tela.current!;
    const g = canvas.getContext("2d");
    if (!g) return;
    const parado = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const pontos = criarPontos(matchMedia("(max-width: 40rem)").matches ? 1700 : 3400);
    const rastro: { x: number; y: number }[] = [];
    const mouse = { x: -999, y: -999, dx: 0, dy: 0 };
    let largura = 0;
    let altura = 0;
    let quadro = 0;
    let visivel = false;
    let antes = 0;
    let tempo = 0;
    let energia = estado.current.ligada ? 1 : 0;
    let giroX = 0;
    let giroY = 0;
    let pulso = 0;
    let nivelAntes = 0;
    const pedido = { r: RAIOS[0], ang: ANGULOS[0] };

    const medir = () => {
      const escala = Math.min(devicePixelRatio || 1, 2);
      largura = el.clientWidth;
      altura = el.clientHeight;
      canvas.width = largura * escala;
      canvas.height = altura * escala;
      g.setTransform(escala, 0, 0, escala, 0, 0);
    };

    /** Do disco inclinado para a tela. */
    const projetar = (r: number, ang: number, alt: number) => {
      const x = r * Math.cos(ang + giroX * 0.5);
      const z = r * Math.sin(ang + giroX * 0.5);
      const inclina = 1.02 + giroY * 0.28;
      const y = z * Math.cos(inclina) - alt * Math.sin(inclina);
      const perto = 1 + z * 0.13;
      const vira = -0.3 + giroX * 0.12;
      const raio = largura * 0.46;
      return {
        x: largura / 2 + (x * Math.cos(vira) - y * Math.sin(vira)) * raio * perto,
        y: altura / 2 + (x * Math.sin(vira) + y * Math.cos(vira)) * raio * perto,
        perto,
      };
    };

    const desenhar = (agora: number) => {
      const passo = Math.min((agora - antes) / 1000, 0.05);
      antes = agora;
      const e = estado.current;
      const suave = (v: number) => (parado ? 1 : 1 - Math.exp(-passo * v));
      if (!parado) tempo += passo;
      energia += ((e.ligada ? 1 : 0) - energia) * suave(e.ligada ? 3.5 : 5);
      giroX += (mouse.dx - giroX) * suave(4);
      giroY += (mouse.dy - giroY) * suave(4);
      if (e.nivel !== nivelAntes) {
        nivelAntes = e.nivel;
        pulso = 1;
      }
      pulso *= parado ? 0 : Math.exp(-passo * 2.2);

      g.clearRect(0, 0, largura, altura);
      g.globalCompositeOperation = "lighter";
      const cores = energia > 0.5 ? ROXO : VERMELHO;

      // Brilho do centro: forte com o banco ligado, quase nada sem ele.
      const meio = projetar(0, 0, 0);
      const forca = energia * (0.5 + (e.nivel === 2 ? 0.35 : 0) + pulso * 0.15) + 0.06;
      const halo = g.createRadialGradient(meio.x, meio.y, 0, meio.x, meio.y, largura * 0.3);
      halo.addColorStop(0, energia > 0.5 ? `rgb(192 100 255 / ${forca})` : `rgb(225 29 60 / ${forca + 0.12})`);
      halo.addColorStop(1, "rgb(0 0 0 / 0)");
      g.globalAlpha = 1;
      g.fillStyle = halo;
      g.fillRect(0, 0, largura, altura);

      for (const p of pontos) {
        // Sem energia, o centro se solta e se espalha pelos anéis.
        const solto = p.anel === 2 ? 1 + (1 - energia) * 3.6 * p.luz : 1 + (1 - energia) * 0.05 * p.luz;
        const q = projetar(p.r * solto, p.ang + tempo * p.vel * (0.35 + energia * 0.65), p.alt * solto);
        const dx = q.x - mouse.x;
        const dy = q.y - mouse.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < 95) {
          const empurra = (1 - d / 95) * 30;
          q.x += (dx / d) * empurra;
          q.y += (dy / d) * empurra;
        }
        const ativo = e.comPedido && e.nivel === p.anel;
        const aceso = p.luz * (ativo ? 1 : p.anel === 2 ? 0.8 : 0.78) * q.perto;
        // No escuro, só o que está perto do ponteiro aparece bem.
        const lanterna = Math.max(0, 1 - d / 170);
        const apagado = p.luz * (0.22 + lanterna);
        g.globalAlpha = Math.min(1, aceso * energia + apagado * (1 - energia));
        g.fillStyle = cores[p.anel];
        const tam = p.tam * q.perto * (ativo ? 1.35 : 1);
        if (tam < 1.3) g.fillRect(q.x, q.y, tam, tam);
        else {
          g.beginPath();
          g.arc(q.x, q.y, tam * 0.6, 0, 7);
          g.fill();
        }
      }

      // Cada horário gravado vira um ponto em órbita do banco.
      for (let i = 0; i < e.reservados; i++) {
        const q = projetar(0.31, i * 1.57 + tempo * 0.6, 0);
        g.globalAlpha = 0.25 + energia * 0.75;
        g.fillStyle = "#fff";
        g.beginPath();
        g.arc(q.x, q.y, 3, 0, 7);
        g.fill();
      }

      if (e.comPedido) {
        pedido.r += (RAIOS[e.nivel] - pedido.r) * suave(4.5);
        pedido.ang += parado ? 0 : passo * (e.nivel === 1 ? 2.4 : 4);
        const q = projetar(pedido.r, pedido.ang, 0);
        rastro.unshift({ x: q.x, y: q.y });
        rastro.length = Math.min(rastro.length, parado ? 1 : 34);
        rastro.forEach((c, i) => {
          const resto = 1 - i / 34;
          g.globalAlpha = i ? resto * 0.45 : 1;
          g.fillStyle = i ? cores[2] : "#fff";
          g.beginPath();
          g.arc(c.x, c.y, i ? 5.5 * resto : 5.5, 0, 7);
          g.fill();
        });
      } else if (rastro.length) {
        rastro.length = 0;
        pedido.r = RAIOS[0];
        pedido.ang = ANGULOS[0];
      }

      nomes.current.forEach((nome, i) => {
        if (!nome) return;
        const q = projetar(i === 2 ? 0 : RAIOS[i] + 0.02, ANGULOS[i], 0);
        const x = Math.max(0, Math.min(largura - nome.offsetWidth, q.x - nome.offsetWidth / 2));
        const y = i === 2 ? q.y + largura * 0.115 : q.y - nome.offsetHeight / 2;
        nome.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      });
      if (visivel) quadro = requestAnimationFrame(desenhar);
    };

    const mirar = (ev: PointerEvent) => {
      const area = canvas.getBoundingClientRect();
      mouse.x = ev.clientX - area.left;
      mouse.y = ev.clientY - area.top;
      if (parado) return;
      mouse.dx = Math.max(-1, Math.min(1, (mouse.x / area.width - 0.5) * 1.4));
      mouse.dy = Math.max(-1, Math.min(1, (mouse.y / area.height - 0.5) * 1.4));
    };
    const sair = () => {
      mouse.x = mouse.y = -999;
      mouse.dx = mouse.dy = 0;
    };

    const tamanho = new ResizeObserver(medir);
    tamanho.observe(el);
    // Fora da tela, não gasta processador.
    const vista = new IntersectionObserver(([entrada]) => {
      const estava = visivel;
      visivel = entrada.isIntersecting;
      if (visivel && !estava) {
        antes = performance.now();
        quadro = requestAnimationFrame(desenhar);
      }
    });
    vista.observe(el);
    window.addEventListener("pointermove", mirar, { passive: true });
    window.addEventListener("pointerdown", mirar, { passive: true });
    document.documentElement.addEventListener("pointerleave", sair);
    return () => {
      visivel = false;
      cancelAnimationFrame(quadro);
      tamanho.disconnect();
      vista.disconnect();
      window.removeEventListener("pointermove", mirar);
      window.removeEventListener("pointerdown", mirar);
      document.documentElement.removeEventListener("pointerleave", sair);
    };
  }, []);

  return (
    <div ref={caixa} className="nucleo" aria-hidden="true">
      <canvas ref={tela} />
      {props.nomes.map((nome, i) => (
        <span
          key={i}
          ref={(el) => {
            nomes.current[i] = el;
          }}
          data-ativo={props.comPedido && props.nivel === i}
        >
          {nome}
        </span>
      ))}
    </div>
  );
}

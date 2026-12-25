"use client";

import Image from "next/image";
import type { PointerEvent } from "react";
import type { Imagem } from "@/data/portfolio";

/** Print de projeto que inclina na direção do ponteiro. */
export function ImagemViva({ imagem, alt, sizes, preload }: { imagem: Imagem; alt?: string; sizes: string; preload?: boolean }) {
  const inclinar = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const area = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - area.left) / area.width - 0.5;
    const y = (e.clientY - area.top) / area.height - 0.5;
    e.currentTarget.style.setProperty("--ry", `${(x * 9).toFixed(2)}deg`);
    e.currentTarget.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
  };
  const soltar = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.removeProperty("--rx");
    e.currentTarget.style.removeProperty("--ry");
  };
  return (
    <div className="viva" onPointerMove={inclinar} onPointerLeave={soltar}>
      <Image src={imagem.src} width={imagem.largura} height={imagem.altura} alt={alt ?? imagem.alt} sizes={sizes} preload={preload} />
    </div>
  );
}

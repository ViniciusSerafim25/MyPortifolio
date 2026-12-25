"use client";

import type { PointerEvent, ReactNode } from "react";

/** Cartão com uma luz que acompanha o ponteiro. */
export function Cartao({ children, className = "" }: { children: ReactNode; className?: string }) {
  const iluminar = (e: PointerEvent<HTMLDivElement>) => {
    const area = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - area.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - area.top}px`);
  };
  return (
    <div className={`cartao ${className}`} onPointerMove={iluminar}>
      {children}
    </div>
  );
}

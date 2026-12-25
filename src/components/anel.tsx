/** Os três anéis da abertura, com um aceso: 0 tela, 1 API, 2 banco, 3 todos. */
export function Anel({ aceso }: { aceso: number }) {
  const ligado = (i: number) => aceso === i || aceso === 3;
  return (
    <svg viewBox="0 0 52 34" className="anel" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
      <g transform="rotate(-14 26 17)">
        <ellipse cx="26" cy="17" rx="24" ry="11.5" data-aceso={ligado(0)} stroke="currentColor" />
        <ellipse cx="26" cy="17" rx="14.5" ry="6.8" data-aceso={ligado(1)} stroke="currentColor" />
        <circle cx="26" cy="17" r="3.2" data-aceso={ligado(2)} fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

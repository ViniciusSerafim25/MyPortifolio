# Portfólio de Vinicius Serafim

Site em https://vinicius-portfolio-umber.vercel.app, em português e inglês.

A abertura é um núcleo de partículas que reage ao ponteiro: o anel de fora é a tela, o do meio é a API e o centro é o banco. O visitante faz um pedido, acompanha o caminho e pode desligar o banco: o site passa de roxo para vermelho, a API guarda o pedido e ele é gravado quando o banco volta. É uma simulação no navegador, sem servidor.

## Rodar

```bash
npm install
npm run dev
```

## Onde mudar

| O quê | Onde |
|---|---|
| Textos, projetos e links (PT e EN) | `src/data/portfolio.ts` |
| Cores com o banco ligado e desligado | começo de `src/app/globals.css` e de `src/components/nucleo.tsx` |
| Simulação | `src/components/sistema-vivo.tsx` (regras) e `src/components/nucleo.tsx` (desenho) |
| Prints dos projetos (só com dados de exemplo) | `public/projetos/` |
| Currículo | `curriculo/curriculo.html`; abra no Chrome, imprima em PDF e salve em `public/curriculo-vinicius-serafim.pdf` |

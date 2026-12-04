# Saldo – nettside (PC)

Desktop-versjon av Saldo. Egen Vite + React + TypeScript + Tailwind-app, helt adskilt fra Expo-appen i roten.

## Kjør lokalt

```bash
cd website
npm install
npm run dev
```

Åpne http://localhost:5173

## Innhold

- `src/components/saldo/` – Saldo-delene (meny, oversikt, pengekart, sparemål, ukeplan, saldograf, pengelogg). Alle stiler ligger i komponentene.
- `src/components/rareui/` – komponenter fra [RareUI](https://rareui.in) (nå [ShitUI](https://shitui.in)) av Swapnil Kalambe: `AnimatedTabs`, `LiquidTooltip`, `LiquidButton`. Lisens: MIT + Commons Clause + Attribution, som krever at vi nevner RareUI/ShitUI.
- `src/data.ts` – eksempeltall. Byttes ut med ekte data senere.

# Strona ITECH Usługi elektrotechniczne

Jedna przewijana strona-wizytówka. Specyfikacja i pamięć projektu: [SPEC.md](SPEC.md).

## Stack

Astro 5 + Tailwind 4, build statyczny, hosting Cloudflare Pages. Node 22 (`.nvmrc`).

## Komendy

| Komenda           | Działanie                                               |
| ----------------- | ------------------------------------------------------- |
| `npm install`     | Instalacja zależności                                   |
| `npm run dev`     | Serwer deweloperski na `localhost:4321`                 |
| `npm run build`   | Build produkcyjny do `dist/`                            |
| `npm run preview` | Podgląd builda                                          |
| `npm run images`  | Generuje `public/og-image.png` i `apple-touch-icon.png` |

## Treści

Jedno źródło prawdy dla treści: `src/data/site.ts`. Zmiana telefonu, usług czy miejscowości
to zmiana tylko w tym pliku. Przed startem na docelowej domenie patrz SPEC, sekcja 13.

// Twarde spacje (U+00A0) przeciw złym łamaniom wiersza (SPEC 4.3, Etap 6).
// Dane źródłowe w site.ts zostają czyste: komponenty przepuszczają przez
// typo() wyłącznie teksty widoczne na stronie. Atrybuty (href, alt,
// aria-label), meta description i JSON-LD NIE przechodzą przez tę funkcję.

const NBSP = ' ';

// Frazy nierozdzielne: każda spacja w dopasowaniu staje się twarda.
// Kolejność ma znaczenie o tyle, że frazy szersze stoją przed węższymi.
const FRAZY: RegExp[] = [
  /mgr inż\. Ireneusz Bykowski/g,
  /Ireneusz Bykowski/g,
  // Pełna nazwa firmy może się złamać tylko między "elektrotechniczne"
  // a "Ireneusz" (SPEC 4.3), więc fraza celowo nie obejmuje nazwiska.
  /ITECH Usługi elektrotechniczne/g,
  /Usługi elektrotechniczne/g,
  /ul\. Dzieci Polskich 1 m\. 45/g,
  /\d{2}-\d{3} Tomasz/g,
  /Tomasz[oó]w\w* Mazowieck\w+/g,
  /Piotrk[oó]w\w* Trybunalsk\w+/g,
  /Raw\w+ Mazowieck\w+/g,
  /SEP G1/g,
  /504 408 171/g,
  /NIP [\d-]+\d/g,
  /REGON \d+/g,
  /\d[\d/]* (?:kV|V|km)(?!\w)/g,
];

// Skróty, po których spacja jest zawsze twarda.
const SKROTY = /\b(?:mgr|nr|(?:inż|ul|m|tel|np|ok|godz|tzw)\.) /gi;

// Jednoliterowe wyrazy (małe i wielkie) nie zostają na końcu wiersza.
const JEDNOLITEROWE = /(?<=^|[\s(„>])([aiouwz]) /gi;

export function typo(tekst: string): string {
  let t = tekst;
  for (const wzor of FRAZY) t = t.replace(wzor, (m) => m.replaceAll(' ', NBSP));
  t = t.replace(SKROTY, (m) => m.slice(0, -1) + NBSP);
  t = t.replace(JEDNOLITEROWE, '$1' + NBSP);
  return t;
}

// Wariant dla ciasnych kontenerów (SPEC 4.3): gdy pełne "mgr inż. Ireneusz
// Bykowski" się nie mieści, wolno złamać wyłącznie przed nazwiskiem.
export function typoWaski(tekst: string): string {
  return typo(tekst).replaceAll(`Ireneusz${NBSP}Bykowski`, 'Ireneusz Bykowski');
}

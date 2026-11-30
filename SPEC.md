# SPEC: strona ITECH Usługi elektrotechniczne

> Pamięć projektu. Decyzje trwałe zapisujemy tutaj, nie w promptach.
> Nowe decyzje dopisujemy na końcu, w sekcji 14, z datą. Wcześniejszych sekcji nie przepisujemy po cichu.
> Repozytorium jest publiczne: do repo nie trafia prywatny e-mail klienta, warunki umowy ani żadne hasła.

## 1. Klient i cel

- Klient: ITECH Usługi Elektrotechniczne Ireneusz Bykowski, Tomaszów Mazowiecki. Jednoosobowa firma: elektrotechnika i automatyka. Właściciel: mgr inż. Ireneusz Bykowski.
- Zakres strony: jedna przewijana strona-wizytówka (one page): o firmie, zakres usług, obszar działania, kontakt (telefon, formularz). Wersja na telefon i komputer, SSL, ustawienia pod Google.
- Cel strony: telefon albo zapytanie od klienta z Tomaszowa Mazowieckiego i okolic.
- Odbiorca: właściciel domu lub mieszkania, firma, zakład produkcyjny. Najczęściej na telefonie, często w pośpiechu (awaria, odbiór budynku, przegląd).
- Życzenie klienta co do wyglądu: układ jak strona Connectivy (ciemne tło, jeden kolor przebicia), ale ciemnogranatowe tło, czerwone przebicia i niebieskie akcenty.
- Materiały od klienta: zdjęcie logo na koszulce (czerwone "ITECH", biały dopisek "Usługi elektrotechniczne", granatowo-niebieskie tło) oraz pieczątki. Klient sam pisze, że stare logo jest słabo czytelne, więc odrysowujemy je na czysto (sekcja 4.4).

## 2. Dane firmy (z pieczątki)

| Pole | Wartość |
|---|---|
| Nazwa na stronie | ITECH Usługi elektrotechniczne |
| Pełna nazwa | ITECH Usługi Elektrotechniczne Ireneusz Bykowski |
| Właściciel | mgr inż. Ireneusz Bykowski |
| Telefon | 504 408 171 (link: `tel:+48504408171`) |
| Adres | ul. Dzieci Polskich 1 m. 45, 97-200 Tomaszów Mazowiecki |
| NIP | 773-170-82-66 |
| REGON | 101442317 |
| E-mail publiczny | brak (pole `email` puste, dopóki klient nie wskaże adresu do pokazania) |

## 3. Stack i zasady techniczne

- Astro 5 (`astro@^5.18`), Tailwind 4 przez `@tailwindcss/vite`, waniliowy JS. Build statyczny. Hosting: Cloudflare Pages z GitHuba.
- Zależności: `astro`, `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`, `@fontsource-variable/archivo`. Nic więcej bez wpisu w sekcji 14.
- `astro.config.mjs`: `site` (domena, sekcja 13), `trailingSlash: 'always'`, `build.inlineStylesheets: 'always'`, integracja sitemap, wtyczka Tailwind w `vite.plugins`.
- Plik `.nvmrc` z wartością `22` (Cloudflare Pages).
- Font hostowany lokalnie z paczki fontsource (żadnych zapytań do Google Fonts). Import `@fontsource-variable/archivo/wdth.css` (oś szerokości i grubości). Preload dwóch plików: `archivo-latin-wdth-normal.woff2` i `archivo-latin-ext-wdth-normal.woff2` (import z `?url`).
- Zero zewnętrznych skryptów, zero analityki, zero cookies na tym etapie. Dzięki temu nie ma banera cookies.
- JS tylko inline (`<script is:inline>`), łącznie kilkadziesiąt linii: menu mobilne, pasek "Zadzwoń", formularz, jeden IntersectionObserver dla schematu usług. Strona ma działać i być czytelna bez JS.
- Animacje: wyłącznie `transform` i `opacity`. Nigdy `height`, `top`, `left`. Szacunek dla `prefers-reduced-motion`.
- Dostępność: link "Przejdź do treści", widoczny fokus, kontrast AA, FAQ na `<details>`, każde pole formularza z `<label>`, cele dotykowe min. 44 px.
- Pułapki z poprzednich projektów: Tailwind v4 to `bg-linear-to-br` (nie `bg-gradient-to-br`), proporcje `aspect-[3/4]`, nie używać klasy `.overline`, ścieżki mają końcowy ukośnik (`/polityka-prywatnosci/`), polskie cudzysłowy w stringach JS potrafią wywalić build (w danych używamy zwykłych apostrofów jako ograniczników i unikamy cudzysłowów w treści), folder `images` małą literą.
- Cel Lighthouse (mobile): Performance 95+, Accessibility 95+, SEO 100 (po włączeniu indeksowania).

## 4. Design

### 4.1 Idea: dokumentacja inżyniera

Strona pożycza formę z papierów, którymi elektrotechnik posługuje się na co dzień:

1. Hero to arkusz rysunku technicznego: ramka, siatka i tabelka rysunkowa w prawym dolnym rogu.
2. Usługi to schemat jednokreskowy: czerwony przewód biegnie w dół strony, a każda usługa jest symbolem na tym przewodzie. Kolejność usług to droga prądu, od zasilania do pomiarów.
3. O firmie to kartka protokołu z odbitą pieczątką klienta.

Mocne miejsce jest jedno: schemat usług. Reszta strony jest spokojna i zdyscyplinowana.

### 4.2 Kolory

```css
@theme {
  --font-sans: "Archivo Variable", ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
  --font-stamp: Georgia, "Times New Roman", Times, serif;

  --color-navy-950: #060d24; /* kontakt, stopka */
  --color-navy-900: #091330; /* tło strony */
  --color-navy-850: #0c1838; /* co druga sekcja */
  --color-navy-800: #111f47; /* pola formularza */
  --color-navy-700: #1c2e62;

  --color-faza: #e0222f;     /* czerwień logo: przewód, przycisk "Zadzwoń", cyfry kroków */
  --color-faza-hot: #f0434d; /* hover przycisku */
  --color-wire: #5b93ff;     /* niebieski akcent: fokus, linie, punkty */
  --color-wire-soft: #a9c4ff;/* linki, drobne wyróżnienia tekstowe */

  --color-ink: #f2f5fc;      /* nagłówki */
  --color-ink-2: #b9c5e0;    /* tekst */
  --color-ink-3: #8a9ac0;    /* podpisy */

  --color-line: rgb(169 196 255 / 0.16);
  --color-line-strong: rgb(169 196 255 / 0.34);
}
```

Zasady użycia:
- Czerwień tylko w dużych elementach: logo, przewód schematu, przycisk główny (biały tekst na czerwonym ma kontrast 4,7:1), cyfry kroków, górna krawędź sekcji kontaktu. Nigdy jako kolor drobnego tekstu na granacie (kontrast 3,8:1).
- Niebieski niesie drobne akcenty i stany: fokus, linki, punkty na mapie, lista prac przy usługach.
- Granat ma być granatem, nie czernią. Żadnych gradientów dekoracyjnych ani poświat.

### 4.3 Typografia

Jedna rodzina, Archivo Variable (oś szerokości 62–125%, grubość 100–900), w trzech rolach wziętych z logo klienta: szerokie, ciężkie "ITECH" i wąski dopisek pod spodem.

| Rola | font-stretch | font-weight | Rozmiar |
|---|---|---|---|
| H1 | 125% | 800 | patrz niżej, line-height 0.98, letter-spacing -0.012em |
| H2 | 125% | 800 | `clamp(1.5rem, 0.95rem + 2.9vw, 3.1rem)`, line-height 1.05, `text-wrap: balance` |
| H3 | 112% | 700 | `clamp(1.2rem, 1.08rem + 0.5vw, 1.45rem)` |
| Dopiski (wąskie) | 70–80% | 500–600 | 0.95–1.1rem |
| Lead | 100% | 400 | `clamp(1.125rem, 1.02rem + 0.5vw, 1.35rem)`, line-height 1.5, max 40rem |
| Tekst | 100% | 400 | 1.0625rem, line-height 1.6, linia do ok. 70 znaków |
| Przyciski | 106% | 700 | 1.0625rem |

Rozmiar H1 jest policzony, nie zgadywany. Najdłuższe słowo "elektrotechniczne" ma w tym kroju 11,2 em szerokości (zmierzone), więc:

```css
.t-h1 { font-size: min(calc((100vw - 2.5rem) / 11.25), 5.5rem); }
@media (min-width: 64rem) { /* odliczamy ramkę arkusza: 2 × 3.25rem + obramowanie */
  .t-h1 { font-size: min(calc((100vw - 9rem - 2px) / 11.25), 5.5rem); }
}
```

Dzięki temu słowo wypełnia ekran telefonu od krawędzi do krawędzi i nigdy się nie łamie. Numer w sekcji kontaktu ("504 408 171" = 7,47 em): `font-size: min(calc((100vw - 2.5rem) / 7.8), 3.4rem)`.

Czego nie robimy: żadnego kroju monospace, żadnych wersalików z trackingiem nad nagłówkami, żadnego numerowania sekcji (numery tylko w krokach współpracy, bo tam jest kolejność), żadnych strzałek w przyciskach, żadnego wyróżniania jednego słowa w nagłówku kolorem, żadnych identycznych kart z cieniem.

### 4.4 Logo (odrysowane na czysto, SVG)

Sygnet słowny z prostych kształtów, wzorowany na logo z koszulki i pieczątek: szerokie, ciężkie litery, "I" ze ściętą górą. `viewBox="0 0 518 100"`, wypełnienie `var(--color-faza)`:

```svg
<polygon points="0,100 0,20 28,0 28,100"/>                                   <!-- I -->
<rect x="42" y="0" width="110" height="28"/><rect x="83" y="0" width="28" height="100"/> <!-- T -->
<rect x="166" y="0" width="28" height="100"/><rect x="166" y="0" width="104" height="26"/>
<rect x="166" y="37" width="94" height="26"/><rect x="166" y="74" width="104" height="26"/> <!-- E -->
<path d="M392 0H300Q284 0 284 16V84Q284 100 300 100H392V74H312V26H392Z"/>     <!-- C -->
<rect x="406" y="0" width="28" height="100"/><rect x="490" y="0" width="28" height="100"/>
<rect x="406" y="37" width="112" height="26"/>                               <!-- H -->
```

- Komponent `Logo.astro` z propsami: `lockup` (z dopiskiem) i `mono` (wypełnienie `currentColor`, do pieczątki).
- Wersja z dopiskiem: `viewBox="0 0 518 172"`, pod sygnetem `<text x="0" y="160" textLength="518" lengthAdjust="spacingAndGlyphs" font-size="58" font-weight="700" style="font-stretch:70%" fill="currentColor">Usługi elektrotechniczne</text>`. Dopisek ma szerokość sygnetu, jak na koszulce.
- Nagłówek strony: sam sygnet (wys. 20 px mobile, 23 px desktop), od 640 px obok niego dopisek jako zwykły tekst. Stopka: wersja z dopiskiem.
- Favicon (`public/favicon.svg`, 64×64): granatowy kwadrat `#091330`, czerwone "I" ze ściętą górą i białe "T".

### 4.5 Kształty

- Zaokrąglenie 6 px tylko na przyciskach i polach formularza. Wszystko inne ma ostre narożniki (arkusz, tabelka, kartka protokołu).
- Linie 1 px w kolorach `--color-line` i `--color-line-strong`. Przewód schematu 2 px.
- Sekcje na przemian `navy-900` i `navy-850`. Odstęp pionowy sekcji: `clamp(4rem, 9vw, 7.5rem)`.
- Kontener: `width: min(100% - 2.5rem, 74rem)`.

### 4.6 Ruch

Na etapie wstępnym jeden zaplanowany ruch: gdy schemat usług wchodzi w ekran, czerwony przewód rysuje się z góry na dół (`transform: scaleY(0 → 1)`, `transform-origin: top`, ok. 1,7 s), a symbole kolejno "dostają napięcie" (`opacity 0.28 → 1`, opóźnienie rosnące co 0,22 s). Dzieje się raz. Tekst usług jest widoczny od początku, niezależnie od JS. Klasę startową animacji dodaje dopiero JS, więc bez JS schemat jest po prostu narysowany.

Poza tym tylko reakcje na działanie użytkownika: hover przycisków, obrót plusa w FAQ, wysuwany pasek "Zadzwoń". Żadnych wjazdów sekcji przy przewijaniu. Dalsze animacje to Etap 3.

## 5. Struktura strony

Kolejność: nagłówek, hero, usługi, dla kogo, o firmie, współpraca, obszar, pytania, kontakt, stopka. Jeden `<h1>`, każda sekcja ma `<h2>`, pozycje w sekcjach `<h3>`. Sekcje nie mają nadtytułów ani numerów.

### 5.1 Nagłówek (sticky)

- Lewa: logo (link do góry strony, `aria-label="ITECH Usługi elektrotechniczne"`).
- Środek (od 1024 px): kotwice z `nav` w danych.
- Prawa: czerwony przycisk z ikoną słuchawki i numerem (poniżej 416 px sam napis "Zadzwoń"), na mobile obok przycisk menu (44×44, `aria-expanded`, `aria-controls`).
- Tło `rgb(9 19 48 / 0.96)`, dolna linia 1 px. Bez `backdrop-filter`.
- Menu mobilne: panel pod nagłówkiem, duże linki (H3), zamyka się po kliknięciu linku.

### 5.2 Hero (`id="top"`), arkusz rysunkowy

```
mobile                               desktop (od 1024 px)
+--------------------------+         +-1------2------3------4------5------6-+
| Usługi                   |        A| Usługi                                |
| elektrotechniczne        |         | elektrotechniczne                     |
| i automatyka             |        B| i automatyka                          |
| Tomaszów Maz. i okolice  |         | Tomaszów Mazowiecki i okolice         |
|                          |        C|                                       |
| lead                     |         | lead                   +-------------+|
| [Zadzwoń: 504 408 171]   |        D| [Zadzwoń] [Zapytanie]  | tabelka     ||
| [Wyślij zapytanie]       |         +------------------------+-------------+
| +----------------------+ |
| | tabelka rysunkowa    | |
| +----------------------+ |
+--------------------------+
```

- H1, cztery linie w jednym `<h1>`: `Usługi` / `elektrotechniczne` / `i automatyka` (każda jako `display:block`, rola H1) oraz czwarta linia `Tomaszów Mazowiecki i okolice` w roli wąskiego dopisku (font-stretch 70%, weight 600, `clamp(1.25rem, 0.85rem + 1.9vw, 2.25rem)`, kolor `ink-2`). To ten sam układ co logo: szerokie nad wąskim.
- Lead: "Instalacje elektryczne, pomiary, rozdzielnice i automatyka dla domów, firm i zakładów produkcyjnych. Każde zlecenie prowadzę osobiście, od oględzin po protokół."
- Przyciski: czerwony "Zadzwoń: 504 408 171" (`tel:`) i konturowy "Wyślij zapytanie" (`#kontakt`). Na mobile oba na pełną szerokość.
- Tabelka rysunkowa (`<dl>`, siatka dwukolumnowa z liniami 1 px, etykieta wąskim krojem w `ink-3`, wartość weight 600 w `ink`):
  - Wykonawca: mgr inż. Ireneusz Bykowski
  - Zakres: Instalacje, pomiary, automatyka
  - Teren: Tomaszów Mazowiecki i ok. 30 km
  - Telefon: 504 408 171 (link)
- Tło sekcji: siatka kreślarska z dwóch `linear-gradient` (linie 1 px, `rgb(91 147 255 / 0.075)`, oczko 2.5rem), wygaszona maską ku dołowi.
- Od 1024 px: treść w ramce 1 px (`line-strong`, padding 3.25rem), tabelka przyklejona do prawego dolnego rogu ramki i dzieląca z nią krawędzie, jak na prawdziwym rysunku. Nad górną krawędzią cyfry stref 1–6, przy lewej litery A–D (wąski krój, 0.72rem, `ink-3`, `aria-hidden`). Na mobile ramki i stref nie ma.

### 5.3 Usługi (`id="uslugi"`), schemat jednokreskowy

- H2: "Od przyłącza do maszyny"
- Wstęp: "Zakres prac ułożony tak, jak płynie prąd: od zasilania budynku, przez rozdzielnicę i instalację, po sterowanie i pomiary końcowe."
- Lista `<ol>` z sześciu usług z danych (`services`), bez widocznych numerów. Każdy wiersz: kolumna symbolu (56 px mobile, 64 px desktop) i treść: H3 z nazwą, opis, lista trzech prac (`jobs`) w jednej linii, wąskim krojem w `wire-soft`, rozdzielona pionowymi kreskami 1 px.
- Desktop: treść wiersza w dwóch kolumnach (nazwa 19rem, obok opis z listą prac). Wiersze rozdziela linia 1 px, która zaczyna się za kolumną symbolu.
- Przewód: pionowa linia 2 px `--color-faza` przez środek kolumny symboli, od elementu "zasilanie" na górze do symbolu uziemienia na dole. Pola symboli mają tło sekcji, więc przerywają przewód tam, gdzie stoi symbol.
- Symbole: `viewBox="0 0 56 56"`, kreska 2 px, `fill="none"`, końcówki zaokrąglone. Odcinki przewodu wewnątrz symbolu w `--color-faza`, sam symbol w `currentColor` (`ink`):

| Klucz | Usługa | Rysunek |
|---|---|---|
| `zrodlo` | Zasilanie i przyłącza | przewód 28,0→28,12; okrąg (28,28) r16; sinusoida `M19 28q4.5-9 9 0t9 0`; przewód 28,44→28,56 |
| `wylacznik` | Rozdzielnice i zabezpieczenia | przewód 28,0→28,15; krzyżyk (24,11)–(32,19) i (32,11)–(24,19); styk ruchomy (28,41)→(16,19); przewód 28,41→28,56 |
| `rozgalezienie` | Instalacje elektryczne | przewód 28,0→28,56; węzeł (28,28) r4 wypełniony czerwienią; trzy odgałęzienia do (48,14), (50,28), (48,42) zakończone kółkami r3 |
| `cewka` | Automatyka i sterowanie | przewód 28,0→28,17; prostokąt x13 y17 30×22; przewód 28,39→28,56; linia przerywana (43,28)→(55,28) |
| `zwarcie` | Diagnostyka i usuwanie awarii | przewód 28,0→28,56; błyskawica `52,7 40,23 47,25 34,41` z grotem `34,32 34,41 43,40` |
| `miernik` | Pomiary i przeglądy | przewód 28,0→28,12; okrąg r16; litera V `21,21 28,36 35,21`; przewód 28,44→28,56 |

- Góra schematu (56×44): przewód i trzy ukośne kreski w poprzek (oznaczenie trzech faz): (21,14)–(35,8), (21,22)–(35,16), (21,30)–(35,24). Obok podpis wąskim krojem: "zasilanie 230/400 V".
- Dół schematu (56×44): przewód 28,0→28,20 i symbol uziemienia: (14,20)–(42,20), (19,27)–(37,27), (24,34)–(32,34).
- Ruch: sekcja 4.6.

### 5.4 Dla kogo

- H2: "Dla domu, firmy i zakładu produkcyjnego"
- Trzy kolumny z danych (`audiences`): H3 i akapit. Od 832 px obok siebie, rozdzielone pionową linią 1 px. Bez kart, bez ikon. Tło `navy-850`.

### 5.5 O firmie (`id="o-firmie"`)

- H2: "Jedna osoba odpowiada za całość"
- Akapity:
  1. "ITECH to działalność, którą prowadzę osobiście: mgr inż. Ireneusz Bykowski. Kto dzwoni pod numer z tej strony, rozmawia z osobą, która przyjedzie na miejsce, wykona pracę i podpisze się pod nią własną pieczątką."
  2. "Łączę dwie rzeczy, które zwykle zleca się osobno: klasyczną elektrykę i automatykę. Ta sama osoba poprowadzi instalację, uzbroi rozdzielnicę i uruchomi sterowanie."
  3. "Pracuję w Tomaszowie Mazowieckim i okolicznych miejscowościach, dla klientów prywatnych, firm i zakładów produkcyjnych."
- Obok (pod tekstem na mobile): kartka protokołu. Jasny papier `#eef1f7`, tekst `#1b2a57`, obrót 1,4°, miękki cień, szerokość do 23.5rem.
  - Tytuł: "Protokół z pomiarów".
  - Tabela z nagłówkami "Obwód", "Zabezpieczenie", "Wynik" i czterema pustymi wierszami. Żadnych zmyślonych wyników.
  - W prawym dolnym rogu pieczątka klienta w niebieskim tuszu `#2446b6`, obrócona o -4°, wyśrodkowana, w układzie z jego prawdziwej pieczątki:
    - "mgr inż. Ireneusz Bykowski" (Georgia, kursywa, bold),
    - sygnet ITECH (`mono`, szer. ok. 9.6rem),
    - "Usługi elektrotechniczne" (bold),
    - "tel. 504 408 171" (bold).
  - Lekka nierówność tuszu filtrem SVG: `feTurbulence` (fractalNoise, baseFrequency 0.9, numOctaves 2) + `feDisplacementMap` scale 2.
  - Całość `aria-hidden="true"` z ukrytym opisem: "Pieczątka firmowa: mgr inż. Ireneusz Bykowski, ITECH Usługi elektrotechniczne".

### 5.6 Współpraca (`id="wspolpraca"`)

- H2: "Jak wygląda współpraca"
- `<ol>` z czterech kroków (`steps`). Tu numery są uzasadnione, bo to kolejność: duże czerwone cyfry 1–4 (rola H1, 2.6rem mobile, 3.4rem desktop), H3 i akapit.
- Mobile: kroki jeden pod drugim, cyfra po lewej. Desktop: cztery kolumny, nad nimi wspólna linia 2 px z niebieskim punktem na początku każdego kroku. Tło `navy-850`.

### 5.7 Obszar (`id="obszar"`)

- H2: "Dojazd w promieniu 30 km"
- Tekst: "Jako elektryk i automatyk pracuję przede wszystkim w Tomaszowie Mazowieckim i w promieniu około 30 km. Dalsze zlecenia, zwłaszcza przemysłowe, ustalam indywidualnie."
- Lista miejscowości (Tomaszów Mazowiecki + wszystkie z `towns`), wąskim krojem, w linii, rozdzielona kreskami 1 px.
- Obok schemat zasięgu, inline SVG generowany z danych:
  - `viewBox="-200 -190 400 380"`, środek (0,0) = Tomaszów, skala 5 px na km.
  - Przeliczenie: `x = (lon - lon0) * 69.26 * 5`, `y = -(lat - lat0) * 111.2 * 5`.
  - Okręgi r = 50, 100, 150 (10, 20, 30 km), kreska 1 px `line-strong`, zewnętrzny przerywany. Podpisy "10 km", "20 km", "30 km" przy osi północnej: `text-anchor="end"`, x = -5, y = -(r + 5), 11 px, `ink-3`.
  - Cienki krzyż osi przez środek (`line`).
  - Środek: czerwony punkt r5 i podpis "Tomaszów Mazowiecki" nad nim (bold, `ink`, 13 px, wyśrodkowany, y = -16).
  - Miejscowości: punkty r3.5 w `wire-soft`. Podpis 13 px tylko tam, gdzie pole `label` w danych wskazuje stronę (`left`, `right`, `top`); pozostałe punkty bez podpisu, bo leżą zbyt blisko środka (są na liście obok).
  - `role="img"` i `aria-label` z opisem: "Schemat zasięgu: Tomaszów Mazowiecki i miejscowości w promieniu 30 km".

### 5.8 Pytania (`id="pytania"`)

- H2: "Częste pytania"
- Sześć `<details>` z danych (`faq`), wspólny atrybut `name="pytania"` (otwarte naraz jedno). `summary` bez domyślnego znacznika, po prawej plus w `wire-soft`, który po otwarciu obraca się o 45°. Linie 1 px między pytaniami. Szerokość do 52rem. Tło `navy-850`.

### 5.9 Kontakt (`id="kontakt"`)

- Tło `navy-950`, górna krawędź 2 px `--color-faza`.
- H2: "Zadzwoń albo opisz zlecenie"
- Tekst: "Najszybciej przez telefon. Jeśli wygodniej napisać, wystarczy kilka zdań w formularzu, a oddzwonię."
- Numer jako duży link `tel:` (rola H1, rozmiar z 4.3).
- Pod numerem dane: pełna nazwa firmy, adres, NIP.
- Formularz: sekcja 8.
- Desktop: dwie kolumny (tekst i numer, obok formularz). Mobile: jedna pod drugą.

### 5.10 Stopka

- Logo w wersji z dopiskiem (szer. ok. 11.5rem).
- Kolumny: Dane firmy (pełna nazwa, adres, NIP, REGON), Kontakt (telefon), Na stronie (kotwice).
- Dolna linia: "© 2026 ITECH Usługi elektrotechniczne", link "Polityka prywatności", "Realizacja: Connectiva Studio" (link do https://connectiva.studio, `rel="noopener"`).
- Na mobile dodatkowy dolny odstęp, żeby pasek "Zadzwoń" niczego nie zasłaniał.

### 5.11 Pasek "Zadzwoń" (tylko poniżej 832 px)

- Przyklejony do dołu ekranu: czerwony "Zadzwoń" (ok. 2/3 szerokości) i konturowy "Napisz" (`#kontakt`). Uwzględnia `env(safe-area-inset-bottom)`.
- Wysuwa się (`transform: translateY`), gdy przyciski z hero znikną z ekranu, i chowa się, gdy widać sekcję kontaktu. Sterowanie przez IntersectionObserver.

## 6. Treści: `src/data/site.ts`

Jedno źródło prawdy. Sekcje, meta tagi i dane strukturalne czytają z tego pliku. Wklej dosłownie:

```ts
// Jedno źródło prawdy dla treści strony ITECH.
// Stąd biorą dane: sekcje strony, meta tagi i dane strukturalne (schema.org).
// Zmiana telefonu, usług czy miejscowości = zmiana tylko w tym pliku.

export const site = {
  // false = strona ma "noindex" (etap podglądu dla klienta).
  // Zmień na true dopiero w dniu startu na docelowej domenie.
  indexable: false,

  // Klucz formularza z web3forms.com (generowany na adres e-mail klienta).
  web3formsKey: 'TODO_WEB3FORMS_KEY',

  brand: 'ITECH',
  name: 'ITECH Usługi elektrotechniczne',
  legalName: 'ITECH Usługi Elektrotechniczne Ireneusz Bykowski',
  owner: 'Ireneusz Bykowski',
  ownerTitle: 'mgr inż.',

  phone: '504 408 171',
  phoneE164: '+48504408171',
  // Publiczny e-mail: zostaw pusty, dopóki klient nie poda adresu do pokazania na stronie.
  email: '',

  street: 'ul. Dzieci Polskich 1 m. 45',
  postalCode: '97-200',
  city: 'Tomaszów Mazowiecki',
  region: 'łódzkie',
  nip: '773-170-82-66',
  regon: '101442317',
  radiusKm: 30,

  title: 'Elektryk Tomaszów Mazowiecki – ITECH Usługi elektrotechniczne',
  description:
    'Instalacje elektryczne, pomiary, rozdzielnice i automatyka w Tomaszowie Mazowieckim i okolicach. mgr inż. Ireneusz Bykowski, tel. 504 408 171.',
};

export const nav = [
  { href: '#uslugi', label: 'Usługi' },
  { href: '#o-firmie', label: 'O firmie' },
  { href: '#wspolpraca', label: 'Współpraca' },
  { href: '#obszar', label: 'Obszar' },
  { href: '#pytania', label: 'Pytania' },
  { href: '#kontakt', label: 'Kontakt' },
];

export type SymbolKind = 'zrodlo' | 'wylacznik' | 'rozgalezienie' | 'cewka' | 'zwarcie' | 'miernik';

// Kolejność = droga prądu: od zasilania do pomiarów końcowych.
export const services: {
  id: string;
  symbol: SymbolKind;
  name: string;
  text: string;
  jobs: string[];
}[] = [
  {
    id: 'zasilanie',
    symbol: 'zrodlo',
    name: 'Zasilanie i przyłącza',
    text: 'Doprowadzenie zasilania do budynku, hali, maszyny albo placu budowy. Przekroje przewodów i zabezpieczenia dobieram do rzeczywistego obciążenia.',
    jobs: ['wewnętrzne linie zasilające', 'gniazda siłowe 400 V', 'zasilanie maszyn i urządzeń'],
  },
  {
    id: 'rozdzielnice',
    symbol: 'wylacznik',
    name: 'Rozdzielnice i zabezpieczenia',
    text: 'Montaż nowych rozdzielnic i porządkowanie starych. Po zakończeniu prac każdy obwód jest opisany, a zabezpieczenia dobrane do instalacji.',
    jobs: ['wymiana rozdzielnic', 'wyłączniki różnicowoprądowe', 'ochrona przeciwprzepięciowa'],
  },
  {
    id: 'instalacje',
    symbol: 'rozgalezienie',
    name: 'Instalacje elektryczne',
    text: 'Nowe instalacje w domach, mieszkaniach i lokalach oraz wymiana starych, także aluminiowych. Od ułożenia przewodów po osprzęt i oświetlenie.',
    jobs: ['instalacje w nowych domach', 'modernizacje w mieszkaniach', 'oświetlenie wnętrz i posesji'],
  },
  {
    id: 'automatyka',
    symbol: 'cewka',
    name: 'Automatyka i sterowanie',
    text: 'Układy sterowania maszyn i urządzeń: od prostych układów stycznikowych po sterowniki PLC i falowniki. Buduję nowe szafy sterownicze i modyfikuję istniejące.',
    jobs: ['szafy sterownicze', 'sterowniki PLC i falowniki', 'uruchomienia i przeróbki'],
  },
  {
    id: 'awarie',
    symbol: 'zwarcie',
    name: 'Diagnostyka i usuwanie awarii',
    text: 'Wybijające zabezpieczenia, zanik fazy, maszyna, która nie startuje. Przyczyny szukam pomiarami, a nie metodą prób, i usuwam ją na miejscu, jeśli to możliwe.',
    jobs: ['lokalizacja uszkodzeń', 'naprawy instalacji', 'usterki układów sterowania'],
  },
  {
    id: 'pomiary',
    symbol: 'miernik',
    name: 'Pomiary i przeglądy',
    text: 'Pomiary odbiorcze nowych instalacji i pomiary okresowe istniejących. Wyniki przekazuję w protokole, którego wymaga zarządca, ubezpieczyciel albo odbiór budynku.',
    jobs: ['pomiary ochronne', 'przeglądy okresowe', 'protokoły z pomiarów'],
  },
];

export const audiences = [
  {
    name: 'Dom i mieszkanie',
    text: 'Instalacja w budowanym domu, wymiana starej w mieszkaniu, dodatkowe obwody pod płytę indukcyjną, ładowarkę samochodu albo pompę ciepła, pomiary do odbioru.',
  },
  {
    name: 'Firma i lokal usługowy',
    text: 'Instalacje w lokalach, biurach i warsztatach, oświetlenie, przeglądy okresowe wymagane przepisami oraz pomoc, gdy coś przestaje działać.',
  },
  {
    name: 'Zakład produkcyjny',
    text: 'Zasilanie i podłączanie maszyn, szafy sterownicze, modyfikacje układów automatyki i diagnostyka usterek na liniach.',
  },
];

export const steps = [
  {
    name: 'Kontakt',
    text: 'Telefon albo formularz. Wystarczy krótki opis: co jest do zrobienia, gdzie i na kiedy.',
  },
  {
    name: 'Oględziny i wycena',
    text: 'Oglądam miejsce prac albo dokumentację. Cenę i termin podaję przed rozpoczęciem robót.',
  },
  {
    name: 'Wykonanie',
    text: 'Pracuję według ustalonego zakresu. O każdej zmianie informuję, zanim ją wprowadzę.',
  },
  {
    name: 'Pomiary i odbiór',
    text: 'Sprawdzam instalację pomiarami, przekazuję protokół i wystawiam fakturę.',
  },
];

// Współrzędne przybliżone, służą wyłącznie do schematu zasięgu w sekcji "Obszar".
// label: z której strony punktu stoi podpis na schemacie (false = punkt bez podpisu).
export const towns: {
  name: string;
  lat: number;
  lon: number;
  label: 'left' | 'right' | 'top' | 'bottom' | false;
}[] = [
  { name: 'Smardzewice', lat: 51.483, lon: 20.017, label: false },
  { name: 'Spała', lat: 51.541, lon: 20.136, label: false },
  { name: 'Lubochnia', lat: 51.607, lon: 20.053, label: false },
  { name: 'Ujazd', lat: 51.598, lon: 19.931, label: false },
  { name: 'Wolbórz', lat: 51.5, lon: 19.832, label: 'left' },
  { name: 'Inowłódz', lat: 51.527, lon: 20.222, label: 'right' },
  { name: 'Czerniewice', lat: 51.659, lon: 20.158, label: 'right' },
  { name: 'Sulejów', lat: 51.353, lon: 19.884, label: 'right' },
  { name: 'Opoczno', lat: 51.376, lon: 20.279, label: 'right' },
  { name: 'Piotrków Trybunalski', lat: 51.405, lon: 19.703, label: 'top' },
  { name: 'Koluszki', lat: 51.744, lon: 19.82, label: 'left' },
  { name: 'Rawa Mazowiecka', lat: 51.765, lon: 20.254, label: 'top' },
];

export const home = { name: 'Tomaszów Mazowiecki', lat: 51.531, lon: 20.009 };

export const faq = [
  {
    q: 'Na jakim terenie Pan pracuje?',
    a: 'Najczęściej w Tomaszowie Mazowieckim i w promieniu około 30 km: od Piotrkowa Trybunalskiego i Sulejowa, przez Opoczno, po Rawę Mazowiecką i Koluszki. Dalsze zlecenia, zwłaszcza przemysłowe, ustalam indywidualnie.',
  },
  {
    q: 'Ile kosztuje usługa i jak wygląda wycena?',
    a: 'Cena zależy od zakresu prac, dlatego podaję ją po krótkiej rozmowie albo oględzinach, zawsze przed rozpoczęciem robót. Proste zlecenia często da się wycenić przez telefon.',
  },
  {
    q: 'Czy wykonuje Pan pomiary elektryczne z protokołem?',
    a: 'Tak. Wykonuję pomiary odbiorcze nowych instalacji oraz pomiary okresowe, a wyniki przekazuję w protokole. Prawo budowlane wymaga kontroli instalacji elektrycznej w budynku co najmniej raz na 5 lat.',
  },
  {
    q: 'Czy obsługuje Pan firmy i zakłady produkcyjne?',
    a: 'Tak. Oprócz instalacji zajmuję się automatyką: szafami sterowniczymi, układami sterowania, falownikami i diagnostyką usterek maszyn.',
  },
  {
    q: 'Co zrobić, gdy dojdzie do awarii?',
    a: 'Najszybciej jest zadzwonić: 504 408 171. Jeśli czuć spaleniznę albo coś iskrzy, najpierw proszę wyłączyć zasilanie wyłącznikiem głównym i nie dotykać uszkodzonych elementów.',
  },
  {
    q: 'Czy otrzymam fakturę?',
    a: 'Tak. ITECH to zarejestrowana działalność gospodarcza (NIP 773-170-82-66), a na wykonane prace wystawiam fakturę.',
  },
];
```

Zasady języka: pierwsza osoba liczby pojedynczej (klient pracuje sam, do potwierdzenia w sekcji 12), prosty polski bez żargonu sprzedażowego, bez obietnic nie do sprawdzenia (żadnych "najlepszy", "24/7", liczby lat doświadczenia, opinii czy liczb realizacji, dopóki klient ich nie poda).

## 7. SEO

Główne frazy: elektryk Tomaszów Mazowiecki, usługi elektryczne Tomaszów Mazowiecki, instalacje elektryczne, pomiary elektryczne, przegląd instalacji elektrycznej, rozdzielnice, automatyka przemysłowa, szafy sterownicze, awarie elektryczne, plus nazwy okolicznych miejscowości.

W kodzie:
- `<html lang="pl">`, `<title>` i `description` z `site`, jeden H1 z frazą usługi i miastem.
- `<link rel="canonical">` budowany z `Astro.site`.
- `<meta name="robots">`: gdy `site.indexable` jest `false`, wartość `noindex, nofollow` (etap podglądu). Gdy `true`: `index, follow, max-image-preview:large`.
- Open Graph i Twitter Card: `og:type=website`, `og:locale=pl_PL`, `og:site_name`, tytuł, opis, URL, obraz `/og-image.png` 1200×630 z wymiarami i altem, `twitter:card=summary_large_image`.
- `theme-color` `#091330`, `format-detection` `telephone=no`.
- Dane strukturalne JSON-LD, jeden `@graph`:
  - `Electrician` (`@id` = adres strony + `#firma`): `name`, `legalName`, `url`, `telephone` (+48…), `image`, `description`, `founder` (Person, `honorificPrefix: "mgr inż."`), `address` (PostalAddress: ulica, kod, miasto, region, `PL`), `areaServed` (City dla Tomaszowa i każdej miejscowości), `taxID` (NIP bez kresek), `knowsAbout` (nazwy usług), `hasOfferCatalog` (OfferCatalog z usługami: `Offer` → `itemOffered: Service` z nazwą i opisem). Bez `geo`, bez `openingHours`, bez `aggregateRating`, dopóki nie ma potwierdzonych danych.
  - `WebSite` (`inLanguage: "pl-PL"`, `publisher` wskazuje na firmę).
  - `FAQPage` z pytań w danych.
- `@astrojs/sitemap` oraz `src/pages/robots.txt.ts`: `User-agent: *`, `Allow: /`, linia `Sitemap:` z adresem z `Astro.site`.
- `src/pages/404.astro` (noindex) z linkiem do strony głównej i numerem telefonu.
- `public/_headers` dla Cloudflare Pages: długi cache dla `/_astro/*` (`public, max-age=31536000, immutable`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- `public/og-image.png` 1200×630 i `public/apple-touch-icon.png` 180×180: wygeneruj skryptem `scripts/make-images.mjs` z użyciem `sharp` (jest w zależnościach Astro) z SVG złożonego z samych kształtów logo, granatowego tła z siatką i tekstów w kroju Arial (systemowy, więc renderuje się wszędzie): dopisek "Usługi elektrotechniczne", "Tomaszów Mazowiecki i okolice", "tel. 504 408 171".

Poza kodem (Etap 4): wizytówka Google (Profil Firmy), Search Console z mapą witryny, te same dane firmy wszędzie, gdzie firma jest wpisana, prośba o opinie po zleceniach. Uczciwie wobec klienta: jedna strona nie gwarantuje pozycji; o widoczności lokalnej w dużej mierze decyduje wizytówka Google i opinie.

## 8. Formularz kontaktowy

- Web3Forms: `action="https://api.web3forms.com/submit"`, `method="POST"`. Ukryte pola: `access_key` (z `site.web3formsKey`), `subject` ("Zapytanie ze strony ITECH"), `from_name` ("Strona ITECH"), pułapka na boty `botcheck` (ukryty checkbox).
- Pola:
  1. "Imię i nazwisko lub firma" (`name`, wymagane, `autocomplete="name"`)
  2. "Telefon" (`phone`, wymagane, `type="tel"`, `autocomplete="tel"`, `inputmode="tel"`)
  3. "E-mail" z dopiskiem "(opcjonalnie)" (`email`, `type="email"`)
  4. "Czego dotyczy zlecenie" (`topic`, `<select>`): Instalacja elektryczna, Pomiary i przeglądy, Rozdzielnica, Automatyka i sterowanie, Awaria, Inne
  5. "Miejscowość" (`city`, `autocomplete="address-level2"`)
  6. "Opis zlecenia" (`message`, wymagane, `<textarea>`)
- Przycisk: "Wyślij zapytanie" (czerwony).
- Pod przyciskiem: "Dane z formularza służą wyłącznie do odpowiedzi na zapytanie." i link "Polityka prywatności".
- JS przechwytuje wysyłkę (`fetch`, `FormData`, nagłówek `Accept: application/json`) i pokazuje komunikat w elemencie z `role="status"`:
  - sukces: "Zapytanie wysłane. Oddzwonię pod podany numer."
  - błąd: "Nie udało się wysłać zapytania. Zadzwoń: 504 408 171."
  - gdy klucz to `TODO_WEB3FORMS_KEY`: nic nie wysyłamy, komunikat "Tryb podglądu: formularz zacznie wysyłać wiadomości po podpięciu skrzynki klienta."
- Bez JS formularz wysyła się zwykłym POST.
- Pola: tło `navy-800`, obramowanie 1 px, promień 6 px, wyraźny fokus w `--color-wire`.

## 9. Polityka prywatności (`/polityka-prywatnosci/`)

Osobna prosta podstrona w tym samym układzie (nagłówek, stopka). Treść prostym językiem, w punktach:

1. Administrator: ITECH Usługi Elektrotechniczne Ireneusz Bykowski, ul. Dzieci Polskich 1 m. 45, 97-200 Tomaszów Mazowiecki, NIP 773-170-82-66, tel. 504 408 171.
2. Jakie dane i po co: dane z formularza i rozmowy telefonicznej (imię i nazwisko lub firma, telefon, e-mail, miejscowość, opis zlecenia) służą do odpowiedzi na zapytanie, wyceny i wykonania usługi. Podstawa: art. 6 ust. 1 lit. b RODO (działania przed zawarciem umowy) oraz lit. f (prawnie uzasadniony interes: obsługa korespondencji i ewentualnych roszczeń).
3. Odbiorcy: dostawca formularza (Web3Forms), dostawca hostingu (Cloudflare), dostawca poczty e-mail. Dostawcy ci mogą przetwarzać dane poza Europejskim Obszarem Gospodarczym; odbywa się to z zabezpieczeniami wymaganymi przez RODO, np. na podstawie standardowych klauzul umownych.
4. Okres: przez czas korespondencji i realizacji zlecenia, a potem do upływu terminu przedawnienia roszczeń.
5. Prawa: dostęp do danych, sprostowanie, usunięcie, ograniczenie przetwarzania, sprzeciw, skarga do Prezesa Urzędu Ochrony Danych Osobowych.
6. Pliki cookies: strona nie używa cookies do statystyk ani reklamy. Serwer zapisuje standardowe logi techniczne (m.in. adres IP) w celu zapewnienia bezpieczeństwa.
7. Data ostatniej aktualizacji.

Tekst jest roboczy, do przejrzenia przez klienta przed startem. To nie jest porada prawna.

## 10. Struktura plików

```
SPEC.md  README.md  .nvmrc  .gitignore  package.json  astro.config.mjs  tsconfig.json
public/        favicon.svg  apple-touch-icon.png  og-image.png  _headers
scripts/       make-images.mjs
src/data/      site.ts
src/styles/    global.css           (tokeny, baza, klasy komponentów)
src/layouts/   Base.astro           (head, SEO, JSON-LD, skip link)
src/components/ Logo, Header, Hero, Services, ServiceSymbol, Audience, About, Process, Area, Faq, Contact, Footer, CallBar
src/pages/     index.astro  polityka-prywatnosci.astro  404.astro  robots.txt.ts
```

Style: tokeny w `@theme`, klasy komponentów w `@layer components` w `global.css`, narzędzia Tailwind w znacznikach do prostego układu. Uwaga na specyficzność: nie mieszać selektorów typu `.sekcja p` z klasami narzędziowymi, które miałyby je nadpisywać.

## 11. Etapy

Jeden etap naraz. Po każdym: `npm run build`, podsumowanie, STOP. Commit robi Jakub po sprawdzeniu na telefonie.

**Etap 1: projekt wstępny (cała strona).** Inicjalizacja projektu, system stylów, logo, wszystkie sekcje z rozdziału 5, SEO z rozdziału 7, formularz w trybie podglądu, polityka prywatności, 404, obrazy z `scripts/make-images.mjs`, README z komendami.

Kryteria odbioru Etapu 1:
- `npm run build` przechodzi bez błędów i ostrzeżeń.
- Przy szerokości 320, 360, 390, 768, 1024 i 1440 px nie ma poziomego przewijania, a słowo "elektrotechniczne" w H1 mieści się w jednej linii.
- W `dist/index.html` jest dokładnie jeden `<h1>`, `noindex` w meta robots, poprawny JSON-LD (parsuje się jako JSON), a wszystkie kotwice z nawigacji mają swoje `id`.
- Wszystkie teksty zgadzają się z SPEC co do litery. Nic nie zostało dopisane.
- Strona jest czytelna i kompletna z wyłączonym JS.

**Etap 2: poprawki po rozmowie z klientem.** Lista z sekcji 12, zdjęcia z realizacji, jeśli klient je przyśle (sekcja "Realizacje" między "O firmie" a "Współpraca").

**Etap 3: ruch.** Dodatkowe animacje w granicach zasad z 3 i 4.6, test na prawdziwym telefonie rozstrzyga.

**Etap 4: start.** Sekcja 13.

## 12. Do potwierdzenia z klientem

Treści są napisane na podstawie nazwy firmy, pieczątki i rozmowy. Zanim strona wystartuje, klient potwierdza:

1. Listę sześciu usług: co się zgadza, co usunąć, co dopisać.
2. Czy obsługuje klientów prywatnych (domy, mieszkania), czy głównie firmy i przemysł. Od tego zależy, czy pozycjonujemy frazę "elektryk".
3. Czy wykonuje pomiary z protokołem i jakie ma uprawnienia (np. świadectwa kwalifikacyjne, uprawnienia budowlane). Na stronie nie ma teraz żadnej informacji o uprawnieniach, a to mocny argument.
4. Czy pracuje sam. Teksty są w pierwszej osobie.
5. Obszar: promień ok. 30 km i lista miejscowości.
6. Adres: ul. Dzieci Polskich 1 m. 45 wygląda na adres mieszkania. Czy ma być widoczny w stopce i w danych dla Google, czy wystarczy samo miasto.
7. E-mail do pokazania na stronie (jeśli w ogóle) i skrzynka, na którą mają trafiać zapytania z formularza.
8. Godziny, w których odbiera telefon, i czy przyjmuje zgłoszenia awarii poza nimi.
9. Zdjęcia z realizacji (3–5) do sekcji "Realizacje".
10. Logo: czy odrysowany sygnet (ścięta góra litery "I") jest zgodny z jego oczekiwaniem.
11. Domena.
12. Zgoda na podpis "Realizacja: Connectiva Studio" w stopce.

## 13. Start na domenie (Etap 4)

1. Domena zarejestrowana na klienta i podpięta do Cloudflare Pages.
2. `astro.config.mjs`: prawdziwy adres w `SITE_URL`.
3. `src/data/site.ts`: `indexable: true`, prawdziwy klucz Web3Forms.
4. Test formularza: wiadomość dochodzi na skrzynkę klienta.
5. Search Console: weryfikacja domeny i zgłoszenie `sitemap-index.xml`.
6. Profil Firmy w Google: te same dane co na stronie, link do strony.
7. Lighthouse na telefonie i test danych strukturalnych (Rich Results Test).

## 14. Dziennik decyzji

- 2026-11-30: Powstaje SPEC. Stack jak w demach Connectivy (Astro 5, Tailwind 4, Cloudflare Pages). Adres roboczy w `SITE_URL`: `https://itech-tomaszow.pl` (domena jeszcze niekupiona, do podmiany). Strona w podglądzie ma `noindex`.
- 2026-11-30: Jedna rodzina pisma (Archivo Variable) zamiast pary krojów. Powód: logo klienta samo jest zestawieniem szerokiego i wąskiego pisma.
- 2026-11-30: Bez zdjęć na etapie wstępnym. Nie używamy zdjęć stockowych ani generowanych; czekamy na zdjęcia klienta.

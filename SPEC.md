# SPEC: strona ITECH Usługi elektrotechniczne

> Pamięć projektu. Decyzje trwałe zapisujemy tutaj, nie w promptach.
> Nowe decyzje dopisujemy na końcu, w sekcji 14, z datą. Wcześniejszych sekcji nie przepisujemy po cichu.
> Repozytorium jest publiczne: do repo nie trafiają warunki umowy ani żadne hasła.

## 1. Klient i cel

- Klient: ITECH Usługi elektrotechniczne Ireneusz Bykowski, Tomaszów Mazowiecki. Elektryk automatyk: usługi elektryczne dla domów i małych firm oraz wsparcie techniczne dla przemysłu (B2B). Właściciel: mgr inż. Ireneusz Bykowski, uprawnienia SEP G1.
- Zakres strony: jedna przewijana strona-wizytówka (one page): o firmie, zakres usług, obszar działania, kontakt (telefon, e-mail, formularz). Wersja na telefon i komputer, SSL, ustawienia pod Google.
- Cel strony: telefon albo zapytanie od klienta z Tomaszowa Mazowieckiego i okolic.
- Odbiorca: dwie grupy wskazane przez klienta. Przemysł i firmy (działy utrzymania ruchu, kierownicy produkcji) oraz dom i mały biznes. Najczęściej na telefonie, często w pośpiechu (awaria).
- Życzenie klienta co do wyglądu: układ jak strona Connectivy (ciemne tło, jeden kolor przebicia), ale ciemnogranatowe tło, czerwone przebicia i niebieskie akcenty.
- Materiały od klienta: zdjęcie logo na koszulce (czerwone "ITECH", biały dopisek "Usługi elektrotechniczne", granatowo-niebieskie tło) oraz pieczątki. Klient sam pisze, że stare logo jest słabo czytelne, więc odrysowujemy je na czysto (sekcja 4.4).
- Treści od klienta (plik z 30.11.2026): szkielet tekstów z nagłówkiem, zakresem usług w dwóch grupach, trzema wyróżnikami i danymi do stopki. Zdjęcia klient dośle później.

## 2. Dane firmy (z pieczątki i pliku klienta)

| Pole | Wartość |
|---|---|
| Nazwa na stronie | ITECH Usługi elektrotechniczne |
| Pełna nazwa | ITECH Usługi elektrotechniczne Ireneusz Bykowski |
| Właściciel | mgr inż. Ireneusz Bykowski |
| Telefon | 504 408 171 (link: `tel:+48504408171`) |
| Adres | ul. Dzieci Polskich 1 m. 45, 97-200 Tomaszów Mazowiecki |
| NIP | 773-170-82-66 |
| REGON | 101442317 |
| E-mail | ireneuszbykowski@o2.pl (klient podał go do stopki, więc jest publiczny) |
| Uprawnienia | SEP G1: eksploatacja i dozór do 1 kV, pomiary |

## 3. Stack i zasady techniczne

- Astro 5 (`astro@^5.18`), Tailwind 4 przez `@tailwindcss/vite`, waniliowy JS. Build statyczny. Hosting: Cloudflare Pages z GitHuba.
- Zależności: `astro`, `tailwindcss`, `@tailwindcss/vite`, `@astrojs/sitemap`, `@fontsource-variable/archivo`. Nic więcej bez wpisu w sekcji 14.
- `astro.config.mjs`: `site` (domena, sekcja 13), `trailingSlash: 'always'`, `build.inlineStylesheets: 'always'`, integracja sitemap, wtyczka Tailwind w `vite.plugins`.
- Plik `.nvmrc` z wartością `22` (Cloudflare Pages).
- Tailwind skanuje wyłącznie `src/` (`source(none)` i `@source` w `global.css`). Bez tego czytał SPEC.md i generował klasy z przykładów w tekście.
- Kotwice sekcji mają `scroll-margin-top: 5.5rem`, żeby nie chowały się pod przyklejonym nagłówkiem.
- Folder `.claude/` jest w `.gitignore` (lokalne ustawienia Claude Code nie trafiają do publicznego repo).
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
2. Usługi to schemat jednokreskowy: z jednej szyny zasilającej wychodzą dwa odpływy, czyli dwie grupy klientów podane przez klienta (przemysł i firmy, dom i mały biznes). Każda usługa jest symbolem na czerwonym przewodzie.
3. O firmie to zdjęcie narzędzi elektryka od klienta (od 10.12.2026; wcześniej kartka dokumentu, sekcja 14).

Mocne miejsce jest jedno: schemat usług. Reszta strony jest spokojna i zdyscyplinowana.

### 4.2 Kolory

```css
@theme {
  --font-sans: "Archivo Variable", ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  /* Paleta Etapu 5: głębszy granat pod tło zmienne z przewijaniem (4.7). */
  --color-navy-950: #04062a; /* dół gradientu bazy */
  --color-navy-900: #060838; /* kolor bazowy strony (także na html) */
  --color-navy-850: #0a0d4a; /* góra gradientu bazy */
  --color-navy-800: #121766; /* pola formularza */
  --color-navy-700: #1c2e62;

  --color-faza: #e0222f;     /* czerwień logo: przewód, przycisk "Zadzwoń", cyfry kroków */
  --color-faza-hot: #f0434d; /* hover przycisku */
  --color-wire: #5b93ff;     /* niebieski akcent: fokus, linie, punkty */
  --color-wire-soft: #a9c4ff;/* linki, drobne wyróżnienia tekstowe */

  --color-ink: #f2f5fc;      /* nagłówki */
  --color-ink-2: #c3cdec;    /* tekst */
  --color-ink-3: #98a6d2;    /* podpisy */

  --color-line: rgb(184 204 255 / 0.18);
  --color-line-strong: rgb(184 204 255 / 0.38);
}
```

Zasady użycia:
- Czerwień tylko w dużych elementach: logo, przewód schematu, przycisk główny (biały tekst na czerwonym ma kontrast 4,7:1), cyfry kroków, górna krawędź sekcji kontaktu. Nigdy jako kolor drobnego tekstu na granacie. Czerwień nie leży na jasnoniebieskim (przewód w lewym marginesie, łuna przy prawej krawędzi).
- Niebieski niesie drobne akcenty i stany: fokus, linki, punkty na mapie, lista prac przy usługach.
- Granat ma być granatem, nie czernią. Od Etapu 5 gradienty i poświaty żyją wyłącznie w warstwie tła zmiennego (4.7, decyzja klienta 6.12.2026); treść sekcji dalej bez własnych gradientów.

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

Rozmiar H1 jest policzony, nie zgadywany. Najdłuższa linia "automatyk" ma w tym kroju 6,70 em szerokości (zmierzone), więc:

```css
.t-h1 { font-size: min(calc((100vw - 2.5rem) / 6.9), 6.5rem); }
@media (min-width: 64rem) { /* odliczamy ramkę arkusza: 2 × 3.25rem + obramowanie */
  .t-h1 { font-size: min(calc((100vw - 9rem - 2px) / 6.9), 6.5rem); }
}
```

Dzięki temu linia wypełnia ekran telefonu od krawędzi do krawędzi i nigdy się nie łamie. Numer w sekcji kontaktu ("504 408 171" = 7,47 em): `font-size: min(calc((100vw - 2.5rem) / 7.8), 3.4rem)`.

Czego nie robimy: żadnego kroju monospace, żadnych wersalików z trackingiem nad nagłówkami, żadnego numerowania sekcji (numery tylko w krokach współpracy, bo tam jest kolejność), żadnych strzałek w przyciskach, żadnego wyróżniania jednego słowa w nagłówku kolorem, żadnych identycznych kart z cieniem.

Twarde spacje (Etap 6, zgłoszenie klienta — złe łamania na telefonie): wszystkie teksty widoczne przechodzą przez funkcję `typo()` z `src/lib/typo.ts`. Dane źródłowe w `site.ts` zostają czyste (twarde spacje wstawia funkcja przy renderze); atrybuty (href, alt, aria-label), meta description i JSON-LD twardych spacji nie dostają. Reguły:

- twarda spacja po jednoliterowych wyrazach a, i, o, u, w, z (małe i wielkie) oraz po skrótach mgr, inż., ul., m., tel., nr, np., ok., godz., tzw.;
- "mgr inż. Ireneusz Bykowski" to jedna nierozdzielna całość (tytuł, imię i nazwisko);
- dwuczłonowe nazwy miejscowości we wszystkich odmianach: Tomaszów Mazowiecki, Piotrków Trybunalski, Rawa Mazowiecka;
- liczba z jednostką ("1 kV", "230/400 V", "30 km") i oznaczenia ("SEP G1");
- telefon "504 408 171" w całości (także z "tel."); adres "ul. Dzieci Polskich 1 m. 45" i "97-200 Tomaszów Mazowiecki" w całości; NIP i REGON razem z numerem;
- pełna nazwa "ITECH Usługi elektrotechniczne Ireneusz Bykowski" może się złamać tylko między "elektrotechniczne" a "Ireneusz";
- ciasne kontenery (komórka tabelki hero): wariant `typoWaski()` — wolno złamać wyłącznie przed nazwiskiem ("mgr inż. Ireneusz" / "Bykowski");
- CSS: `text-wrap: pretty` na akapitach i `dd`, `text-wrap: balance` na H2/H3 (nie na wymierzonym H1); adres e-mail i adres www nigdy nie łamią się w środku (`white-space: nowrap`, klasa `nierozrywalny`).

### 4.4 Logo (odrysowane na czysto, SVG)

Sygnet słowny z prostych kształtów, wzorowany na logo z koszulki i pieczątek: szerokie, ciężkie litery. `viewBox="0 0 518 100"`, wypełnienie `var(--color-faza)`:

```svg
<rect x="0" y="0" width="28" height="100"/>                                  <!-- I -->
<rect x="42" y="0" width="110" height="28"/><rect x="83" y="0" width="28" height="100"/> <!-- T -->
<rect x="166" y="0" width="28" height="100"/><rect x="166" y="0" width="104" height="26"/>
<rect x="166" y="37" width="94" height="26"/><rect x="166" y="74" width="104" height="26"/> <!-- E -->
<path d="M392 0H300Q284 0 284 16V84Q284 100 300 100H392V74H312V26H392Z"/>     <!-- C -->
<rect x="406" y="0" width="28" height="100"/><rect x="490" y="0" width="28" height="100"/>
<rect x="406" y="37" width="112" height="26"/>                               <!-- H -->
```

- Komponent `Logo.astro` z propsami: `lockup` (z dopiskiem) i `mono` (wypełnienie `currentColor`).
- Wersja z dopiskiem: `viewBox="0 0 518 172"`, pod sygnetem `<text x="0" y="160" textLength="518" lengthAdjust="spacingAndGlyphs" font-size="58" font-weight="700" style="font-stretch:70%" fill="currentColor">Usługi elektrotechniczne</text>`. Dopisek ma szerokość sygnetu, jak na koszulce.
- Nagłówek strony: sam sygnet (wys. 20 px mobile, 23 px desktop), od 640 px obok niego dopisek jako zwykły tekst. Stopka: wersja z dopiskiem.
- Favicon (`public/favicon.svg`, 64×64): granatowy kwadrat `#091330`, czerwone "I" i białe "T".

### 4.5 Kształty

- Zaokrąglenie 6 px tylko na przyciskach i polach formularza. Wszystko inne ma ostre narożniki (arkusz, tabelka, kartka dokumentu).
- Linie 1 px w kolorach `--color-line` i `--color-line-strong`. Przewód schematu 2 px.
- Sekcje nie zasłaniają tła zmiennego (4.7): hero, usługi, współpraca i pytania są przezroczyste; o firmie i obszar mają nakładkę `rgb(255 255 255 / 0.03)` (klasa `sekcja-mgla`); kontakt i stopka `rgb(2 3 22 / 0.38)` (klasa `sekcja-cien`). Arkusz papieru w "O firmie", pola formularza i karty zostają kryjące. Odstęp pionowy sekcji: `clamp(4rem, 9vw, 7.5rem)`.
- Kontener: `width: min(100% - 2.5rem, 74rem)`.

### 4.6 Ruch

Na wejściu schematu usług w ekran: pozioma szyna na desktopie rysuje się od lewej (`scaleX`, 0,5 s), a symbole razem ze swoimi odcinkami przewodu kolejno "dostają napięcie" (`opacity 0.28 → 1`, opóźnienie rosnące co 0,22 s; od Etapu 5 przewód to odcinki w kolumnie symboli, 5.3, więc zapala się częściami wraz z symbolami — osobna animacja rysowania pionów 1,7 s znikła). Dzieje się raz. Tekst usług jest widoczny od początku, niezależnie od JS. Klasę startową animacji dodaje dopiero JS, więc bez JS schemat jest po prostu narysowany.

Poza tym tylko reakcje na działanie użytkownika: hover przycisków, obrót plusa w FAQ, wysuwany pasek "Zadzwoń". Żadnych wjazdów sekcji przy przewijaniu.

Etap 4b, przewód w marginesie (5.12) — jedyny ruch sterowany przewijaniem, w obie strony:

- Czubek przewodu: tipY = scrollY + 0,6 × wysokość okna. Odcinek pionowy skaluje się przez `transform: scaleY` (postęp = ułamek jego długości powyżej czubka, 0–1; przy przewijaniu w górę maleje i przewód się zwija). Załamanie poziome pojawia się, gdy czubek minie jego wysokość, i znika, gdy czubek wróci powyżej (`scaleX`, przejście CSS 0,12 s).
- Przerwa na granicy sekcji ma stany (poprawki 4b.1–4b.3) i domyślnie jest otwarta. Otwarta: przewód dochodzi tylko do góry przerwy, a wszystko poniżej jest schowane, nawet jeśli przewinięto dalej; w przerwie nie ma ani przewodu, ani punktu. Spięcie (0,7 s, na czasie, nie na przewijaniu): w pustej przerwie widać iskrę — cztery błyski opacity w 0,7 s w nierównym rytmie (0/1/0/1/0.4/1/0) i krótki rozbłysk pola pod spodem (opacity 0 → 0.35 → 0). Dopiero po iskrze mostek domyka przerwę (scaleY 0 → 1, 0,15 s) i razem z nim pojawia się punkt przykrywający łączenie; dopiero po punkcie przewód poniżej dogania pozycję przewijania przejściem transform 0,25 s i dalej znów idzie za przewijaniem. Powrót do stanu otwartego, gdy czubek cofnie się co najmniej 120 px powyżej przerwy; przy zwijaniu przewodu w górę nie ma iskry.
- Sekwencję spięcia odgrywa tylko przerwa, która w chwili minięcia przez czubek jest widoczna w oknie (4b.3). Przerwa minięta poza ekranem — także spięta, która w trakcie wyjechała z okna — domyka się natychmiast: mostek i punkt od razu, bez iskry, bez opóźnienia i bez przejść; gdy w jednej klatce czubek minął kilka przerw, wszystkie niewidoczne domykają się natychmiast, a sekwencję odgrywa najwyżej jedna, widoczna. Doganianie 0,25 s dostają tylko odcinki widoczne w oknie, odcinki powyżej okna stają od razu pełne. Przy starcie strony (kotwica w adresie, przywrócona pozycja przewijania) stan ustawia się od razu, bez iskier i pulsu: cichy start trwa 600 ms, każde zdarzenie scroll w jego trakcie (płynny dojazd do kotwicy) przedłuża go do 250 ms ciszy, twardy limit 2 s. Pozycje przerw w pętli pochodzą z gotowej geometrii, bez odczytów układu.
- Puls numeru telefonu (transform scale 1 → 1.04 → 1 w 0,3 s), gdy przewód dojdzie do numeru; ta sama blokada 120 px co przy iskrze.
- Jeden pasywny nasłuch scroll z requestAnimationFrame i wyjściem bez pracy, gdy tipY się nie zmienił. Geometria liczona poza pętlą: po załadowaniu, po `document.fonts.ready`, przy resize (z opóźnieniem) i przy zmianie wysokości treści (ResizeObserver na `<main>`, łapie np. otwarcie pytania w FAQ). W pętli tylko arytmetyka i zapis transform/opacity/klas, zero odczytów układu.
- Przy `prefers-reduced-motion`: przewód stoi narysowany od razu w całości (geometrię nadal ustawia JS), mostki i punkty widoczne, bez iskier i pulsu. Bez JS warstwa przewodu jest ukryta, a strona kompletna bez niej — przewód to ozdoba (poprawka 4b.2).

### 4.7 Tło zmienne z przewijaniem (Etap 5)

Na górze strony tło jest indygo z poświatą w prawym górnym rogu, a w miarę przewijania płynnie przechodzi w nasycony granat z niebieską łuną przy prawej krawędzi. Działa w obie strony.

- Jedna stała warstwa: `div.tlo` jako pierwsze dziecko `<body>`, `aria-hidden`, `pointer-events: none`, `position: fixed`, 100% × 100lvh (zapasowo 100vh), `z-index: -1` — pod całą treścią, nad tłem `html` (kolor bazowy `#060838` także na `html`, żeby odbicie przewijania na iOS nie zmieniało koloru).
- Cztery podwarstwy (absolutne, inset 0), każda to statyczny gradient malowany raz: `.tlo-baza` linear 180deg `#0a0d4a → #060838 55% → #04062a`; `.tlo-indygo` linear 168deg `#221a86 → #16126a 22% → #0a0d4a 52% → #060838 78% → #04062a`; `.tlo-poswiata` radial `112% 50% at 102% -2%`, `rgba(84,132,255,.56) → 0` przy 72%; `.tlo-luna` radial `105% 58% at 118% 66%`, `rgba(40,96,255,.58) → rgba(24,54,190,.28) 38% → 0` przy 72%, plus miękka smuga światła (`.tlo-smuga`, radial closest-side, obrót −40°, najjaśniejszy punkt poza prawą krawędzią ekranu). Bez `filter: blur`.
- Sterowanie przewijaniem (h = wysokość okna z cache, y = scrollY): `.tlo-indygo` i `.tlo-poswiata` opacity 1 przy y ≤ 0,2h, do 0 przy y ≥ 1,6h; `.tlo-luna` 0 przy y ≤ 0,6h, do 1 przy y ≥ 2,0h, w ostatnim 1h przed końcem strony spada do 0,6 i przez całą stronę przesuwa się translate3d od +10vh do −10vh. Przejścia wygładzone smoothstep, bez skoków.
- Wydajność: JS zmienia wyłącznie opacity/transform trzech podwarstw przez `element.style`, w tej samej pasywnej, dławionej przez rAF pętli co przewód (bez drugiego nasłuchu, zero odczytów układu w pętli); h i maksymalne przewinięcie liczone w pomiarze geometrii; `will-change: opacity, transform` na animowanych podwarstwach. Zakazy: `background-attachment: fixed`, animowane filter/backdrop-filter, zmienne CSS na `:root` w pętli, nowe biblioteki.
- Bez JS i przy `prefers-reduced-motion` tło statyczne: baza + indygo 0,55 + poświata 0,55 + łuna 0,45 (wartości domyślne w CSS; JS przejmuje sterowanie dopiero, gdy działa). Na podstronach (polityka, 404) tło stoi w wartościach domyślnych, bo skrypt mieszka w `index.astro`.
- Czytelność: tekst podstawowy min. 4,5:1 względem faktycznego tła w każdej sekcji, także pod łuną; czerwone elementy nie leżą na jasnoniebieskim.

## 5. Struktura strony

Kolejność: nagłówek, hero, usługi, o firmie, współpraca, obszar, pytania, kontakt, stopka. Jeden `<h1>`, każda sekcja ma `<h2>`, grupy i pozycje w sekcjach `<h3>` i `<h4>`. Sekcje nie mają nadtytułów ani numerów.

### 5.1 Nagłówek (sticky)

- Lewa: logo (link do góry strony, `aria-label="ITECH Usługi elektrotechniczne"`).
- Środek (od 1024 px): kotwice z `nav` w danych.
- Prawa: czerwony przycisk z ikoną słuchawki i numerem (poniżej 416 px sam napis "Zadzwoń"), na mobile obok przycisk menu (44×44, `aria-expanded`, `aria-controls`).
- Tło `rgb(6 8 56 / 0.96)` (półprzezroczysty nowy granat, jak pasek "Zadzwoń"), dolna linia 1 px. Bez `backdrop-filter`.
- Menu mobilne: panel pod nagłówkiem, duże linki (H3), zamyka się po kliknięciu linku.

### 5.2 Hero (`id="top"`), arkusz rysunkowy

```
mobile                               desktop (od 1024 px)
+--------------------------+         +-1------2------3------4------5------6-+
| Elektryk                 |        A| Elektryk                              |
| automatyk                |         | automatyk                             |
| Tomaszów Maz. i okolice  |        B| Tomaszów Mazowiecki i okolice         |
|                          |         |                                       |
| lead                     |        C| lead                   +-------------+|
| [Zadzwoń teraz: 504...]  |         | [Zadzwoń teraz] [Zap.] | tabelka     ||
| [Wyślij zapytanie]       |        D+------------------------+-------------+
| +----------------------+ |
| | tabelka rysunkowa    | |
| +----------------------+ |
+--------------------------+
```

- H1, trzy linie w jednym `<h1>`: `Elektryk` / `automatyk` (każda jako `display:block`, rola H1) oraz trzecia linia `Tomaszów Mazowiecki i okolice` w roli wąskiego dopisku (font-stretch 70%, weight 600, `clamp(1.25rem, 0.85rem + 1.9vw, 2.25rem)`, kolor `ink-2`). To ten sam układ co logo: szerokie nad wąskim.
- Klient zaproponował nagłówek "Elektryk Automatyk – Instalacje, Serwis Maszyn i Wsparcie B2B". Do H1 bierzemy z niego "Elektryk automatyk" (bez "i", decyzja klienta z 2.12.2026), a resztę przenosimy do leadu i tabelki. Powód: H1 ma zawierać miasto (Google) i mieścić się na telefonie w dwóch mocnych liniach.
- Lead: "Usługi elektryczne dla domów i firm oraz wsparcie techniczne dla przemysłu: instalacje, serwis maszyn, szafy sterownicze."
- Przyciski: czerwony "Zadzwoń teraz: 504 408 171" (`tel:`) i konturowy "Wyślij zapytanie" (`#kontakt`). Na mobile oba na pełną szerokość.
- Tabelka rysunkowa (`<dl>`, siatka dwukolumnowa z liniami 1 px, etykieta wąskim krojem w `ink-3`, wartość weight 600 w `ink`):
  - Wykonawca: mgr inż. Ireneusz Bykowski
  - Zakres: Instalacje, serwis maszyn, wsparcie B2B
  - Uprawnienia: SEP G1, do 1 kV
  - Teren: Tomaszów Mazowiecki i okolice
  - Telefon: 504 408 171 (link)
- Tło sekcji: siatka kreślarska z dwóch `linear-gradient` (linie 1 px, `rgb(91 147 255 / 0.075)`, oczko 2.5rem), wygaszona maską ku dołowi.
- Od 1024 px: treść w ramce 1 px (`line-strong`, padding 3.25rem), tabelka przyklejona do prawego dolnego rogu ramki i dzieląca z nią krawędzie, jak na prawdziwym rysunku. Nad górną krawędzią cyfry stref 1–6, przy lewej litery A–D (wąski krój, 0.72rem, `ink-3`, `aria-hidden`). Na mobile ramki i stref nie ma.

### 5.3 Usługi (`id="uslugi"`), schemat jednokreskowy z dwoma odpływami

- H2: "Zakres usług"
- Wstęp: "Wsparcie techniczne dla przemysłu i firm oraz usługi elektryczne dla domu i małego biznesu."
- Dane: `serviceGroups`, dwie grupy po cztery pozycje, dokładnie tak, jak podał klient. Grupa: H3 z nazwą i wąski dopisek (`note`) w `ink-3`. Pozycja: symbol na przewodzie, H4 z nazwą (wygląd roli H3 z 4.3) i jedno zdanie opisu.
- Mobile: jeden przewód 2 px `--color-faza` przez całą sekcję, przez środek kolumny symboli (56 px). Kolejno od góry: element zasilania, grupa 1 (nagłówek obok czerwonego węzła r5 na przewodzie, potem cztery pozycje), grupa 2 (tak samo). Bez symbolu uziemienia na końcu: przewód przechodzi w przewód marginesu (5.12).
- Desktop (od 1024 px): na górze element zasilania i pozioma szyna 2 px `--color-faza` na szerokość obu kolumn. Z szyny schodzą dwa pionowe przewody, po jednym na grupę; prawy kończy się symbolem uziemienia, lewy biegnie do dołu schematu (kolumna grupy 1 rozciągnięta do wysokości wiersza przez `lg:self-stretch`) i przechodzi w przewód marginesu (5.12). Dwie równe kolumny, odstęp 4rem, kolumna symboli 64 px.
- Pozycje rozdziela linia 1 px, która zaczyna się za kolumną symbolu. Przewód w kolumnie symboli to odcinki nad i pod każdym symbolem (pseudoelementy rozciągniętej kolumny `.sym`); od Etapu 5 nic nie maskuje przewodu kolorem, bo tło strony jest gradientem (4.7). Pierwszy symbol (zasilanie) bez odcinka nad sobą, uziemienie bez odcinka pod sobą, a kolumna grupy 1 na desktopie kończy się ogonem (`.przewod-ogon`) do dołu schematu.
- Symbole: `viewBox="0 0 56 56"`, kreska 2 px, `fill="none"`, końcówki zaokrąglone. Odcinki przewodu wewnątrz symbolu w `--color-faza`, sam symbol w `currentColor` (`ink`):

| Klucz | Gdzie | Rysunek |
|---|---|---|
| `cewka` | Utrzymanie ruchu | przewód 28,0→28,17; prostokąt x13 y17 30×22; przewód 28,39→28,56; linia przerywana (43,28)→(55,28) |
| `zwarcie` | Awarie maszyn i linii, Usuwanie awarii | przewód 28,0→28,56; błyskawica `52,7 40,23 47,25 34,41` z grotem `34,32 34,41 43,40` |
| `wylacznik` | Szafy sterownicze, Rozdzielnice | przewód 28,0→28,15; krzyżyk (24,11)–(32,19) i (32,11)–(24,19); styk ruchomy (28,41)→(16,19); przewód 28,41→28,56 |
| `silnik` | Uruchamianie i relokacja maszyn | przewód 28,0→28,12; okrąg (28,28) r16; litera M `20,36 20,21 28,31 36,21 36,36`; przewód 28,44→28,56 |
| `rozgalezienie` | Instalacje elektryczne | przewód 28,0→28,56; węzeł (28,28) r4 wypełniony czerwienią; trzy odgałęzienia do (48,14), (50,28), (48,42) zakończone kółkami r3 |
| `lampa` | Podłączanie urządzeń | przewód 28,0→28,12; okrąg (28,28) r16; krzyż (17,17)–(39,39) i (39,17)–(17,39); przewód 28,44→28,56 |

- Symbole `zrodlo` i `miernik` z Etapu 1 wychodzą z użycia. Usuń je z `ServiceSymbol.astro`.
- Góra schematu (56×44): przewód i trzy ukośne kreski w poprzek (oznaczenie trzech faz): (21,14)–(35,8), (21,22)–(35,16), (21,30)–(35,24). Obok podpis wąskim krojem: "zasilanie 230/400 V".
- Dół schematu, tylko prawy przewód na desktopie (56×44): przewód 28,0→28,20 i symbol uziemienia: (14,20)–(42,20), (19,27)–(37,27), (24,34)–(32,34).
- Ruch: sekcja 4.6.

### 5.4 Dla kogo: usunięte w Etapie 2

Sekcję zastąpił podział usług na dwie grupy (5.3). Komponent `Audience.astro`, dane `audiences` i ich style usuwamy.

### 5.5 O firmie (`id="o-firmie"`)

- H2: "Jedna osoba odpowiada za całość"
- Nakładka `sekcja-mgla` (4.5).
- Wstęp: "ITECH to działalność, którą prowadzę osobiście: mgr inż. Ireneusz Bykowski, elektryk automatyk z Tomaszowa Mazowieckiego."
- Trzy wyróżniki z danych (`reasons`): H3 i jedno zdanie, jeden pod drugim, rozdzielone linią 1 px. Bez ikon, bez kart, bez numerów.
- Układ (Etap 6b): desktop (od 1024 px) dwie kolumny — po lewej nagłówek, wstęp i wyróżniki, po prawej grafika od klienta, wyrównana do góry wstępu, kolumna 45% szerokości (odstęp 4rem). Telefon i tablet: grafika na pełną szerokość treści, między wstępem a wyróżnikami.
- Grafika `src/assets/o-firmie.jpg` (wersja od 11.12.2026 bez logo i haseł, 1309×736) zastępuje dawny arkusz papieru: bez obrotu, cienia, zaokrągleń i ramki, naturalne proporcje bez przycinania. Komponent `Image` z `astro:assets`: format webp, szerokości 480/720/1080/1309, `sizes` wg kolumny (36rem / 49vw / 109vw − 2.72rem — wartości ×1,09, bo obraz jest powiększony), `width`/`height` ze źródła (bez przesunięć układu), `loading="lazy"`, `decoding="async"`. Alt: "Mierniki, zasilacz i torba z narzędziami elektryka na tle rozdzielnicy – ITECH".
- Wtopienie w tło (poprawka 6c): maska CSS wygasza wszystkie cztery boki do przezroczystości (linear-gradient poziomy: przezroczyste 0 → kryjące 13–87% → przezroczyste 100%; pionowy: 15–85%; `mask-composite: intersect` + odpowiedniki -webkit-). Pod obrazem poświata: pseudoelement większy od niego (inset −22% w pionie i −18% w poziomie), `radial-gradient(closest-side, rgba(64,124,255,.50) → rgba(40,90,240,.22) 55% → przezroczyste)`, bez `filter: blur` i bez animacji. Obraz powiększony przez `transform: scale(1.09)` (widoczna część zajmuje tyle miejsca, co przed wygaszeniem; pudełko układu bez zmian). Sekcja `#o-firmie` ma `overflow-x: clip`, żeby poświata i powiększenie nie powodowały poziomego przewijania.
- Protokół z pomiarów nadal nie wraca, dopóki klient nie potwierdzi pomiarów jako usługi (sekcja 12).

### 5.6 Współpraca (`id="wspolpraca"`)

- H2: "Jak wygląda współpraca"
- `<ol>` z czterech kroków (`steps`). Tu numery są uzasadnione, bo to kolejność: duże czerwone cyfry 1–4 (rola H1, 2.6rem mobile, 3.4rem desktop), H3 i akapit.
- Mobile: kroki jeden pod drugim, cyfra po lewej. Desktop: cztery kolumny, nad nimi wspólna linia 2 px z niebieskim punktem na początku każdego kroku. Tło przezroczyste (4.5).

### 5.7 Obszar (`id="obszar"`)

- H2: "Gdzie pracuję"
- Nakładka `sekcja-mgla` (4.5).
- Tekst: "Jako elektryk automatyk działam na terenie Tomaszowa Mazowieckiego i okolic. Dla firm i zakładów produkcyjnych możliwe są także dalsze wyjazdy."
- Lista miejscowości (Tomaszów Mazowiecki + wszystkie z `towns`), wąskim krojem, w linii, rozdzielona kreskami 1 px.
- Obok schemat zasięgu, inline SVG generowany z danych:
  - `viewBox="-200 -190 400 380"`, środek (0,0) = Tomaszów, skala 5 px na km.
  - Przeliczenie: `x = (lon - lon0) * 69.26 * 5`, `y = -(lat - lat0) * 111.2 * 5`.
  - Okręgi r = 50, 100, 150 (10, 20, 30 km), kreska 1 px `line-strong`, zewnętrzny przerywany. Podpisy "10 km", "20 km", "30 km" przy osi północnej: `text-anchor="end"`, x = -5, y = -(r + 5), 11 px, `ink-3`.
  - Cienki krzyż osi przez środek (`line`).
  - Środek: czerwony punkt r5 i podpis "Tomaszów Mazowiecki" nad nim (bold, `ink`, 13 px, wyśrodkowany, y = -16).
  - Miejscowości: punkty r3.5 w `wire-soft`. Podpis 13 px tylko tam, gdzie pole `label` w danych wskazuje stronę (`left`, `right`, `top`); pozostałe punkty bez podpisu, bo leżą zbyt blisko środka (są na liście obok).
  - `role="img"` i `aria-label` z opisem: "Schemat okolicy: Tomaszów Mazowiecki i miejscowości w promieniu 30 km".

### 5.8 Pytania (`id="pytania"`)

- H2: "Częste pytania"
- Pięć `<details>` z danych (`faq`), wspólny atrybut `name="pytania"` (otwarte naraz jedno). `summary` bez domyślnego znacznika, po prawej plus w `wire-soft`, który po otwarciu obraca się o 45°. Linie 1 px między pytaniami. Szerokość do 52rem. Tło przezroczyste (4.5).

### 5.9 Kontakt (`id="kontakt"`)

- Nakładka `sekcja-cien` (4.5, także na stopce), górna krawędź 2 px `--color-faza`.
- H2: "Zadzwoń albo opisz zlecenie"
- Tekst: "Najszybciej przez telefon. Jeśli wygodniej napisać, wystarczy kilka zdań w formularzu, a oddzwonię."
- Numer jako duży link `tel:` (rola H1, rozmiar z 4.3).
- Pod numerem adres e-mail jako link `mailto:` (weight 600, `wire-soft`, podkreślenie 1 px), niżej dane: pełna nazwa firmy, adres, NIP.
- Formularz: sekcja 8.
- Desktop: dwie kolumny (tekst i numer, obok formularz). Mobile: jedna pod drugą.

### 5.10 Stopka

- Logo w wersji z dopiskiem (szer. ok. 11.5rem).
- Kolumny: Dane firmy (pełna nazwa, adres, NIP, REGON), Kontakt (telefon, e-mail i adres www "elektryktomaszowmaz.pl" jako link do strony — adres z `Astro.site`, czyli z `SITE_URL`; Etap 6), Na stronie (kotwice).
- Dolna linia: "© 2026 ITECH Usługi elektrotechniczne", link "Polityka prywatności i RODO" (brzmienie klienta), "Realizacja: Connectiva Studio" (link do https://connectiva.studio, `rel="noopener"`).
- Na mobile dodatkowy dolny odstęp, żeby pasek "Zadzwoń" niczego nie zasłaniał.

### 5.11 Pasek "Zadzwoń" (tylko poniżej 832 px)

- Przyklejony do dołu ekranu: czerwony "Zadzwoń" (ok. 2/3 szerokości) i konturowy "Napisz" (`#kontakt`). Uwzględnia `env(safe-area-inset-bottom)`.
- Wysuwa się (`transform: translateY`), gdy przyciski z hero znikną z ekranu, i chowa się, gdy widać sekcję kontaktu. Sterowanie przez IntersectionObserver.

### 5.12 Przewód w lewym marginesie (Etap 4b)

Czerwony przewód 2 px (`--color-faza`) jest przedłużeniem lewego przewodu schematu usług: schodzi 24 px pod jego koniec (dół kontenera sekcji usług), odbija w lewo do marginesu i biegnie lewą stroną strony do numeru telefonu w sekcji kontaktu. Rozwija się przy przewijaniu w dół i zwija w górę (ruch w 4.6).

- Trasa: gdy lewy margines (od krawędzi okna do kontenera) ma co najmniej 56 px (media `81rem`), przewód biegnie w pasie 24 px między liniami xA = lewa krawędź kontenera − 16 px i xB = − 40 px. W każdej sekcji idzie pionowo jedną z linii (usługi xA, o firmie xB, współpraca xA, obszar xB, pytania xA, kontakt xB), a 16 px pod każdą granicą sekcji przeskakuje poziomo na drugą (załamanie). Przy węższym marginesie idzie prosto w połowie marginesu, bez załamań.
- Na każdej granicy sekcji (usługi/o-firmie, o-firmie/współpraca, współpraca/obszar, obszar/pytania, pytania/kontakt) przerwa 18 px wyśrodkowana na granicy: mostek 18 px i punkt r4 w `--color-wire-soft` na przewodzie. Iskra w `--color-ink`, wyśrodkowana na przerwie: błyskawica SVG (łamana zygzakiem, ok. 26 px wysokości), cztery krótkie kreski rozchodzące się na boki i pod spodem koło r12 jako rozbłysk; tylko opacity i transform, bez filtrów, cieni i blur. Pudełko iskry 32×32 px, na wąskim marginesie 20×20 px, żeby mieściło się w pasie 0–20 px od krawędzi okna i nie wchodziło na tekst. Stany przerwy opisane w 4.6.
- Koniec: w kontakcie przewód schodzi do wysokości środka dużego numeru, na szerokim marginesie dochodzi poziomo do 8 px przed lewą krawędzią numeru i kończy się węzłem r4 w `--color-faza` tuż przed numerem; numer robi wtedy jeden puls. Przewód nigdy nie nachodzi na tekst, pola ani przyciski.
- Budowa (poprawka 4b.2): JEDNA warstwa `WireLayer.astro` na całą stronę, w `<main>` (`position:relative`): `.pw-warstwa` z `position:absolute; inset:0; z-index:10; pointer-events:none`, `aria-hidden`. Warstwa leży nad tłami wszystkich sekcji (z-index wyższy niż sekcje, niższy niż nagłówek z-50 i pasek "Zadzwoń" z-40), a przewód biegnie tylko w marginesie, więc nie zasłania treści. Żaden przodek warstwy nie ma overflow, contain ani clip-path. Wszystkie odcinki, mostki, punkty, iskry i końcówka są dziećmi warstwy.
- W warstwie jest po jednym pasku `.pw` na sekcję (od usług do kontaktu): top/height paska ustawia JS z prostokąta sekcji, a układ wewnątrz paska liczy CSS jak dotąd (lewa krawędź kontenera = `max(1.25rem, 50% - 37rem)`, koniec przewodu usług = dół paska minus `clamp(4rem, 9vw, 7.5rem)`). Przewód składa się z prostych odcinków (divy): pionowe `scaleY` z `transform-origin: top`, poziome `scaleX` od strony, z której przychodzi przewód. Żadnego stroke-dashoffset ani zmian width/height/top/left w pętli przewijania.
- Końcówka przy numerze (klasy `pw-koncowy-pion`, `pw-koncowy-poziom`, `pw-wezel`) to dzieci warstwy; wszystkie jej położenia ustawia JS z pomiaru akapitu numeru i linii marginesu.
- Bez JS warstwa jest ukryta (`visibility: hidden`, zdejmowane klasą `pw-gotowa` po pierwszym pomiarze); strona jest kompletna bez przewodu. Skrypt: jeden `<script is:inline>` w `index.astro` (4.6).

## 6. Treści: `src/data/site.ts`

Jedno źródło prawdy. Sekcje, meta tagi i dane strukturalne czytają z tego pliku. Wersja z Etapu 2, podmień cały plik dosłownie:

```ts
// Jedno źródło prawdy dla treści strony ITECH.
// Stąd biorą dane: sekcje strony, meta tagi i dane strukturalne (schema.org).
// Zmiana telefonu, usług czy miejscowości = zmiana tylko w tym pliku.
// Treści usług i wyróżników pochodzą od klienta (30.11.2026), patrz SPEC.md sekcja 14.

export const site = {
  // false = strona ma "noindex" (etap podglądu dla klienta).
  // Zmień na true dopiero w dniu startu na docelowej domenie.
  indexable: false,

  // Klucz formularza z web3forms.com (generowany na adres e-mail klienta).
  web3formsKey: 'TODO_WEB3FORMS_KEY',

  brand: 'ITECH',
  name: 'ITECH Usługi elektrotechniczne',
  legalName: 'ITECH Usługi elektrotechniczne Ireneusz Bykowski',
  owner: 'Ireneusz Bykowski',
  ownerTitle: 'mgr inż.',

  phone: '504 408 171',
  phoneE164: '+48504408171',
  email: 'ireneuszbykowski@o2.pl',

  street: 'ul. Dzieci Polskich 1 m. 45',
  postalCode: '97-200',
  city: 'Tomaszów Mazowiecki',
  region: 'łódzkie',
  nip: '773-170-82-66',
  regon: '101442317',

  credential: 'SEP G1: eksploatacja i dozór do 1 kV, pomiary',

  title: 'Elektryk automatyk Tomaszów Mazowiecki – ITECH',
  description:
    'Elektryk automatyk z Tomaszowa Mazowieckiego: instalacje, rozdzielnice, usuwanie awarii, szafy sterownicze i serwis maszyn. SEP G1. Tel. 504 408 171.',
};

export const nav = [
  { href: '#uslugi', label: 'Usługi' },
  { href: '#o-firmie', label: 'O firmie' },
  { href: '#wspolpraca', label: 'Współpraca' },
  { href: '#obszar', label: 'Obszar' },
  { href: '#pytania', label: 'Pytania' },
  { href: '#kontakt', label: 'Kontakt' },
];

export type SymbolKind = 'cewka' | 'zwarcie' | 'wylacznik' | 'silnik' | 'rozgalezienie' | 'lampa';

// Zakres usług w dwóch grupach, tak jak podał klient.
// name = krótka nazwa (nagłówek), text = brzmienie klienta.
export const serviceGroups: {
  id: string;
  name: string;
  note: string;
  items: { symbol: SymbolKind; name: string; text: string }[];
}[] = [
  {
    id: 'przemysl',
    name: 'Dla przemysłu i firm',
    note: 'Współpraca B2B',
    items: [
      {
        symbol: 'cewka',
        name: 'Utrzymanie ruchu',
        text: 'Wsparcie działów utrzymania ruchu.',
      },
      {
        symbol: 'zwarcie',
        name: 'Awarie maszyn i linii',
        text: 'Diagnostyka i usuwanie awarii elektrycznych maszyn i linii produkcyjnych.',
      },
      {
        symbol: 'wylacznik',
        name: 'Szafy sterownicze',
        text: 'Prefabrykacja, montaż i modernizacja szaf sterowniczych.',
      },
      {
        symbol: 'silnik',
        name: 'Uruchamianie i relokacja maszyn',
        text: 'Pomoc przy uruchamianiu i relokacji maszyn.',
      },
    ],
  },
  {
    id: 'dom',
    name: 'Dla domu i małego biznesu',
    note: 'Klienci prywatni i małe firmy',
    items: [
      {
        symbol: 'rozgalezienie',
        name: 'Instalacje elektryczne',
        text: 'Wykonywanie, modernizacja i naprawa instalacji elektrycznych.',
      },
      {
        symbol: 'wylacznik',
        name: 'Rozdzielnice',
        text: 'Składanie, wymiana i porządkowanie rozdzielnic elektrycznych.',
      },
      {
        symbol: 'zwarcie',
        name: 'Usuwanie awarii',
        text: 'Szybkie usuwanie awarii elektrycznych.',
      },
      {
        symbol: 'lampa',
        name: 'Podłączanie urządzeń',
        text: 'Oświetlenie, płyty indukcyjne, bramy, siłowniki.',
      },
    ],
  },
];

// Trzy wyróżniki podane przez klienta. Nagłówki są jego, rozwinięcia nasze (do akceptacji).
export const reasons = [
  {
    name: 'Bezpośredni kontakt',
    text: 'Kto dzwoni pod numer z tej strony, rozmawia z osobą, która przyjedzie na miejsce i wykona pracę.',
  },
  {
    name: 'Elastyczna forma współpracy',
    text: 'Jednorazowe zlecenie, doraźna pomoc przy awarii albo stałe wsparcie działu utrzymania ruchu.',
  },
  {
    name: 'Uprawnienia SEP G1',
    text: 'Świadectwa kwalifikacyjne w zakresie eksploatacji i dozoru do 1 kV, obejmujące pomiary.',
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
    name: 'Odbiór',
    text: 'Sprawdzam działanie, omawiam wykonane prace i wystawiam fakturę.',
  },
];

// Współrzędne przybliżone, służą wyłącznie do schematu w sekcji "Obszar".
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
    a: 'Na terenie Tomaszowa Mazowieckiego i okolic. Dla firm i zakładów produkcyjnych możliwe są także dalsze wyjazdy, po uzgodnieniu.',
  },
  {
    q: 'Ile kosztuje usługa i jak wygląda wycena?',
    a: 'Cena zależy od zakresu prac. Proste zlecenia często da się wycenić przez telefon, większe po oględzinach na miejscu.',
  },
  {
    q: 'Jakie ma Pan uprawnienia?',
    a: 'Świadectwa kwalifikacyjne SEP G1 w zakresie eksploatacji i dozoru do 1 kV, obejmujące pomiary.',
  },
  {
    q: 'Czy współpracuje Pan z firmami?',
    a: 'Tak, jestem otwarty na współpracę B2B. Wspieram działy utrzymania ruchu: diagnozuję i usuwam awarie elektryczne maszyn i linii produkcyjnych, buduję i modernizuję szafy sterownicze, pomagam przy uruchamianiu i relokacji maszyn.',
  },
  {
    q: 'Czy otrzymam fakturę?',
    a: 'Tak. ITECH to zarejestrowana działalność gospodarcza (NIP 773-170-82-66), a na wykonane prace wystawiam fakturę.',
  },
];
```

Zasady języka: pierwsza osoba liczby pojedynczej (klient sam pisze "działam"), prosty polski bez żargonu sprzedażowego, bez obietnic nie do sprawdzenia (żadnych "najlepszy", "24/7", liczby lat doświadczenia, opinii czy liczb realizacji, dopóki klient ich nie poda).

## 7. SEO

Główne frazy: elektryk Tomaszów Mazowiecki, automatyk Tomaszów Mazowiecki, usługi elektryczne, instalacje elektryczne, rozdzielnice elektryczne, awarie elektryczne, szafy sterownicze, utrzymanie ruchu, serwis maszyn, relokacja maszyn, plus nazwy okolicznych miejscowości.

W kodzie:
- `<html lang="pl">`, `<title>` i `description` z `site`, jeden H1 z frazą usługi i miastem.
- `<link rel="canonical">` budowany z `Astro.site`.
- `<meta name="robots">`: gdy `site.indexable` jest `false`, wartość `noindex, nofollow` (etap podglądu). Gdy `true`: `index, follow, max-image-preview:large`.
- Open Graph i Twitter Card: `og:type=website`, `og:locale=pl_PL`, `og:site_name`, tytuł, opis, URL, obraz `/og-image.png` 1200×630 z wymiarami i altem, `twitter:card=summary_large_image`.
- `theme-color` `#16126a` (górne indygo tła, Etap 5), `format-detection` `telephone=no`.
- Dane strukturalne JSON-LD, jeden `@graph`:
  - `Electrician` (`@id` = adres strony + `#firma`): `name`, `legalName`, `url`, `telephone` (+48…), `image`, `description`, `email`, `founder` (Person, `honorificPrefix: "mgr inż."`, `hasCredential`: EducationalOccupationalCredential o nazwie "Świadectwo kwalifikacyjne SEP G1: eksploatacja i dozór do 1 kV"), `address` (PostalAddress: ulica, kod, miasto, region, `PL`), `areaServed` (City dla Tomaszowa i każdej miejscowości), `taxID` (NIP bez kresek), `knowsAbout` (nazwy pozycji z obu grup), `hasOfferCatalog` (OfferCatalog z dwoma podkatalogami, po jednym na grupę z `serviceGroups`: `Offer` → `itemOffered: Service` z nazwą i opisem). Bez `geo`, bez `openingHours`, bez `aggregateRating`, dopóki nie ma potwierdzonych danych.
  - `WebSite` (`inLanguage: "pl-PL"`, `publisher` wskazuje na firmę).
  - `FAQPage` z pytań w danych.
- `@astrojs/sitemap` oraz `src/pages/robots.txt.ts`: robots.txt zależy od tej samej flagi `site.indexable` co meta robots (poprawka 7) — przy `true`: `User-agent: *`, `Allow: /`, linia `Sitemap:` z adresem z `Astro.site`; przy `false`: `Disallow: /`. Oba sygnały zawsze zgodne.
- `src/pages/404.astro` (noindex) z linkiem do strony głównej i numerem telefonu.
- `public/_headers` dla Cloudflare Pages: długi cache dla `/_astro/*` (`public, max-age=31536000, immutable`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`.
- `public/og-image.png` 1200×630 i `public/apple-touch-icon.png` 180×180: wygeneruj skryptem `scripts/make-images.mjs` z użyciem `sharp` (jest w zależnościach Astro) z SVG złożonego z samych kształtów logo, granatowego tła z siatką i tekstów w kroju Arial (systemowy, więc renderuje się wszędzie): dopisek "Usługi elektrotechniczne", "Elektryk automatyk", "Tomaszów Mazowiecki i okolice", "tel. 504 408 171".

Poza kodem (Etap 5): wizytówka Google (Profil Firmy), Search Console z mapą witryny, te same dane firmy wszędzie, gdzie firma jest wpisana, prośba o opinie po zleceniach. Uczciwie wobec klienta: jedna strona nie gwarantuje pozycji; o widoczności lokalnej w dużej mierze decyduje wizytówka Google i opinie.

## 8. Formularz kontaktowy

- Web3Forms: `action="https://api.web3forms.com/submit"`, `method="POST"`. Ukryte pola: `access_key` (z `site.web3formsKey`), `subject` ("Zapytanie ze strony ITECH"), `from_name` ("Strona ITECH"), pułapka na boty `botcheck` (ukryty checkbox).
- Pola:
  1. "Imię i nazwisko lub firma" (`name`, wymagane, `autocomplete="name"`)
  2. "Telefon" (`phone`, wymagane, `type="tel"`, `autocomplete="tel"`, `inputmode="tel"`)
  3. "E-mail" z dopiskiem "(opcjonalnie)" (`email`, `type="email"`)
  4. "Czego dotyczy zlecenie" (`topic`, `<select>`): Instalacja elektryczna, Rozdzielnica, Awaria, Podłączenie urządzeń, Szafa sterownicza, Maszyny i utrzymanie ruchu, Inne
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

1. Administrator: ITECH Usługi elektrotechniczne Ireneusz Bykowski, ul. Dzieci Polskich 1 m. 45, 97-200 Tomaszów Mazowiecki, NIP 773-170-82-66, tel. 504 408 171, e-mail ireneuszbykowski@o2.pl.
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
src/components/ Logo, Header, Hero, Services, ServiceSymbol, About, Process, Area, Faq, Contact, Footer, CallBar
src/pages/     index.astro  polityka-prywatnosci.astro  404.astro  robots.txt.ts
```

Style: tokeny w `@theme`, klasy komponentów w `@layer components` w `global.css`, narzędzia Tailwind w znacznikach do prostego układu. Uwaga na specyficzność: nie mieszać selektorów typu `.sekcja p` z klasami narzędziowymi, które miałyby je nadpisywać.

## 11. Etapy

Jeden etap naraz. Po każdym: `npm run build`, podsumowanie, STOP. Commit robi Jakub po sprawdzeniu na telefonie.

**Etap 1: projekt wstępny (cała strona).** Wykonany 30.11.2026. Odstępstwa zapisane w sekcji 14.

**Etap 2: treści od klienta.** Strona ma mówić to, co klient przysłał w pliku z 30.11.2026. Zakres:

1. Podmień cały `src/data/site.ts` na wersję z sekcji 6.
2. Hero według 5.2: nowy H1, lead, przycisk "Zadzwoń teraz: 504 408 171", tabelka z wierszem "Uprawnienia", nowy rozmiar H1 z 4.3.
3. Usługi według 5.3: dwie grupy, dwa odpływy schematu, sześć symboli z tabeli (dwa nowe: `silnik`, `lampa`; dwa do usunięcia: `zrodlo`, `miernik`).
4. Usuń sekcję "Dla kogo" (5.4) razem z komponentem i stylami.
5. O firmie według 5.5: wstęp, trzy wyróżniki z `reasons`, kartka bez tytułu i tabeli, z podpisem "Wykonał:".
6. Obszar według 5.7 (nowy nagłówek i tekst). Współpraca i Pytania biorą nowe teksty z danych.
7. Kontakt i stopka według 5.9 i 5.10: e-mail jako `mailto:`, link "Polityka prywatności i RODO".
8. SEO według 7: `email` i `hasCredential` w JSON-LD, katalog usług z dwóch grup, nowe teksty na obrazie OG (uruchom ponownie `scripts/make-images.mjs`).
9. Formularz: nowe opcje listy "Czego dotyczy zlecenie" (sekcja 8). Polityka prywatności: e-mail administratora (sekcja 9).
10. Porządek w repo: dopisz `.claude/` do `.gitignore` i wykonaj `git rm -r --cached .claude` (tylko indeks, bez commita).

Kryteria odbioru Etapu 2:
- `npm run build` przechodzi bez błędów i ostrzeżeń.
- Przy szerokości 320, 360, 390, 768, 1024 i 1440 px nie ma poziomego przewijania, a linia "i automatyk" w H1 mieści się bez łamania.
- W `dist/index.html` jest dokładnie jeden `<h1>`, `noindex` w meta robots, JSON-LD parsuje się i zawiera `email`, a wszystkie kotwice z nawigacji mają swoje `id`.
- Na stronie nie ma już słów: "PLC", "falownik", "protokół", "pomiary okresowe", "aluminiow", "przepięciow" (wyszukaj w `dist/`). Słowo "pomiary" występuje wyłącznie przy uprawnieniach SEP G1.
- Wszystkie teksty zgadzają się z SPEC co do litery. Nic nie zostało dopisane.
- Schemat usług czytelny bez JS; na desktopie dwa przewody wychodzą z jednej szyny.

**Etap 3: poprawki po rozmowie z klientem.** Otwarte punkty z sekcji 12 oraz zdjęcia, gdy klient je przyśle (sekcja "Realizacje" między "O firmie" a "Współpraca").

**Etap 4: ruch.** Dodatkowe animacje w granicach zasad z 3 i 4.6, test na prawdziwym telefonie rozstrzyga.

**Etap 5: start.** Sekcja 13.

## 12. Ustalenia z klientem

Potwierdzone plikiem klienta z 30.11.2026:

- Zakres usług: dwie grupy po cztery pozycje (sekcja 6). Obsługuje i przemysł, i klientów prywatnych, sam nazywa się "Elektryk Automatyk", więc fraza "elektryk" jest uzasadniona.
- Uprawnienia: SEP G1, eksploatacja i dozór do 1 kV, z pomiarami.
- Pisze w pierwszej osobie ("działam"), wyróżnik "Bezpośredni kontakt". Teksty zostają w pierwszej osobie.
- Teren: Tomaszów Mazowiecki i okolice, możliwe wyjazdy B2B.
- Stopka: pełna nazwa, adres z ulicą, NIP, REGON, telefon i e-mail. Adres i e-mail są więc jawne.
- Zdjęcia dośle później.

Nadal otwarte, do omówienia przy pokazaniu projektu:

1. Czy wykonuje pomiary z protokołem jako osobną usługę. Ma uprawnienia obejmujące pomiary, ale nie wpisał pomiarów do zakresu. Jeśli tak, wraca usługa "Pomiary" i kartka z protokołem.
2. Lista miejscowości i okręgi 10, 20, 30 km na schemacie okolicy: nasze założenie.
3. "Elastyczna forma współpracy": nagłówek jest klienta, rozwinięcie nasze (jednorazowe zlecenie, pomoc doraźna, stałe wsparcie utrzymania ruchu). Czy trafne.
4. Sekcje dopisane przez nas, których klient nie miał w szkielecie: Współpraca (cztery kroki) i Pytania. Do akceptacji albo skrócenia.
5. Nagłówek: zamknięte decyzją klienta 2026-12-02. H1 brzmi "Elektryk automatyk", bez "i"; reszta jego propozycji w leadzie i tabelce (uzasadnienie w 5.2).
6. Godziny, w których odbiera telefon.
7. Logo: zamknięte decyzją klienta 2026-12-02. Litera "I" bez ścięcia, jako prostokąt (sekcja 4.4).
8. Domena.
9. Zgoda na podpis "Realizacja: Connectiva Studio" w stopce.

## 13. Start na domenie (Etap 5)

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
- 2026-11-30, Etap 1, przyjęte odstępstwa wykonawcze: (1) Tailwind skanuje tylko `src/`; (2) przycisk telefonu w nagłówku poniżej 416 px ma mniejszy poziomy padding, żeby nagłówek mieścił się na 320 px; (3) pasek "Zadzwoń" ma tło `navy-950` z kryciem 0.96 i górną linię 1 px; (4) drobne teksty-spoiwo spoza SPEC: treść strony 404, nagłówki punktów polityki, etykiety aria; (5) `aria-hidden` obejmuje całą kartkę dokumentu; (6) kotwice mają `scroll-margin-top: 5.5rem`.
- 2026-11-30, treści od klienta: klient przysłał szkielet tekstów. Usługi przechodzą z sześciu pozycji "po drodze prądu" na dwie grupy po cztery pozycje w jego brzmieniu. Znikają pozycje, których nie podał: zasilanie i przyłącza, PLC i falowniki, pomiary i przeglądy.
- 2026-11-30: H1 zmieniony na "Elektryk i automatyk" z miastem w trzeciej linii. Nagłówek klienta w całości byłby za długi na telefon i nie zawierał miasta.
- 2026-11-30: Sekcja "Dla kogo" usunięta, bo dubluje podział usług na dwie grupy.
- 2026-11-30: Kartka w "O firmie" przestaje być protokołem z pomiarów. Zostaje neutralny dokument z pieczątką, dopóki klient nie potwierdzi pomiarów jako usługi.
- 2026-11-30: E-mail klienta jest publiczny (sam podał go do stopki), więc trafia do danych strony i do repo.
- 2026-11-30, poprawka 2.1: po usunięciu "Dla kogo" trzy sekcje z rzędu miały tło `navy-900`, więc tła idą teraz na przemian: hero i usługi `navy-900`, o firmie `navy-850`, współpraca `navy-900`, obszar `navy-850`, pytania `navy-900`, kontakt `navy-950` (zapisane w 4.5, poprawione w 5.5–5.8). Pola symboli schematu zostają na `navy-900`, bo sekcja usług nie zmienia tła.
- 2026-11-30, Etap 2, przyjęte odstępstwa wykonawcze: (1) kafle symboli bez pionowego paddingu, żeby odcinki przewodu wewnątrz symboli stykały się z przewodem w tle; (2) węzeł r5 przy nagłówku grupy widoczny także na desktopie, jako punkt odgałęzienia od szyny; (3) kolumny grup na desktopie mają różne długości, a uziemienie stoi tuż po ostatniej pozycji grupy; (4) rozmieszczenie i wielkości tekstów na obrazie OG to wybór wykonawczy (SPEC podaje tylko treści napisów).
- 2026-11-30, poprawka 2.2: (1) lista miejscowości w "Gdzie pracuję" bez kreski na początku zawiniętej linii: opakowanie z `overflow: hidden`, lista z `margin-left: calc(-0.8rem - 1px)`, każdy element z `border-left` 1 px i `padding-left` 0.8rem, bez pseudo-elementów; (2) hero od 1024 px: lead i przyciski tworzą jeden blok (odstęp 1.75rem), wyrównany do dołu ramki obok tabelki.
- 2026-12-02, Etap 3 runda 1, poprawki klienta: (1) wszędzie "elektryk automatyk" bez "i" (H1, title, description, O firmie, Obszar, obraz OG); najdłuższa linia H1 to teraz "automatyk" (6,70 em, zmierzone), więc dzielnik w `.t-h1` zmienia się z 7.5 na 6.9, limit 6.5rem bez zmian (4.3); (2) litera "I" sygnetu bez ścięcia, jako prostokąt 28×100 (`Logo.astro`, `favicon.svg`, `scripts/make-images.mjs`; obrazy OG i apple-touch wygenerowane ponownie); (3) FAQ bez pytania "Co zrobić, gdy dojdzie do awarii?" — zostaje pięć pytań; (4) pytanie "Czy współpracuje Pan z zakładami produkcyjnymi?" zastąpione pytaniem "Czy współpracuje Pan z firmami?" z odpowiedzią o otwartości na współpracę B2B. Wpisy z 2026-11-30 zostają w brzmieniu historycznym.
- 2026-12-02, Etap 4b, przewód w marginesie sterowany przewijaniem (5.12, ruch w 4.6): zastępuje wcześniejszy pomysł przejść przez całą szerokość strony. Lewy przewód schematu usług traci symbol uziemienia (desktop: przewód grupy 1, mobile: jedyny przewód) i przechodzi w przewód marginesu; prawy przewód na desktopie zostaje z uziemieniem. Odstępstwa wykonawcze: (1) zamiast jednej warstwy w `<main>` po jednym pasku `position:absolute; inset:0` w każdej sekcji (`WireLayer.astro`) — bez JS przewód ma być narysowany w całości, a pozycję granic sekcji zna tylko element zakotwiczony w sekcji; (2) `.container-page` dostaje `position:relative; z-index:1`, żeby treść leżała nad przewodem; (3) `#kontakt` dostaje `overflow:clip` (przycina zapas wysokości końcówki bez JS), a `.t-tel` `display:inline-block` (puls przez transform wymaga elementu blokowego); (4) bez JS w oknach 1224–1296 px końcówka przy numerze może odbiegać w poziomie o kilkanaście px od linii marginesu — JS to koryguje, stan dotyczy tylko wyłączonego JS w wąskim przedziale szerokości; (5) skrypt przewodu (ok. 110 linii inline w `index.astro`) powiększa budżet JS z sekcji 3.
- 2026-12-02, poprawka 4b.1, wyraźne spięcie na przerwach (4.6, 5.12). Diagnoza: iskra nie odpalała się wcale — `.pw-iskra` to SVG, a SVG nie ma `offsetParent`/`offsetTop`, więc pomiar geometrii zwracał dla niej null i wyrzucał iskry z listy progów (z-index i overflow były w porządku); teraz iskrę odpala stan przerwy mierzony z mostka (div), nie własny próg. Przerwa poszerzona z 14 do 18 px i dostaje trzy stany: otwarta (przewód czeka u góry przerwy, poniżej wszystko schowane, w przerwie ani przewodu, ani punktu) → spięcie (0,6 s na czasie) → zamknięta (mostek scaleY 0→1 w 0,15 s razem z punktem, przewód niżej dogania przewijanie przejściem 0,25 s). Iskra przeprojektowana: błyskawica ok. 26 px z czterema kreskami na boki i kołem r12 jako rozbłyskiem, cztery błyski w 0,6 s; na wąskim marginesie pudełko 20×20 px w pasie 0–20 px od krawędzi. Bez JS i przy prefers-reduced-motion bez zmian: przewód narysowany, mostki i punkty widoczne, bez iskier.
- 2026-12-02, poprawka 4b.2, dwa błędy przewodu widoczne w przeglądarce (4.6, 5.12). Błąd 1: przewód ucinany na granicach sekcji z własnym tłem (o-firmie, obszar, kontakt) — dodanie sekcjom `position:relative` (kotwiczenie pasków z 4b) przeniosło ich tła z kroku malowania elementów w przepływie do kroku elementów pozycjonowanych w kolejności drzewa, więc tło następnej sekcji malowało się NA wystających w dół mostkach, punktach i wejściu; sekcje bez własnego tła niczego nie malują, stąd tam było dobrze. Naprawa: jedna warstwa `.pw-warstwa` na całą stronę w `<main>` (z-index 10, nad tłami, pod nagłówkiem i paskiem "Zadzwoń"), paski sekcji pozycjonuje JS z prostokątów sekcji, sekcje wracają do stanu bez `position:relative`, `#kontakt` bez `overflow:clip`, `.container-page` bez z-index. Błąd 2: przy wejściu na stronę z kotwicy albo po odświeżeniu w środku strony przerwy powyżej czubka rodziły się w stanie "zamknięta" (punkt i dalszy przewód od razu, bez pustej przerwy i iskry) — teraz przerwy są ZAWSZE domyślnie otwarte. Dodatkowo rozdzielone domykanie: iskra 0,7 s → mostek z punktem (0,15 s) → dopiero potem doganianie (0,25 s). Cena 4b.2: bez JS przewodu nie widać (warstwa `visibility:hidden` do pierwszego pomiaru) — strona jest kompletna bez niego; wymóg "przewód narysowany bez JS" z 4b uchylony, przy prefers-reduced-motion bez zmian (narysowany w całości). Zweryfikowane skryptem w Chrome: 5 granic × 1920 i 390 px, zrzuty po 0,3 s (pusta przerwa z iskrą) i 1,3 s (mostek, pełny punkt, dalszy przewód), powrót w górę zwija przewód bez iskier.
- 2026-12-03, poprawka 4b.3, przewód po skoku (4.6): po kliknięciu kotwicy w menu przewód doganiał stronę kilka sekund, bo odgrywał po kolei wszystkie pięć iskier. Teraz sekwencję spięcia odgrywa tylko przerwa widoczna w oknie w chwili minięcia przez czubek; minięta poza ekranem (również spięta, która wyjechała z okna) domyka się natychmiast, bez iskry i bez przejść, a doganianie 0,25 s dostają tylko odcinki widoczne w oknie. Przy starcie strony cichy start (600 ms, przedłużany do 250 ms ciszy po każdym zdarzeniu scroll, twardy limit 2 s) ustawia stan od razu — wejście z #kontakt/#pytania i odświeżenie w połowie strony bez kaskady iskier; puls numeru też nie odpala się na starcie. Zweryfikowane w Chrome przy 1920 i 390 px: klik "Kontakt" z góry strony daje kompletny przewód przy numerze 707 ms (1920) i 330 ms (390) po końcu przewijania (limit 1,2 s); wejście z adresu z #pytania — zero iskier, cztery przerwy zamknięte, pion sekcji pytań częściowy, końcówka zwinięta; powolne przewijanie odgrywa spięcie na widocznej przerwie; powrót na górę zwija przewód i chowa mostki z punktami.
- 2026-12-06, Etap 5 (gałąź animacje): klient zaakceptował animację przewodu. (1) Tło zmienne z przewijaniem na prośbę klienta (dotychczasowy granat uznał za "matowy"): indygo z poświatą w prawym górnym rogu przechodzi w nasycony granat z niebieską łuną przy prawej krawędzi (4.7); nowe tokeny granatu, ink-2/ink-3 i linii (4.2), nagłówek i pasek "Zadzwoń" na półprzezroczystym #060838, theme-color #16126a, sekcje z nakładkami zamiast pełnych teł (4.5, stopka dostaje tę samą nakładkę co kontakt). (2) Pieczątka usunięta na prośbę klienta: kartka w "O firmie" zostaje z liniami druku i podpisem "Wykonał:", bez dziury i bez nowych ozdób; dane firmy są tekstem w stopce; z projektu znika token `--font-stamp`, filtr SVG tuszu i użycie `mono` w About. (3) Domena klienta elektryktomaszowmaz.pl podpięta 3.12.2026 (strefa na koncie Cloudflare Connectiva), ustawiona w `SITE_URL`; canonical, og:url, JSON-LD, sitemap i robots.txt biorą ją z `Astro.site`; `site.indexable` zostaje false. Odstępstwa wykonawcze: (a) kafle symboli schematu nie mogą już maskować przewodu kolorem na gradiencie, więc przewód w kolumnie symboli to odcinki nad/pod symbolem (pseudoelementy `.sym`) plus ogon grupy 1 (5.3); znika animacja rysowania pionów 1,7 s — symbole zapalają się razem ze swoimi odcinkami, szyna dalej rysuje się od lewej (4.6); (b) obraz OG i favicon zostają w starym granacie #091330, do osobnej decyzji przy starcie. Zweryfikowane w Chrome (390 i 1440 px): przejścia tła monotoniczne, krok opacity ≤ 0,142 (czysty smoothstep, bez skoków); kontrast tekstu podstawowego względem faktycznego tła (tekst przezroczysty + próbkowanie pikseli zrzutów) najgorzej 7,52:1 przy 390 px i 10,12:1 przy 1440 px; przewód i iskry bez zmian na wszystkich 5 granicach (1920 i 390 px); bez poziomego przewijania i bez jasnego paska na dole; kartka bez pieczątki; w dist canonical i og:url = https://elektryktomaszowmaz.pl/, robots nadal noindex.
- 2026-12-10, Etap 6: (1) poprawki łamania wierszy na prośbę klienta: funkcja `typo()` w `src/lib/typo.ts` wstawia twarde spacje w tekstach widocznych (reguły w 4.3), `text-wrap: pretty` na akapitach i `balance` na H3, e-mail i www bez łamania w środku, w ciasnej tabelce hero wariant `typoWaski()` (łamanie tylko przed nazwiskiem). Detektor w Chrome (320/360/390/768/1440 px) wykazał przed zmianą 53-60 złych miejsc na szerokość (wiersze kończone na "i"/"w"/"z"/"inż.", rozdzielone "mgr inż. Ireneusz Bykowski", "Tomaszów Mazowiecki", "SEP G1", "1 kV", telefon, adres, NIP/REGON, pełna nazwa w stopce), po zmianie zero; twarde spacje nie trafiają do meta description, og:description, JSON-LD, aria-label ani alt; typo() objęło też podstrony (polityka, 404). (2) Adres www w stopce na prośbę klienta: trzeci wiersz kolumny Kontakt, "elektryktomaszowmaz.pl" z `Astro.site`, styl jak telefon i e-mail. (3) Arkusz papieru w "O firmie" usunięty: po usunięciu pieczątki był pusty (trzy kreski i samotne "Wykonał:") i wyglądał jak błąd; sekcja na pełnej szerokości, trzy wyróżniki w trzech kolumnach na desktopie, na telefonie jeden pod drugim (5.5), bez nowych treści i ozdób. Wysokość "O firmie" zmalała — przewód w marginesie zweryfikowany ponownie: 5 granic × 1920 i 390 px, pełne sekwencje spięcia, zwijanie w górę. Bez poziomego przewijania na 320-1440. `site.indexable` bez zmian: false.
- 2026-12-10, Etap 6b: grafika od klienta (`src/assets/o-firmie.jpg`, 1600×901) zastępuje arkusz w "O firmie". Układ trzech kolumn z Etapu 6 cofnięty: sekcja wraca do dwóch kolumn (wstęp i wyróżniki po lewej, grafika 45% po prawej, wyrównana do góry wstępu; na telefonie i tablecie grafika na pełną szerokość między wstępem a wyróżnikami, 5.5). Obraz przez `Image` z astro:assets (webp 480/720/1080/1600, lazy, async, ramka 1 px line-strong, bez przycinania). Zweryfikowane w Chrome (320/390/768/1440, telefony przy DPR 2): wybrane źródło srcset zawsze ≥ szerokość wyświetlania × DPR (720/720/1600/720 px), proporcje naturalne (1,77), obraz w kontenerze, bez poziomego przewijania; przewód na 5 granicach bez zmian mimo nowej wysokości sekcji; reguły typograficzne z Etapu 6 nadal zerowe na wszystkich szerokościach.
- 2026-12-11, poprawka 6c: klient przysłał nową wersję grafiki "O firmie" (bez logo i haseł, 1309×736) i grafika zostaje wtopiona w tło zamiast stać w ramce (5.5): ramka 1 px usunięta, krawędzie wygaszone maską CSS na czterech bokach (13% w poziomie, 15% w pionie, mask-composite: intersect z odpowiednikami -webkit-), pod obrazem poświata z radial-gradient (pseudoelement, inset −22%/−18%, bez blur i bez animacji), obraz powiększony scale(1.09), a `#o-firmie` dostaje `overflow-x: clip`. Zweryfikowane w Chrome (390 i 1440 px): na narysowanej krawędzi obrazu skok koloru względem tła ≤ 5% na każdym z czterech boków (prostokątnej krawędzi nie widać), przejście w pasie wygaszenia bez nieciągłości (max 1,6% na krok), poświata obecna, brak poziomego przewijania, kontrast tekstów sekcji min 8,09:1 (390) i 11,04:1 (1440), przewód na 5 granicach bez zmian. Przy weryfikacji kontrastu wykluczono strefy stałych nakładek (nagłówek, pasek "Zadzwoń") — leżą nad treścią na własnym kryjącym tle.
- 2026-12-16, poprawka 7, strona miała noindex na żywej domenie. Przyczyna: `site.indexable` zostało na `false` z etapu podglądu — krok 3 listy startowej (sekcja 13) nie został wykonany przy podpięciu domeny, a meta robots w `Base.astro` bierze wartość z tej flagi; robots.txt był przy tym bezwarunkowym `Allow`, więc sygnały były sprzeczne (robots.txt zapraszał, meta odsyłała) i Google odrzucał zgłoszenie. Poprawka: `site.indexable: true` oraz robots.txt sterowany tą samą flagą (`Allow` + `Sitemap` przy true, `Disallow: /` przy false) — meta robots i robots.txt zawsze zgodne. Innych źródeł noindex nie ma: `_headers` bez `X-Robots-Tag`, jedyny wyjątek to celowy `noindex` strony 404 (SPEC 7). Po buildzie: `dist/index.html` i polityka prywatności mają `index, follow, max-image-preview:large`, robots.txt ma `Allow` i `Sitemap` na https://elektryktomaszowmaz.pl, canonical bez zmian.


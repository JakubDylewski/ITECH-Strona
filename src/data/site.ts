// Jedno źródło prawdy dla treści strony ITECH.
// Stąd biorą dane: sekcje strony, meta tagi i dane strukturalne (schema.org).
// Zmiana telefonu, usług czy miejscowości = zmiana tylko w tym pliku.
// Treści usług i wyróżników pochodzą od klienta (30.11.2026), patrz SPEC.md sekcja 14.

export const site = {
  // false = strona ma "noindex" (etap podglądu dla klienta).
  // Zmień na true dopiero w dniu startu na docelowej domenie.
  indexable: false,

  // Klucz formularza z web3forms.com (generowany na adres e-mail klienta).
  web3formsKey: 'd1cc91e0-240c-412e-b2f5-79d4dbe4b5f9',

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

  title: 'Elektryk i automatyk Tomaszów Mazowiecki – ITECH',
  description:
    'Elektryk i automatyk z Tomaszowa Mazowieckiego: instalacje, rozdzielnice, usuwanie awarii, szafy sterownicze i serwis maszyn. SEP G1. Tel. 504 408 171.',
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
    q: 'Czy współpracuje Pan z zakładami produkcyjnymi?',
    a: 'Tak. Wspieram działy utrzymania ruchu: diagnozuję i usuwam awarie elektryczne maszyn i linii produkcyjnych, buduję i modernizuję szafy sterownicze, pomagam przy uruchamianiu i relokacji maszyn.',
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

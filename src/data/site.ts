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

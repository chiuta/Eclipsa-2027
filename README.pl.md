# Eclipsa-2027 — mapa całkowitego zaćmienia Słońca z 2 sierpnia 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.4.1 (poprzednia: v2.3.9) · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny (mapa, obliczenia, animacja i alarm nie wymagają sieci; łącze do Bolty wymaga internetu tylko po kliknięciu)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktywna mapa w jednym pliku HTML przedstawiająca pas całkowitości (południowa Hiszpania, Afryka Północna, Półwysep Arabski), z czasami trwania i zakryciem częściowym dla miast.

**Aplikacja online:** https://chiuta.github.io/Eclipsa-2027/

**Nowość w 2.2.0:** przycisk **„Cień na mapie”** w rzędzie przycisków odtwarza 30-sekundowy film (≈ 3 godz. 23 min czasu rzeczywistego) przedstawiający przejście całkowitego cienia Księżyca (umbry) przez mapę Leaflet: środek i 72-punktowy zarys są obliczane w aplikacji z elementów besselowskich na elipsoidzie WGS84 (bez rzeźby terenu; bez półcienia). Uruchamiany tylko przez Ciebie; pauza/odtwarzanie, suwak czasu UTC obsługiwany z klawiatury i przycisk zamknięcia; ograniczenia są opisane na stronie. Przetestowano względem linii centralnej samego zestawu (≤ 1 km) i szerokości pasa.

**Nowość w 2.1.0:** (1) przycisk **animacji** w sekcji *Niebo w Twoim miejscu*, który odtwarza przejście Księżyca przed Słońcem od C1 do C4 w 30 s (uruchamiany tylko przez Ciebie; pauza lub przeciągnięcie suwaka / skok do kontaktu zatrzymuje go); (2) opcjonalny **alarm dźwiękowy i wibracyjny przy kontaktach C1–C4** (oraz ostrzeżenie 10 s przed końcem całkowitości), liczony z zegara urządzenia i działający **tylko gdy strona jest otwarta, na pierwszym planie i z włączonym ekranem** (nie używa powiadomień i nie prosi o żadne uprawnienia; nie zastępuje alarmów kalendarza `.ics` i nie jest przyrządem bezpieczeństwa; zawiera przycisk testowy i działa z *Próbą*); (3) **wzajemne łącze z Bolta**, planetarium offline (osobne aplikacje, celowo niepołączone: Eclipsa-2027 mapuje pas i okoliczności tego zaćmienia, Bolta pokazuje niebo w dowolnym miejscu i czasie; łącze otwiera się tylko po kliknięciu i wymaga internetu). Teksty nowych funkcji istnieją po rumuńsku i angielsku; pozostałe języki wyświetlają angielski (bez weryfikacji przez native speakerów).

**Nowość w 2.0.0:** *Niebo w Twoim miejscu* — suwak między C1 a C4 pokazuje Księżyc zakrywający Słońce (zakrycie, wielkość, wysokość i azymut Słońca) ze skokami jednym dotknięciem do każdego kontaktu, a także przybliżony *poradnik fotografowania*: rozmiar obrazu Słońca na matrycy dla Twojej ogniskowej oraz równoważne ekspozycje (ISO, przysłona, bracketing ±3 EV) obliczone na podstawie zdjęcia próbnego wykonanego przez Ciebie na przefiltrowane Słońce. To obliczenia, a nie gwarantowane wartości; żadna ekspozycja referencyjna nie jest wymyślona, a zasady bezpieczeństwa pozostają bez zmian.

![Zrzut ekranu](screenshot.en.png)

## Czym jest

Mapa offline zaćmienia z 2 sierpnia 2027 (maksimum 6 min 23 s, Saros 136). Pas i linia centralna pochodzą z elementów besselowskich NASA/GSFC (F. Espenak); zarys mapy pochodzi z Natural Earth, rysowany z danych wektorowych (bez kafelków). Jeśli brakuje JavaScriptu, wyświetlany jest wariant statyczny (SVG + tabele).

## Funkcje

- Mapa Leaflet z pasem całkowitości, linią centralną i punktem najdłuższego trwania (26°49′N 31°08′E).
- 59 miast z procentem zakrycia częściowego i czasem maksimum (lokalna strefa czasowa); 10 miejsc na trasie lub w jej pobliżu z czasem trwania całkowitości (przybliżonym).
- Przyciski skoku (Europa, cała trasa, Kadyks–Gibraltar, Luksor, Rumunia), zwijana legenda.
- „Szukaj miejsca”: wpisz nazwę miejsca z listy (bez znaków diakrytycznych) lub współrzędne dziesiętne `lat, lon`; dla współrzędnych aplikacja lokalnie informuje, czy punkt leży wewnątrz pasa całkowitości i ile km dzieli go od linii centralnej / od najbliższej krawędzi (względem wielokąta pasa; orientacyjnie, nie oblicza czasu trwania całkowitości).
- Stałe ostrzeżenie o bezpieczeństwie oczu (ISO 12312-2).
- Interfejs w 8 językach (RO, EN, FR, IT, ES, PT, DE, HU): wybór języka w rzędzie przycisków (w przeglądarkach z językiem innym niż rumuński otwiera się po angielsku; `?lang=ro` lub `?lang=en` wymusza język). Wybór nie jest zapisywany (aplikacja nie używa pamięci); wyszukiwanie akceptuje także angielskie nazwy miast (Lisbon, Warsaw itd.). Wariant statyczny, bez JavaScriptu, pozostaje po rumuńsku.
- Znaczniki miast zmniejszają się przy małym powiększeniu, aby mniej się nakładały na wąskich ekranach.

## Nowe funkcje (1.1.0)

Wszystko jest obliczane lokalnie, modułem `FFF.ephem` (własne efemerydy, bez sieci), w oknie „W Twojej lokalizacji” (przycisk w rzędzie przycisków; pojawia się też jako „Okoliczności lokalne ›” po „Szukaj miejsca”):

- **Okoliczności lokalne zaćmienia z 2 sierpnia 2027** dla dowolnego miejsca: kontakty C1, C2, maksimum, C3, C4 (UTC oraz czas lokalny, gdy znana jest strefa czasowa IANA), wielkość, zakrycie, czas trwania całkowitości i fazy częściowej, wysokość i azymut Słońca, położenie względem pasa całkowitości (wewnątrz/na zewnątrz, odległość od krawędzi). Miejsce: wyszukiwanie po nazwie (59 miast, RO/EN), współrzędne `lat, lon` lub GPS.
- **GPS z wyraźną zgodą, w dwóch krokach:** przycisk „Użyj mojej lokalizacji (GPS)” najpierw otwiera potwierdzenie na stronie; dopiero po „Tak” wysyłane jest jedno żądanie `getCurrentPosition`. Współrzędne nie są zapisywane ani nigdzie wysyłane.
- **Odliczanie** do następnego kontaktu z bieżącą fazą (przed, częściowa, całkowitość — gdzie odlicza czas pozostały do C3 —, po) oraz przycisk **„Próba”**, który uruchamia symulowany zegar 30 s przed C2 (lub przed maksimum, dla zaćmienia częściowego), abyś mógł poćwiczyć.
- **Eksport `.ics`** (kalendarz): jedno wydarzenie dla całego zaćmienia (C1–C4) i, dla całkowitości, jedno wydarzenie całkowitości (C2–C3), z opcjonalnymi alarmami `VALARM` (jeden dzień i 15 minut przed; 5 minut przed całkowitością); czasy w UTC, linie zawijane do 75 oktetów, CRLF.
- **Lista kontrolna bezpiecznej obserwacji** (filtry ISO 12312-2, moment, w którym patrzenie gołym okiem jest bezpieczne tylko podczas całkowitości, fotografia, dzieci, podróż), ze wskaźnikiem postępu; zaznaczenia nie są zapisywane między sesjami.
- **Obliczony pas na mapie:** pole wyboru nakłada na mapę Leaflet linie kropkowane (granica północna, granica południowa, linia centralna) obliczone w aplikacji, oprócz tych z wbudowanych danych NASA, i pokazuje odchylenie między nimi: na wspólnym odcinku co najwyżej 3,6 km, a średnio 0,9 km (zmierzone 14.10.2026).
- Interfejs ma 8 języków (RO, EN, FR, IT, ES, PT, DE, HU), wybieranych selektorem języka; `html[lang]` podąża za wybranym językiem. Długie noty aplikacji pozostają tylko po rumuńsku i angielsku (w pozostałych językach wyświetlany jest angielski). Tłumaczenia fr/it/es/pt/de/hu są **automatyczne i niezweryfikowane przez native speakerów**.

## Instrukcja użytkownika

1. Otwórz stronę; przeciągaj/powiększaj mapę.
2. Dotknij miasta, aby zobaczyć procent i czas, lub złotego rombu, aby zobaczyć czas trwania całkowitości.
3. Użyj przycisków u góry do wstępnie zdefiniowanych obszarów lub „Szukaj miejsca”, aby znaleźć miasto z listy albo współrzędne.
4. Otwórz „Legenda i dane” (na dole), aby zobaczyć legendę, fakty, bezpieczeństwo i źródła.

## Prywatność i sieć

- Nie używa localStorage/sessionStorage/IndexedDB, ciasteczek ani kont.
- Nie łączy się z żadnym zewnętrznym hostem (CSP: `connect-src 'none'`); Leaflet jest zawarty w pliku.
- Uprawnienia: żadne przy starcie; lokalizacja tylko na wyraźne żądanie (patrz niżej).

- 1.1.0: **geolokalizacja** (`navigator.geolocation`) jest używana tylko wtedy, gdy naciśniesz „Użyj mojej lokalizacji (GPS)” i potwierdzisz na stronie; przeglądarka pyta wtedy również o zgodę. Eksport `.ics` i dane zestawu są pobierane przez lokalny `Blob`. Nie ma nowych żądań sieciowych (CSP `connect-src 'none'` bez zmian). Zestaw `fff-kit` (moduły `core`, `label`, `bundle`, `ephem`) dodaje przycisk przejrzystości dla każdej wersji; aplikacja nie zapisuje niczego w `localStorage`/`sessionStorage` (sprawdzone przy starcie: 0 kluczy).

## Ograniczenia i ostrzeżenia

- **Bezpieczeństwo:** nie patrz na Słońce bez certyfikowanych filtrów ISO 12312-2 (nie okulary przeciwsłoneczne, nie lornetka/teleskop bez filtra słonecznego); gołym okiem tylko podczas pełnej całkowitości.
- Wartości informacyjne i przybliżone. Niezależnie przeliczone z elementów besselowskich NASA (ΔT = 71,7 s): zakrycie częściowe 59 miast różni się średnio o 0,05 punktu procentowego (maks. 0,3); czasy trwania całkowitości dotyczą centrum miasta i różnią się o dziesiątki sekund. Liczba „~89 milionów ludzi” jest niezweryfikowana.
- Miejsca na krawędzi pasa (np. Sana, ~2–2,5 min) są wrażliwe na dokładną lokalizację; sprawdź oficjalne źródła.
- Projekt osobisty, nieoficjalny.

- **Nowe funkcje, rzeczywiste ograniczenia.** Kontakty lokalne są obliczane dla poziomu morza (wprowadzona wysokość jest uwzględniana, rzeźba terenu i lokalny horyzont nie); zgodność z niezależnym wzorcem (JPL DE421, separacja topocentryczna) wynosi ≈ 1 s w maksimum i ≤ 3 s przy kontaktach w 10 lokalizacjach testowych, ale ΔT (rotacja Ziemi) ma w 2027 niepewność ≈ ±1 s, a brzeg Księżyca nie jest modelowany (paciorki Baily’ego, pasma cienia). Czas trwania całkowitości na krawędzi pasa jest bardzo wrażliwy na dokładne położenie. Aplikacja ostrzega, gdy kontakt występuje poniżej horyzontu lub gdy miejsce jest mniej niż 15 km od krawędzi.
- **Odliczanie używa zegara urządzenia**, a nie oficjalnego źródła czasu: sprawdź czas w swoim telefonie. Aplikacja nie jest przyrządem bezpieczeństwa; filtry ISO 12312-2 i instrukcje władz pozostają obowiązkowe. Nie udziela się porad medycznych.
- **Obliczony pas** ma margines aproksymacji (krok 5 minut wzdłuż trasy, porównanie z wbudowanymi danymi NASA); nie zastępuje danych oficjalnych.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokalny Chromium, sieć zablokowana; `tests/_lib.mjs` zawiera wspólne funkcje pomocnicze). Wartości referencyjne znajdują się w `tests/ref-c3a.json`: okoliczności lokalne dla 10 lokalizacji referencyjnych (kontakty C1–C4, czas trwania, zakrycie, wysokość Słońca; JPL DE421, z `fff-kit/test/ref`), czasy wschodu/zachodu/górowania (Słońce, Księżyc; 5 lokalizacji × 4 daty), 56 momentów faz i 54 pozycje alt/az, obliczone niezależnie za pomocą **pyephem 4.2.1** (używanego tylko offline do wygenerowania liczb; nie jest częścią aplikacji). Każdy test ma próg zapisany w kodzie; test dostępności (axe-core, `bypassCSP`) działa także w otwartych oknach/panelach, przy 1280×800 i 360×740.

## Uruchamianie lokalnie / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Historia / Dziennik zmian

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: cele dotykowe i minimalny rozmiar tekstu. Cele dotykowe/tekst w aplikacji poprawione.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 z 600 000 iteracji, ochrona przed clickjackingiem.

### 1.3.3 — 2026-10-22
- Dostępność: dokładnie jeden H1 na stronie (statyczny widok bez JavaScriptu jest usuwany z DOM, gdy mapa działa); znaczniki miast i krawędzi na mapie mają większe cele dotykowe (24 px).
- Mobilnie: tekst ma co najmniej 12 px, a przyciski i pola mają większe cele dotykowe na wąskich ekranach.

### 1.2.0 — 2026-10-19
- Nowość: łącze „↗ TerRa” po wyniku lokalnym — otwiera TerRa (mapa 2D) w maksimum zaćmienia (lokalnym lub globalnym, jeśli zaćmienie nie jest widoczne), z wybranym miejscem jako „Moja lokalizacja”. Współrzędne (zaokrąglone do ~1 km) pojawiają się tylko w adresie nowej karty; nie są nigdzie wysyłane.

### 1.1.0 — 2026-10-14
- Nowość: okno „W Twojej lokalizacji” (okoliczności lokalne, odliczanie + próba, eksport `.ics`, lista kontrolna, obliczony pas na mapie, GPS ze zgodą w dwóch krokach); cykl języków RO/EN/HU/DE dla nowych funkcji; zintegrowano `FFF.ephem` i zestaw `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (83 testy); zrzut ekranu zaktualizowany (nowy przycisk). Dane NASA i reszta aplikacji nie zostały zmodyfikowane (porównanie przed/po przy 1280×800: jedyną widoczną różnicą jest nowy przycisk).

- 1.0.0 — 2026-10-12: wersja i data ostatniej aktualizacji są wyświetlane w aplikacji
- Runda 7: dwujęzyczny interfejs RO/EN (tytuły, legenda, ostrzeżenie o bezpieczeństwie, źródła, okna mapy i wyniki wyszukiwania); znaczniki skalowane wg powiększenia (czytelniejsza mapa przy 360 px); zrzut ekranu zaktualizowany (przycisk „EN”).
- Dodano „Szukaj miejsca” (miasto z listy lub współrzędne → wewnątrz/na zewnątrz pasa i orientacyjne odległości); CSP: `script-src` na skrócie SHA-256, bez `'unsafe-inline'`; zrzut ekranu zaktualizowany (nowy przycisk).
- Mapa, nagłówek i legenda są teraz semantycznymi punktami orientacyjnymi (`main`, `header`, `aside`); axe-core: 0 naruszeń przy 1280 i 360 px (wariant statyczny ma również swoją treść w `main`).
- Wydarzenie (2 sierpnia 2027) jest w tej dacie nadal w przyszłości; dane NASA/GSFC nie zostały zmodyfikowane.

## Licencja

Licencja: MIT — zob. plik `LICENSE`. Zawiera Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) i dane Natural Earth (domena publiczna).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Streszczenie po angielsku

Offline’owa mapa Leaflet w jednym pliku całkowitego zaćmienia Słońca z 2 sierpnia 2027: pas całkowitości, linia centralna, punkt najdłuższego trwania, zakrycie częściowe dla 59 miast. Dane pasa z elementów besselowskich NASA; wartości dla miast niezależnie zweryfikowane (średnie odchylenie 0,05 punktu procentowego). Wyraźne ostrzeżenie o bezpieczeństwie oczu (ISO 12312-2). Brak pamięci, brak żądań sieciowych.

# Eclipsa-2027 — mapa úplného zatmenia Slnka z 2. augusta 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.1 (predchádzajúca: v2.3.9) · **Posledná aktualizácia:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne (mapa, výpočty, animácia a budík nepotrebujú sieť; odkaz na Bolta potrebuje internet iba po kliknutí naň)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktívna mapa v jedinom súbore HTML s pásom úplnosti (juh Španielska, severná Afrika, Arabský polostrov), s dĺžkami trvania a čiastočným zakrytím pre mestá.

**Živá aplikácia:** https://chiuta.github.io/Eclipsa-2027/

**Novinka v 2.2.0:** tlačidlo **„Tieň na mape“** v rade tlačidiel prehrá 30-sekundový film (≈ 3 h 23 min reálneho času) o tom, ako úplný tieň Mesiaca (umbra) prechádza mapou Leaflet: stred a obrys z 72 bodov sa počítajú v aplikácii z Besselových elementov na elipsoide WGS84 (bez terénu; bez polotieňa). Spúšťate ho len vy; pauza/prehrávanie, klávesnicový posuvník pre čas UTC a tlačidlo zatvorenia; obmedzenia sú uvedené na stránke. Overené voči vlastnej centrálnej čiare súpravy (≤ 1 km) a šírke pásu.

**Novinka v 2.1.0:** (1) tlačidlo **animácie** v časti *Obloha na vašom mieste*, ktoré za 30 s prehrá prechod Mesiaca cez Slnko od C1 po C4 (spúšťate ho len vy; pauza, alebo potiahnite posuvník / preskočte na kontakt, aby ste ho zastavili); (2) voliteľný **zvukový a vibračný budík pri kontaktoch C1–C4** (plus upozornenie 10 s pred koncom úplnosti), vypočítaný z hodín zariadenia a fungujúci **iba kým je stránka otvorená, v popredí a s rozsvietenou obrazovkou** (nepoužíva upozornenia a nežiada o povolenie; nenahrádza budíky kalendára `.ics` a nie je bezpečnostným prístrojom; obsahuje testovacie tlačidlo a funguje so *Skúškou*); (3) **recipročný odkaz na Bolta**, offline planetárium (samostatné aplikácie, zámerne nezlúčené: Eclipsa-2027 mapuje pás a okolnosti tohto zatmenia, Bolta ukazuje oblohu na akomkoľvek mieste a v akomkoľvek okamihu; odkaz sa otvorí iba po kliknutí a vyžaduje internet). Texty nových funkcií existujú v rumunčine a angličtine; ostatné jazyky zobrazujú angličtinu (rodenými hovorcami neoverené).

**Novinka v 2.0.0:** *Obloha na vašom mieste* — posuvník medzi C1 a C4 ukazuje, ako Mesiac zakrýva Slnko (zakrytie, magnitúda, výška a azimut Slnka) s preskokom jedným ťuknutím na každý kontakt, plus približného *sprievodcu fotografovaním*: veľkosť obrazu Slnka na snímači pre vašu ohniskovú vzdialenosť a ekvivalentné expozície (ISO, clona, bracketing ±3 EV) vypočítané z testovacej snímky, ktorú urobíte na filtrované Slnko. Ide o výpočty, nie zaručené hodnoty; nevymýšľa sa žiadna referenčná expozícia a bezpečnostné pravidlá sa nemenia.

![Snímka obrazovky](screenshot.en.png)

## Čo to je

Offline mapa zatmenia z 2. augusta 2027 (maximum 6 min 23 s, Saros 136). Pás a centrálna čiara pochádzajú z Besselových elementov NASA/GSFC (F. Espenak); obrys mapy je Natural Earth, vykreslený z vektorových údajov (bez dlaždíc). Ak chýba JavaScript, zobrazí sa statický variant (SVG + tabuľky).

## Funkcie

- Mapa Leaflet s pásom úplnosti, centrálnou čiarou a bodom najdlhšieho trvania (26°49′ s. š. 31°08′ v. d.).
- 59 miest s percentom čiastočného zakrytia a časom maxima (miestne časové pásmo); 10 miest na trase alebo v jej blízkosti s dĺžkou úplnosti (približnou).
- Tlačidlá skoku (Európa, celá trasa, Cádiz–Gibraltár, Luxor, Rumunsko), zbaliteľná legenda.
- „Hľadať miesto“: zadajte názov miesta zo zoznamu (bez diakritiky) alebo desatinné súradnice `lat, lon`; pri súradniciach aplikácia lokálne oznámi, či bod leží vnútri pásu úplnosti a ako ďaleko v km je od centrálnej čiary / od najbližšieho okraja (vzhľadom na polygón pásu; orientačne, nepočíta trvanie úplnosti).
- Trvalé upozornenie na bezpečnosť očí (ISO 12312-2).
- Rozhranie v 8 jazykoch (RO, EN, FR, IT, ES, PT, DE, HU): výber jazyka v rade tlačidiel (pre prehliadače s iným jazykom než rumunčinou sa otvorí v angličtine; `?lang=ro` alebo `?lang=en` vynúti jazyk). Voľba sa neukladá (aplikácia nepoužíva úložisko); vyhľadávanie akceptuje aj anglické názvy miest (Lisbon, Warsaw atď.). Statický variant bez JavaScriptu zostáva v rumunčine.
- Značky miest sa pri malom priblížení zmenšujú, aby sa na úzkych obrazovkách menej prekrývali.

## Nové funkcie (1.1.0)

Všetko sa počíta lokálne modulom `FFF.ephem` (vlastné efemeridy, bez siete) v dialógu „Na vašom mieste“ (tlačidlo v rade tlačidiel; zobrazuje sa aj ako „Miestne okolnosti ›“ po „Hľadať miesto“):

- **Miestne okolnosti zatmenia z 2. augusta 2027** pre ľubovoľné miesto: kontakty C1, C2, maximum, C3, C4 (UTC a miestny čas, keď je známe časové pásmo IANA), magnitúda, zákryt, trvanie úplnosti a čiastočnej fázy, výška a azimut Slnka, poloha vzhľadom na pás úplnosti (vnútri/mimo, vzdialenosť od okraja). Miesto: hľadanie podľa názvu (59 miest, RO/EN), súradnice `lat, lon` alebo GPS.
- **GPS s výslovným súhlasom, v dvoch krokoch:** tlačidlo „Použiť moju polohu (GPS)“ najprv otvorí potvrdenie na stránke; až po „Áno“ sa vykoná jediná požiadavka `getCurrentPosition`. Súradnice sa neukladajú a nikam sa neposielajú.
- **Odpočítavanie** do nasledujúceho kontaktu s aktuálnou fázou (pred, čiastočná, úplnosť — kde odpočítava zostávajúci čas do C3 —, po) a tlačidlo **„Skúška“**, ktoré spustí simulované hodiny 30 s pred C2 (alebo pred maximom pri čiastočnom zatmení), aby ste si mohli precvičiť postup.
- **Export `.ics`** (kalendár): jedna udalosť pre celé zatmenie (C1–C4) a pre úplnosť jedna udalosť úplnosti (C2–C3), s voliteľnými budíkmi `VALARM` (jeden deň a 15 minút vopred; 5 minút pred úplnosťou); časy v UTC, riadky zalomené na 75 oktetov, CRLF.
- **Kontrolný zoznam bezpečného pozorovania** (filtre ISO 12312-2, okamih, keď je pohľad voľným okom bezpečný iba počas úplnosti, fotografovanie, deti, cestovanie), s priebehom; odškrtnutia sa medzi reláciami neukladajú.
- **Vypočítaný pás na mape:** zaškrtnutie prekryje na mape Leaflet bodkované čiary (severná hranica, južná hranica, centrálna čiara) vypočítané v aplikácii, popri tých zo vložených údajov NASA, a ukáže odchýlku medzi nimi: na spoločnom úseku najviac 3,6 km a v priemere 0,9 km (zmerané 14.10.2026).
- Rozhranie má 8 jazykov (RO, EN, FR, IT, ES, PT, DE, HU), vyberaných výberom jazyka; `html[lang]` sleduje zvolený jazyk. Dlhé poznámky aplikácie zostávajú iba v rumunčine a angličtine (v ostatných jazykoch sa zobrazuje angličtina). Preklady fr/it/es/pt/de/hu sú **automatické a nie sú overené rodenými hovorcami**.

## Používateľská príručka

1. Otvorte stránku; ťahajte/približujte mapu.
2. Ťuknite na mesto pre percento a čas, alebo na zlatý kosoštvorec pre trvanie úplnosti.
3. Použite tlačidlá hore pre vopred určené oblasti alebo „Hľadať miesto“ pre mesto zo zoznamu alebo pre súradnice.
4. Otvorte „Legenda a údaje“ (dole) pre legendu, fakty, bezpečnosť a zdroje.

## Súkromie a sieť

- Nepoužíva localStorage/sessionStorage/IndexedDB, cookies ani účty.
- Nekontaktuje žiadny externý hostiteľ (CSP: `connect-src 'none'`); Leaflet je súčasťou súboru.
- Povolenia: žiadne pri spustení; poloha iba na výslovnú žiadosť (pozri nižšie).

- 1.1.0: **geolokácia** (`navigator.geolocation`) sa používa iba ak stlačíte „Použiť moju polohu (GPS)“ a potvrdíte na stránke; prehliadač si potom vyžiada aj povolenie. Export `.ics` a údaje súpravy sa sťahujú cez lokálny `Blob`. Nie sú žiadne nové sieťové požiadavky (CSP `connect-src 'none'` nezmenená). Súprava `fff-kit` (moduly `core`, `label`, `bundle`, `ephem`) pridáva tlačidlo transparentnosti pre každú verziu; aplikácia nič nezapisuje do `localStorage`/`sessionStorage` (overené pri spustení: 0 kľúčov).

## Obmedzenia a upozornenia

- **Bezpečnosť:** nepozerajte na Slnko bez certifikovaných filtrov ISO 12312-2 (nie slnečné okuliare, nie ďalekohľad/teleskop bez slnečného filtra); voľným okom iba počas plnej úplnosti.
- Informatívne a približné hodnoty. Nezávisle prepočítané z Besselových elementov NASA (ΔT = 71,7 s): čiastočné zakrytie 59 miest sa líši v priemere o 0,05 percentuálneho bodu (max. 0,3); trvania úplnosti platia pre centrum mesta a líšia sa o desiatky sekúnd. Údaj „~89 miliónov ľudí“ nie je overený.
- Miesta na okraji pásu (napr. Sanaa, ~2–2,5 min) sú citlivé na presnú polohu; skontrolujte oficiálne zdroje.
- Osobný, neoficiálny projekt.

- **Nové funkcie, skutočné obmedzenia.** Miestne kontakty sa počítajú pre hladinu mora (zadaná nadmorská výška sa uplatní, reliéf a miestny horizont nie); zhoda s nezávislou referenciou (JPL DE421, topocentrická vzdialenosť) je ≈ 1 s pri maxime a ≤ 3 s pri kontaktoch na 10 testovacích miestach, ale ΔT (rotácia Zeme) má neistotu ≈ ±1 s v roku 2027 a okraj Mesiaca nie je modelovaný (Bailyho zrná, tieňové pásy). Trvanie úplnosti na okraji pásu je veľmi citlivé na presnú polohu. Aplikácia upozorní, keď kontakt nastane pod horizontom alebo keď je miesto bližšie ako 15 km od okraja.
- **Odpočítavanie používa hodiny zariadenia**, nie oficiálny zdroj času: skontrolujte čas v telefóne. Aplikácia nie je bezpečnostným prístrojom; filtre ISO 12312-2 a pokyny úradov zostávajú povinné. Neposkytujú sa žiadne lekárske rady.
- **Vypočítaný pás** má rezervu aproximácie (5-minútový krok pozdĺž trasy, porovnanie s vloženými údajmi NASA); nenahrádza oficiálne údaje.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokálny Chromium, sieť zablokovaná; `tests/_lib.mjs` obsahuje spoločné pomocné funkcie). Referenčné hodnoty sú v `tests/ref-c3a.json`: miestne okolnosti pre 10 referenčných miest (kontakty C1–C4, trvanie, zákryt, výška Slnka; JPL DE421, z `fff-kit/test/ref`), časy východu/západu/prechodu (Slnko, Mesiac; 5 miest × 4 dátumy), 56 okamihov fáz a 54 polôh alt/az, vypočítané nezávisle pomocou **pyephem 4.2.1** (používa sa iba offline na generovanie čísel; nie je súčasťou aplikácie). Každý test má svoj prah zapísaný v kóde; test prístupnosti (axe-core, `bypassCSP`) sa spúšťa aj v otvorených dialógoch/paneloch, pri 1280×800 a 360×740.

## Lokálne spustenie / offline

Stiahnite `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## História / Zoznam zmien

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu. Dotykové plochy/text opravené v aplikácii.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 so 600 000 iteráciami, ochrana proti clickjackingu.

### 1.3.3 — 2026-10-22
- Prístupnosť: presne jedno H1 na stránke (statický pohľad bez JavaScriptu sa z DOM odstráni, keď mapa beží); značky miest a okrajov na mape majú väčšie dotykové plochy (24 px).
- Mobil: text má aspoň 12 px a tlačidlá a polia majú na úzkych obrazovkách väčšie dotykové plochy.

### 1.2.0 — 2026-10-19
- Nové: odkaz „↗ TerRa“ po miestnom výsledku — otvorí TerRa (2D mapa) pri maxime zatmenia (miestnom, alebo globálnom, ak zatmenie nie je viditeľné), s vybraným miestom ako „Moja poloha“. Súradnice (zaokrúhlené na ~1 km) sa objavia iba v adrese novej karty; nikam sa neposielajú.

### 1.1.0 — 2026-10-14
- Nové: dialóg „Na vašom mieste“ (miestne okolnosti, odpočítavanie + skúška, export `.ics`, kontrolný zoznam, vypočítaný pás na mape, GPS so súhlasom v dvoch krokoch); cyklus jazykov RO/EN/HU/DE pre nové funkcie; integrované `FFF.ephem` a súprava `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (83 kontrol); snímka obrazovky aktualizovaná (nové tlačidlo). Údaje NASA a zvyšok aplikácie sa nezmenili (porovnanie pred/po pri 1280×800: jediný viditeľný rozdiel je nové tlačidlo).

- 1.0.0 — 2026-10-12: verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii
- Kolo 7: dvojjazyčné rozhranie RO/EN (názvy, legenda, bezpečnostné upozornenie, zdroje, okná mapy a výsledky vyhľadávania); značky škálované podľa priblíženia (čitateľnejšia mapa pri 360 px); snímka obrazovky aktualizovaná (tlačidlo „EN“).
- Pridané „Hľadať miesto“ (mesto zo zoznamu alebo súradnice → vnútri/mimo pásu a orientačné vzdialenosti); CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'`; snímka obrazovky aktualizovaná (nové tlačidlo).
- Mapa, hlavička a legenda sú teraz sémantické orientačné body (`main`, `header`, `aside`); axe-core: 0 porušení pri 1280 a 360 px (aj statický variant má svoj obsah v `main`).
- Udalosť (2. augusta 2027) je k tomuto dátumu ešte v budúcnosti; údaje NASA/GSFC sa nezmenili.

## Licencia

Licencia: MIT — pozri súbor `LICENSE`. Obsahuje Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) a údaje Natural Earth (verejná doména).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie v angličtine

Offline mapa Leaflet v jedinom súbore úplného zatmenia Slnka z 2. augusta 2027: pás úplnosti, centrálna čiara, bod najdlhšieho trvania, čiastočné zakrytie pre 59 miest. Údaje o páse z Besselových elementov NASA; hodnoty pre mestá nezávisle znovu overené (priemerná odchýlka 0,05 percentuálneho bodu). Výrazné upozornenie na bezpečnosť očí (ISO 12312-2). Bez úložiska, bez sieťových požiadaviek.

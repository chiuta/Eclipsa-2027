# Eclipsa-2027 — mapa úplného zatmění Slunce z 2. srpna 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.4.1 (předchozí: v2.3.9) · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně (mapa, výpočty, animace a budík nepotřebují síť; odkaz na Boltu potřebuje internet, jen když na něj kliknete)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivní mapa v jediném souboru HTML zobrazující pás totality (jižní Španělsko, severní Afrika, Arabský poloostrov), s délkami trvání a částečným zakrytím pro města.

**Živá aplikace:** https://chiuta.github.io/Eclipsa-2027/

**Novinka ve verzi 2.2.0:** tlačítko **„Stín na mapě“** v řadě tlačítek přehraje 30 s dlouhý film (≈ 3 h 23 min skutečného času) o přechodu úplného stínu Měsíce (umbry) přes mapu Leaflet: střed a obrys o 72 bodech se počítají přímo v aplikaci z besselových elementů na elipsoidu WGS84 (bez terénu; bez polostínu). Spouští se jen vámi; pauza/přehrávání, posuvník UTC času ovládaný klávesnicí a tlačítko zavřít; omezení jsou uvedena na stránce. Otestováno proti střední čáře samotné sady (≤ 1 km) a šířce pásu.

**Novinka ve verzi 2.1.0:** (1) tlačítko **animace** v části *Obloha ve vašem místě*, které přehraje přechod Měsíce přes Slunce od C1 do C4 za 30 s (spouští se jen vámi; pauza, nebo přetažením posuvníku / skokem na kontakt ji zastavíte); (2) volitelný **zvukový a vibrační budík u kontaktů C1–C4** (plus upozornění 10 s před koncem totality), počítaný z hodin zařízení a fungující **jen když je stránka otevřená, v popředí a s rozsvícenou obrazovkou** (nepoužívá oznámení a nežádá o žádné oprávnění; nenahrazuje kalendářní budíky `.ics` a není bezpečnostním přístrojem; obsahuje testovací tlačítko a funguje se *Zkouškou*); (3) **vzájemný odkaz na Boltu**, offline planetárium (samostatné aplikace, záměrně nesloučené: Eclipsa-2027 mapuje pás a podmínky tohoto zatmění, Bolta ukazuje oblohu v libovolném místě a čase; odkaz se otevře jen po kliknutí a vyžaduje internet). Texty nových funkcí existují v rumunštině a angličtině; ostatní jazyky zobrazují angličtinu (nebylo ověřeno rodilými mluvčími).

**Novinka ve verzi 2.0.0:** *Obloha ve vašem místě* — posuvník mezi C1 a C4 ukazuje Měsíc zakrývající Slunce (zakrytí, velikost, výška a azimut Slunce) se skoky jedním klepnutím na každý kontakt, plus přibližný *průvodce focením*: velikost obrazu Slunce na snímači pro vaši ohniskovou vzdálenost a ekvivalentní expozice (ISO, clona, bracketing ±3 EV) vypočtené z testovacího snímku, který pořídíte na filtrované Slunce. Jde o výpočty, ne o zaručené hodnoty; žádná referenční expozice není vymyšlena a bezpečnostní pravidla zůstávají beze změny.

![Snímek obrazovky](screenshot.en.png)

## Co to je

Offline mapa zatmění z 2. srpna 2027 (maximum 6 min 23 s, Saros 136). Pás a střední čára pocházejí z besselových elementů NASA/GSFC (F. Espenak); obrys mapy je z Natural Earth, vykreslený z vektorových dat (bez dlaždic). Pokud chybí JavaScript, zobrazí se statická varianta (SVG + tabulky).

## Funkce

- Mapa Leaflet s pásem totality, střední čárou a bodem nejdelšího trvání (26°49′ s. š., 31°08′ v. d.).
- 59 měst s procentem částečného zakrytí a časem maxima (místní časové pásmo); 10 míst na trase nebo poblíž ní s dobou trvání totality (přibližnou).
- Tlačítka pro skok (Evropa, celá trasa, Cádiz–Gibraltar, Luxor, Rumunsko), sbalitelná legenda.
- „Hledat místo“: zadejte název místa ze seznamu (bez diakritiky) nebo desetinné souřadnice `lat, lon`; u souřadnic vám aplikace lokálně sdělí, zda bod leží uvnitř pásu totality a o kolik km je od střední čáry / od nejbližšího okraje (vůči polygonu pásu; orientační, nepočítá dobu trvání totality).
- Trvalé upozornění na bezpečnost zraku (ISO 12312-2).
- Rozhraní v 8 jazycích (RO, EN, FR, IT, ES, PT, DE, HU): volič jazyka v řadě tlačítek (u prohlížečů s jiným jazykem než rumunským se otevře v angličtině; `?lang=ro` nebo `?lang=en` jazyk vynutí). Volba se neukládá (aplikace nepoužívá úložiště); vyhledávání přijímá i anglické názvy měst (Lisbon, Warsaw atd.). Statická varianta bez JavaScriptu zůstává v rumunštině.
- Značky měst se při malém přiblížení zmenšují, aby se na úzkých obrazovkách méně překrývaly.

## Nové funkce (1.1.0)

Vše se počítá lokálně modulem `FFF.ephem` (vlastní efemeridy, bez sítě) v dialogu „Ve vašem místě“ (tlačítko v řadě tlačítek; objeví se také jako „Místní podmínky ›“ po „Hledat místo“):

- **Místní podmínky zatmění z 2. srpna 2027** pro libovolné místo: kontakty C1, C2, maximum, C3, C4 (UTC a místní čas, pokud je známo časové pásmo IANA), velikost, zakrytí, doba trvání totality a částečné fáze, výška a azimut Slunce, poloha vzhledem k pásu totality (uvnitř/vně, vzdálenost od okraje). Místo: hledání podle názvu (59 měst, RO/EN), souřadnice `lat, lon` nebo GPS.
- **GPS s výslovným souhlasem ve dvou krocích:** tlačítko „Použít moji polohu (GPS)“ nejprve otevře potvrzení na stránce; teprve po „Ano“ se provede jediný požadavek `getCurrentPosition`. Souřadnice se neukládají a nikam se neodesílají.
- **Odpočet** do dalšího kontaktu s aktuální fází (před, částečná, totalita — kde odpočítává čas zbývající do C3 —, po) a tlačítko **„Zkouška“**, které spustí simulované hodiny 30 s před C2 (nebo před maximem u částečného zatmění), abyste si mohli procvičit postup.
- **Export `.ics`** (kalendář): jedna událost pro celé zatmění (C1–C4) a pro totalitu jedna událost totality (C2–C3), s volitelnými budíky `VALARM` (jeden den a 15 minut předem; 5 minut před totalitou); časy v UTC, řádky zalomené na 75 oktetů, CRLF.
- **Kontrolní seznam pro bezpečné pozorování** (filtry ISO 12312-2, okamžik, kdy je pozorování pouhým okem bezpečné jen během totality, fotografování, děti, cestování), s ukazatelem průběhu; zaškrtnutí se mezi relacemi neukládají.
- **Vypočtený pás na mapě:** zaškrtávací políčko překryje na mapě Leaflet tečkované čáry (severní hranice, jižní hranice, střední čára) vypočtené v aplikaci, navíc k těm z vložených dat NASA, a ukáže odchylku mezi nimi: na společném úseku nejvýše 3,6 km a v průměru 0,9 km (měřeno 14. 10. 2026).
- Rozhraní má 8 jazyků (RO, EN, FR, IT, ES, PT, DE, HU), volených voličem jazyka; `html[lang]` sleduje zvolený jazyk. Dlouhé poznámky aplikace zůstávají jen v rumunštině a angličtině (v ostatních jazycích se zobrazuje angličtina). Překlady fr/it/es/pt/de/hu jsou **automatické a nebyly ověřeny rodilými mluvčími**.

## Návod k použití

1. Otevřete stránku; táhněte/přibližujte mapu.
2. Klepnutím na město zobrazíte procento a čas, klepnutím na zlatý kosočtverec dobu trvání totality.
3. Tlačítky nahoře přejdete na přednastavené oblasti, nebo pomocí „Hledat místo“ najdete město ze seznamu či souřadnice.
4. Otevřete „Legenda a data“ (dole) pro legendu, fakta, bezpečnost a zdroje.

## Soukromí a síť

- Nepoužívá localStorage/sessionStorage/IndexedDB, cookies ani účty.
- Nekontaktuje žádného externího hostitele (CSP: `connect-src 'none'`); Leaflet je součástí souboru.
- Oprávnění: žádná při spuštění; poloha jen na výslovnou žádost (viz níže).

- 1.1.0: **geolokace** (`navigator.geolocation`) se používá jen tehdy, když stisknete „Použít moji polohu (GPS)“ a potvrdíte na stránce; prohlížeč se pak zeptá i na oprávnění. Export `.ics` a data sady se stahují přes lokální `Blob`. Nejsou žádné nové síťové požadavky (CSP `connect-src 'none'` beze změny). Sada `fff-kit` (moduly `core`, `label`, `bundle`, `ephem`) přidává tlačítko transparentnosti pro každou verzi; aplikace nezapisuje nic do `localStorage`/`sessionStorage` (ověřeno při spuštění: 0 klíčů).

## Omezení a upozornění

- **Bezpečnost:** nedívejte se na Slunce bez certifikovaných filtrů ISO 12312-2 (ne sluneční brýle, ne dalekohled/teleskop bez slunečního filtru); pouhým okem jen během plné totality.
- Informativní a přibližné hodnoty. Nezávisle přepočteno z besselových elementů NASA (ΔT = 71,7 s): částečné zakrytí 59 měst se liší v průměru o 0,05 procentního bodu (max. 0,3); doby trvání totality platí pro střed města a liší se o desítky sekund. Údaj „~89 milionů lidí“ není ověřen.
- Místa na okraji pásu (např. Saná, ~2–2,5 min) jsou citlivá na přesnou polohu; ověřte si oficiální zdroje.
- Osobní, neoficiální projekt.

- **Nové funkce, skutečná omezení.** Místní kontakty se počítají pro hladinu moře (zadaná nadmořská výška se uplatní, reliéf a místní obzor ne); shoda s nezávislou referencí (JPL DE421, topocentrická separace) je ≈ 1 s u maxima a ≤ 3 s u kontaktů na 10 testovacích místech, ale ΔT (rotace Země) má v roce 2027 nejistotu ≈ ±1 s a okraj Měsíce není modelován (Bailyho korálky, stínové pásy). Doba trvání totality na okraji pásu je velmi citlivá na přesné místo. Aplikace varuje, když kontakt nastane pod obzorem nebo když je místo méně než 15 km od okraje.
- **Odpočet používá hodiny zařízení**, ne oficiální zdroj času: zkontrolujte čas svého telefonu. Aplikace není bezpečnostním přístrojem; filtry ISO 12312-2 a pokyny úřadů zůstávají povinné. Neposkytuje se žádná lékařská rada.
- **Vypočtený pás** má aproximační rozpětí (5minutový krok podél trasy, porovnání s vloženými daty NASA); nenahrazuje oficiální data.

## Testy

`node tests/fff-r8.test.mjs` (Playwright z `/opt/node-tools`, lokální Chromium, síť zablokována; `tests/_lib.mjs` obsahuje sdílené pomocné funkce). Referenční hodnoty jsou v `tests/ref-c3a.json`: místní podmínky pro 10 referenčních míst (kontakty C1–C4, doba trvání, zakrytí, výška Slunce; JPL DE421, z `fff-kit/test/ref`), časy východu/západu/průchodu poledníkem (Slunce, Měsíc; 5 míst × 4 data), 56 okamžiků fází a 54 poloh alt/az, vypočtených nezávisle pomocí **pyephem 4.2.1** (používán jen offline ke generování čísel; není součástí aplikace). Každý test má svůj práh zapsaný v kódu; test přístupnosti (axe-core, `bypassCSP`) běží i v otevřených dialozích/panelech, při 1280×800 a 360×740.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Historie / Seznam změn

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dotykové plochy a minimální velikost textu. Dotykové plochy/text v aplikaci opraveny.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 s 600 000 iteracemi, ochrana proti clickjackingu.

### 1.3.3 — 2026-10-22
- Přístupnost: na stránce je právě jeden H1 (statický pohled bez JavaScriptu je z DOM odstraněn, jakmile mapa běží); značky měst a okrajů na mapě mají větší dotykové plochy (24 px).
- Mobil: text má alespoň 12 px a tlačítka a pole mají na úzkých obrazovkách větší dotykové plochy.

### 1.2.0 — 2026-10-19
- Nové: odkaz „↗ TerRa“ za místním výsledkem — otevře TerRa (2D mapa) v maximu zatmění (místním, nebo globálním, pokud zatmění není vidět), s vybraným místem jako „Moje poloha“. Souřadnice (zaokrouhlené na ~1 km) se objeví jen v adrese nové karty; nikam se neodesílají.

### 1.1.0 — 2026-10-14
- Nové: dialog „Ve vašem místě“ (místní podmínky, odpočet + zkouška, export `.ics`, kontrolní seznam, vypočtený pás na mapě, GPS s dvoukrokovým souhlasem); cyklus jazyků RO/EN/HU/DE pro nové funkce; integrovány `FFF.ephem` a sada `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (83 kontrol); snímek obrazovky aktualizován (nové tlačítko). Data NASA a zbytek aplikace nebyly změněny (porovnání před/po při 1280×800: jediný viditelný rozdíl je nové tlačítko).

- 1.0.0 — 2026-10-12: verze a datum poslední aktualizace se zobrazují v aplikaci
- Kolo 7: dvojjazyčné rozhraní RO/EN (názvy, legenda, bezpečnostní upozornění, zdroje, okna mapy a výsledky hledání); značky škálované podle přiblížení (čitelnější mapa při 360 px); snímek obrazovky aktualizován (tlačítko „EN“).
- Přidáno „Hledat místo“ (město ze seznamu nebo souřadnice → uvnitř/vně pásu a orientační vzdálenosti); CSP: `script-src` na hash SHA-256, bez `'unsafe-inline'`; snímek obrazovky aktualizován (nové tlačítko).
- Mapa, záhlaví a legenda jsou nyní sémantické orientační body (`main`, `header`, `aside`); axe-core: 0 porušení při 1280 a 360 px (statická varianta má také svůj obsah v `main`).
- Událost (2. srpna 2027) je k tomuto datu stále v budoucnosti; data NASA/GSFC nebyla změněna.

## Licence

Licence: MIT — viz soubor `LICENSE`. Obsahuje Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) a data Natural Earth (volné dílo).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Anglické shrnutí

Offline mapa Leaflet v jediném souboru k úplnému zatmění Slunce z 2. srpna 2027: pás totality, střední čára, bod nejdelšího trvání, částečné zakrytí pro 59 měst. Data pásu z besselových elementů NASA; hodnoty měst nezávisle překontrolovány (střední odchylka 0,05 procentního bodu). Výrazné upozornění na bezpečnost zraku (ISO 12312-2). Žádné úložiště, žádné síťové požadavky.

# Eclipsa-2027 — mapo de la plena suneklipso de la 2-a de aŭgusto 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.4.1 (antaŭa: v2.3.9) · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Senrete:** plene (la mapo, la kalkuloj, la animacio kaj la alarmo ne bezonas retkonekton; la ligilo al Bolta bezonas interreton nur kiam vi alklakas ĝin)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaga mapo, en unu sola HTML-dosiero, de la zono de plenaĵo (suda Hispanio, Nordafriko, Araba Duoninsulo), kun daŭroj kaj parta kovro por urboj.

**Aplikaĵo rete:** https://chiuta.github.io/Eclipsa-2027/

**Novaĵo en 2.2.0:** butono **„Ombro sur la mapo“** en la butonvico ludas filmon de 30 s (≈ 3 h 23 min reala tempo) pri la plena ombro de la Luno (umbro) trairanta la Leaflet-mapon: centro kaj konturo de 72 punktoj kalkulitaj en la aplikaĵo el la elementoj de Bessel sur la elipsoido WGS84 (sen reliefo; sen penumbro). Ĝi komenciĝas nur per via ago; paŭzo/ludo, tajpilara ŝovilo por la UTC-tempo kaj fermbutono; la limoj estas skribitaj en la paĝo. Testita kontraŭ la propra centra linio de la ilaro (≤ 1 km) kaj la larĝo de la zono.

**Novaĵo en 2.1.0:** (1) **animacia** butono en *La ĉielo ĉe via loko*, kiu ludas la trapason de la Luno antaŭ la Suno de C1 ĝis C4 en 30 s (komenciĝas nur per via ago; paŭzo, aŭ tiru la ŝovilon / saltu al kontakto por halti); (2) laŭvola **sona kaj vibra alarmo ĉe la kontaktoj C1–C4** (plus averto 10 s antaŭ la fino de la plenaĵo), kalkulita laŭ la horloĝo de la aparato kaj funkcianta **nur dum la paĝo estas malfermita, en la malfono kaj kun ŝaltita ekrano** (ĝi uzas neniujn sciigojn kaj petas neniun permeson; ĝi ne anstataŭas la kalendarajn alarmojn `.ics` kaj ne estas sekureca instrumento; ĝi inkluzivas provan butonon kaj funkcias kun la *Ekzercado*); (3) **reciproka ligilo kun Bolta**, la senreta planetario (apartaj aplikaĵoj, intence ne kunfanditaj: Eclipsa-2027 mapas la zonon kaj la cirkonstancojn de tiu ĉi eklipso, Bolta montras la ĉielon en ajna loko kaj momento; la ligilo malfermiĝas nur per alklako kaj bezonas interreton). La tekstoj de la novaj funkcioj ekzistas en la rumana kaj la angla; la aliaj lingvoj montras la anglan (ne kontrolita de denaskaj parolantoj).

**Novaĵo en 2.0.0:** *La ĉielo ĉe via loko* — ŝovilo inter C1 kaj C4 montras la Lunon kovrantan la Sunon (kovro, magnitudo, alto kaj azimuto de la Suno) kun unutuŝaj saltoj al ĉiu kontakto, plus proksimuma *fotogvidilo*: grandeco de la bildo de la Suno sur la sensilo por via fokusa distanco kaj ekvivalentaj ekspozicioj (ISO, diafragmo, krampado ±3 EV) kalkulitaj el provfoto, kiun vi faras de la filtrita Suno. Kalkuloj, ne garantiitaj valoroj; neniu referenca ekspozicio estas elpensita kaj la sekurecaj reguloj restas senŝanĝaj.

![Screenshot](screenshot.en.png)

## Kio ĝi estas

Senreta mapo de la eklipso de la 2-a de aŭgusto 2027 (maksimumo 6m 23s, Saroso 136). La zono kaj la centra linio venas el la elementoj de Bessel de NASA/GSFC (F. Espenak); la konturo de la mapo estas de Natural Earth, desegnita el vektoraj datumoj (sen kaheloj). Se JavaScript mankas, montriĝas senmova variaĵo (SVG + tabeloj).

## Funkcioj

- Leaflet-mapo kun la zono de plenaĵo, la centra linio kaj la punkto de plej longa daŭro (26°49′N 31°08′E).
- 59 urboj kun procento de parta kovro kaj tempo de maksimumo (loka horzono); 10 lokoj sur aŭ proksime de la trako kun la daŭro de plenaĵo (proksimuma).
- Saltobutonoj (Eŭropo, plena trako, Kadizo–Ĝibraltaro, Luksoro, Rumanio), faldebla klarigo de signoj.
- „Serĉi lokon“: tajpu la nomon de loko el la listo (sen diakritaj signoj) aŭ decimalajn koordinatojn `lat, lon`; por koordinatoj la aplikaĵo diras al vi, loke, ĉu la punkto estas en la zono de plenaĵo kaj kiom da km ĝi estas de la centra linio / de la plej proksima rando (rilate al la plurlatero de la zono; indike, ĝi ne kalkulas la daŭron de plenaĵo).
- Konstanta averto pri okula sekureco (ISO 12312-2).
- Interfaco en 8 lingvoj (RO, EN, FR, IT, ES, PT, DE, HU): la lingvoelektilo en la butonvico (por retumiloj kun alia lingvo ol la rumana ĝi malfermiĝas en la angla; `?lang=ro` aŭ `?lang=en` trudas la lingvon). La elekto ne estas konservata (la aplikaĵo uzas neniun konservejon); la serĉo akceptas ankaŭ anglajn urbonomojn (Lisbon, Warsaw ktp.). La senmova variaĵo, sen JavaScript, restas en la rumana.
- La urbaj markiloj ŝrumpas ĉe malgranda zomo, por ke ili malpli interkovriĝu sur mallarĝaj ekranoj.

## Novaj funkcioj (1.1.0)

Ĉiuj estas kalkulitaj loke, per la modulo `FFF.ephem` (propraj efemeridoj, sen reto), en la dialogo „Ĉe via loko“ (la butono en la butonvico; ĝi aperas ankaŭ kiel „Lokaj cirkonstancoj ›“ post „Serĉi lokon“):

- **Lokaj cirkonstancoj de la eklipso de la 2-a de aŭgusto 2027** por ajna loko: kontaktoj C1, C2, maksimumo, C3, C4 (UTC, kaj loka tempo kiam la horzono IANA estas konata), magnitudo, obskuro, daŭro de la plenaĵo kaj de la parta fazo, alto kaj azimuto de la Suno, pozicio rilate al la zono de plenaĵo (ene/ekstere, distanco de la rando). La loko: serĉo laŭ nomo (la 59 urboj, RO/EN), koordinatoj `lat, lon`, aŭ GPS.
- **GPS kun eksplicita konsento, en du paŝoj:** la butono „Uzi mian lokon (GPS)“ unue malfermas konfirmon en la paĝo; nur post „Jes“ estas farita unu sola peto `getCurrentPosition`. La koordinatoj ne estas konservataj kaj ne estas sendataj ien.
- **Kalkulo returne** ĝis la sekva kontakto, kun la nuna fazo (antaŭe, parta, plenaĵo — kie ĝi nombras la restantan tempon ĝis C3 —, poste) kaj butono **„Ekzercado“**, kiu startigas simulitan horloĝon 30 s antaŭ C2 (aŭ antaŭ la maksimumo, por parta eklipso), por ke vi povu ekzerci.
- **Eksporto `.ics`** (kalendaro): unu evento por la tuta eklipso (C1–C4) kaj, por la plenaĵo, unu por la plenaĵo (C2–C3), kun laŭvolaj alarmoj `VALARM` (unu tagon kaj 15 minutojn antaŭe; 5 minutojn antaŭ la plenaĵo); tempoj en UTC, linioj faldigitaj je 75 oktetoj, CRLF.
- **Kontrollisto por sekura observado** (filtriloj ISO 12312-2, la momento kiam rigardi per nuda okulo estas sekure nur dum la plenaĵo, fotado, infanoj, vojaĝo), kun progreso; la kruceto-markoj ne estas konservataj inter seancoj.
- **Kalkulita zono sur la mapo:** marko supermetas sur la Leaflet-mapo la punktitajn liniojn (norda limo, suda limo, centra linio) kalkulitajn en la aplikaĵo, aldone al tiuj de la enkorpigitaj datumoj de NASA, kaj montras la devion inter ili: sur la komuna parto, maksimume 3,6 km kaj averaĝe 0,9 km (mezurita la 14.10.2026).
- La interfaco havas 8 lingvojn (RO, EN, FR, IT, ES, PT, DE, HU), elektitajn per la lingvoelektilo; `html[lang]` sekvas la elektitan lingvon. La longaj notoj de la aplikaĵo restas nur en la rumana kaj la angla (en la aliaj lingvoj montriĝas la angla). La tradukoj fr/it/es/pt/de/hu estas **aŭtomataj kaj ne kontrolitaj de denaskaj parolantoj**.

## Uzgvidilo

1. Malfermu la paĝon; tiru/zomu sur la mapo.
2. Tuŝu urbon por procento kaj tempo, aŭ oran rombon por la daŭro de plenaĵo.
3. Uzu la butonojn supre por antaŭdifinitaj areoj aŭ „Serĉi lokon“ por urbo el la listo aŭ por koordinatoj.
4. Malfermu „Klarigo kaj datumoj“ (malsupre) por la klarigo de signoj, faktoj, sekureco kaj fontoj.

## Privateco kaj reto

- Ĝi uzas neniun localStorage/sessionStorage/IndexedDB, kuketojn aŭ kontojn.
- Ĝi kontaktas neniun eksteran gastiganton (CSP: `connect-src 'none'`); Leaflet estas inkluzivita en la dosiero.
- Permesoj: neniuj ĉe starto; loko nur laŭ eksplicita peto (vidu sube).

- 1.1.0: **geolokado** (`navigator.geolocation`) estas uzata nur se vi premas „Uzi mian lokon (GPS)“ kaj konfirmas en la paĝo; la retumilo tiam petas ankaŭ permeson. La eksporto `.ics` kaj la datumoj de la ilaro estas elŝutataj per loka `Blob`. Ne ekzistas novaj retpetoj (CSP `connect-src 'none'` senŝanĝa). La ilaro `fff-kit` (moduloj `core`, `label`, `bundle`, `ephem`) aldonas la butonon de travidebleco laŭ versio; la aplikaĵo skribas nenion en `localStorage`/`sessionStorage` (kontrolite ĉe starto: 0 ŝlosiloj).

## Limoj kaj avertoj

- **Sekureco:** ne rigardu la Sunon sen atestitaj filtriloj ISO 12312-2 (ne sunokulvitroj, ne binoklo/teleskopo sen suna filtrilo); per nuda okulo nur dum plena plenaĵo.
- Informaj kaj proksimumaj valoroj. Sendepende rekalkulitaj el la elementoj de Bessel de NASA (ΔT = 71,7 s): la parta kovro de la 59 urboj diferencas averaĝe je 0,05 elcentpunktoj (maks. 0,3); la daŭroj de plenaĵo estas por la urbocentro kaj varias je dekoj da sekundoj. La cifero „~89 milionoj da homoj“ ne estas kontrolita.
- Lokoj ĉe la rando de la zono (ekz. Sanao, ~2–2,5 min) estas sentemaj al la preciza loko; kontrolu oficialajn fontojn.
- Persona, neoficiala projekto.

- **Novaj funkcioj, realaj limoj.** La lokaj kontaktoj estas kalkulitaj por marnivelo (la enmetita alteco estas aplikata, la reliefo kaj la loka horizonto ne); la konkordo kun la sendependa referenco (JPL DE421, topocentra apartigo) estas ≈ 1 s ĉe la maksimumo kaj ≤ 3 s ĉe la kontaktoj sur 10 provaj lokoj, sed ΔT (rotacio de la Tero) havas necertecon de ≈ ±1 s en 2027, kaj la limbo de la Luno ne estas modelita (grajnoj de Baily, ombraj ondoj). La daŭro de la plenaĵo ĉe la rando de la zono estas tre sentema al la preciza loko. La aplikaĵo avertas kiam kontakto okazas sub la horizonto aŭ kiam la loko estas malpli ol 15 km de la rando.
- **La kalkulo returne uzas la horloĝon de la aparato**, ne oficialan tempofonton: kontrolu la tempon de via telefono. La aplikaĵo ne estas sekureca instrumento; la filtriloj ISO 12312-2 kaj la instrukcioj de la aŭtoritatoj restas deviga. Neniu medicina konsilo estas donata.
- **La kalkulita zono** havas proksimuman marĝenon (paŝo de 5 minutoj laŭ la trako, komparo kun la enkorpigitaj datumoj de NASA); ĝi ne anstataŭas oficialajn datumojn.

## Testoj

`node tests/fff-r8.test.mjs` (Playwright el `/opt/node-tools`, loka Chromium, reto blokita; `tests/_lib.mjs` enhavas la komunajn helpfunkciojn). La referencaj valoroj estas en `tests/ref-c3a.json`: lokaj cirkonstancoj por 10 referencaj lokoj (kontaktoj C1–C4, daŭro, obskuro, alto de la Suno; JPL DE421, el `fff-kit/test/ref`), la tempoj de sunleviĝo/sunsubiro/transito (Suno, Luno; 5 lokoj × 4 datoj), 56 momentoj de fazoj kaj 54 pozicioj alt/az, kalkulitaj sendepende per **pyephem 4.2.1** (uzata nur senrete por generi la nombrojn; ĝi ne estas parto de la aplikaĵo). Ĉiu testo havas sian sojlon skribitan en la kodo; la alirebla testo (axe-core, `bypassCSP`) funkcias ankaŭ en malfermitaj dialogoj/paneloj, je 1280×800 kaj 360×740.

## Loka / senreta ruligo

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto.

## Historio / Ŝanĝolisto

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma grandeco de teksto. Tuŝcelaj areoj/teksto riparitaj en la aplikaĵo.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 kun 600 000 iteracioj, protekto kontraŭ clickjacking.

### 1.3.3 — 2026-10-22
- Alirebleco: ĝuste unu H1 en la paĝo (la senmova vido sen JavaScript estas forigita el la DOM kiam la mapo funkcias); la markiloj de urboj kaj randoj sur la mapo havas pli grandajn tuŝcelojn (24 px).
- Poŝtelefono: la teksto estas almenaŭ 12 px kaj butonoj kaj kampoj havas pli grandajn tuŝcelojn sur mallarĝaj ekranoj.

### 1.2.0 — 2026-10-19
- Nova: ligilo „↗ TerRa“ post la loka rezulto — malfermas TerRa (2D mapo) ĉe la maksimumo de la eklipso (loka, aŭ tutmonda se la eklipso ne videblas), kun la elektita loko kiel „Mia loko“. La koordinatoj (rondigitaj al ~1 km) aperas nur en la adreso de la nova langeto; ili ne estas sendataj ien.

### 1.1.0 — 2026-10-14
- Nova: la dialogo „Ĉe via loko“ (lokaj cirkonstancoj, kalkulo returne + ekzercado, eksporto `.ics`, kontrollisto, kalkulita zono sur la mapo, GPS kun konsento en du paŝoj); lingvociklo RO/EN/HU/DE por la novaj funkcioj; `FFF.ephem` kaj la ilaro `fff-kit` (`core`, `label`, `bundle`, `ephem`) integritaj; `tests/fff-r8.test.mjs` (83 kontroloj); ekrankopio ĝisdatigita (la nova butono). La datumoj de NASA kaj la cetero de la aplikaĵo ne estis modifitaj (komparo antaŭe/poste je 1280×800: la sola videbla diferenco estas la nova butono).

- 1.0.0 — 2026-10-12: la versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo
- Raŭndo 7: dulingva interfaco RO/EN (titoloj, klarigo de signoj, sekureca averto, fontoj, mapaj fenestroj kaj serĉrezultoj); markiloj skalitaj laŭ zomo (pli legebla mapo je 360 px); ekrankopio ĝisdatigita (la butono „EN“).
- Aldonita „Serĉi lokon“ (urbo el la listo aŭ koordinatoj → ene/ekster la zono kaj indikaj distancoj); CSP: `script-src` laŭ SHA-256-haketo, sen `'unsafe-inline'`; ekrankopio ĝisdatigita (la nova butono).
- Mapo, kapo kaj klarigo de signoj estas nun semantikaj orientpunktoj (`main`, `header`, `aside`); axe-core: 0 malobservoj je 1280 kaj 360 px (kaj la senmova variaĵo ankaŭ havas sian enhavon en `main`).
- La evento (2-a de aŭgusto 2027) ankoraŭ estas en la estonteco je tiu ĉi dato; la datumoj de NASA/GSFC ne estis modifitaj.

## Licenco

Licenco: MIT — vidu la dosieron `LICENSE`. Inkluzivas Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) kaj datumojn de Natural Earth (publika havaĵo).

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Angla resumo

Senreta Leaflet-mapo en unu dosiero de la plena suneklipso de la 2-a de aŭgusto 2027: zono de plenaĵo, centra linio, punkto de plej longa daŭro, parta kovro por 59 urboj. Datumoj de la zono el la elementoj de Bessel de NASA; la valoroj por la urboj sendepende rekontrolitaj (averaĝa devio 0,05 elcentpunktoj). Okulfrapa averto pri okula sekureco (ISO 12312-2). Neniu konservado, neniuj retpetoj.

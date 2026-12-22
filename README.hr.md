# Eclipsa-2027 — karta potpune pomrčine Sunca 2. kolovoza 2027.

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.4.1 (prethodna: v2.3.9) · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno (karta, izračuni, animacija i alarm ne trebaju mrežu; poveznica na Bolta treba internet samo kada kliknete na nju)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Interaktivna karta, u jednoj HTML datoteci, pojasa potpunosti (južna Španjolska, sjeverna Afrika, Arapski poluotok), s trajanjima i djelomičnom pokrivenošću za gradove.

**Aplikacija uživo:** https://chiuta.github.io/Eclipsa-2027/

**Novo u 2.2.0:** gumb **„Sjena na karti“** u retku gumba pokreće film od 30 s (≈ 3 h 23 min stvarnog vremena) o tome kako potpuna sjena Mjeseca (umbra) prelazi preko karte Leaflet: središte i obris od 72 točke izračunavaju se u aplikaciji iz Besselovih elemenata na elipsoidu WGS84 (bez reljefa; bez polusjene). Pokrećete ga samo vi; pauza/reprodukcija, tipkovnicom upravljiv klizač za vrijeme UTC i gumb za zatvaranje; ograničenja su ispisana na stranici. Provjereno prema vlastitoj središnjoj liniji kompleta (≤ 1 km) i širini pojasa.

**Novo u 2.1.0:** (1) gumb za **animaciju** u odjeljku *Nebo na vašem mjestu*, koji za 30 s prikazuje Mjesec kako prelazi preko Sunca od C1 do C4 (pokrećete ga samo vi; pauza, ili povucite klizač / skočite na kontakt da je zaustavite); (2) neobvezni **zvučni alarm i vibracija pri kontaktima C1–C4** (plus upozorenje 10 s prije kraja potpunosti), izračunat prema satu uređaja i radi **samo dok je stranica otvorena, u prvom planu i s upaljenim zaslonom** (ne koristi obavijesti i ne traži dopuštenje; ne zamjenjuje alarme kalendara `.ics` i nije sigurnosni instrument; uključuje gumb za probu i radi s *Probom*); (3) **uzajamna poveznica s Bolta**, planetarijem izvan mreže (zasebne aplikacije, namjerno nespojene: Eclipsa-2027 kartira pojas i okolnosti ove pomrčine, Bolta prikazuje nebo na bilo kojem mjestu i u bilo kojem trenutku; poveznica se otvara samo na klik i treba internet). Tekstovi novih značajki postoje na rumunjskom i engleskom; ostali jezici prikazuju engleski (nije provjereno od izvornih govornika).

**Novo u 2.0.0:** *Nebo na vašem mjestu* — klizač između C1 i C4 prikazuje kako Mjesec prekriva Sunce (pokrivenost, magnituda, visina i azimut Sunca) sa skokom jednim dodirom na svaki kontakt, plus približan *vodič za fotografiranje*: veličina slike Sunca na senzoru za vašu žarišnu duljinu i ekvivalentne ekspozicije (ISO, otvor blende, bracketing ±3 EV) izračunate iz probne snimke koju napravite na filtriranom Suncu. Izračuni, a ne zajamčene vrijednosti; nijedna referentna ekspozicija nije izmišljena, a sigurnosna pravila ostaju nepromijenjena.

![Snimka zaslona](screenshot.en.png)

## Što je to

Karta pomrčine od 2. kolovoza 2027. izvan mreže (maksimum 6 min 23 s, Saros 136). Pojas i središnja linija potječu iz Besselovih elemenata NASA/GSFC (F. Espenak); obris karte je Natural Earth, iscrtan iz vektorskih podataka (bez pločica). Ako JavaScript nedostaje, prikazuje se statička varijanta (SVG + tablice).

## Značajke

- Karta Leaflet s pojasom potpunosti, središnjom linijom i točkom najduljeg trajanja (26°49′ s. g. š. 31°08′ i. g. d.).
- 59 gradova s postotkom djelomične pokrivenosti i vremenom maksimuma (lokalna vremenska zona); 10 mjesta na trasi ili blizu nje s trajanjem potpunosti (približnim).
- Gumbi za skok (Europa, cijela trasa, Cádiz–Gibraltar, Luksor, Rumunjska), legenda koja se može sažeti.
- „Traži mjesto“: upišite naziv mjesta s popisa (bez dijakritika) ili decimalne koordinate `lat, lon`; za koordinate aplikacija lokalno javlja leži li točka unutar pojasa potpunosti i koliko je km udaljena od središnje linije / od najbližeg ruba (u odnosu na poligon pojasa; okvirno, ne izračunava trajanje potpunosti).
- Stalno upozorenje o sigurnosti očiju (ISO 12312-2).
- Sučelje na 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU): birač jezika u retku gumba (za preglednike s jezikom različitim od rumunjskog otvara se na engleskom; `?lang=ro` ili `?lang=en` nameće jezik). Izbor se ne sprema (aplikacija ne koristi pohranu); pretraga prihvaća i engleske nazive gradova (Lisbon, Warsaw itd.). Statička varijanta, bez JavaScripta, ostaje na rumunjskom.
- Oznake gradova smanjuju se pri malom zumiranju kako bi se manje preklapale na uskim zaslonima.

## Nove značajke (1.1.0)

Sve se izračunava lokalno, modulom `FFF.ephem` (vlastite efemeride, bez mreže), u dijalogu „Na vašoj lokaciji“ (gumb u retku gumba; pojavljuje se i kao „Lokalne okolnosti ›“ nakon „Traži mjesto“):

- **Lokalne okolnosti pomrčine od 2. kolovoza 2027.** za bilo koje mjesto: kontakti C1, C2, maksimum, C3, C4 (UTC i lokalno vrijeme kada je poznata IANA vremenska zona), magnituda, zakrivenost, trajanje potpunosti i djelomične faze, visina i azimut Sunca, položaj u odnosu na pojas potpunosti (unutra/izvan, udaljenost od ruba). Mjesto: pretraga po nazivu (59 gradova, RO/EN), koordinate `lat, lon` ili GPS.
- **GPS uz izričit pristanak, u dva koraka:** gumb „Koristi moju lokaciju (GPS)“ najprije otvara potvrdu na stranici; tek nakon „Da“ šalje se jedan zahtjev `getCurrentPosition`. Koordinate se ne spremaju i ne šalju se nikamo.
- **Odbrojavanje** do sljedećeg kontakta, s trenutačnom fazom (prije, djelomična, potpunost — gdje odbrojava preostalo vrijeme do C3 —, poslije) i gumb **„Proba“** koji pokreće simulirani sat 30 s prije C2 (ili prije maksimuma, kod djelomične pomrčine) kako biste mogli vježbati.
- **Izvoz `.ics`** (kalendar): jedan događaj za cijelu pomrčinu (C1–C4) i, za potpunost, jedan za potpunost (C2–C3), s neobveznim alarmima `VALARM` (jedan dan i 15 minuta prije; 5 minuta prije potpunosti); vremena u UTC, retci prelomljeni na 75 okteta, CRLF.
- **Kontrolni popis za sigurno promatranje** (filtri ISO 12312-2, trenutak kada je gledanje golim okom sigurno samo tijekom potpunosti, fotografija, djeca, putovanje), s napretkom; kvačice se ne spremaju između sesija.
- **Izračunati pojas na karti:** jedna kvačica preklapa na karti Leaflet iscrtkane linije (sjeverna granica, južna granica, središnja linija) izračunate u aplikaciji, uz one iz ugrađenih NASA podataka, i prikazuje odstupanje među njima: na zajedničkoj dionici najviše 3,6 km i u prosjeku 0,9 km (izmjereno 14.10.2026.).
- Sučelje ima 8 jezika (RO, EN, FR, IT, ES, PT, DE, HU), koji se biraju biračem jezika; `html[lang]` slijedi odabrani jezik. Duge napomene aplikacije ostaju samo na rumunjskom i engleskom (u ostalim jezicima prikazuje se engleski). Prijevodi fr/it/es/pt/de/hu su **automatski i nisu provjereni od izvornih govornika**.

## Korisnički vodič

1. Otvorite stranicu; povlačite/zumirajte kartu.
2. Dodirnite grad za postotak i vrijeme, ili zlatni romb za trajanje potpunosti.
3. Koristite gumbe pri vrhu za unaprijed zadana područja ili „Traži mjesto“ za grad s popisa ili za koordinate.
4. Otvorite „Legenda i podaci“ (pri dnu) za legendu, činjenice, sigurnost i izvore.

## Privatnost i mreža

- Ne koristi localStorage/sessionStorage/IndexedDB, kolačiće niti račune.
- Ne kontaktira nijedan vanjski poslužitelj (CSP: `connect-src 'none'`); Leaflet je uključen u datoteku.
- Dopuštenja: nijedno pri pokretanju; lokacija samo na izričit zahtjev (vidi dolje).

- 1.1.0: **geolokacija** (`navigator.geolocation`) koristi se samo ako pritisnete „Koristi moju lokaciju (GPS)“ i potvrdite na stranici; preglednik tada traži i dopuštenje. Izvoz `.ics` i podaci kompleta preuzimaju se preko lokalnog `Blob`. Nema novih mrežnih zahtjeva (CSP `connect-src 'none'` nepromijenjen). Komplet `fff-kit` (moduli `core`, `label`, `bundle`, `ephem`) dodaje gumb transparentnosti po verziji; aplikacija ne upisuje ništa u `localStorage`/`sessionStorage` (provjereno pri pokretanju: 0 ključeva).

## Ograničenja i upozorenja

- **Sigurnost:** ne gledajte u Sunce bez certificiranih filtara ISO 12312-2 (ne sunčanih naočala, ne dalekozora/teleskopa bez solarnog filtra); golim okom samo tijekom potpune potpunosti.
- Informativne i približne vrijednosti. Neovisno preračunato iz Besselovih elemenata NASA (ΔT = 71,7 s): djelomična pokrivenost 59 gradova razlikuje se u prosjeku za 0,05 postotnih bodova (maks. 0,3); trajanja potpunosti odnose se na središte grada i variraju za desetke sekundi. Podatak „~89 milijuna ljudi“ nije provjeren.
- Mjesta na rubu pojasa (npr. Sana, ~2–2,5 min) osjetljiva su na točnu lokaciju; provjerite službene izvore.
- Osobni, neslužbeni projekt.

- **Nove značajke, stvarna ograničenja.** Lokalni kontakti izračunavaju se za razinu mora (unesena nadmorska visina primjenjuje se, reljef i lokalni horizont ne); slaganje s neovisnom referencom (JPL DE421, topocentrični razmak) iznosi ≈ 1 s pri maksimumu i ≤ 3 s pri kontaktima na 10 probnih lokacija, ali ΔT (rotacija Zemlje) ima nesigurnost od ≈ ±1 s u 2027., a rub Mjeseca nije modeliran (Baileyjevi zrnci, sjenovite pruge). Trajanje potpunosti na rubu pojasa vrlo je osjetljivo na točnu lokaciju. Aplikacija upozorava kada se kontakt događa ispod horizonta ili kada je mjesto na manje od 15 km od ruba.
- **Odbrojavanje koristi sat uređaja**, a ne službeni izvor vremena: provjerite vrijeme na telefonu. Aplikacija nije sigurnosni instrument; filtri ISO 12312-2 i upute vlasti ostaju obvezni. Ne daju se medicinski savjeti.
- **Izračunati pojas** ima marginu aproksimacije (korak od 5 minuta duž trase, usporedba s ugrađenim NASA podacima); ne zamjenjuje službene podatke.

## Testovi

`node tests/fff-r8.test.mjs` (Playwright iz `/opt/node-tools`, lokalni Chromium, mreža blokirana; `tests/_lib.mjs` sadrži zajedničke pomoćne funkcije). Referentne vrijednosti nalaze se u `tests/ref-c3a.json`: lokalne okolnosti za 10 referentnih lokacija (kontakti C1–C4, trajanje, zakrivenost, visina Sunca; JPL DE421, iz `fff-kit/test/ref`), vremena izlaska/zalaska/prolaza (Sunce, Mjesec; 5 lokacija × 4 datuma), 56 trenutaka faza i 54 položaja alt/az, izračunatih neovisno pomoću **pyephem 4.2.1** (koristi se samo izvan mreže za generiranje brojeva; nije dio aplikacije). Svaki test ima svoj prag zapisan u kodu; test pristupačnosti (axe-core, `bypassCSP`) izvodi se i u otvorenim dijalozima/pločama, pri 1280×800 i 360×740.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Povijest / Dnevnik promjena

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: površine za dodir i minimalna veličina teksta. Površine za dodir/tekst ispravljeni u aplikaciji.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 sa 600.000 iteracija, zaštita od clickjackinga.

### 1.3.3 — 2026-10-22
- Pristupačnost: točno jedan H1 na stranici (statički prikaz bez JavaScripta uklanja se iz DOM-a čim karta radi); oznake gradova i rubova na karti imaju veće površine za dodir (24 px).
- Mobilni: tekst je najmanje 12 px, a gumbi i polja imaju veće površine za dodir na uskim zaslonima.

### 1.2.0 — 2026-10-19
- Novo: poveznica „↗ TerRa“ nakon lokalnog rezultata — otvara TerRa (2D karta) pri maksimumu pomrčine (lokalnom, ili globalnom ako pomrčina nije vidljiva), s odabranim mjestom kao „Moja lokacija“. Koordinate (zaokružene na ~1 km) pojavljuju se samo u adresi nove kartice; ne šalju se nikamo.

### 1.1.0 — 2026-10-14
- Novo: dijalog „Na vašoj lokaciji“ (lokalne okolnosti, odbrojavanje + proba, izvoz `.ics`, kontrolni popis, izračunati pojas na karti, GPS uz pristanak u dva koraka); ciklus jezika RO/EN/HU/DE za nove značajke; integrirani `FFF.ephem` i komplet `fff-kit` (`core`, `label`, `bundle`, `ephem`); `tests/fff-r8.test.mjs` (83 provjere); snimka zaslona ažurirana (novi gumb). NASA podaci i ostatak aplikacije nisu mijenjani (usporedba prije/poslije pri 1280×800: jedina vidljiva razlika je novi gumb).

- 1.0.0 — 2026-10-12: verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji
- Runda 7: dvojezično sučelje RO/EN (naslovi, legenda, sigurnosno upozorenje, izvori, prozori karte i rezultati pretrage); oznake skalirane prema zumu (čitljivija karta pri 360 px); snimka zaslona ažurirana (gumb „EN“).
- Dodano „Traži mjesto“ (grad s popisa ili koordinate → unutar/izvan pojasa i okvirne udaljenosti); CSP: `script-src` na SHA-256 hash, bez `'unsafe-inline'`; snimka zaslona ažurirana (novi gumb).
- Karta, zaglavlje i legenda sada su semantičke orijentacijske točke (`main`, `header`, `aside`); axe-core: 0 povreda pri 1280 i 360 px (i statička varijanta ima sadržaj u `main`).
- Događaj (2. kolovoza 2027.) na ovaj je datum još u budućnosti; NASA/GSFC podaci nisu mijenjani.

## Licencija

Licencija: MIT — vidi datoteku `LICENSE`. Uključuje Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) i podatke Natural Earth (javno vlasništvo).

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak na engleskom

Karta Leaflet izvan mreže u jednoj datoteci potpune pomrčine Sunca od 2. kolovoza 2027.: pojas potpunosti, središnja linija, točka najduljeg trajanja, djelomična pokrivenost za 59 gradova. Podaci o pojasu iz Besselovih elemenata NASA; vrijednosti za gradove neovisno ponovno provjerene (srednje odstupanje 0,05 postotnih bodova). Istaknuto upozorenje o sigurnosti očiju (ISO 12312-2). Bez pohrane, bez mrežnih zahtjeva.

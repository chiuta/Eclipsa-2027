# Eclipsa-2027 — harta le totale chamesko eclipsosko katar o 2 avgusto 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.4.1 (angluni: v2.3.9) · **Pashutno ladipe:** 2026-11-22

**Stari:** stabilo · **Bi rjeteske (offline):** pherdo (i harta, o hisaburja, i animacia thaj o alarmo na kamen rjeta; o linko pe Bolta kamel internet numa kana pe cinel pe leste)

Chiben le interfacesko: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jekh interaktivno harta, ande jekh HTML file, le butyaresko banda le totalitatesko (juzno Spania, Severno Afrika, o Arabikano ostrovo), le vaktesa thaj le partsialone dikhlipesa vash o foruri.

**Aplikacia ando internet:** https://chiuta.github.io/Eclipsa-2027/

**Neve ande 2.2.0:** jekh buton **„Chhaya pe harta”** ande o rjado le butonenghi kherel jekh film katar 30 sekundi (≈ 3 ori 23 minute realo vakti) kaj i totali chhaya (umbra) le Chandresci bejal pe harta Leaflet: o centro thaj jekh kontura katar 72 punkturi hisabime ande aplikacia katar le Besselikane elementuria pe elipsoido WGS84 (bi terenosko; bi penumbra). Cherdol numa tutar; pauza/kherdipe, jekh slajder pe klaviatura vash o vakti UTC thaj jekh buton vash phandipe; o limiti si ramome pe pagina. Pharuvdo gindosa le kitosko ajutorimaske centrale linijasa (≤ 1 km) thaj le bandaki baripnaça.

**Neve ande 2.1.0:** (1) jekh buton vash **animacia** ande *O cheri ando than tiro*, kaj dikhaj sar o Chandro bejal pe o Chamo katar C1 dži ko C4 ande 30 s (cherdol numa tutar; pauza, vaj ghiv o slajder / zumav ko kontakto te rakhes); (2) jekh opcionalo **alarmo sunaleske thaj vibraciaki ko kontakti C1–C4** (thaj jekh sikhaviben 10 s angla o agor le totalitateske), hisabimo katar o chasovnikos le aparatosko thaj kerel buti **numa kana i pagina si putardi, ando angluno plano thaj le ekranosa phandlo** (na lel notifikacii thaj na mangel permisii; na ladel o kalendaroski alarma `.ics` thaj nai instrument vash sigurantsa; si leske buton vash proba thaj kerel buti le *Repeticiasa*); (3) jekh **ulavdo linko le Boltasa**, o planetario bi rjeteske (alave aplikacii, dolde na ekhetanime: Eclipsa-2027 dikhel pe harta o banda thaj o chiberi le akale eclipsosko, Bolta sikavel o cheri ando sako than thaj vakti; o linko putrel numa kana pe cinel thaj kamel internet). O textura le neve funkciengo si ande romani thaj ande angleziko chiben; ande aver chiba sikavel pe o angleziko (na dikhle katar manusha save vakeren le chibasa).

**Neve ande 2.0.0:** *O cheri ando than tiro* — jekh slajder maškar C1 thaj C4 sikavel sar o Chandro chhal o Chamo (chhalipe, baripe, uchipe thaj azimuto le Chamesko) le gelipasa jekhe atingibnasa ko sako kontakto, thaj jekh pashutno *rodipe vash fotografia*: o baripe le Chamesko ando senzoro vash i focalno tiri distantsa thaj ekvivalentone ekspozicii (ISO, diafragma, bracketing ±3 EV) hisabime katar jekh probatori fotografia so keres le Chames le filtresa. Hisabi, na garantime vrednosti; na si shajdini nisavi referentsi ekspozicia thaj o regule vash sigurantsa si bi pharuvdo.

![Screenshot](screenshot.en.png)

## So si

Jekh harta bi rjeteske le eclipsosko katar o 2 avgusto 2027 (maksimumo 6m 23s, Saros 136). O banda thaj i centrali linija avena katar o Besselikane elementuria NASA/GSFC (F. Espenak); i kontura le hartaki si Natural Earth, cherdi katar vektoriale datumi (bi plošchi). Te naj JavaScript, sikavel pe jekh statiko variantos (SVG + tabelurja).

## Funkcii

- Harta Leaflet le bandasa le totalitatesko, le centrale linijasa thaj le punktosa le maj bare vaktesko (26°49′N 31°08′E).
- 59 foruri le procentosa le partsialone chhalipesko thaj le vaktesa le maksimumosko (lokalo zonako vakti); 10 thana pe trasa vaj pasha late le vaktesa le totalitatesko (pashutno).
- Butoni vash gelipe (Europa, sari trasa, Cádiz–Gibraltar, Luxor, Romania), legenda so shaj pe phandel.
- „Rod jekh than”: ramo o nav jekhe thanesko katar i lista (bi diakritikura) vaj decimale koordinati `lat, lon`; vash koordinati i aplikacia phenel, lokalo, te o punkto si andre ando banda le totalitatesko thaj kitne km si katar i centrali linija / katar o maj pashuno kenari (pashe o poligono le bandako; sikavipe, na hisabil o vakti le totalitatesko).
- Permanento sikhaviben vash sigurantsa le jakhenghi (ISO 12312-2).
- Interfaces ande 8 chiba (RO, EN, FR, IT, ES, PT, DE, HU): o alosaripe le chibako ando rjado le butonenghi (vash brauzera aver chibasa sar i romani putrel pe angleziko; `?lang=ro` vaj `?lang=en` zorarel i chib). O alosaripe na rakhel pe (i aplikacia na lel storage); o rodipe lel taj anglezike nava le forenge (Lisbon, Warsaw, etc.). O statiko variantos, bi JavaScript, ačhol ande romani.
- O markeri le forenghe cinjaron kana o zoom si tikno, te na ekhetanden but pe ekrani cino.

## Neve funkcii (1.1.0)

Sa si hisabime lokalo, le modulosa `FFF.ephem` (pesko efemeridi, bi rjeteske), ando dialogo „Ando than tiro” (o buton ando rjado le butonenghi; avel taj sar „Lokale chiberi ›” palal „Rod jekh than”):

- **Lokale chiberi le eclipsosko katar o 2 avgusto 2027** vash sako than: kontakti C1, C2, maksimumo, C3, C4 (UTC, thaj lokalo vakti kana si džanlo o IANA zonako vakti), baripe, obskuracia, o vakti le totalitateske thaj le partsialone fazako, uchipe thaj azimuto le Chamesko, than pashe o banda le totalitatesko (andre/avri, dur katar o kenari). O than: rodipe pala nav (o 59 foruri, RO/EN), koordinati `lat, lon`, vaj GPS.
- **GPS le exaktone ladipasa, ande duj stapuri:** o buton „Kheravav mo than (GPS)” putrel angluno jekh konfirmacia ande pagina; numa palal „Va” kerel pe jekh jekhutni mangin `getCurrentPosition`. O koordinati na rakhen pe thaj na bičhalen pe khanikaste.
- **Numaripe pale** ko aver kontakto, le akanutni fazasa (angla, partsialo, totalitate — kaj numarel o vakti so ačhol dži ko C3 —, palal) thaj jekh buton **„Repeticia”** so lel jekh simulime chasovnikos 30 s angla C2 (vaj angla o maksimumo, vash partsialo eclipso) te šaj te zhutines tut.
- **Eksporto `.ics`** (kalendari): jekh evento vash sa o eclipso (C1–C4) thaj, vash totalitate, jekh vash o totalitate (C2–C3), le opcionalone alarmonsa `VALARM` (jekh džives thaj 15 minute angla; 5 minute angla o totalitate); vakti ande UTC, rjadi pherdi ande 75 oktetura, CRLF.
- **Lista vash sigurno dikhipe** (filtri ISO 12312-2, o chiberi kana si sigurno te dikhes le jakhenca bi filtresko numa kana si totalitate, fotografia, chave, droma), le progreso; o semni na rakhen pe maškar sesii.
- **Hisabimo banda pe harta:** jekh semno thodel pe harta Leaflet o punktirime linii (severno limito, juzno limito, centrali linija) hisabime ande aplikacia, ando than le lagime datumenghe katar NASA, thaj sikavel i diferentsa maškar lende: pe o ekhetano than, maksimumo 3,6 km thaj ando maškaripe 0,9 km (pharkardo pe 14.10.2026).
- O interfaces si le 8 chibenca (RO, EN, FR, IT, ES, PT, DE, HU), alosardi katar o alosaripe le chibako; `html[lang]` džal pala i alosardi chib. O bare notsi le aplikaciake ačhon numa ande romani thaj ande angleziko (ande aver chiba sikavel pe o angleziko). O terdžumaja fr/it/es/pt/de/hu si **avtomatikane thaj na dikhle katar manusha save vakeren le chiben**.

## Sikhlovipe le jeneske

1. Putar i pagina; ghiv/zumav pe harta.
2. Atinge jekh foro vash procento thaj vakti, vaj jekh somnakuno romb vash o vakti le totalitatesko.
3. Kheraves o butoni opral vash angleder phandle thana vaj „Rod jekh than” vash jekh foro katar i lista vaj vash koordinati.
4. Putar „Legenda thaj datumi” (tele) vash i legenda, faktura, sigurantsa thaj izvora.

## Privatnost thaj rjeti

- Na kheravel localStorage/sessionStorage/IndexedDB, cookies vaj contura.
- Na kontaktil khoni avrutni mashina (CSP: `connect-src 'none'`); o Leaflet si ando file.
- Permisii: khanchi ando startiko; o than numa kana mangel pe sigurno (dikh tele).

- 1.1.0: **geolokacia** (`navigator.geolocation`) kheravel pe numa te dabares „Kheravav mo than (GPS)” thaj konfirmines ande pagina; o brauzeri mangel taj leske permisia. O eksporto `.ics` thaj o datumi le kitosko ladin pe katar jekh lokalo `Blob`. Naj neve mangini ando rjeti (CSP `connect-src 'none'` bi pharuvdo). O kito `fff-kit` (modulurja `core`, `label`, `bundle`, `ephem`) thodel o buton le transparentsake vash sako verzia; i aplikacia na ramol khanchi ando `localStorage`/`sessionStorage` (dikhlo ando start: 0 chavja).

## Limiti thaj sikhavimata

- **Sigurantsa:** na dikh pe o Chamo bi sertifikime filtri ISO 12312-2 (na chamesko jakhengo, na binokli/teleskopi bi chamesko filtro); le jakhenca bi filtresko numa ando pherdo totalitate.
- Informativone thaj pashutne vrednosti. Pale hisabime bi aver katar o Besselikane elementuria NASA (ΔT = 71,7 s): o partsialo chhalipe le 59 forenghe pharol ando maškaripe katar 0,05 procentone punkturi (max. 0,3); o vaktura le totalitateske si vash o centro le foroske thaj pharon pe desh-desh sekundonenca. O numero „~89 milioni manusha” naj dikhlo.
- O thana pe kenari le bandako (sar Sana'a, ~2–2,5 min) si ladime but vash o exaktono than; dikh o oficialone izvora.
- Personalo, bi oficialo proekto.

- **Neve funkcii, realone limiti.** O lokale kontakti si hisabime vash o nivelo le moreske (o uchipe so si dino ladel pe, o relifo thaj o lokalo orizonto na); o ekhetano le bi lengo referentsa (JPL DE421, topocentrikani separatsia) si ≈ 1 s ko maksimumo thaj ≤ 3 s ko kontakti pe 10 testone thana, numa ΔT (o phirdipe le Phuvjako) ačhol le ±1 s siguranca ande 2027, thaj o kenari le Chandresko na si modelime (o koralja Baily, o šiljuri le chhayake). O vakti le totalitateske pe kenari le bandako si but ladime katar o exaktono than. I aplikacia sikhavel kana jekh kontakto si tele katar o orizonto vaj kana o than si maj pashe katar 15 km katar o kenari.
- **O numaripe pale kherel o chasovnikos le aparatosko**, na jekh oficialo izvoro le vaktesko: dikh o vakti pe telefoni. I aplikacia nai instrument vash sigurantsa; o filtri ISO 12312-2 thaj o sikhavimata le autoritatenge ačhon obligatorikane. Naj dino medikalo rodipe.
- **O hisabimo banda** si le jekh margina le pashutnimaski (stapo katar 5 minute pe trasa, ekhetanipe le lagime datumenghe NASA); na ladel o oficialone datumi.

## Testuri

`node tests/fff-r8.test.mjs` (Playwright katar `/opt/node-tools`, lokalo Chromium, rjeti phandli; `tests/_lib.mjs` si le ekhetane zhutimata). O referentsake vrednosti si ando `tests/ref-c3a.json`: lokale chiberi vash 10 referentsake thana (kontakti C1–C4, vakti, obskuracia, uchipe le Chamesko; JPL DE421, katar `fff-kit/test/ref`), o vakturi le ushtipasko/bešipasko/transitosko (Chamo, Chandro; 5 thana × 4 data), 56 momentura le fazengo thaj 54 pozitsii alt/az, hisabime bi lengo le **pyephem 4.2.1** (kheraves numa offline te kerel o numera; na si kotor le aplikaciako). Sako testo si leske limiti ramome ando kodo; o testo le accesibilitatesko (axe-core, `bypassCSP`) kerel pe taj ande putarde dialoguri/paneluri, pe 1280×800 thaj 360×740.

## Kheraves lokalo / bi rjeteske

Ladin `index.html` thaj putar les ando brauzeri; kerel buti bi internet.

## Istoria / Lista le pharuvdipenghi

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: zonji vash atingipe thaj minimalo baripe le textosko. Zonji vash atingipe/textos thodine ande aplikacia.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 le 600.000 iteraciensa, aracipe pala clickjacking.

### 1.3.3 — 2026-10-22
- Accesibilitate: chachipasqe jekh H1 ande pagina (o statiko dikhipe bi JavaScript si lino avri katar o DOM kana i harta kerel buti); o markeri le forenghe thaj le kenarenge pe harta si le maj bare zonjenca vash atingipe (24 px).
- Mobilo: o textos si pashutno 12 px thaj o butoni thaj o chhandle si le maj bare zonjenca vash atingipe pe cine ekrani.

### 1.2.0 — 2026-10-19
- Nevo: linko „↗ TerRa” palal o lokalo rezultato — putrel TerRa (harta 2D) ko maksimumo le eclipsosko (lokalo, vaj globalo te o eclipso na dikhel pe), le alosardone thanesa sar „Miro than”. O koordinati (zaokruzime dži ko ~1 km) aven numa ando adresa le neve fereastraki; na bičhalen pe khanikaste.

### 1.1.0 — 2026-10-14
- Nevo: o dialogo „Ando than tiro” (lokale chiberi, numaripe pale + repeticia, eksporto `.ics`, lista, hisabimo banda pe harta, GPS le duj stapengo ladipasa); ciklo le chibengo RO/EN/HU/DE vash o neve funkcii; `FFF.ephem` thaj o kito `fff-kit` (`core`, `label`, `bundle`, `ephem`) integrime; `tests/fff-r8.test.mjs` (83 pharkardipe); o screenshot ladino (o nevo buton). O datumi NASA thaj o aver kotor le aplikaciako na si pharuvde (ekhetanipe angla/palal ko 1280×800: i jekhi dikhli diferentsa si o nevo buton).

- 1.0.0 — 2026-10-12: i verzia thaj i data le palutne ladipaski si sikavde ando aplikacia
- Rondo 7: duj chibengo interfaces RO/EN (titluri, legenda, sikhaviben vash sigurantsa, izvora, fereastri le hartake thaj rezultati le rodipaske); o markeri baron pala zoom (maj sikhlyardi harta pe 360 px); screenshot ladino (o buton „EN”).
- Thodino „Rod jekh than” (foro katar i lista vaj koordinati → andre/avri katar o banda thaj sikavde distantsi); CSP: `script-src` pe hash SHA-256, bi `'unsafe-inline'`; screenshot ladino (o nevo buton).
- I harta, o header thaj i legenda si akana semantikane punktura (`main`, `header`, `aside`); axe-core: 0 violacii pe 1280 thaj 360 px (thaj o statiko variantos si leske kontentos ande `main`).
- O evento (2 avgusto 2027) si ko akava data ačhol ando avutnipe; o datumi NASA/GSFC na si pharuvde.

## Licenca

Licenca: MIT — dikh o file `LICENSE`. Si ande leste Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) thaj datumi Natural Earth (publiko domeno).

## Autoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Rezumato ande angleziko

Jekh harta Leaflet bi rjeteske, ande jekh file, le totale chamesko eclipsosko katar o 2 avgusto 2027: banda le totalitatesko, centrali linija, punkto le maj bare vaktesko, partsialo chhalipe vash 59 foruri. Datumi le bandako katar o Besselikane elementuria NASA; o vrednosti le forenge pale pharkarde bi lengo (maškaripnasko pharipe 0,05 procentone punkturi). Dikhlo sikhaviben vash sigurantsa le jakhenghi (ISO 12312-2). Bi storage, bi mangini ando rjeti.

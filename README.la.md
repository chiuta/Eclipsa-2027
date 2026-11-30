# Eclipsa-2027 — tabula defectus solis totalis die 2 mensis Augusti 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.4.1 (prior: v2.3.9) · **Postremo renovatum:** 2026-11-22

**Status:** stabilis · **Sine rete:** plene (tabula, computationes, animatio et monitum nullam rete requirunt; nexus ad Bolta interrete eget solum cum eum premis)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tabula interactiva, in uno solo documento HTML, zonae totalitatis (Hispania meridiana, Africa septentrionalis, Peninsula Arabica), cum duratione et obtectione partiali urbium.

**Applicatio in rete:** https://chiuta.github.io/Eclipsa-2027/

**Novum in 2.2.0:** bottonus **„Umbra in tabula“** in ordine bottonum cinematographicum 30 s (≈ 3 h 23 min temporis veri) umbrae totalis Lunae (umbrae) per tabulam Leaflet transeuntis agit: centrum et ambitus 72 punctorum in applicatione ex elementis Besselianis in ellipsoide WGS84 computati (sine terreno; sine paenumbra). A te solo incipitur; pausa/ludus, index per claviaturam regendus pro tempore UTC, et bottonus claudendi; fines in pagina scripti sunt. Probatum contra lineam centralem ipsius instrumenti (≤ 1 km) et latitudinem zonae.

**Novum in 2.1.0:** (1) bottonus **animationis** in *Caelo in loco tuo*, qui transitum Lunae ante Solem a C1 ad C4 intra 30 s agit (a te solo incipitur; pausa, vel indicem trahe / ad contactum salta ut desinat); (2) **monitum sonorum et vibratorium** facultativum **ad contactus C1–C4** (et admonitio 10 s ante finem totalitatis), ex horologio instrumenti computatum et **solum dum pagina aperta est, in priore plano et cum velo accenso** operans (nuntiis non utitur et nullam licentiam petit; monita calendarii `.ics` non substituit neque instrumentum securitatis est; bottonum probationis continet et cum *Exercitatione* operatur); (3) **nexus mutuus cum Bolta**, planetario sine rete (applicationes separatae, consulto non coniunctae: Eclipsa-2027 zonam et circumstantias huius defectus describit, Bolta caelum in quolibet loco et momento ostendit; nexus solum premendo aperitur et interrete eget). Textus novarum functionum Romanice et Anglice exstant; aliae linguae Anglicum ostendunt (a locutoribus nativis non comprobatum).

**Novum in 2.0.0:** *Caelum in loco tuo* — index inter C1 et C4 Lunam Solem obtegentem ostendit (obtectio, magnitudo, altitudo et azimuth Solis) cum saltibus uno tactu ad singulos contactus, praeterea *ductor photographicus* approximatus: magnitudo imaginis Solis in sensorio pro distantia focali tua et expositiones aequivalentes (ISO, apertura, bracketing ±3 EV) ex photographia probatoria computatae, quam in Sole filtrato facis. Computationes, non valores garantiti; nulla expositio referentiae fingitur et regulae securitatis immutatae manent.

![Screenshot](screenshot.en.png)

## Quid sit

Tabula sine rete defectus diei 2 mensis Augusti 2027 (maximum 6m 23s, Saros 136). Zona et linea centralis ex elementis Besselianis NASA/GSFC (F. Espenak) sumuntur; ambitus tabulae ex Natural Earth est, ex datis vectorialibus delineatus (sine tesseris). Si JavaScript deest, varians statica (SVG + tabulae) ostenditur.

## Functiones

- Tabula Leaflet cum zona totalitatis, linea centrali et puncto maximae durationis (26°49′N 31°08′E).
- 59 urbes cum centesimis obtectionis partialis et tempore maximi (zona horaria localis); 10 loca in vestigio vel prope id cum duratione totalitatis (approximata).
- Bottoni saltus (Europa, vestigium totum, Gades–Calpe, Luxor, Romania), legenda complicabilis.
- „Quaere locum“: nomen loci ex indice (sine diacriticis) vel coordinatas decimales `lat, lon` inscribe; pro coordinatis applicatio localiter indicat utrum punctum intra zonam totalitatis iaceat et quot km a linea centrali / a margine proximo absit (relate ad polygonum zonae; indicative, durationem totalitatis non computat).
- Monitum perpetuum de securitate oculorum (ISO 12312-2).
- Interfacies in 8 linguis (RO, EN, FR, IT, ES, PT, DE, HU): selector linguae in ordine bottonum (pro navigatoribus cum lingua alia quam Romanica Anglice aperitur; `?lang=ro` vel `?lang=en` linguam cogit). Electio non servatur (applicatio nullo repositorio utitur); quaestio nomina urbium Anglica quoque accipit (Lisbon, Warsaw, etc.). Varians statica, sine JavaScript, Romanice manet.
- Signa urbium in zoomo humili minuuntur, ut in tegminibus angustis minus se obtegant.

## Novae functiones (1.1.0)

Omnes localiter computantur, per modulum `FFF.ephem` (ephemerides propriae, sine rete), in dialogo „In loco tuo“ (bottonus in ordine bottonum; item apparet ut „Circumstantiae locales ›“ post „Quaere locum“):

- **Circumstantiae locales defectus diei 2 mensis Augusti 2027** pro quolibet loco: contactus C1, C2, maximum, C3, C4 (UTC, et tempus locale cum zona horaria IANA nota est), magnitudo, obscuratio, duratio totalitatis et phasis partialis, altitudo et azimuth Solis, positio relate ad zonam totalitatis (intra/extra, distantia a margine). Locus: quaestio per nomen (59 urbes, RO/EN), coordinatae `lat, lon`, vel GPS.
- **GPS cum consensu expresso, duobus gradibus:** bottonus „Utere loco meo (GPS)“ primum confirmationem in pagina aperit; solum post „Ita“ una petitio `getCurrentPosition` fit. Coordinatae non servantur neque usquam mittuntur.
- **Retrocomputatio** ad contactum proximum, cum phasi praesenti (ante, partialis, totalitas — ubi tempus reliquum usque ad C3 numerat —, post) et bottonus **„Exercitatio“**, qui horologium simulatum XX10 s ante C2 (vel ante maximum, pro defectu partiali) incipit ut exerceri possis.
- **Exportatio `.ics`** (calendarium): unus eventus pro toto defectu (C1–C4) et, pro totalitate, unus pro totalitate (C2–C3), cum monitis facultativis `VALARM` (die uno et 15 minutis ante; 5 minutis ante totalitatem); tempora in UTC, lineae ad 75 octetos plicatae, CRLF.
- **Index verificationis ad observationem securam** (filtra ISO 12312-2, momentum quo oculo nudo spectare tutum est solum durante totalitate, photographia, pueri, iter), cum progressu; signa verificationis inter sessiones non servantur.
- **Zona computata in tabula:** signum in tabula Leaflet lineas punctatas (limes septentrionalis, limes meridianus, linea centralis) in applicatione computatas superimponit, praeter eas ex datis NASA insertis, et discrepantiam inter eas ostendit: in tractu communi, maxime 3,6 km et mediocriter 0,9 km (mensum die 14.10.2026).
- Interfacies 8 linguas habet (RO, EN, FR, IT, ES, PT, DE, HU), ex selectore linguae electas; `html[lang]` linguam electam sequitur. Notae longae applicationis solum Romanice et Anglice manent (in aliis linguis Anglicum ostenditur). Translationes fr/it/es/pt/de/hu **automaticae sunt et a locutoribus nativis non comprobatae**.

## Instructio usuaria

1. Paginam aperi; in tabula trahe/zoomum muta.
2. Urbem tange pro centesimis et tempore, vel adamantem aureum pro duratione totalitatis.
3. Bottonibus supra utere pro regionibus praefinitis vel „Quaere locum“ pro urbe ex indice vel pro coordinatis.
4. „Legendam et data“ (infra) aperi pro legenda, factis, securitate et fontibus.

## Secretum et rete

- localStorage/sessionStorage/IndexedDB, crustulis vel rationibus non utitur.
- Nullum hospitem externum contingit (CSP: `connect-src 'none'`); Leaflet in documento inclusum est.
- Licentiae: nullae in initio; locus solum ex petitione expressa (vide infra).

- 1.1.0: **geolocatio** (`navigator.geolocation`) solum adhibetur si „Utere loco meo (GPS)“ premis et in pagina confirmas; navigator tunc licentiam quoque petit. Exportatio `.ics` et data instrumenti per `Blob` locale deferuntur. Nullae novae petitiones retis exstant (CSP `connect-src 'none'` immutatum). Instrumentum `fff-kit` (moduli `core`, `label`, `bundle`, `ephem`) bottonum perspicuitatis per versionem addit; applicatio nihil in `localStorage`/`sessionStorage` scribit (in initio verificatum: 0 claves).

## Fines et admonitiones

- **Securitas:** Solem sine filtris ISO 12312-2 certificatis ne spectes (non vitra solaria, non binoculare/telescopium sine filtro solari); oculo nudo solum durante totalitate plena.
- Valores informativi et approximati. Ex elementis Besselianis NASA sua sponte recomputati (ΔT = 71,7 s): obtectio partialis 59 urbium mediocriter 0,05 punctis centesimalibus differt (max. 0,3); durationes totalitatis pro centro urbis sunt et decadibus secundorum variant. Numerus „~89 miliones hominum“ non verificatus est.
- Loca in margine zonae (e.g. Sanaa, ~2–2,5 min) ad locum exactum sensibilia sunt; fontes officiales inspice.
- Inceptum personale, non officiale.

- **Novae functiones, fines veri.** Contactus locales pro nivelle maris computantur (altitudo inserta applicatur, relevatio et horizon localis non); consensus cum referentia independenti (JPL DE421, separatio topocentrica) est ≈ 1 s in maximo et ≤ 3 s in contactibus in 10 locis probationis, sed ΔT (rotatio Terrae) incertitudinem ≈ ±1 s anno 2027 habet, et limbus Lunae non est exemplatus (grana Baily, umbrae undulantes). Duratio totalitatis in margine zonae valde ad locum exactum sensibilis est. Applicatio monet cum contactus sub horizonte accidit vel cum locus minus quam 15 km a margine abest.
- **Retrocomputatio horologio instrumenti utitur**, non fonte temporis officiali: tempus telephoni tui inspice. Applicatio instrumentum securitatis non est; filtra ISO 12312-2 et mandata auctoritatum necessaria manent. Nullum consilium medicum datur.
- **Zona computata** marginem approximationis habet (gradus 5 minutorum per vestigium, comparatio cum datis NASA insertis); data officialia non substituit.

## Probationes

`node tests/fff-r8.test.mjs` (Playwright ex `/opt/node-tools`, Chromium locale, rete interclusa; `tests/_lib.mjs` auxilia communia habet). Valores referentiae in `tests/ref-c3a.json` sunt: circumstantiae locales pro 10 locis referentiae (contactus C1–C4, duratio, obscuratio, altitudo Solis; JPL DE421, ex `fff-kit/test/ref`), tempora ortus/occasus/transitus (Sol, Luna; 5 loca × 4 dies), 56 momenta phasium et 54 positiones alt/az, sua sponte computata per **pyephem 4.2.1** (solum sine rete ad numeros generandos adhibitum; pars applicationis non est). Unaquaeque probatio limitem suum in codice scriptum habet; probatio accessibilitatis (axe-core, `bypassCSP`) etiam in dialogis/tabulis apertis fit, ad 1280×800 et 360×740.

## Cursus localis / sine rete

`index.html` deferre et in navigatore aperi; sine interrete operatur.

## Historia / Index mutationum

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: fines tactus et magnitudo minima textus. Fines tactus/textus in applicatione correcti.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 cum 600 000 iterationibus, tutela contra clickjacking.

### 1.3.3 — 2026-10-22
- Accessibilitas: unum solum H1 in pagina (conspectus staticus sine JavaScript e DOM removetur cum tabula operatur); signa urbium et marginum in tabula fines tactus maiores habent (24 px).
- Mobile: textus saltem 12 px est et bottoni et campi fines tactus maiores in tegminibus angustis habent.

### 1.2.0 — 2026-10-19
- Novum: nexus „↗ TerRa“ post eventum locale — TerRa (tabulam 2D) in maximo defectus aperit (locali, vel globali si defectus non cernitur), cum loco electo ut „Locus meus“. Coordinatae (ad ~1 km rotundatae) solum in inscriptione novae tabellae apparent; usquam non mittuntur.

### 1.1.0 — 2026-10-14
- Novum: dialogus „In loco tuo“ (circumstantiae locales, retrocomputatio + exercitatio, exportatio `.ics`, index verificationis, zona computata in tabula, GPS cum consensu duorum graduum); cyclus linguarum RO/EN/HU/DE pro novis functionibus; `FFF.ephem` et instrumentum `fff-kit` (`core`, `label`, `bundle`, `ephem`) integrata; `tests/fff-r8.test.mjs` (83 verificationes); imago tegminis renovata (bottonus novus). Data NASA et reliqua applicatio non sunt mutata (comparatio ante/post ad 1280×800: sola differentia visibilis est bottonus novus).

- 1.0.0 — 2026-10-12: versio et dies postremae renovationis in applicatione ostenduntur
- Circuitus 7: interfacies bilinguis RO/EN (tituli, legenda, monitum securitatis, fontes, fenestrae tabulae et eventus quaestionis); signa secundum zoomum scalata (tabula legibilior ad 360 px); imago tegminis renovata (bottonus „EN“).
- Addita „Quaere locum“ (urbs ex indice vel coordinatae → intra/extra zonam et distantiae indicativae); CSP: `script-src` in hash SHA-256, sine `'unsafe-inline'`; imago tegminis renovata (bottonus novus).
- Tabula, caput et legenda nunc loca semantica sunt (`main`, `header`, `aside`); axe-core: 0 violationes ad 1280 et 360 px (et varians statica quoque contentum suum in `main` habet).
- Eventus (2 Augusti 2027) hoc die adhuc in futuro est; data NASA/GSFC non sunt mutata.

## Licentia

Licentia: MIT — vide documentum `LICENSE`. Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) et data Natural Earth (dominium publicum) continet.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium Anglicum

Tabula Leaflet sine rete in uno documento defectus solis totalis diei 2 mensis Augusti 2027: zona totalitatis, linea centralis, punctum maximae durationis, obtectio partialis pro 59 urbibus. Data zonae ex elementis Besselianis NASA; valores urbium sua sponte iterum probati (discrepantia media 0,05 puncta centesimalia). Monitum insigne de securitate oculorum (ISO 12312-2). Nullum repositorium, nullae petitiones retis.

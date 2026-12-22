# Eclipsa-2027 — harta e eklipsit të plotë diellor të 2 gushtit 2027

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.4.1 (i mëparshmi: v2.3.9) · **Përditësuar së fundi:** 22.11.2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë (harta, llogaritjet, animacioni dhe alarmi nuk kërkojnë rrjet; lidhja me Bolta kërkon internet vetëm kur klikoni mbi të)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një hartë interaktive, në një skedar të vetëm HTML, e brezit të plotësisë (Spanja jugore, Afrika Veriore, Gadishulli Arabik), me kohëzgjatje dhe mbulim të pjesshëm për qytetet.

**Aplikacioni live:** https://chiuta.github.io/Eclipsa-2027/

**E re në 2.2.0:** një buton **„Hija në hartë“** në rreshtin e butonave luan një film 30 s (≈ 3 orë 23 min kohë reale) të kalimit të hijes së plotë të Hënës (umbrës) mbi hartën Leaflet: qendra dhe një kontur me 72 pika llogariten në aplikacion nga elementet e Besselit në elipsoidin WGS84 (pa terren; pa penumbër). Nisur vetëm nga ju; pauzë/luajtje, një rrëshqitës me tastierë për orën UTC dhe një buton mbylljeje; kufizimet janë shkruar në faqe. Testuar kundrejt vijës qendrore të vetë kitit (≤ 1 km) dhe gjerësisë së brezit.

**E re në 2.1.0:** (1) një buton **animacioni** te *Qielli në vendin tuaj*, që luan kalimin e Hënës para Diellit nga C1 në C4 për 30 s (nisur vetëm nga ju; pauzë, ose tërhiqni rrëshqitësin / kaloni te një kontakt për ta ndaluar); (2) një **alarm opsional me zë dhe dridhje te kontaktet C1–C4** (plus një paralajmërim 10 s para fundit të plotësisë), i llogaritur nga ora e pajisjes dhe që funksionon **vetëm kur faqja është e hapur, në plan të parë dhe me ekranin ndezur** (nuk përdor njoftime dhe nuk kërkon asnjë leje; nuk zëvendëson alarmet e kalendarit `.ics` dhe nuk është instrument sigurie; përfshin një buton testimi dhe funksionon me *Provën*); (3) një **lidhje reciproke me Bolta**, planetariumin offline (aplikacione të ndara, qëllimisht të pashkrira: Eclipsa-2027 harton brezin dhe rrethanat e këtij eklipsi, Bolta tregon qiellin në çdo vend e moment; lidhja hapet vetëm me klikim dhe kërkon internet). Tekstet e veçorive të reja ekzistojnë në rumanisht dhe anglisht; gjuhët e tjera shfaqin anglishten (të paverifikuara nga folës amtarë).

**E re në 2.0.0:** *Qielli në vendin tuaj* — një rrëshqitës midis C1 dhe C4 tregon Hënën që mbulon Diellin (mbulimi, magnituda, lartësia dhe azimuti i Diellit) me kërcime me një prekje te çdo kontakt, plus një *udhëzues fotografimi* të përafërt: madhësia e imazhit të Diellit në sensor për gjatësinë tuaj fokale dhe ekspozimet ekuivalente (ISO, diafragma, bracketing ±3 EV) të llogaritura nga një foto prove që bëni mbi Diellin e filtruar. Llogaritje, jo vlera të garantuara; nuk është shpikur asnjë ekspozim reference dhe rregullat e sigurisë mbeten të pandryshuara.

![Pamje ekrani](screenshot.en.png)

## Çfarë është

Një hartë offline e eklipsit të 2 gushtit 2027 (maksimumi 6 min 23 s, Saros 136). Brezi dhe vija qendrore vijnë nga elementet e Besselit të NASA/GSFC (F. Espenak); kontura e hartës është nga Natural Earth, vizatuar nga të dhëna vektoriale (pa pllaka). Nëse mungon JavaScript, shfaqet një variant statik (SVG + tabela).

## Veçoritë

- Hartë Leaflet me brezin e plotësisë, vijën qendrore dhe pikën e kohëzgjatjes më të madhe (26°49′N 31°08′E).
- 59 qytete me përqindjen e mbulimit të pjesshëm dhe kohën e maksimumit (zona kohore vendore); 10 vende mbi ose pranë shtegut me kohëzgjatjen e plotësisë (të përafërt).
- Butona kërcimi (Evropa, shtegu i plotë, Cádiz–Gibraltar, Luksor, Rumania), legjendë e palosshme.
- „Kërko një vend“: shkruani emrin e një vendi nga lista (pa diakritikë) ose koordinata dhjetore `lat, lon`; për koordinatat aplikacioni ju tregon, në mënyrë lokale, nëse pika ndodhet brenda brezit të plotësisë dhe sa km është nga vija qendrore / nga skaji më i afërt (në raport me shumëkëndëshin e brezit; tregues, nuk llogarit kohëzgjatjen e plotësisë).
- Paralajmërim i përhershëm për sigurinë e syve (ISO 12312-2).
- Ndërfaqe në 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU): zgjedhësi i gjuhës në rreshtin e butonave (për shfletuesit me gjuhë tjetër nga rumanishtja hapet në anglisht; `?lang=ro` ose `?lang=en` e detyron gjuhën). Zgjedhja nuk ruhet (aplikacioni nuk përdor ruajtje); kërkimi pranon edhe emra qytetesh në anglisht (Lisbon, Warsaw etj.). Varianti statik, pa JavaScript, mbetet në rumanisht.
- Shënuesit e qyteteve zvogëlohen në zmadhim të ulët, që të mbivendosen më pak në ekranet e ngushta.

## Veçori të reja (1.1.0)

Të gjitha llogariten lokalisht, me modulin `FFF.ephem` (efemeride të veta, pa rrjet), në dialogun „Në vendndodhjen tuaj“ (butoni në rreshtin e butonave; shfaqet edhe si „Rrethanat lokale ›“ pas „Kërko një vend“):

- **Rrethanat lokale të eklipsit të 2 gushtit 2027** për çdo vend: kontaktet C1, C2, maksimumi, C3, C4 (UTC, dhe ora vendore kur zona kohore IANA njihet), magnituda, errësimi, kohëzgjatja e plotësisë dhe e fazës së pjesshme, lartësia dhe azimuti i Diellit, pozicioni në raport me brezin e plotësisë (brenda/jashtë, largësia nga skaji). Vendi: kërkim sipas emrit (59 qytetet, RO/EN), koordinata `lat, lon`, ose GPS.
- **GPS me pëlqim të shprehur, në dy hapa:** butoni „Përdor vendndodhjen time (GPS)“ së pari hap një konfirmim në faqe; vetëm pas „Po“ bëhet një kërkesë e vetme `getCurrentPosition`. Koordinatat nuk ruhen dhe nuk dërgohen askund.
- **Numërim mbrapsht** deri te kontakti i radhës, me fazën aktuale (para, e pjesshme, plotësi — ku numëron kohën e mbetur deri te C3 —, pas) dhe një buton **„Provë“** që nis një orë të simuluar 30 s para C2 (ose para maksimumit, për një eklips të pjesshëm) që të mund të stërvitni.
- **Eksport `.ics`** (kalendar): një ngjarje për të gjithë eklipsin (C1–C4) dhe, për plotësinë, një ngjarje për plotësinë (C2–C3), me alarme opsionale `VALARM` (një ditë dhe 15 minuta më parë; 5 minuta para plotësisë); kohët në UTC, rreshta të palosur në 75 oktete, CRLF.
- **Listë kontrolli për vëzhgim të sigurt** (filtra ISO 12312-2, momenti kur të shikuarit me sy të lirë është i sigurt vetëm gjatë plotësisë, fotografia, fëmijët, udhëtimi), me progres; shenjat nuk ruhen midis seancave.
- **Brezi i llogaritur në hartë:** një kuti zgjedhjeje vendos mbi hartën Leaflet vijat me pika (kufiri verior, kufiri jugor, vija qendrore) të llogaritura në aplikacion, përveç atyre nga të dhënat e NASA-s të përfshira, dhe tregon devijimin midis tyre: mbi pjesën e përbashkët, maksimumi 3,6 km dhe mesatarisht 0,9 km (matur më 14.10.2026).
- Ndërfaqja ka 8 gjuhë (RO, EN, FR, IT, ES, PT, DE, HU), të zgjedhura nga zgjedhësi i gjuhës; `html[lang]` ndjek gjuhën e zgjedhur. Shënimet e gjata të aplikacionit mbeten vetëm në rumanisht dhe anglisht (në gjuhët e tjera shfaqet anglishtja). Përkthimet fr/it/es/pt/de/hu janë **automatike dhe të paverifikuara nga folës amtarë**.

## Udhëzues përdorimi

1. Hapni faqen; tërhiqni/zmadhoni hartën.
2. Prekni një qytet për përqindjen dhe orën, ose një diamant të artë për kohëzgjatjen e plotësisë.
3. Përdorni butonat lart për zona të paracaktuara ose „Kërko një vend“ për një qytet nga lista ose për koordinata.
4. Hapni „Legjenda dhe të dhënat“ (poshtë) për legjendën, faktet, sigurinë dhe burimet.

## Privatësia dhe rrjeti

- Nuk përdor localStorage/sessionStorage/IndexedDB, cookies ose llogari.
- Nuk kontakton asnjë host të jashtëm (CSP: `connect-src 'none'`); Leaflet është i përfshirë në skedar.
- Lejet: asnjë në nisje; vendndodhja vetëm me kërkesë të shprehur (shih më poshtë).

- 1.1.0: **gjeolokalizimi** (`navigator.geolocation`) përdoret vetëm nëse shtypni „Përdor vendndodhjen time (GPS)“ dhe konfirmoni në faqe; shfletuesi pastaj kërkon edhe ai leje. Eksporti `.ics` dhe të dhënat e kitit shkarkohen përmes një `Blob` lokal. Nuk ka kërkesa të reja rrjeti (CSP `connect-src 'none'` i pandryshuar). Kiti `fff-kit` (modulet `core`, `label`, `bundle`, `ephem`) shton butonin e transparencës për çdo version; aplikacioni nuk shkruan asgjë në `localStorage`/`sessionStorage` (kontrolluar në nisje: 0 çelësa).

## Kufizimet dhe paralajmërimet

- **Siguria:** mos e shikoni Diellin pa filtra të certifikuar ISO 12312-2 (jo syze dielli, jo dylbi/teleskop pa filtër diellor); me sy të lirë vetëm gjatë plotësisë së plotë.
- Vlera informuese dhe të përafërta. Rillogaritur në mënyrë të pavarur nga elementet e Besselit të NASA-s (ΔT = 71,7 s): mbulimi i pjesshëm i 59 qyteteve ndryshon mesatarisht me 0,05 pikë përqindjeje (maks. 0,3); kohëzgjatjet e plotësisë janë për qendrën e qytetit dhe ndryshojnë me dhjetëra sekonda. Shifra „~89 milionë njerëz“ nuk është e verifikuar.
- Vendet në skaj të brezit (p.sh. Sanaa, ~2–2,5 min) janë të ndjeshme ndaj vendndodhjes së saktë; kontrolloni burimet zyrtare.
- Projekt personal, jozyrtar.

- **Veçoritë e reja, kufizime reale.** Kontaktet lokale llogariten për nivelin e detit (lartësia e futur zbatohet, relievi dhe horizonti lokal jo); përputhja me referencën e pavarur (JPL DE421, ndarja topocentrike) është ≈ 1 s në maksimum dhe ≤ 3 s te kontaktet mbi 10 vende testimi, por ΔT (rrotullimi i Tokës) ka një pasiguri ≈ ±1 s në 2027, dhe buza e Hënës nuk modelohet (kokrrat e Bailyt, brezat e hijes). Kohëzgjatja e plotësisë në skaj të brezit është shumë e ndjeshme ndaj vendndodhjes së saktë. Aplikacioni paralajmëron kur një kontakt ndodh nën horizont ose kur vendi është më pak se 15 km nga skaji.
- **Numërimi mbrapsht përdor orën e pajisjes**, jo një burim zyrtar kohe: kontrolloni orën e telefonit tuaj. Aplikacioni nuk është instrument sigurie; filtrat ISO 12312-2 dhe udhëzimet e autoriteteve mbeten të detyrueshme. Nuk jepet asnjë këshillë mjekësore.
- **Brezi i llogaritur** ka një diferencë përafrimi (hap 5-minutësh përgjatë shtegut, krahasim me të dhënat e NASA-s të përfshira); nuk zëvendëson të dhënat zyrtare.

## Testet

`node tests/fff-r8.test.mjs` (Playwright nga `/opt/node-tools`, Chromium lokal, rrjeti i bllokuar; `tests/_lib.mjs` ka funksionet ndihmëse të përbashkëta). Vlerat e referencës janë në `tests/ref-c3a.json`: rrethanat lokale për 10 vende reference (kontaktet C1–C4, kohëzgjatja, errësimi, lartësia e Diellit; JPL DE421, nga `fff-kit/test/ref`), kohët e lindjes/perëndimit/kalimit në meridian (Dielli, Hëna; 5 vende × 4 data), 56 momente fazash dhe 54 pozicione alt/az, llogaritur në mënyrë të pavarur me **pyephem 4.2.1** (përdorur vetëm offline për të gjeneruar numrat; nuk është pjesë e aplikacionit). Çdo test ka pragun e vet të shkruar në kod; testi i qasshmërisë (axe-core, `bypassCSP`) ekzekutohet edhe në dialogët/panelet e hapura, në 1280×800 dhe 360×740.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; funksionon pa internet.

## Historiku / Regjistri i ndryshimeve

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: objektivat e prekjes dhe madhësia minimale e tekstit. Objektivat e prekjes/teksti të korrigjuar në aplikacion.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: PBKDF2 me 600 000 përsëritje, mbrojtje kundër clickjacking.

### 1.3.3 — 2026-10-22
- Qasshmëria: saktësisht një H1 në faqe (pamja statike pa JavaScript hiqet nga DOM sapo harta është në punë); shënuesit e qyteteve dhe të skajeve në hartë kanë objektiva prekjeje më të mëdhenj (24 px).
- Celular: teksti është të paktën 12 px dhe butonat e fushat kanë objektiva prekjeje më të mëdhenj në ekranet e ngushta.

### 1.2.0 — 2026-10-19
- E re: lidhja „↗ TerRa“ pas rezultatit lokal — hap TerRa (hartë 2D) në maksimumin e eklipsit (lokal, ose global nëse eklipsi nuk duket), me vendin e zgjedhur si „Vendndodhja ime“. Koordinatat (të rrumbullakosura në ~1 km) shfaqen vetëm në adresën e skedës së re; nuk dërgohen askund.

### 1.1.0 — 2026-10-14
- E re: dialogu „Në vendndodhjen tuaj“ (rrethanat lokale, numërim mbrapsht + provë, eksport `.ics`, listë kontrolli, brezi i llogaritur në hartë, GPS me pëlqim në dy hapa); cikli i gjuhëve RO/EN/HU/DE për veçoritë e reja; `FFF.ephem` dhe kiti `fff-kit` (`core`, `label`, `bundle`, `ephem`) të integruar; `tests/fff-r8.test.mjs` (83 kontrolle); pamja e ekranit e përditësuar (butoni i ri). Të dhënat e NASA-s dhe pjesa tjetër e aplikacionit nuk u modifikuan (krahasimi para/pas në 1280×800: e vetmja ndryshim i dukshëm është butoni i ri).

- 1.0.0 — 2026-10-12: versioni dhe data e përditësimit të fundit shfaqen në aplikacion
- Raundi 7: ndërfaqe dygjuhëshe RO/EN (tituj, legjendë, paralajmërim sigurie, burime, dritare të hartës dhe rezultate kërkimi); shënues të shkallëzuar sipas zmadhimit (hartë më e lexueshme në 360 px); pamja e ekranit e përditësuar (butoni „EN“).
- Shtuar „Kërko një vend“ (qytet nga lista ose koordinata → brenda/jashtë brezit dhe largësi treguese); CSP: `script-src` me hash SHA-256, pa `'unsafe-inline'`; pamja e ekranit e përditësuar (butoni i ri).
- Harta, titulli dhe legjenda tani janë pika orientuese semantike (`main`, `header`, `aside`); axe-core: 0 shkelje në 1280 dhe 360 px (varianti statik ka gjithashtu përmbajtjen e vet në `main`).
- Ngjarja (2 gusht 2027) është ende në të ardhmen në këtë datë; të dhënat e NASA/GSFC nuk u modifikuan.

## Licenca

Licenca: MIT — shihni skedarin `LICENSE`. Përfshin Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) dhe të dhënat Natural Earth (domen publik).

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje në anglisht

Hartë Leaflet offline në një skedar të vetëm për eklipsin e plotë diellor të 2 gushtit 2027: brezi i plotësisë, vija qendrore, pika e kohëzgjatjes më të madhe, mbulimi i pjesshëm për 59 qytete. Të dhënat e brezit nga elementet e Besselit të NASA-s; vlerat e qyteteve të rikontrolluara në mënyrë të pavarur (devijim mesatar 0,05 pikë përqindjeje). Paralajmërim i dukshëm për sigurinë e syve (ISO 12312-2). Pa ruajtje, pa kërkesa rrjeti.

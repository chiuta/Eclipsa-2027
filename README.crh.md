# Eclipsa-2027 — 2027 senesi avgustnıñ 2-indeki tam Küneş tutulmasınıñ haritası

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · **Qırımtatarca** · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versiya:** 2.4.1 (evelki: v2.3.9) · **Soñki yañartma:** 2026-11-22

**Hal:** stabil · **Çevrimdışı:** tam (harita, hesaplamalar, animatsiya ve alarm şebeke istemey; Bolta bağlantısı İnternetni yalıñız bu bağlantığa basqanıñızda ister)

Interfeys tilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tam tutulma şeridiniñ (Cenübiy İspaniya, Şimaliy Afrika, Arab yarımadası) bir HTML-dosyadaki interaktiv haritası; şeerler içün devamlıq ve qısmiy yapılma ma'lümatı ile.

**Canlı ilova:** https://chiuta.github.io/Eclipsa-2027/

**2.2.0-da yañı:** düymeler sırasındaki **“Haritada kölge”** düymesi, Ayñıñ tam kölgesiniñ (umbra) Leaflet haritasından keçişini köstergen 30 saniyelik filmni oynata (≈ 3 saat 23 daqqa kerçek vaqıt): merkez ve 72 noqtalı kontur ilovada WGS84 elipsoidinde Bessel elementlerinden hesaplana (rölyefsiz; yarım kölgesiz). Yalıñız siz başlatasıñız; toqtatmaq/oynatmaq, UTC vaqtı içün klaviatura sürgüsi ve qapatma düymesi; çekler saifede yazılğan. Kitniñ öz merkez sızığı (≤ 1 km) ve şerit kenişligi ile yoqlanğan.

**2.1.0-da yañı:** (1) *Yeriñizdeki köv* bölümindeki, Ayñıñ Küneşniñ üstünden C1-den C4-ke qadar 30 s içinde keçişini oynatqan **animatsiya** düymesi (yalıñız siz başlatasıñız; toqtatmaq içün sürgüni sürüñiz / temasqa atlañız); (2) C1–C4 temaslarında (ve tam fazanıñ bitüvine 10 s qala ihtar ile) ihtiyariy **ses ve titreme alarmı**, cihaz saatinden hesaplana ve **yalıñız saife açıq, ög planda ve ekran yanğanda** işley (bildirimler qullanmay ve ruhset sorramay; `.ics` taqvim alarmlarını almaştırmay ve emniyet aleti degil; sınav düymesi bar ve *Provası* ile işley); (3) çevrimdışı planetarii **Bolta ile qarşılıqlı bağlantı** (ayrı ilovalar, qasten birleştirilmegen: Eclipsa-2027 bu tutulmanıñ şeridini ve şartlarını harita üstünde köstere, Bolta ise her yerde ve her anda köv yüzünü köstere; bağlantı yalıñız basqanda açıla ve İnternet ister). Yañı imkânlarnıñ metinleri romen ve ingliz tillerinde bar; ögerlerinde ingliz tili köstere (ana til taşıyıcıları tarafından yoqlanmağan).

**2.0.0-da yañı:** *Yeriñizdeki köv* — C1 ile C4 arasındaki sürgü Ayñıñ Küneşni yapqanını köstere (yapılma, büyüklik, Küneşniñ yükseklik ve azimutı), er bir temasqa bir basuv ile atlama ile birge, ve yaqın *fotoğraf rehberi*: fokus uzaqlığıñız içün Küneş tasvirniñ sensordaki ölçüsi ve filtrli Küneşke çekken sınav kadrdan hesaplanğan muadil ekspozitsiyalar (ISO, diafragma, ±3 EV bracketing). Hesaplamalar, kafalet berilgen qıymetler degil; hiç bir esas ekspozitsiya uydurılmay ve emniyet qaideleri deñişmegen.

![Screenshot](screenshot.en.png)

## Bu nedir

2027 senesi avgustnıñ 2-indeki tutulmanıñ çevrimdışı haritası (azamiy 6m 23s, Saros 136). Şerit ve merkez sızıq NASA/GSFC Bessel elementlerinden (F. Espenak) alına; haritanıñ konturı Natural Earth, vektor malümattan çizilgen (plitkasız). JavaScript yoq olsa, statik variant (SVG + cedveller) kösterile.

## İmkânlar

- Tam tutulma şeridi, merkez sızıq ve eñ uzun devamlıq noqtası (26°49′N 31°08′E) ile Leaflet haritası.
- Qısmiy yapılma yüzdesi ve azamiy vaqtı (mahalliy saat quşağı) ile 59 şeer; yolda yaki yaqında tam tutulma devamlığı (yaqın) ile 10 yer.
- Atlama düymeleri (Avropa, bütün yol, Kadis–Cebelitariq, Luksor, Romaniya), qatlanıp açılğan lejanda.
- “Yer qıdırmaq”: cedveldeki yerniñ adını (diakritiksiz) yaki onluq koordinatlarnı `lat, lon` yazıñız; koordinatlar içün ilova nuqtanıñ tam tutulma şeridi içinde olğanını ve merkez sızıqtan / eñ yaqın qırğa ne qadar km olğanını yerli olaraq ayta (şerit çokgenine köre; yaqın, tam tutulma devamlığını hesaplamay).
- Daimiy köz emniyeti ihtarı (ISO 12312-2).
- 8 tilde interfeys (RO, EN, FR, IT, ES, PT, DE, HU): düymeler sırasındaki til saylağıcı (romen tilinden başqa tildeki brauzerlerde ingliz tilinde açıla; `?lang=ro` yaki `?lang=en` tilni mecbur eter). Saylav saqlanmay (ilova saqlama qullanmay); qıdıruv ingliz şeer adlarını da qabul ete (Lisbon, Warsaw ve ilâh.). JavaScript-siz statik variant romen tilinde qala.
- Şeer işaretleri kiçik masştabda kiçilir, dar ekranlarda az üst-üste kelsinler dep.

## Yañı imkânlar (1.1.0)

Episi yerli olaraq, `FFF.ephem` modülü (öz efemeridleri, şebekesiz) ile “Yeriñizde” diyalogında hesaplana (düymeler sırasındaki düyme; “Yer qıdırmaq”tan soñ “Mahalliy şartlar ›” olaraq da çıqa):

- Er bir yer içün **2027 senesi avgustnıñ 2-indeki tutulmanıñ mahalliy şartları**: C1, C2, azamiy, C3, C4 temasları (UTC ve IANA saat quşağı belli olsa mahalliy vaqıt), büyüklik, yapılma, tam ve qısmiy fazanıñ devamlığı, Küneşniñ yükseklik ve azimutı, tam tutulma şeridine köre vaziyet (içinde/daşında, qırdan uzaqlıq). Yer: ad boyunca qıdıruv (59 şeer, RO/EN), `lat, lon` koordinatları yaki GPS.
- **Eçik razılıq ile GPS, eki adımda:** “Yerimni qullan (GPS)” düymesi evel saife içinde tasdıq aça; yalıñız “Ebet”ten soñ bir `getCurrentPosition` talebi yapıla. Koordinatlar saqlanmay ve hiç yerge yiberilmey.
- Cari faza (evel, qısmiy, tam — bu yerde C3-ke qadar qalğan vaqıt sayıla —, soñ) ile soñraki temasqa **keri sayuv** ve mıstır etmek içün C2-den 30 s evel (yaki qısmiy tutulmada azamiyden evel) simulyatsiya saatini başlatqan **“Prova”** düymesi.
- **`.ics` ihracı** (taqvim): bütün tutulma (C1–C4) içün bir vaqia ve tam faza içün tam faza (C2–C3) içün bir vaqia, ihtiyariy `VALARM` alarmları ile (bir kün ve 15 daqqa evel; tam fazadan 5 daqqa evel); vaqıtlar UTC, satırlar 75 oktetke bükülgen, CRLF.
- **Emniyetli közetüv içün cedvel** (ISO 12312-2 filtrleri, çıplaq köz ile baqmaq yalıñız tam fazada emniyetli olğan an, fotoğraf, balalar, seyahat), ilerleme ile; işaretler seanslar arasında saqlanmay.
- **Haritada hesaplanğan şerit:** bir işaret, ilovada hesaplanğan noqtalı sızıqlarnı (şimaliy sınır, cenübiy sınır, merkez sızıq) içine yerleştirilgen NASA malümatındakilerge ilâveten Leaflet haritasına qoya ve olar arasındaki fark köstere: ortaq yerde azamiy 3,6 km ve ortalama 0,9 km (14.10.2026 tarihinde ölçülgen).
- Interfeys 8 tilge saip (RO, EN, FR, IT, ES, PT, DE, HU), til saylağıcıdan saylana; `html[lang]` saylanğan tilni ketire. İlovanıñ uzun notları yalıñız romen ve ingliz tillerinde qala (ögerlerinde ingliz tili köstere). fr/it/es/pt/de/hu tercimeleri **avtomatik ve ana til taşıyıcıları tarafından yoqlanmağan**.

## Qullanıcı rehberi

1. Saifeni açıñız; haritanı sürüñiz/yaqınlaştırıñız.
2. Yüzde ve vaqıt içün şeerge yaki tam tutulma devamlığı içün altın romb-qa basıñız.
3. Evelden belgilengen bölgeler içün yuqarıdaki düymelerni yaki cedveldeki şeer yaki koordinatlar içün “Yer qıdırmaq”nı qullanıñız.
4. Lejanda, faktlar, emniyet ve menbalar içün “Lejanda ve malümat”nı (aşağıda) açıñız.

## Mahremlik ve şebeke

- localStorage/sessionStorage/IndexedDB, cookie yaki esaplar qullanmay.
- Hiç bir tış serverge bağlanmay (CSP: `connect-src 'none'`); Leaflet dosyağa kirgizilgen.
- Ruhsetler: başlanğıçta hiç biri; yer yalıñız açıq talep ile (aşağığa baqıñız).

- 1.1.0: **coğrafiy yer belgilev** (`navigator.geolocation`) yalıñız “Yerimni qullan (GPS)” düymesine basıp saifede tasdıqlasañız qullanıla; ondan soñ brauzer de ruhset sora. `.ics` ihracı ve kitniñ malümatı yerli `Blob` vastasınen yüklene. Yañı şebeke talepleri yoq (CSP `connect-src 'none'` deñişmegen). `fff-kit` kiti (`core`, `label`, `bundle`, `ephem` modülleri) er versiya içün şeffaflıq düymesini ekley; ilova `localStorage`/`sessionStorage`-ke bir şey yazmay (başta yoqlanğan: 0 açar).

## Çekler ve ihtarlar

- **Emniyet:** sertifikatlı ISO 12312-2 filtrlersiz Küneşke baqmañız (Küneş közlükleri degil, Küneş filtrsiz dürbin/teleskop degil); çıplaq köz ile yalıñız tam tutulma vaqtında.
- Malümat ve yaqın qıymetler. NASA Bessel elementlerinden müstaqil olaraq yañıdan hesaplanğan (ΔT = 71,7 s): 59 şeerniñ qısmiy yapılması ortalama 0,05 yüzde punktına fark ete (azamiy 0,3); tam tutulma devamlıqları şeer merkezi içün ve on saniyelerce deñişe. “~89 milyon adam” raqamı yoqlanmağan.
- Şerit qırındaki yerler (meselâ Sana, ~2–2,5 daq) añıq yerge duyğundır; resmiy menbalarnı yoqlañız.
- Şahsiy, resmiy olmağan proyekt.

- **Yañı imkânlar, kerçek çekler.** Mahalliy temaslar deñiz seviyesi içün hesaplana (kirsetilgen yükseklik qullanıla, rölyef ve mahalliy ufuq degil); müstaqil esas (JPL DE421, topomerkezli ayırım) ile uyğunlıq 10 sınav yerinde azamiyde ≈ 1 s ve temaslarda ≤ 3 s, amma ΔT (Yerniñ aylanuvı) 2027 senesinde ≈ ±1 s belgisizlikke saip, ve Ayñıñ qırı modellenmegen (Beyli tespihi, kölge bantları). Şerit qırında tam tutulma devamlığı añıq yerge pek duyğun. İlova temas ufuqnıñ altında olğanda yaki yer qırdan 15 km-den yaqın olğanda ihtar bere.
- **Keri sayuv cihaz saatini qullana**, resmiy vaqıt menbasını degil: telefonıñıznıñ saatini yoqlañız. İlova emniyet aleti degil; ISO 12312-2 filtrleri ve makamlarnıñ körsetmeleri mecburiy qala. Tibbiy tavsiye berilmey.
- **Hesaplanğan şeritniñ** yaqınlaştırma payı bar (yol boyunca 5 daqqalıq adım, içine kirgizilgen NASA malümatı ile qıyaslama); resmiy malümatnı almaştırmay.

## Sınavlar

`node tests/fff-r8.test.mjs` (`/opt/node-tools`-dan Playwright, yerli Chromium, şebeke bloklangan; `tests/_lib.mjs` ortaq yardımcılarnı ihtiva ete). Esas qıymetler `tests/ref-c3a.json` içinde: 10 esas yer içün mahalliy şartlar (C1–C4 temasları, devamlıq, yapılma, Küneş yüksekligi; JPL DE421, `fff-kit/test/ref`-ten), doğuv/batuv/keçiş vaqıtları (Küneş, Ay; 5 yer × 4 tarih), 56 faza anı ve 54 alt/az vaziyeti, **pyephem 4.2.1** ile müstaqil hesaplanğan (yalıñız sanlarnı çıqarmaq içün çevrimdışı qullanıldı; ilovanıñ parçası degil). Er sınavnıñ eşigi kodda yazılğan; erişilebilirlik sınavı (axe-core, `bypassCSP`) açıq diyaloglarda/panellerde de, 1280×800 ve 360×740 ölçülerinde işley.

## Yerli / çevrimdışı çalıştırmaq

`index.html` dosyasını yükleñiz ve brauzerde açıñız; İnternetsiz işley.

## Tarih / Deñişiklikler jurnalı

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: tuş maqsatları ve asgariy metin ölçüsi. İlovada tuş maqsatları/metin tüzetildi.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: 600 000 iteratsiyalı PBKDF2, clickjacking-ge qarşı qorçalav.

### 1.3.3 — 2026-10-22
- Erişilebilirlik: saifede tam bir H1 (harita çalışa başlağanda JavaScript-siz statik körünüş DOM-dan çıqarıla); haritadaki şeer ve qır işaretleri büyükçe tuş maqsatlarına saip (24 px).
- Mobil: metin asgariy 12 px, düymeler ve alanlar dar ekranlarda büyükçe tuş maqsatlarına saip.

### 1.2.0 — 2026-10-19
- Yañı: mahalliy netice soñundan “↗ TerRa” bağlantısı — TerRa-nı (2D harita) tutulmanıñ azamiy anında aça (mahalliy, yaki tutulma körünmese cihanşümul), saylanğan yer “Yerim” olaraq. Koordinatlar (~1 km-ge qadar yuvarlaqlanğan) yalıñız yañı sekmeniñ adresinde çıqa; hiç yerge yiberilmey.

### 1.1.0 — 2026-10-14
- Yañı: “Yeriñizde” diyalogı (mahalliy şartlar, keri sayuv + prova, `.ics` ihracı, cedvel, haritada hesaplanğan şerit, eki adımlı razılıq ile GPS); yañı imkânlar içün RO/EN/HU/DE til devri; `FFF.ephem` ve `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`) birleştirildi; `tests/fff-r8.test.mjs` (83 yoqlama); ekran körüntisi yañartıldı (yañı düyme). NASA malümatı ve ilovanıñ qalğanı deñiştirilmedi (1280×800 ölçüsinde evel/soñ qıyaslama: körünip turğan yekâne fark yañı düyme).

- 1.0.0 — 2026-10-12: versiya ve soñki yañartma tarihi ilovada kösterile
- 7-nci tur: eki tilli RO/EN interfeys (serlevalar, lejanda, emniyet ihtarı, menbalar, harita pencereleri ve qıdıruv neticeleri); işaretler zoom-ğa köre ölçeklene (360 px-te daha oquluqlı harita); ekran körüntisi yañartıldı (“EN” düymesi).
- “Yer qıdırmaq” ekslendi (cedveldeki şeer yaki koordinatlar → şerit içinde/daşında ve yaqın uzaqlıqlar); CSP: SHA-256 hash-ında `script-src`, `'unsafe-inline'` olmadan; ekran körüntisi yañartıldı (yañı düyme).
- Harita, serleva ve lejanda endi semantik yönelticiler (`main`, `header`, `aside`); axe-core: 1280 ve 360 px-te 0 ihlâl (statik variantnıñ da mündericesi `main` içinde).
- Vaqia (2027 senesi avgustnıñ 2-si) bu tarihte alâ da kelecekte; NASA/GSFC malümatı deñiştirilmedi.

## Lisenziya

Lisenziya: MIT — `LICENSE` dosyasına baqıñız. Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) ve Natural Earth malümatını (ümumiy mülk) ihtiva ete.

## Müellif

Alexio — Alexandru-Ionuț Chiuță, alâqa: alexio@trom.tf

## İngliz tilinde hulâsa

2027 senesi avgustnıñ 2-indeki tam Küneş tutulmasınıñ çevrimdışı, bir dosyalı Leaflet haritası: tam tutulma şeridi, merkez sızıq, eñ uzun devamlıq noqtası, 59 şeer içün qısmiy yapılma. Şerit malümatı NASA Bessel elementlerinden; şeer qıymetleri müstaqil olaraq yañıdan yoqlanğan (ortalama fark 0,05 yüzde punktı). Köze çarpqan köz emniyeti ihtarı (ISO 12312-2). Saqlama yoq, şebeke talepleri yoq.

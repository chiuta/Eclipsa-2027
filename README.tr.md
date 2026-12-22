# Eclipsa-2027 — 2 Ağustos 2027 tam Güneş tutulması haritası

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.4.1 (önceki: v2.3.9) · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (harita, hesaplamalar, animasyon ve alarm ağ gerektirmez; Bolta bağlantısı yalnızca tıkladığınızda internet gerektirir)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Tam tutulma kuşağının (güney İspanya, Kuzey Afrika, Arap Yarımadası) tek bir HTML dosyasında etkileşimli haritası; şehirler için süreler ve kısmi örtülme bilgileriyle.

**Canlı uygulama:** https://chiuta.github.io/Eclipsa-2027/

**2.2.0'da yeni:** düğme sırasındaki bir **“Haritada gölge”** düğmesi, Ay'ın tam gölgesinin (umbra) Leaflet haritası üzerinden geçişini gösteren 30 saniyelik bir film oynatır (≈ 3 sa 23 dk gerçek süre): merkez ve 72 noktalı bir kontur, uygulamada WGS84 elipsoidi üzerinde Besselian elemanlarından hesaplanır (arazi yok; yarıgölge yok). Yalnızca siz başlatırsınız; duraklat/oynat, UTC saati için klavye ile kullanılabilen bir kaydırıcı ve bir kapatma düğmesi; sınırlamalar sayfada yazılıdır. Kitin kendi merkez çizgisiyle (≤ 1 km) ve kuşak genişliğiyle sınanmıştır.

**2.1.0'da yeni:** (1) *Bulunduğunuz yerden gökyüzü* bölümünde, Ay'ın Güneş'in önünden C1'den C4'e 30 sn'de geçişini oynatan bir **animasyon** düğmesi (yalnızca siz başlatırsınız; duraklatın ya da durdurmak için kaydırıcıyı sürükleyin / bir temasa atlayın); (2) C1–C4 temaslarında (ve tam evrenin bitmesinden 10 sn önce bir uyarıyla) isteğe bağlı **sesli ve titreşimli alarm**, cihaz saatinden hesaplanır ve **yalnızca sayfa açıkken, ön planda ve ekran açıkken** çalışır (bildirim kullanmaz ve izin istemez; `.ics` takvim alarmlarının yerini tutmaz ve bir güvenlik aracı değildir; bir test düğmesi içerir ve *Prova* ile çalışır); (3) çevrimdışı planetaryum **Bolta ile karşılıklı bağlantı** (ayrı uygulamalar, bilerek birleştirilmemiştir: Eclipsa-2027 bu tutulmanın kuşağını ve koşullarını haritalar, Bolta herhangi bir yerde ve anda gökyüzünü gösterir; bağlantı yalnızca tıklandığında açılır ve internet gerektirir). Yeni özelliklerin metinleri Rumence ve İngilizce olarak mevcuttur; diğer dillerde İngilizce gösterilir (ana dili konuşanlarca doğrulanmamıştır).

**2.0.0'da yeni:** *Bulunduğunuz yerden gökyüzü* — C1 ile C4 arasındaki bir kaydırıcı, Ay'ın Güneş'i örtüşünü (örtülme, büyüklük, Güneş'in yüksekliği ve azimutu) her temasa tek dokunuşla atlama ile gösterir; ayrıca yaklaşık bir *fotoğraf rehberi*: odak uzaklığınız için Güneş görüntüsünün sensör üzerindeki boyutu ve filtreli Güneş'e çektiğiniz bir deneme karesinden hesaplanan eşdeğer pozlamalar (ISO, diyafram, ±3 EV bracketing). Bunlar hesaplamalardır, garanti edilmiş değerler değildir; hiçbir referans pozlama uydurulmaz ve güvenlik kuralları değişmemiştir.

![Screenshot](screenshot.en.png)

## Nedir

2 Ağustos 2027 tutulmasının çevrimdışı haritası (en fazla 6 dk 23 sn, Saros 136). Kuşak ve merkez çizgisi NASA/GSFC Besselian elemanlarından (F. Espenak) gelir; harita dış çizgisi Natural Earth'tür ve vektör verilerinden çizilir (karo yok). JavaScript yoksa statik bir sürüm (SVG + tablolar) gösterilir.

## Özellikler

- Tam tutulma kuşağı, merkez çizgisi ve en uzun süre noktası (26°49′K 31°08′D) ile Leaflet haritası.
- Kısmi örtülme yüzdesi ve en büyük tutulma saati (yerel saat dilimi) ile 59 şehir; tam tutulma süresi (yaklaşık) ile iz üzerinde veya yakınında 10 yer.
- Atlama düğmeleri (Avrupa, tüm iz, Cádiz–Cebelitarık, Luksor, Romanya), daraltılabilir gösterge.
- “Yer ara”: listeden bir yerin adını (aksan işaretleri olmadan) veya ondalık `lat, lon` koordinatlarını yazın; koordinatlar için uygulama, noktanın tam tutulma kuşağının içinde olup olmadığını ve merkez çizgisine / en yakın kenara kaç km uzaklıkta olduğunu yerel olarak söyler (kuşak çokgenine göre; yaklaşıktır, tam tutulma süresini hesaplamaz).
- Kalıcı göz güvenliği uyarısı (ISO 12312-2).
- 8 dilde arayüz (RO, EN, FR, IT, ES, PT, DE, HU): düğme sırasındaki dil seçici (Rumenceden başka dildeki tarayıcılarda İngilizce açılır; `?lang=ro` veya `?lang=en` dili zorlar). Seçim kaydedilmez (uygulama hiçbir depolama kullanmaz); arama İngilizce şehir adlarını da kabul eder (Lisbon, Warsaw vb.). JavaScript'siz statik sürüm Rumence kalır.
- Şehir işaretleri düşük yakınlaştırmada küçülür, böylece dar ekranlarda daha az üst üste biner.

## Yeni özellikler (1.1.0)

Hepsi yerel olarak, `FFF.ephem` modülüyle (kendi efemerisleri, ağ yok), “Bulunduğunuz yerde” iletişim kutusunda hesaplanır (düğme sırasındaki düğme; “Yer ara”dan sonra “Yerel koşullar ›” olarak da görünür):

- Herhangi bir yer için **2 Ağustos 2027 tutulmasının yerel koşulları**: C1, C2, en büyük tutulma, C3, C4 temasları (UTC ve IANA saat dilimi biliniyorsa yerel saat), büyüklük, örtülme, tam evre ve kısmi evre süresi, Güneş'in yüksekliği ve azimutu, tam tutulma kuşağına göre konum (içinde/dışında, kenara uzaklık). Yer: ada göre arama (59 şehir, RO/EN), `lat, lon` koordinatları veya GPS.
- **İki adımda açık onayla GPS:** “Konumumu kullan (GPS)” düğmesi önce sayfa içi bir onay açar; yalnızca “Evet”ten sonra tek bir `getCurrentPosition` isteği yapılır. Koordinatlar kaydedilmez ve hiçbir yere gönderilmez.
- Geçerli evre (önce, kısmi, tam evre — C3'e kalan süreyi geri sayar —, sonra) ile bir sonraki temasa **geri sayım** ve alıştırma yapabilmeniz için C2'den 30 sn önce (veya kısmi tutulma için en büyük tutulmadan önce) simüle edilmiş bir saat başlatan bir **“Prova”** düğmesi.
- **`.ics` dışa aktarma** (takvim): tüm tutulma için (C1–C4) bir etkinlik ve tam evre için tam evreye (C2–C3) ait bir etkinlik; isteğe bağlı `VALARM` alarmlarıyla (bir gün ve 15 dakika önce; tam evreden 5 dakika önce); saatler UTC, satırlar 75 sekizliye katlanmış, CRLF.
- **Güvenli gözlem için kontrol listesi** (ISO 12312-2 filtreleri, çıplak gözle bakmanın yalnızca tam evrede güvenli olduğu an, fotoğrafçılık, çocuklar, seyahat), ilerleme göstergesiyle; işaretler oturumlar arasında kaydedilmez.
- **Haritada hesaplanmış kuşak:** bir onay kutusu, gömülü NASA verilerinden gelenlere ek olarak, uygulamada hesaplanan noktalı çizgileri (kuzey sınırı, güney sınırı, merkez çizgisi) Leaflet haritası üzerine bindirir ve aralarındaki sapmayı gösterir: ortak kesimde en fazla 3,6 km ve ortalama 0,9 km (14.10.2026'da ölçüldü).
- Arayüz 8 dile sahiptir (RO, EN, FR, IT, ES, PT, DE, HU), dil seçiciden seçilir; `html[lang]` seçilen dili izler. Uygulamanın uzun notları yalnızca Rumence ve İngilizcedir (diğer dillerde İngilizce gösterilir). fr/it/es/pt/de/hu çevirileri **otomatiktir ve ana dili konuşanlarca doğrulanmamıştır**.

## Kullanım kılavuzu

1. Sayfayı açın; haritayı sürükleyin/yakınlaştırın.
2. Yüzde ve saat için bir şehre, tam tutulma süresi için altın renkli bir eşkenar dörtgene dokunun.
3. Önceden tanımlı bölgeler için üstteki düğmeleri veya listeden bir şehir ya da koordinatlar için “Yer ara”yı kullanın.
4. Gösterge, olgular, güvenlik ve kaynaklar için “Gösterge ve veriler”i (altta) açın.

## Gizlilik ve ağ

- localStorage/sessionStorage/IndexedDB, çerez veya hesap kullanmaz.
- Hiçbir harici sunucuyla bağlantı kurmaz (CSP: `connect-src 'none'`); Leaflet dosyanın içindedir.
- İzinler: başlangıçta hiçbiri; konum yalnızca açık istek üzerine (aşağıya bakın).

- 1.1.0: **konum belirleme** (`navigator.geolocation`) yalnızca “Konumumu kullan (GPS)” düğmesine basıp sayfada onaylarsanız kullanılır; bunun üzerine tarayıcı da izin ister. `.ics` dışa aktarımı ve kitin verileri yerel bir `Blob` aracılığıyla indirilir. Yeni ağ isteği yoktur (CSP `connect-src 'none'` değişmedi). `fff-kit` kiti (`core`, `label`, `bundle`, `ephem` modülleri) sürüm başına şeffaflık düğmesini ekler; uygulama `localStorage`/`sessionStorage`'a hiçbir şey yazmaz (başlangıçta kontrol edildi: 0 anahtar).

## Sınırlar ve uyarılar

- **Güvenlik:** sertifikalı ISO 12312-2 filtreleri olmadan Güneş'e bakmayın (güneş gözlüğü, güneş filtresiz dürbün/teleskop olmaz); çıplak gözle yalnızca tam tutulma sırasında.
- Bilgilendirme amaçlı ve yaklaşık değerler. NASA Besselian elemanlarından bağımsız olarak yeniden hesaplanmıştır (ΔT = 71,7 sn): 59 şehrin kısmi örtülmesi ortalama 0,05 yüzde puan farklıdır (en fazla 0,3); tam tutulma süreleri şehir merkezi içindir ve onlarca saniye değişir. “~89 milyon kişi” rakamı doğrulanmamıştır.
- Kuşağın kenarındaki yerler (örn. Sana, ~2–2,5 dk) tam konuma duyarlıdır; resmî kaynakları kontrol edin.
- Kişisel, resmî olmayan bir proje.

- **Yeni özellikler, gerçek sınırlar.** Yerel temaslar deniz seviyesi için hesaplanır (girilen yükseklik uygulanır, kabartı ve yerel ufuk uygulanmaz); bağımsız referansla (JPL DE421, topocentrik ayrılma) uyum, 10 test konumunda en büyük tutulmada ≈ 1 sn ve temaslarda ≤ 3 sn'dir; ancak ΔT'nin (Dünya'nın dönüşü) 2027'de ≈ ±1 sn belirsizliği vardır ve Ay'ın kenarı modellenmemiştir (Baily boncukları, gölge bantları). Kuşağın kenarındaki tam evre süresi tam konuma çok duyarlıdır. Uygulama, bir temas ufkun altında gerçekleştiğinde veya yer kenara 15 km'den yakın olduğunda uyarır.
- **Geri sayım cihaz saatini kullanır**, resmî bir zaman kaynağını değil: telefonunuzun saatini kontrol edin. Uygulama bir güvenlik aracı değildir; ISO 12312-2 filtreleri ve yetkililerin talimatları zorunlu kalır. Tıbbi tavsiye verilmez.
- **Hesaplanan kuşağın** bir yaklaşım payı vardır (iz boyunca 5 dakikalık adım, gömülü NASA verileriyle karşılaştırma); resmî verilerin yerini tutmaz.

## Testler

`node tests/fff-r8.test.mjs` (`/opt/node-tools` içinden Playwright, yerel Chromium, ağ engelli; `tests/_lib.mjs` ortak yardımcıları içerir). Referans değerler `tests/ref-c3a.json` içindedir: 10 referans konum için yerel koşullar (C1–C4 temasları, süre, örtülme, Güneş yüksekliği; JPL DE421, `fff-kit/test/ref` içinden), doğuş/batış/geçiş saatleri (Güneş, Ay; 5 konum × 4 tarih), 56 evre anı ve 54 alt/az konumu; bunlar **pyephem 4.2.1** ile bağımsız olarak hesaplanmıştır (yalnızca sayıları üretmek için çevrimdışı kullanılmıştır; uygulamanın parçası değildir). Her testin eşiği kodda yazılıdır; erişilebilirlik testi (axe-core, `bypassCSP`) açık iletişim kutularında/panellerde de, 1280×800 ve 360×740'ta çalışır.

## Yerel / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internetsiz çalışır.

## Geçmiş / Değişiklik günlüğü

### 1.3.5 — 2026-10-22

fff-kit 1.1.4: dokunma hedefleri ve asgari metin boyutu. Uygulamada dokunma hedefleri/metin düzeltildi.

### 1.3.4 — 2026-10-22

fff-kit 1.1.2: 600.000 yinelemeli PBKDF2, tıklama kaçırma (clickjacking) koruması.

### 1.3.3 — 2026-10-22
- Erişilebilirlik: sayfada tam olarak bir H1 (harita çalışmaya başladığında JavaScript'siz statik görünüm DOM'dan kaldırılır); haritadaki şehir ve kenar işaretleri daha büyük dokunma hedeflerine sahiptir (24 px).
- Mobil: metin en az 12 px'tir ve düğmeler ile alanlar dar ekranlarda daha büyük dokunma hedeflerine sahiptir.

### 1.2.0 — 2026-10-19
- Yeni: yerel sonuçtan sonra “↗ TerRa” bağlantısı — TerRa'yı (2B harita) tutulmanın en büyük anında (yerel, tutulma görünmüyorsa küresel) açar; seçilen yer “Konumum” olarak gelir. Koordinatlar (~1 km'ye yuvarlanmış) yalnızca yeni sekmenin adresinde görünür; hiçbir yere gönderilmez.

### 1.1.0 — 2026-10-14
- Yeni: “Bulunduğunuz yerde” iletişim kutusu (yerel koşullar, geri sayım + prova, `.ics` dışa aktarma, kontrol listesi, haritada hesaplanan kuşak, iki adımlı onayla GPS); yeni özellikler için RO/EN/HU/DE dil döngüsü; `FFF.ephem` ve `fff-kit` kiti (`core`, `label`, `bundle`, `ephem`) entegre edildi; `tests/fff-r8.test.mjs` (83 denetim); ekran görüntüsü güncellendi (yeni düğme). NASA verileri ve uygulamanın geri kalanı değiştirilmedi (1280×800'de öncesi/sonrası karşılaştırması: görünen tek fark yeni düğmedir).

- 1.0.0 — 2026-10-12: sürüm ve son güncelleme tarihi uygulamada gösterilir
- 7. tur: iki dilli RO/EN arayüz (başlıklar, gösterge, güvenlik uyarısı, kaynaklar, harita pencereleri ve arama sonuçları); işaretler yakınlaştırmaya göre ölçeklenir (360 px'te daha okunaklı harita); ekran görüntüsü güncellendi (“EN” düğmesi).
- “Yer ara” eklendi (listeden şehir veya koordinatlar → kuşağın içinde/dışında ve gösterge niteliğinde uzaklıklar); CSP: SHA-256 özeti üzerinde `script-src`, `'unsafe-inline'` yok; ekran görüntüsü güncellendi (yeni düğme).
- Harita, üst bilgi ve gösterge artık anlamsal yer işaretleridir (`main`, `header`, `aside`); axe-core: 1280 ve 360 px'te 0 ihlal (statik sürümün de içeriği `main` içindedir).
- Olay (2 Ağustos 2027) bu tarihte hâlâ gelecektedir; NASA/GSFC verileri değiştirilmedi.

## Lisans

Lisans: MIT — `LICENSE` dosyasına bakın. Leaflet 1.9.4 (BSD-2-Clause, © Vladimir Agafonkin) ve Natural Earth verilerini (kamu malı) içerir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## İngilizce özet

2 Ağustos 2027 tam Güneş tutulmasının çevrimdışı, tek dosyalı Leaflet haritası: tam tutulma kuşağı, merkez çizgisi, en uzun süre noktası, 59 şehir için kısmi örtülme. Kuşak verileri NASA Besselian elemanlarından; şehir değerleri bağımsız olarak yeniden denetlendi (ortalama sapma 0,05 yüzde puan). Belirgin göz güvenliği uyarısı (ISO 12312-2). Depolama yok, ağ isteği yok.

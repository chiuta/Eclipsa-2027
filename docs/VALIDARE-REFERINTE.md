# Validarea calculului față de valori publice de referință

Test: `node tests/referinte-publice.test.mjs` (51 de verificări). Datele consultate la 29 noiembrie 2026. Aplicația calculează local, cu ΔT = 71,7 s (NASA/GSFC), fără rețea.

## Surse de referință

- **EclipseWise** (F. Espenak), pagina „Total Solar Eclipse of 2027 Aug 02": maxim global 10:07:50,2 TD (10:06:37,4 UT1, ΔT 72,8 s) la 25°30,2′N 33°11,0′E; γ = 0,14209; magnitudine 1,07903; lățimea benzii 257,7 km; durata la maxim 6m 22,64s.
- **NASA/GSFC** (pagina hărții Google a eclipsei): durata maximă 6m 23,2s (punctul de durată maximă), ΔT = 71,7 s.
- **Wikipedia**, „Solar eclipse of August 2, 2027", tabelul „Local circumstances": contactele locale (C1, C2, maxim, C3, C4) și magnitudinea pentru Cádiz, Tanger, Benghazi, Luxor, Jeddah.

## Rezultate (aplicație − referință)

| Oraș | C1 | C2 | maxim | C3 | C4 | magnitudine | durata totalității |
|---|---|---|---|---|---|---|---|
| Cádiz | −4 s | −4 s | −6 s | −7 s | −8 s | 0,0000 | −3 s |
| Tanger | −4 s | −6 s | −7 s | −7 s | −9 s | +0,0002 | −1 s |
| Benghazi | −4 s | −7 s | −7 s | −9 s | −11 s | +0,0003 | −2 s |
| Luxor | −5 s | −8 s | −9 s | −9 s | −11 s | −0,0007 | −2 s |
| Jeddah | −2 s | −5 s | −4 s | −3 s | −7 s | +0,0014 | +2 s |

Circumstanțe globale: maximul în TD diferă cu +3,0 s (aplicația 10:07:53,2 vs 10:07:50,2); magnitudinea 1,07904 vs 1,07903; γ 0,14207 vs 0,14209; durata la maximul global 382,4 s vs 382,6 s; durata în punctul de durată maximă 383,0 s vs 383,2 s.

## Cum se citesc erorile

- Pragurile din test sunt 12 s pe contactele locale, 12 s pe durata totalității, 0,0015 pe magnitudine, 5 s pe maximul global.
- Față de tabelul Wikipedia, aplicația iese **sistematic mai devreme** cu 2–11 s, cu un decalaj care crește de la C1 spre C4. Față de EclipseWise (global), iese cu 3 s **mai târziu**. Cele două surse publice nu se acordă între ele la nivel de secundă; cauza nu a fost stabilită (ipoteze, necercetate: coordonatele exacte ale orașului din tabel, ΔT, metoda sursei). În testul cu efemeride JPL DE421 (`tests/fff-r8.test.mjs`) eroarea e ≤ 3 s.
- Valorile sunt pentru nivelul mării, fără relief și fără profilul limbului lunar; ΔT în 2027 are o incertitudine de ordinul ±1 s. Nu se pretinde o precizie mai bună de câteva secunde.
- **Fusuri orare:** tabelul Wikipedia dă ora locală a Tangerului cu UTC+1. Din 20 septembrie 2026 Marocul a revenit la UTC (tzdata 2026e; [anunț IANA](https://lists.iana.org/hyperkitty/list/tz@iana.org/thread/F5ZS6S346Q7KBI6OWYS4LMHXLZWVRWOH/)), iar aplicația arată corect UTC+0, deci ora **locală** afișată diferă cu o oră de tabel, dar momentul absolut coincide. Testul compară în UTC și verifică separat decalajul.
- Nu s-au comparat contactele globale P1/U1/U2/U3/U4/P4 (aplicația calculează circumstanțe locale, nu aceste puncte geografice).

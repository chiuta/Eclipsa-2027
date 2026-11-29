// Eclipsa-2027 — validare față de valori de referință PUBLICE (nu de același cod): contactele locale ale eclipsei din 2 august 2027
// pentru 5 orașe, așa cum sunt publicate în tabelul „Local circumstances” din articolul Wikipedia „Solar eclipse of August 2, 2027”
// (consultat 29 nov. 2026; orele sunt locale, cu secunde), și circumstanțele globale din EclipseWise / NASA-GSFC (F. Espenak):
//   maxim global 10:07:50.2 TD, γ = 0,14209, magnitudine 1,07903, lățimea benzii 257,7 km, durată maximă 6m 22,6s (EclipseWise) / 6m 23,2s (NASA, punctul GD).
// Rulare: node tests/referinte-publice.test.mjs   (PW_ROOT / CHROMIUM_PATH ca la celelalte teste)
// Pragurile sunt scrise lângă fiecare verificare; erorile observate sunt în docs/VALIDARE-REFERINTE.md.
import {launch, check, summary} from "./_lib.mjs";

// [nume, lat, lon, fus, {c1,c2,max,c3,c4} (ora locală publicată), magnitudine, decalajul față de UTC presupus de sursă (ore)]
// Comparația se face în UTC (ora locală publicată − decalajul presupus de sursă), ca să nu depindă de baza de fusuri orare a browserului.
// Tanger: tabelul Wikipedia presupune UTC+1; din 20 septembrie 2026 Marocul a revenit la UTC (tzdata 2026e) — aplicația arată corect UTC+0,
// așa că ora LOCALĂ afișată diferă cu o oră de tabelul public, dar momentul absolut (UTC) coincide; testul verifică ambele fapte.
const REF = [
  ["Cádiz",    36.5271, -6.2886, "Europe/Madrid",      {c1: "09:40:48", c2: "10:45:29", max: "10:46:57", c3: "10:48:25", c4: "11:59:43"}, 1.0076, 2],
  ["Tanger",   35.7595, -5.834,  "Africa/Casablanca",  {c1: "08:40:39", c2: "09:44:47", max: "09:47:12", c3: "09:49:38", c4: "11:00:32"}, 1.0339, 1],
  ["Benghazi", 32.1167, 20.0667, "Africa/Tripoli",     {c1: "10:10:46", c2: "11:27:58", max: "11:31:03", c3: "11:34:09", c4: "12:53:26"}, 1.0385, 2],
  ["Luxor",    25.6872, 32.6396, "Africa/Cairo",       {c1: "11:40:21", c2: "13:02:14", max: "13:05:26", c3: "13:08:36", c4: "14:26:44"}, 1.0361, 3],
  ["Jeddah",   21.5433, 39.1728, "Asia/Riyadh",        {c1: "12:00:23", c2: "13:22:21", max: "13:25:18", c3: "13:28:14", c4: "14:43:47"}, 1.0262, 3],
];
const sec = s => { const [h, m, x] = s.split(":").map(Number); return h * 3600 + m * 60 + (x || 0); };
const MAX_CONTACT_S = 12;   // prag pe contacte (observat: ≤ ~10 s; vezi docs/VALIDARE-REFERINTE.md)
const MAX_MAG = 0.0015;     // prag pe magnitudine (tabelul are 4 zecimale)

const {browser, page, st} = await launch();
await page.waitForTimeout(2000);
console.log("Eroare = aplicație − referință (secunde); orele locale");
const rows = [];
for (const [name, lat, lon, tz, ref, mag, off] of REF) {
  const r = await page.evaluate(([a, b, z]) => { const x = ECL27.compute(a, b, 0, z); return {type: x.type, m: x.magnitudeFraction, d: x.durationTotality, loc: {c1: x.c1.utc.slice(11, 19), c2: x.c2.utc.slice(11, 19), max: x.max.utc.slice(11, 19), c3: x.c3.utc.slice(11, 19), c4: x.c4.utc.slice(11, 19)}, off: x.c1.offsetMin}; }, [lat, lon, tz]);
  check(name + ": eclipsă totală", r.type === "total");
  const errs = {};
  for (const k of ["c1", "c2", "max", "c3", "c4"]) {
    errs[k] = sec(r.loc[k]) - (sec(ref[k]) - off * 3600);
    check(`${name} ${k}: ${r.loc[k]} UTC vs ${ref[k]} loc. − ${off} h (${errs[k] >= 0 ? "+" : ""}${errs[k]} s) ≤ ${MAX_CONTACT_S} s`, Math.abs(errs[k]) <= MAX_CONTACT_S);
  }
  if (name === "Tanger") check("Tanger: aplicația folosește UTC+0 (Maroc a revenit la UTC la 20.09.2026), nu UTC+1 din tabelul vechi", r.off === 0, r.off);
  else check(name + ": decalajul orar al aplicației = " + off + " h ca în sursă", r.off === off * 60, r.off);
  const dRef = sec(ref.c3) - sec(ref.c2);
  check(`${name}: durata totalității ${Math.round(r.d)} s vs ${dRef} s (C3−C2 din tabel), diferență ≤ 12 s`, Math.abs(r.d - dRef) <= 12, [r.d, dRef]);
  check(`${name}: magnitudine ${r.m.toFixed(4)} vs ${mag}`, Math.abs(r.m - mag) <= MAX_MAG, [r.m, mag]);
  rows.push([name, errs.c1, errs.c2, errs.max, errs.c3, errs.c4, (r.m - mag).toFixed(4), Math.round(r.d - dRef)]);
}
console.log("\nOraș | C1 | C2 | max | C3 | C4 (s) | Δmag | Δdurată (s)");
rows.forEach(r => console.log(r.join(" | ")));

// Circumstanțe globale (EclipseWise/NASA): γ, magnitudinea la maxim, punctul de durată maximă
const g = await page.evaluate(() => { const x = ECL27.compute(26.8167, 31.1333, 0, "Africa/Cairo"); return {d: x.durationTotality, gamma: x.gamma, mag: x.magnitude}; });
check(`γ = ${g.gamma.toFixed(5)} vs 0,14209 (EclipseWise), toleranță 0,0003`, Math.abs(g.gamma - 0.14209) <= 0.0003, g);
check(`durata la punctul de durată maximă (26°49′N 31°08′E): ${g.d.toFixed(1)} s vs 383,2 s (NASA, 6m 23,2s), toleranță 4 s`, Math.abs(g.d - 383.2) <= 4, g);
// Maximul global (EclipseWise/NASA): 10:06:37,4 UT1 (ΔT 72,8 s) = 10:07:50,2 TD, la 25°30,2′N 33°11,0′E; magnitudine 1,07903; durată 6m 22,64s.
// Aplicația folosește ΔT = 71,7 s (NASA) — diferența de 1,1 s în ΔT se adaugă la eroare, deci comparăm în TD.
const gm = await page.evaluate(() => { const x = ECL27.compute(25 + 30.2 / 60, 33 + 11.0 / 60, 0, "Africa/Cairo"); return {t: Date.parse(x.max.utc) / 1000, mag: x.magnitude, d: x.durationTotality}; });
const tdRef = Date.parse("2027-08-02T10:07:50.2Z") / 1000, tdApp = gm.t + 71.7;
check(`maxim global în TD: aplicație ${new Date((tdApp) * 1000).toISOString().slice(11, 22)} vs 10:07:50,2 (diferență ${(tdApp - tdRef).toFixed(1)} s) ≤ 5 s`, Math.abs(tdApp - tdRef) <= 5, [tdApp - tdRef]);
check(`magnitudine la maxim ${gm.mag.toFixed(5)} vs 1,07903 (toleranță 0,0003)`, Math.abs(gm.mag - 1.07903) <= 0.0003, gm);
check(`durata la maximul global ${gm.d.toFixed(1)} s vs 382,6 s (EclipseWise), toleranță 2 s`, Math.abs(gm.d - 382.64) <= 2, gm);
check("0 pageerror / rețea", st.errs.length === 0 && st.net.length === 0, [st.errs, st.net]);
await browser.close();
summary();

// Eclipsa-2027 2.5.0 — modul „ziua eclipsei” (cronometru sonor al fazelor, anunțuri vorbite, ecran aprins) și fișa pentru școli (camera obscura).
// Rulare: node tests/ziua-eclipsei-scoala.test.mjs   (PW_ROOT / CHROMIUM_PATH ca la celelalte teste)
import {launch, check, summary, hOverflow, setLang, axeRun} from "./_lib.mjs";
const openDlg = async page => { await page.click("#localBtn"); await page.waitForSelector("#e27Dialog[open]"); };
const search = async (page, q) => { await page.fill("#e27-loc", q); await page.press("#e27-loc", "Enter"); await page.waitForTimeout(400); };
const mocks = () => { window.__o = 0; window.__v = 0; window.__spoken = []; navigator.vibrate = () => { window.__v++; return true; };
  window.AudioContext = class { constructor() { this.currentTime = 0; this.state = "running"; this.destination = {}; } resume() {} createOscillator() { window.__o++; return {frequency: {}, connect() {}, start() {}, stop() {}}; } createGain() { return {gain: {setValueAtTime() {}, exponentialRampToValueAtTime() {}}, connect() {}}; } };
  window.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; } };
  Object.defineProperty(window, "speechSynthesis", {configurable: true, value: {speak(u) { window.__spoken.push([u.text, u.lang]); }, cancel() {}}});
  window.__wake = 0; window.__wakeRel = 0;
  Object.defineProperty(navigator, "wakeLock", {configurable: true, value: {request: async () => { window.__wake++; return {release() { window.__wakeRel++; }}; }}}); };

console.log("1. Modul „ziua eclipsei”");
{
  const {browser, page, st} = await launch({timezoneId: "Africa/Cairo", clock: "2027-08-02T08:00:00Z"});
  await page.waitForTimeout(1500);
  await page.evaluate(mocks);
  await openDlg(page); await search(page, "25.7, 32.65");
  check("butonul există și modul NU pornește singur", (await page.$("#e27-daybtn")) && !(await page.$("#e27-day")));
  await page.click("#e27-daybtn");
  check("suprapunerea e dialog modal, etichetat, cu cronometru", (await page.getAttribute("#e27-day", "role")) === "dialog" && (await page.getAttribute("#e27-day", "aria-modal")) === "true" && (await page.getAttribute("#e27-day-timer", "role")) === "timer");
  check("fără sunet/voce implicit", !(await page.isChecked("#e27-day-sound")) && !(await page.isChecked("#e27-day-voice")));
  await page.waitForTimeout(100);
  check("ecranul e ținut aprins (wake lock cerut o dată)", (await page.evaluate(() => window.__wake)) === 1 && /aprins/.test(await page.textContent("#e27-day-wake")), await page.textContent("#e27-day-wake"));
  check("cronometrul arată HH:MM:SS și faza", /^\d{2}:\d{2}:\d{2}$|^\d+ \S+ \d{2}:\d{2}:\d{2}$/.test(await page.textContent("#e27-day-timer")) && (await page.textContent("#e27-day-phase")).length > 5, await page.textContent("#e27-day-timer"));
  // repetiție: începe cu 30 s înainte de C2; închidem suprapunerea ca să apăsăm butonul, apoi o redeschidem
  await page.keyboard.press("Escape");
  check("Escape închide modul și eliberează ecranul", !(await page.$("#e27-day")) && (await page.evaluate(() => window.__wakeRel)) === 1);
  check("Escape nu închide dialogul aplicației", await page.isVisible("#e27Dialog"));
  await page.click("#e27-daybtn");
  await page.check("#e27-day-sound"); await page.check("#e27-day-voice");
  await page.keyboard.press("Escape");
  await page.click("#e27-rehbtn");           // repetiție: începe cu 30 s înainte de C2
  await page.click("#e27-daybtn");
  check("opțiunile alese rămân după redeschidere", (await page.isChecked("#e27-day-sound")) && (await page.isChecked("#e27-day-voice")));
  await page.clock.runFor(21000);            // ≈ 9 s până la C2: marca de 10 s a trecut
  check("la 10 s înainte de C2: anunț vorbit în română (lang ro-RO)", (await page.evaluate(() => window.__spoken)).some(x => /Totalitatea începe în 10 secunde/.test(x[0]) && x[1] === "ro-RO"), await page.evaluate(() => window.__spoken));
  check("mesajul apare și în suprapunere (status)", /10 secunde/.test(await page.textContent("#e27-day-msg")));
  const o1 = await page.evaluate(() => window.__o);
  await page.clock.runFor(10000);            // marcile 5..1 + contactul C2 (sunet de contact)
  const sp2 = (await page.evaluate(() => window.__spoken)).map(x => x[0]);
  check("ultimele 5 secunde: se rostesc 5,4,3,2,1", ["5", "4", "3", "2", "1"].every(d => sp2.includes(d)), sp2);
  check("au sunat tonuri (5 ticuri + alarma de contact C2)", (await page.evaluate(() => window.__o)) - o1 >= 5 + 2, (await page.evaluate(() => window.__o)) - o1);
  check("în totalitate faza e marcată (data-phase)", (await page.getAttribute("#e27-day", "data-phase")) === "totality");
  // înainte de C3: 60 s, 30 s, (10 s = avertisment existent), fără dublură
  const t = await page.evaluate(() => { const r = ECL27.compute(25.7, 32.65, 0, "Africa/Cairo"); return Date.parse(r.c3.utc) - Date.parse(r.c2.utc); });
  await page.evaluate(() => { window.__spoken.length = 0; });
  await page.clock.runFor(Math.max(0, t - 6000 - 62000));
  await page.clock.runFor(70000);
  const sp3 = (await page.evaluate(() => window.__spoken)).map(x => x[0]);
  check("înainte de C3: anunț la 60 s și 30 s", sp3.some(x => /se termină în 60 secunde/.test(x)) && sp3.some(x => /se termină în 30 secunde/.test(x)), sp3);
  check("la 10 s înainte de C3 NU se dublează cu avertismentul existent (nicio mențiune „în 10 secunde” a modului)", !sp3.some(x => /se termină în 10 secunde/.test(x)), sp3);
  check("0 pageerror/rețea/CSP", st.errs.length === 0 && st.net.length === 0 && (await page.evaluate(() => window.__csp)).length === 0, [st.errs, st.net]);
  await browser.close();
}

console.log("2. Modul pe ecran îngust, tastatură, engleză");
{
  const {browser, page, st} = await launch({w: 360, h: 740, timezoneId: "Europe/Madrid"});
  await page.waitForTimeout(1500);
  await page.evaluate(mocks);
  await openDlg(page); await search(page, "Cádiz");
  await setLang(page, "en");
  await page.click("#e27-daybtn");
  check("textul în engleză", /Eclipse day/.test(await page.textContent("#e27-day-h")) && /Close the mode/.test(await page.textContent("#e27-day-close")));
  check("fără depășire orizontală la 360 px", (await hOverflow(page)) <= 0, await hOverflow(page));
  const ax = await axeRun(page);
  check("axe: 0 încălcări cu modul deschis", ax === null || ax.length === 0, ax);
  // capcană de focus: Tab ciclează în suprapunere
  const ids = []; for (let i = 0; i < 5; i++) { ids.push(await page.evaluate(() => document.activeElement.id)); await page.keyboard.press("Tab"); }
  check("focusul rămâne în suprapunere (Tab ciclează)", ids.every(i => /^e27-day/.test(i)), ids);
  await page.click("#e27-day-close");
  check("închiderea readuce focusul pe buton", (await page.evaluate(() => document.activeElement.id)) === "e27-daybtn");
  check("0 pageerror/rețea", st.errs.length === 0 && st.net.length === 0, [st.errs, st.net]);
  await browser.close();
}

console.log("3. Fișa pentru școli (camera obscura)");
{
  const {browser, page, st} = await launch({timezoneId: "Europe/Madrid"});
  await page.waitForTimeout(1500);
  await openDlg(page);
  check("fișa există și fără loc ales", !!(await page.$("#e27-school")));
  await page.click("#e27-sch-det summary");
  check("avertisment de siguranță ISO 12312-2 în fișă", /ISO 12312-2/.test(await page.textContent("#e27-sch-safety")) && /spatele/.test(await page.textContent("#e27-sch-safety")));
  // valori de referință: raportul diametru-imagine/distanță ≈ 1/108–1/110 pentru Soare (diametru aparent 0,52–0,54°) — geometrie: tan(0,5256°) = 0,009174
  const g = await page.evaluate(() => ECL27.pinholeImage(100, 0.5256));
  check(`1 m, 0,5256° → ${g.mm.toFixed(2)} mm (referință tan: 9,17 mm), raport 1/${g.ratio.toFixed(1)}`, Math.abs(g.mm - 9.174) < 0.01 && Math.abs(g.ratio - 109.0) < 0.2, g);
  const txt = await page.textContent("#e27-sch-res");
  const mm = parseFloat((txt.match(/≈ ([\d,.]+) mm/) || [])[1].replace(",", "."));
  check(`calculatorul din pagină (L = 100 cm): ${mm} mm în intervalul 9,0–9,4 mm (diametrul aparent al Soarelui în august: 0,52–0,54°)`, mm >= 9.0 && mm <= 9.4, txt);
  await page.fill("#e27-sch-L", "200");
  const mm2 = parseFloat((await page.textContent("#e27-sch-res")).match(/≈ ([\d,.]+) mm/)[1].replace(",", "."));
  check("dublarea distanței dublează imaginea (±0,2 mm)", Math.abs(mm2 - 2 * mm) < 0.2, [mm, mm2]);
  await page.fill("#e27-sch-L", "5");
  check("valoare în afara 10–2000 cm: fără rezultat inventat", (await page.textContent("#e27-sch-res")) === "");
  await search(page, "Cádiz");
  await page.click("#e27-sch-det summary").catch(() => {});
  if (!(await page.$eval("#e27-sch-det", d => d.open))) await page.click("#e27-sch-det summary");
  const ob = await page.textContent("#e27-sch-obsc");
  check("după alegerea locului: obscurarea prevăzută e afișată (Cádiz ≈ 100 %)", /\d/.test(ob) && /(9\d|100)/.test(ob), ob);
  // tipărire: conținutul fișei e singurul vizibil
  await page.emulateMedia({media: "print"});
  await page.evaluate(() => { window.print = function () { window.__printed = true; }; });
  await page.click("#e27-sch-print");
  const vis = await page.evaluate(() => { const pr = document.getElementById("e27-printroot"); const hid = [...document.body.children].filter(c => c !== pr && getComputedStyle(c).display !== "none").map(c => c.tagName + "#" + c.id); return {has: !!pr, shown: pr && getComputedStyle(pr).display, hid, dup: document.querySelectorAll("#e27-sch-L").length, called: window.__printed}; });
  check("tipărire: copia fișei e vizibilă, restul paginii ascuns, fără ID-uri duplicate", vis.has && vis.shown === "block" && vis.hid.length === 0 && vis.dup === 1 && vis.called, vis);
  await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
  check("după tipărire copia dispare", !(await page.$("#e27-printroot")) && !(await page.evaluate(() => document.body.classList.contains("e27-print"))));
  await page.emulateMedia({media: "screen"});
  // 8 limbi: titlul și lista de pași (nu rămân în română)
  const seen = {};
  for (const l of ["ro", "en", "fr", "it", "es", "pt", "de", "hu"]) { await setLang(page, l); seen[l] = await page.textContent("#e27-sch-h"); }
  check("titlul fișei e distinct în toate cele 8 limbi", new Set(Object.values(seen)).size === 8, seen);
  check("0 pageerror/rețea/CSP", st.errs.length === 0 && st.net.length === 0 && (await page.evaluate(() => window.__csp)).length === 0, [st.errs, st.net]);
  await browser.close();
}
summary();

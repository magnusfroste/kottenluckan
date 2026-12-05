#!/usr/bin/env node
/* verify.cjs – oberoende kontroll av Kotten och luckan.
   Kör: node verify.cjs   (exit 0 = allt grönt) */
const fs = require("fs"), path = require("path"), vm = require("vm");
const PUB = path.join(__dirname, "public");
let fel = 0;
function krav(villkor, text) { if (!villkor) { console.error("FEL: " + text); fel++; } }

/* --- lucka.js i en VM med window-stub --- */
const ctx = { window: {} };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(PUB, "lucka.js"), "utf8"), ctx);
const L = ctx.window.LUCKA;
krav(L && typeof L.uppgifter === "function", "window.LUCKA saknas");

/* --- oberoende regeltolkning --- */
function raknaregler(regel, rad, g, kandidat) {
  const steg = { ett_mer: 1, ett_mindre: -1, tvaa_mer: 2, tvaa_mindre: -2 }[regel];
  const form = rad[0].form, farg = rad[0].farg;
  let ok = kandidat.form === form && kandidat.farg === farg;
  for (let i = 0; i < rad.length; i++) {
    if (i === g) continue;
    if (rad[i].form !== form || rad[i].farg !== farg) ok = false;
  }
  if (g - 1 >= 0 && rad[g - 1].antal + steg !== kandidat.antal) ok = false;
  if (g + 1 < rad.length && kandidat.antal + steg !== rad[g + 1].antal) ok = false;
  return ok;
}
function geometriregel(regel, rad, g, kandidat) {
  /* härleda den andra värdet ur synliga brickor, per regels egen struktur:
     om_*: udda positioner bär det andra värdet (första synliga udda Index)
     aa_bb: position 2+ bär det andra värdet (sista synliga brickan) */
  const geoB = function (naml) {
    if (regel === "aa_bb") return rad[rad.length - 1][naml];
    for (let i = 1; i < rad.length; i += 2) if (i !== g) return rad[i][naml];
    return null;
  };
  const fB = regel === "om_former" ? null : geoB("farg");
  const foB = regel === "om_former" ? geoB("form") : null;
  const fA = rad[0].farg, foA = rad[0].form;
  let ok = kandidat.antal === 1;
  if (regel === "om_farger") {
    const fa = (g % 2 === 0) ? fA : fB;
    ok = ok && kandidat.form === foA && kandidat.farg === fa;
    for (let i = 0; i < rad.length; i++) {
      if (i === g) continue;
      const vanta = (i % 2 === 0) ? fA : fB;
      if (rad[i].form !== foA || rad[i].farg !== vanta) ok = false;
    }
  } else if (regel === "om_former") {
    const fo = (g % 2 === 0) ? foA : foB;
    ok = ok && kandidat.farg === fA && kandidat.form === fo;
    for (let i = 0; i < rad.length; i++) {
      if (i === g) continue;
      const vanta = (i % 2 === 0) ? foA : foB;
      if (rad[i].form !== vanta || rad[i].farg !== fA) ok = false;
    }
  } else { /* aa_bb */
    const fa = (g < 2) ? fA : fB;
    ok = ok && kandidat.form === foA && kandidat.farg === fa;
    for (let i = 0; i < rad.length; i++) {
      if (i === g) continue;
      const vanta = (i < 2) ? fA : fB;
      if (rad[i].form !== foA || rad[i].farg !== vanta) ok = false;
    }
    ok = ok && fA !== fB;
  }
  return ok;
}

/* --- alla nivåer, flera frön --- */
let rundor = 0;
for (const fro of [1, 12345, 98765, 424242, (Date.now() % 100000)]) {
  for (let niva = 1; niva <= 3; niva++) {
    const lista = L.uppgifter(niva, 5, fro + niva * 101);
    krav(lista.length === 5, `nivå ${niva} frö ${fro}: ${lista.length} rundor, ska vara 5`);
    for (let i = 0; i < lista.length; i++) {
      const u = lista[i]; rundor++;
      const g = u.lucka;
      krav(g >= 1 && g <= u.rad.length - 2, `nivå ${niva} runda ${i}: luckan ${g} i rad längd ${u.rad.length} (ska vara mitt i)`);
      krav(g === Math.floor(u.rad.length / 2), `nivå ${niva} runda ${i}: luckan ${g} != mitt ${Math.floor(u.rad.length / 2)}`);
      const antalVal = niva === 3 ? 4 : 3;
      krav(u.val.length === antalVal, `nivå ${niva} runda ${i}: ${u.val.length} val, ska vara ${antalVal}`);
      krav(u.regeltext === L.REGLER[u.regel], `nivå ${niva} runda ${i}: regeltexten passar inte regeln`);
      const ratt = u.val.filter(v => L.lika(v, u.svar)).length;
      krav(ratt === 1, `nivå ${niva} runda ${i}: svaret finns ${ratt} ggr i valen`);
      /* exakt ett alternativ stämmer enligt den oberoende tolkningen */
      const geo = u.regel === "om_farger" || u.regel === "om_former" || u.regel === "aa_bb";
      const godkanda = u.val.filter(v => geo ? geometriregel(u.regel, u.rad, g, v) : raknaregler(u.regel, u.rad, g, v));
      krav(godkanda.length === 1, `nivå ${niva} runda ${i}: ${godkanda.length} alternativ stämmer (ska vara exakt 1)`);
      if (godkanda.length === 1) krav(L.lika(godkanda[0], u.svar), `nivå ${niva} runda ${i}: den oberoende tolkningen pekar på en annan bricka`);
      for (let a = 0; a < u.val.length; a++) for (let b = a + 1; b < u.val.length; b++) {
        krav(!L.lika(u.val[a], u.val[b]), `nivå ${niva} runda ${i}: alternativ ${a} och ${b} är lika`);
      }
      for (const b of u.rad) krav(b.antal >= 1 && b.antal <= L.MAX_ANTAL, `nivå ${niva} runda ${i}: antal ${b.antal} utanför 1–10`);
      for (const b of u.val) krav(b.antal >= 1 && b.antal <= L.MAX_ANTAL, `nivå ${niva} runda ${i}: val antal ${b.antal} utanför 1–10`);
      /* luckan får inte vara oläsbar: hos tal- och växelregler skiljer
         svaret sig från båda grannarna; hos aa_bb flankerar en jämlik
         granne luckan (BB ? B B är just regeln) men paret längst ut
         måste ändå synas – svaret skiljer sig från paret till vänster. */
      const aaa = u.regel === "aa_bb";
      const grannOlika = aaa
        ? !L.lika(u.rad[g - 1], u.svar)
        : !L.lika(u.rad[g - 1], u.svar) && (g + 1 >= u.rad.length || !L.lika(u.rad[g + 1], u.svar));
      krav(grannOlika, `nivå ${niva} runda ${i}: luckan har samma innehåll som granne (mönstret är oläsbart)`);
    }
  }
}
console.log(`Kontrollerade ${rundor} rundor (3 nivåer × 5 frön × 5 rundor).`);

/* --- rösttäckning: varje menad replik har nyckel + mp3-fil --- */
const app = fs.readFileSync(path.join(PUB, "app.js"), "utf8");
const lines = fs.readFileSync(path.join(PUB, "ljud/lines.js"), "utf8");
const nycklar = {};
for (const m of lines.matchAll(/"((?:[^"\\]|\\.)+)":\s*"([a-z0-9_]+)"/g)) nycklar[m[1]] = m[2];
const repliker = new Set();
for (const m of app.matchAll(/sag\("((?:[^"\\]|\\.)+)"\)/g)) repliker.add(m[1]);
for (const m of app.matchAll(/(?:NIVA_ROST|NIVA_KLAR_ROST)\s*=\s*\{([\s\S]*?)\};/g)) {
  for (const s of m[1].matchAll(/:\s*"((?:[^"\\]|\\.)+)"/g)) repliker.add(s[1]);
}
for (const m of app.matchAll(/(?:SLUT_ROST|FRAGETEXT)\s*=\s*"((?:[^"\\]|\\.)+)"/g)) repliker.add(m[1]);
const luckaKod = fs.readFileSync(path.join(PUB, "lucka.js"), "utf8");
for (const m of luckaKod.matchAll(/REGLER\s*=\s*\{([\s\S]*?)\};/g)) {
  for (const s of m[1].matchAll(/:\s*"((?:[^"\\]|\\.)+)"/g)) repliker.add(s[1]);
}
krav(repliker.size >= 10, `bara ${repliker.size} repliker hittade i app.js`);
for (const r of repliker) {
  krav(nycklar[r] !== undefined, `replik saknar röstnyckel: "${r}"`);
  if (nycklar[r]) krav(fs.existsSync(path.join(PUB, "ljud", nycklar[r] + ".mp3")), `mp3 saknas för "${r}" (ljud/${nycklar[r]}.mp3)`);
}
console.log(`Rösttäckning: ${repliker.size} repliker, ${Object.keys(nycklar).length} nycklar.`);

/* --- ingen talsyntes --- */
for (const f of ["app.js", "lucka.js"]) {
  const n = (fs.readFileSync(path.join(PUB, f), "utf8").match(/speechSynthesis/g) || []).length;
  krav(n === 0, `${f} innehåller speechSynthesis (${n})`);
}

/* --- filer --- */
for (const f of ["index.html", "styles.css", "app.js", "lucka.js", "ljud/lines.js", "ljud/rosten.js",
  "site.webmanifest", "favicon.svg", "icon-192.png", "icon-512.png", "icon-maskable-512.png",
  "apple-touch-icon.png"]) {
  krav(fs.existsSync(path.join(PUB, f)), "saknar fil: " + f);
}
const html = fs.readFileSync(path.join(PUB, "index.html"), "utf8");
for (const src of ["lucka.js", "ljud/lines.js", "ljud/rosten.js", "app.js", "styles.css",
  "https://www.skolappar.org/kotten.js"]) {
  krav(html.includes(src), "index.html laddar inte: " + src);
}
krav(/lang="sv"/.test(html), "index.html saknar lang=sv");
krav(/<meta name="viewport"/.test(html), "index.html saknar viewport");
const man = JSON.parse(fs.readFileSync(path.join(PUB, "site.webmanifest"), "utf8"));
krav(man.name && man.icons && man.icons.length >= 2, "manifest saknar namn/ikoner");
krav(man.theme_color, "manifest saknar theme_color");

if (fel) { console.error(`verify: ${fel} fel`); process.exit(1); }
console.log("verify: allt grönt.");

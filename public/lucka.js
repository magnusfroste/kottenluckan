/* Luckegeneratorn för Kotten och luckan – ren data, ingen DOM.
   Varje rund: en full rad (inklusive svaret), luckans index, tre–fyra val
   och regeltexten som sägs och skrivs efter svaret.

   Lgr22 MA.1-3.2.3: "Enkla mönster i talföljder och enkla geometriska
   mönster samt hur de konstrueras, beskrivs och uttrycks." */
(function (rot) {
  "use strict";

  var MAX_ANTAL = 10;

  var FORM_FARG = { triangel: "#e2725b", cirkel: "#3f8fa8", kvadrat: "#e0a437", stjarna: "#7f9b52" };
  var FORMER = ["triangel", "cirkel", "kvadrat", "stjarna"];
  var FARGER = ["#e2725b", "#3f8fa8", "#e0a437", "#7f9b52"];

  var REGLER = {
    ett_mer: "Ett mer varje gång.",
    ett_mindre: "Ett mindre varje gång.",
    tvaa_mer: "Två mer varje gång.",
    tvaa_mindre: "Två mindre varje gång.",
    om_farger: "Färgen byts varannan gång.",
    om_former: "Formerna byts varannan gång.",
    aa_bb: "Två lika, sedan två nya."
  };

  /* Regelplan per nivå: [regel, längd] – ordningen är fast så att
     svårigheten alltid stiger och verifieringen blir deterministisk. */
  var PLAN = {
    1: [["ett_mer", 3], ["ett_mer", 4], ["ett_mindre", 3], ["ett_mer", 4], ["ett_mindre", 4]],
    /* Färg/formväxling: fyra brickor så att luckan flankeras av två lika
       grannar – då stämmer regeln påtagligt åt båda håll. */
    2: [["om_farger", 4], ["om_former", 4], ["om_farger", 4], ["om_former", 4], ["om_farger", 4]],
    3: [["tvaa_mer", 4], ["tvaa_mindre", 4], ["om_farger", 5], ["tvaa_mer", 5], ["aa_bb", 5]]
  };
  var ANTAL_VAL = { 1: 3, 2: 3, 3: 4 };

  function mulberry32(fro) {
    var a = fro >>> 0;
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0;
      var t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* Täck över alla val utom ett deterministiskt urval: blanda med slumptal. */
  function valjTva(lista, rng) {
    var kopia = lista.slice(), ut = [];
    while (ut.length < 2 && kopia.length) ut.push(kopia.splice(Math.floor(rng() * kopia.length), 1)[0]);
    return ut;
  }

  /* Talföljder: antalet former i varje bricka ändras lika mycket varje steg. */
  function talRad(regel, langd, rng) {
    var steg = regel === "tvaa_mer" ? 2 : regel === "tvaa_mindre" ? -2 : regel === "ett_mindre" ? -1 : 1;
    var minsta = Math.max(1, 1 - steg * (langd - 1)), hogsta = Math.min(MAX_ANTAL, MAX_ANTAL - steg * (langd - 1));
    if (hogsta < minsta) hogsta = minsta;
    var s = minsta + Math.floor(rng() * (hogsta - minsta + 1));
    var rad = [], form = FORMER[Math.floor(rng() * FORMER.length)], i;
    for (i = 0; i < langd; i++) rad.push({ form: form, antal: s + steg * i, farg: FORM_FARG[form] });
    return rad;
  }

  /* Geometriska mönster: färg- eller formväxling, alltid en form per bricka. */
  function geRad(regel, langd, rng) {
    var i, rad = [];
    if (regel === "om_farger") {
      var form = FORMER[Math.floor(rng() * FORMER.length)];
      var f1 = FARGER[Math.floor(rng() * FARGER.length)];
      var f2 = FARGER[(Math.floor(rng() * (FARGER.length - 1)) + 1 + FARGER.indexOf(f1)) % FARGER.length];
      for (i = 0; i < langd; i++) rad.push({ form: form, antal: 1, farg: i % 2 ? f2 : f1 });
    } else if (regel === "om_former") {
      var fo1 = FORMER[Math.floor(rng() * FORMER.length)];
      var fo2 = FORMER[(Math.floor(rng() * (FORMER.length - 1)) + 1 + FORMER.indexOf(fo1)) % FORMER.length];
      var fa = FARGER[Math.floor(rng() * FARGER.length)];
      for (i = 0; i < langd; i++) rad.push({ form: i % 2 ? fo2 : fo1, antal: 1, farg: fa });
    } else { /* aa_bb */
      var fA = FARGER[Math.floor(rng() * FARGER.length)];
      var fB = FARGER[(Math.floor(rng() * (FARGER.length - 1)) + 1 + FARGER.indexOf(fA)) % FARGER.length];
      var fo = FORMER[Math.floor(rng() * FORMER.length)];
      for (i = 0; i < langd; i++) rad.push({ form: fo, antal: 1, farg: i < 2 ? fA : fB });
    }
    return rad;
  }

  function medIntervallTillatnad(rad, lucka) {
    return lucka >= 1 && lucka <= rad.length - 2; /* luckan mitt i, aldrig först eller sist */
  }

  /* Bygg en runda: slumpa raden, kontrollera luckan, bygg distraktorer. */
  function runda(niva, regel, langd, rng) {
    var rad = regel.charAt(0) === "o" || regel === "aa_bb" ? geRad(regel, langd, rng) : talRad(regel, langd, rng);
    var lucka = Math.floor(langd / 2);
    var ratt = rad[lucka];
    var val = [ratt];

    if (regel === "om_farger" || regel === "om_former" || regel === "aa_bb") {
      var pool = [];
      var i, j;
      for (i = 0; i < FARGER.length; i++) for (j = 0; j < FORMER.length; j++) {
        var b = { form: FORMER[j], antal: 1, farg: FARGER[i] };
        if (!lika(b, ratt)) pool.push(b);
      }
      var distraktorer = valjTva(pool, rng);
      if (ANTAL_VAL[niva] === 4) {
        var rest = pool.filter(function (p) { return !lika(p, distraktorer[0]) && !lika(p, distraktorer[1]); });
        distraktorer.push(rest[Math.floor(rng() * rest.length)]);
      }
      val = val.concat(distraktorer);
    } else {
      var steg = regel === "tvaa_mer" ? 2 : regel === "tvaa_mindre" ? -2 : regel === "ett_mindre" ? -1 : 1;
      var pool = [], v, f;
      for (v = 1; v <= MAX_ANTAL; v++) {
        if (v === ratt.antal) continue;
        pool.push({ form: ratt.form, antal: v, farg: ratt.farg });
      }
      for (f = 0; f < FORMER.length; f++) {
        if (FORMER[f] !== ratt.form) pool.push({ form: FORMER[f], antal: ratt.antal, farg: ratt.farg });
      }
      /* Närma missar först: rätt form, fel antal i närheten. */
      var nara = [], ovriga = [];
      for (i = 0; i < pool.length; i++) {
        var d = Math.abs(pool[i].antal - ratt.antal);
        if (pool[i].form === ratt.form && d === 1) nara.push(pool[i]);
        else if (pool[i].form === ratt.form && d === 2) nara.push(pool[i]);
        else ovriga.push(pool[i]);
      }
      var valda = valjTva(nara, rng);
      var kvar = ovriga.filter(function (p) { return (!valda[0] || !lika(p, valda[0])) && (!valda[1] || !lika(p, valda[1])); });
      while (valda.length < ANTAL_VAL[niva] - 1) valda.push(kvar.splice(Math.floor(rng() * kvar.length), 1)[0]);
      val = val.concat(valda);
    }

    /* Blanda alternativen: ta ur svaret, blanda resten, sätt in svaret
       på en slumpvis plats. (Ta aldrig bort "elementet på svarplatsen"
       – då stannar svaret kvar i högen och läggs in två gånger.) */
    var blandad = val.slice();
    blandad.splice(0, 1);
    for (var k = blandad.length - 1; k > 0; k--) {
      var m = Math.floor(rng() * (k + 1));
      var t = blandad[k]; blandad[k] = blandad[m]; blandad[m] = t;
    }
    blandad.splice(Math.floor(rng() * (blandad.length + 1)), 0, ratt);

    return {
      niva: niva, regel: regel, regeltext: REGLER[regel],
      rad: rad, lucka: lucka, val: blandad, svar: ratt
    };
  }

  function lika(a, b) { return a.form === b.form && a.antal === b.antal && a.farg === b.farg; }

  function uppgifter(niva, per, fro) {
    var rng = mulberry32((fro >>> 0) + niva * 101);
    var plan = PLAN[niva], ut = [], i = 0;
    while (ut.length < per) {
      var p = plan[i % plan.length]; i++;
      var r = runda(niva, p[0], p[1], rng);
      if (!medIntervallTillatnad(r.rad, r.lucka)) continue;
      ut.push(r);
    }
    return ut;
  }

  rot.LUCKA = { uppgifter: uppgifter, lika: lika, REGLER: REGLER, MAX_ANTAL: MAX_ANTAL };
})(window);

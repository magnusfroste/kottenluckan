# Kotten och luckan — Kotten-tänk mekanik 1 "Vad saknas?"

En rad brickor följer ett mönster, men luckan sitter **mitt i raden** — inte sist.
Barnet fyller luckan genom att välja bland tre (nivå 3: fyra) brickor. Regeln måste
läsas åt **båda håll**, vilket skiljer mekaniken från *Kotten och mönstret* (där frågan
alltid är "vad kommer sedan?" med luckan sist).

- **Mål:** en sak per app — fyll luckan i ett mönster; regeln ska kunna sägas i ord efter svaret.
- **Målgrupp:** förskoleklass–åk 3 (katalogkategori Matte/FK–2). Inga ord i spelbilden.
- **Kärnmekanik:** tryck på rätt bricka bland 3–4 stora kort (≥88 px). Luckan pulserar;
  rätt bricka flyger in och raden kompletteras med en ✓.
- **5-minuterssession:** 15 rundor (5 per nivå) à ~8–15 s, pausfri, "spela igen"-knapp.
- **Belöning:** 1 stjärna per rundan klarad utan hjälp; stjärntalet syns i HUD:n och på
  slutskärmen och kan visas hemma.
- **Vad barnet lär:** läsa ett mönster åt båda håll, beskriva regeln med ord ("Ett mer varje
  gång.", "Färgen byts varannan gång."), räkna 1–10, känna igen form- och färgväxlingar.
- **Lgr22:** MA.1-3.2.3 (Algebra) — *"Enkla mönster i talföljder och enkla geometriska mönster
  samt hur de konstrueras, beskrivs och uttrycks."* (Skolverket, Lgr22, matematik åk 1–3,
  centralt innehåll; verbatim.)
- **iPad:** allt ryms på en skärm i fyra storlekar, ingen sidscroll, touch först, tangentbord
  inte nödvändigt (ingen dold datorväg behövs — spelet är en ren peka-på-uppgift).

## Regler i raderna (fasta, förutsebara)
1. `ett_mer` / `ett_mindre` / `tvaa_mer` / `tvaa_mindre` — antalet former i brickan ändras
   lika mycket varje steg (1–10).
2. `om_farger` — samma form, färgen byts varannan gång (A-B-A-B).
3. `om_former` — formen byts varannan gång, färgen är samma (A-B-A-B).
4. `aa_bb` — två lika, sedan två nya (A-A-B-B, färgmönster).

Nivå 1: talföljder ±1 med en repetitiv rad som första steg. Nivå 2: färg- och formväxling.
Nivå 3: längre rader, ±2, och fyra alternativ.

## Skillnad mot närliggande appar (anges i register och katalog)
- *Kotten och mönstret* (samma MA-punkt): luckan sist, frågan "vad kommer sedan?", bara
  antalsändring per bricka. Här: luckan mitt i raden, både talföljd och geometriska mönster,
  regeln måste stämma åt båda håll.
- *Mönsterbanan*: upprepar bara färger, frågan likaså "nästa".
- *Kotten och spegeln*: spegling, inte mönster.

## Testplan (mätbart, före kod)
1. `node verify.cjs` i appmappen: 15 rundor, 5 per nivå; varje rundas lucka ligger **inte**
   först eller sist i raden; exakt **ett** alternativ stämmer med regeln åt båda håll
   (räknat oberoende av generatorn); alternativen parvis olika; antal 1–10; rösttäckning:
   varje literal menad replik i app.js har nyckel + mp3-fil (0 tomma); `grep -c
   speechSynthesis public/*.js` = 0.
2. Browser, äkta touch (`Input.dispatchTouchEvent`): hela nivå 1 spelad till nivåklar-
   overlay, poäng och prickar räknas rätt, fel svar ger ny chans och pulserar efter 2 fel.
3. Layout: `scrollHeight-innerHeight` = 0 och `scrollWidth-innerWidth` = 0 vid
   1024×768, 768×1024, 390×844, 1440×900 (mätt efter att startskärmen stängts).
4. Tap-ytor: alla synliga knappar ≥ 88 px (nivå FK–2) mätta med `getBoundingClientRect`.
5. Ljud: cache-busted laddning, antal `.mp3`-requests > 0 efter ett svar (i en webbläsare
   som tillåter uppspelning), `window.__rostFinns(fragetext)` true.
6. Kottens hörn: inget synligt/innehållsrikt i 80×80 px uppe i vänstra hörnet på
   spelskärmen (HUD börjar med stoppning enligt familjemönstret).
7. Kortbild: riktig 1200×900 skärmdump av en spelrunda (4:3), inget pålagt.

## Valideringsport (go/no-go)
`delegate_task` finns inte i den här miljön — porten körs som skriftlig hård
självgranskning mot kriterierna, och markeras som det:
- (a) Skulle ett barn spela frivilligt i 5 minuter? **Go** — mekaniken är samma
  "peka på brickan"-loop som familjens andra sex appar (bevisat spelbara), och luckan
  mitt i raden ger en tydlig " pussel-i-pussel"-känsla: barnet ser två halvrader som ska
  mötas. Belöning (stjärnor) och Kottens uppmuntran är samma virkare som i syskonen.
- (b) Träffar det ett verkligt kunskapskrav? **Go** — MA.1-3.2.3 är den enda
  mönstersatsen i åk 1–3 och bedömningskriteriet ("Eleven använder och beskriver
  geometriska mönster och mönster i talföljder") lärbar i appens regeltexter.
- (c) Teknisk risk? **Låg** — statisk app, ingen canvas-fysik, ingen deldragning; samma
  ramskelett som sex färdiga syskon. Enda nya risken är distraktorernas entydighet, som
  verify.cjs räknar oberoende.
**Slutdom: GO.**

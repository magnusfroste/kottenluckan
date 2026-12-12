# Kotten och luckan

Kotten har en rad med kottar men en lucka saknas mitt i! Titta på mönstret och tryck på rätt kotte: ett mer varje gång, ett mindre, två mer, eller färg och form som byts varannan gång. Rätt svar ger en stjärna och regeln sägs högt. Tre nivåer, femton rundor.

![Kotten och luckan](public/kort.png)

**Spela:** https://kottenluckan.skolappar.org · **På Skolappar:** [skolappar.org/app/kottenluckan](https://www.skolappar.org/app/kottenluckan) · öppen källkod (MIT)

## Om appen

Kotten och luckan övar mönster och talföljder för åk 1–2 (Lgr22, matematik, MA.1-3.2.3 Enkla mönster i talföljder och enkla geometriska mönster samt hur de konstrueras, beskrivs och uttrycks).

Barnet ser en rad med kottar där en lucka saknas mitt i, och tre till fyra svarsbrickor. Raden följer en regel som syns i bilden: tal som växer med ett (1, 2, 3, …), minskar med ett (7, 6, 5, …), växer med två (2, 4, 6, …), eller en form-/färgregel (röd blå röd blå, två av varje, färg byts varannan gång).

Tre nivåer × fem rundor. Regelerna läggs in i ordning: först talföljder med ett, sedan färgregler, sedan större steg och längre rader. Rätt svar ger en stjärna, Kotten jublar och regeln sägs högt så att barnet hör MÖNSTRET, inte bara svaret. Fel svar kostar ingenting: Kotten funderar, barnet provar igen, och efter två försök visas regeln som text och luckan pulserar.

Alla instruktioner är talade svenska och syns samtidigt som text, så appen fungerar med ljudet avstängt. Ingen läsning krävs för att spela. Röst: OmniVoice · CC BY-NC. Gratis, utan inloggning, annonser eller spårning.

## Läroplanen

Kotten och luckan följer Lgr22 och tränar det här centrala innehållet:

- **Matematik, åk 1–3 – Algebra:** Enkla mönster i talföljder och enkla geometriska mönster samt hur de konstrueras, beskrivs och uttrycks. (MA.1-3.2.3)

## Om Skolappar

Kotten och luckan är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Kotten och luckan körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

Det finns också en `Dockerfile` för att köra appen i en container.

## Verify

`node verify.cjs` — spelar igenom 75 rundor i en Node-VM och räknar om reglerna oberoende av
generatorn, kontrollerar rösttäckning (mening → nyckel → mp3-fil) och att ingen talsyntes finns.

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

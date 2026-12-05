# Inskick – Kotten och luckan

**Titel:** Kotten och luckan
**URL:** https://kottenluckan.shipholm.dev/
**Kort beskrivning (max 500):** En rad brickor följer ett mönster – men luckan sitter mitt i. Fyll luckan med rätt bricka: talföljder där antalet ändras lika mycket varje gång, och mönster där färgen eller formen byts varannan gång. Tre nivåer, fem luckor på varje.
**Kategorier:** Matte · FK–2 · Öva · Alla enheter
**Lgr22:** MA.1-3.2.3
**Kortbild:** `public/kort.png` (1200×900, spelmoment)
**Katalograd:** skapas av build-jobbet (status: pending), bild via set_app_image
**Status:** pending – granskningsjobbet godkänner.
**Nära släkt:** *Kotten och mönstret* (approved, MA.1-3.2.3) visar raden och frågar ”vad kommer sedan?” – svaret följer radens riktning. Den här appen sätter luckan **mitt i** raden: barnet måste läsa mönstret åt **båda håll**, och beskrivs regeln i ord efter varje svar (”Ett mer varje gång.”, ”Färgen byts varannan gång.”). Geometriska mönster (färg/form-växling, AA-BB) är nya jämfört med släktappen.

## Testbevis
- `node verify.cjs`: 75 rundor (3 nivåer × 5 × 5 frön), 0 fel – exakt ett alternativ följer regeln, räknat om oberoende av generatorn (talföljd: båda grannarna + steg; växel: paritetspositon härledd ur synliga brickor).
- Hela spelet spelat i riktig browser (Input.dispatchTouchEvent) enligt testplanen; poäng, prickar och återkoppling kontrollerade.
- 15 repliker som mp3 (röst omni, attribution på startskärmen) + tyst upplåsning vid första tryck; `grep speechSynthesis` = 0.
- 0 px scroll båda axlarna i 1024×768, 768×1024, 390×844, 1440×900 efter att startskärmen stängts.
- Svarsbrickor ≥ 109 px på 390×844 (krav 72 px för FK–2).
- Kottens hörn mätt tomt (80×80 px, inget innehållsrikt) på start och spel vid 1024×768, 768×1024 och 390×844.

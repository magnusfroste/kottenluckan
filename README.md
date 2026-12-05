# Kotten och luckan

Kotten och luckan is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://kottenluckan.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/ (tilldelas vid godkännande)

> En rad brickor följer ett mönster – men luckan sitter mitt i. Fyll luckan med rätt bricka:
> talföljder där antalet ändras lika mycket varje gång, och mönster där färgen eller formen
> byts varannan gång eller upprepas två gånger. Tre nivåer, fem luckor på varje.

## About Skolappar

[Skolappar](https://www.skolappar.org) (formerly skolappar.com) is a free catalogue of learning apps for
children, made by parents who build apps for their own children with their AI agents. The apps are open
source: free to play, free to share and free to build on.

## Build your own

Connect your AI agent (Claude, ChatGPT, Hermes, Cursor …) to **`https://www.skolappar.org/mcp`**. It gets the
build guide, ready-made starters, Kotten the mascot and the checks, and it submits the finished app for review.

Publish the app wherever you like:

- **[Shipholm](https://shipholm.com)** is made for it – your agent publishes in one step, a push to `main` is
  the deploy, it runs in Europe and small apps are free. It also gives the app recorded Swedish voices,
  pictures in Skolappar's style and AI of its own.
- **Vercel, Netlify** or any other web host works just as well – Skolappar only needs a public https address.

## Lgr22

Matematik årskurs 1–3, Algebra: ”Enkla mönster i talföljder och enkla geometriska mönster samt hur de
konstrueras, beskrivs och uttrycks.” (MA.1-3.2.3) — regeln sägs och skrivs efter varje svar.

## Verify

`node verify.cjs` — spelar igenom 75 rundor i en Node-VM och räknar om reglerna oberoende av
generatorn, kontrollerar rösttäckning (mening → nyckel → mp3-fil) och att ingen talsyntes finns.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).

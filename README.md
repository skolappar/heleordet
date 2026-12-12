# Hela ordet

Hela ordet is a learning app for children on [Skolappar](https://www.skolappar.org).

## Play it

**https://heleordet.skolappar.org/** – free, no account, works on a tablet, a phone and a computer.
In the catalogue: https://www.skolappar.org/app/heleordet

> Särskrivning: bygga hela ord av tegelbitar (inatt eller i natt?), svenska åk 4–6.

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

## About this app

Särskrivning: bygga hela ord av tegelbitar (inatt eller i natt?), svenska åk 4–6.

![Hela ordet](public/kort.png)

**Spela:** https://heleordet.skolappar.org · **På Skolappar:** [skolappar.org/app/heleordet](https://www.skolappar.org/app/heleordet) · öppen källkod (MIT)

## Om appen

Hela ordet tränar sammansatta ord och särskrivning för åk 4–6. Kotten bygger ord av tegelbitar: barnet ser en ordled (natt) och väljer bland tre bitar vilken som bildar ett riktigt ord (inatt, inte i natt, inte tanatt). Nivå 1 välj hela ordet i en mening med lucka, nivå 2 välj den rätta skrivningen av lika alternativ (barnsidan/barn sida/tackbit) och uttryck som ska skrivas i flera ord, nivå 3 bygg hela ordet av en led och två bitar (i + natt = inatt). 15 uppgifter, 15 stjärnor – stjärnan vid rätt svar på första försöket, ett fel ger en ny chans utan stjärnförlust. Alla instruktioner och alla meningar läses upp med inspelad röst och står också som text, ljudreglage finns. Runt 50 sammansatta vardagsord, allt ritat i kod utan bilder.

## Läroplanen

Hela ordet följer Lgr22 och tränar det här centrala innehållet:

- **Svenska, åk 4–6 – Läsa och skriva:** Språkliga strukturer och normer. Meningsbyggnad, med huvudsatser, bisatser och skiljetecken samt textbindning med hjälp av sambandsord. Stavning, ords böjningsformer och ordklasser. (SV.4-6.1.7)

## Om Skolappar

Hela ordet är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Hela ordet körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).

## Verify

`node verify.cjs` – runs the app's own checks.

## License

MIT – free to use, share and change. See [LICENSE](LICENSE).

# Hela ordet — sammansatta ord och särskrivning (svenska åk 4–6)

**URL:** https://heleordet.shipholm.dev · **Datum:** 2026-12-06 · **Fyller cellen:** Språk × åk 4–6 (3 av 200 appar i katalogen — tunnaste etablerade cellen, admin list_apps 2026-12-06).

## Idé (ur backlog: ämnesappar, riktig stavning för åk 4–6)
Ett ord i taget, tre nivåer, fem uppgifter per nivå, 15 uppgifter totalt:
1. **Välj hela ordet** — lucka i en riktig mening; tre skrivkort: rätt ihopsatt, särskrivet
   (delarna med mellanslag), fel ihopsatt eller annat riktigt ord (takbit / tak bit / tackbit).
   Ord: takbit, badhandduk, höstrusk, eftermiddag, fiskben.
2. **Två ord eller ett?** — fällorna i stället: i alla fall, ingenstans, i natt, på riktigt,
   varsågod (rätt = betydelsen bestämmer; båda varianterna finns på skärmen).
3. **Bygg hela ordet** — två byggbitar visas ("tåg" + "station"), svaret är den ihopsatta
   stavningen: tågstation / tåg station / tågastation. Fog-ljudet försvinner.

**Kärnmekanik:** touch-kort, exakt ett rätt kort per uppgift, fel kostar inget (ny chans,
efter två försök pulserar rätt kort). 5-minuterssession. Belöning: stjärnor (1/uppgift,
bara på första försöket). Äkta ord, inga påhittade — alla ord och delar är riktiga svenskan
(SAOL). glasskål kastades under byggandet: glass+skål/fog är tveksam (glassskål?) — ersatt
med badhandduk (bad+handduk, og stryket rakt av).

## Lgr22 (citat ordagrant ur Skolverkets Syllabus API via get_curriculum)
**SV.4-6.1.7** — "Språkliga strukturer och normer. Meningsbyggnad, med huvudsatser,
bisatser och skiljetecken samt textbindning med hjälp av sambandsord. Stavning, ords
böjningsformer och ordklasser."

Appen tränar **stavning av sammansatta ord och uttryck**: se skillnaden mellan ihopsatt och
särskrivet, och att fogan kan ändra ordet (tysklärare).

## Testplan (mätbara krav)
- Spelbart med bara fingrar; inga mål < 56 px (kort ≥ 68 px höga).
- 0 scroll i 1024×768, 768×1024, 390×844, 1440×900 (scrollHeight-innerHeight == 0, detsamma
  för bredd), mätt efter att startskärmen stängts.
- Exakt ett rätt kort per uppgift; fel = ny chans, efter 2 försök pulserar rätt kort
  (aldrig spelet över); stjärna bara på första försöket.
- `node verify.cjs` = 0 fel: ratt finns exakt en gång bland korten; nivå 1/3:s särskrivning
  är delarna med mellanslag; nivå 3:s rätt = bitarna ihopsatta; unika meningar/frågor/byggpar;
  **3 000 slumpblandningar per nivå** (alltid exakt ett rätt var en som helst ordning);
  50 repliker med mp3-fil (3 nivåer + 15 frågor + 15 rätt + 15 hint + fel 1 + slut);
  0 `speechSynthesis` i koden.
- Kottens hörn 80×80 px tomt i start/mitt/slut; check_app ≥ 15.
- Kortbild 1200×900, rå spelvy, ingen pålagt text.

## Validering (go/no-go)
Inget delegate_task-verktyg finns i denna miljö — granskning görs strukturerat i
`VALIDERING.md` och här:
- (a) Spelar ett barn frivilligt 5 min? **GO** — kort-mekanik med omedelbar återkoppling,
  stjärnor, tre snabba nivåer, "roliga" ord (tackbit, fiskben). Nivå 2 bärs av rösten:
  frågan läser meningen med det rätta ordet innan valen görs.
- (b) Verkligt kunskapskrav? **GO** — SV.4-6.1.7 stavning; särskrivning och sammansatta ord
  är typiska fel i åk 4–6. Ordklassjakten och Satsskogen täcker ordklass/sats — sammansatta
  ord och särskrivning fanns inte i katalogen.
- (c) Teknisk risk? **LÅG** — DOM-kort i beprövad struktur (ordklassjakten); brick-nivån är
  ny men enkel. Risken sitter i orden, inte i koden — därför kontrollerar verify.cjs datan
  (3 000 blandningar, särskrivningsspeglar) innan bygg.
**BESLUT: GO.**

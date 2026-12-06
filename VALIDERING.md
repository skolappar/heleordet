# Validering före bygget

Den här körningen har ingen delegationsfunktion tillgänglig, så go/no-go görs som en
skriftlig egen granskning mot de tre frågorna i uppdraget. Det står här i stället för att
påstå en andra agents omdöme.

**(a) Skulle ett barn frivilligt spela det i fem minuter?**
Ja, med två förbehåt. Starkt: det är samma "vilket av tre kort?"-format barn redan kan från
katalogen, luckan är konkret och rätt kortet pulserar i stället för att meningen fastnar.
Förbehåll 1: nivå 2 (idiom) är svårare än nivå 1 för ett barn som inte läst uttrycket —
därför läser röstfrågan hela meningen med det rätta ordet ("Vi tog tåget hem i natt. Två ord
eller ett?") så att hörselvillatorn bär. Förbehåll 2: tredje kortet på nivå 1 kan bli en
fejk ("fiskben" är lite tokig) — alla tre korten ska vara ord som kan stå i text, aldrig
ihopdiktadeformer.

**(b) Träffar det ett verkligt kunskapskrav?**
Ja. SV.4-6.1.7 "Stavning, ords böjningsformer och ordklasser." är ett riktigt kunskapskrav i
svenska åk 4–6, och särskrivning är en av de stavfel som påstås i all betygsc-kriteriet
("elevens texter … stavning av ord och ordformer"). Grannappar i katalogen täcker ordklasser
(Ordklassjakten) och satsdelar (Satsskogen) — sammansatta ord och särskrivning fanns ingenstans
i katalogen.

**(c) Teknisk risk?**
Låg. Mekaniken (tre kort + lucka) är appens vanligaste och beprövade, allt ritas i kod,
rösten är 50 inspelade mp3filer (samme maskineri som diagramläsaren). Största risken är
uppgiftsdatan — fel i orden själv — inte i koden. Därför: verify.cjs kontrollerar datan
(3 000 blandningar, särskrivningsspeglar, unika meningar) före bygg.

**Beslut:** GO.

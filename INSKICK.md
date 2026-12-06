# Hela ordet — inskickning 2026-12-06

## Vad
Särskrivning och sammansatta ord, svenska åk 4–6. Kotten bygger ord av tegelbitar: barnet
ser ett ordslut och väljer bland tre bitar vilken som bildar ett riktigt ord (natt → inatt,
inte "i natt" och inte "tanatt"). Tre nivåer:

1. **Välj hela ordet** — en mening med lucka, tre kort (inatt / i natt / tanatt).
2. **Välj den rätta skrivningen** — två fällor som ser likadana ut (barnsidan / barn sida /
   tackbit), plus uttryck som ska skrivas i flera ord (till exempel, i alla fall) och det
   motsatta fallet (ingenstans mot ingen stans).
3. **Bygg hela ordet** — en ledbit (i) och två bitar (natt, tak) där bara en kombination
   bildar ett ord i uppgiftens mening (inatt, inte "inatt" fel ryttare).

15 uppgifter, 15 stjärnor. Stjärnan bara om hela rundan går utan fel; ett fel ger ny chans
utan stjärnförlust (uppmaning, sedan puls på rätt bit, aldrig game over).

## Lgr22 (ordagrant, verifierat i verify.cjs mot cached läroplanstext)
- **SV.4-6.1.7** — "Språkliga strukturer och normer. Meningsbyggnad, med huvudsatser,
  bisatser och skiljetecken samt textbindning med hjälp av sambandsord. Stavning, ords
  böjningsformer och ordklasser." (Kurriculum-id SV.4-6.1.7, svensk åk 4–6.)

## Teknik
- Statisk app: `index.html`, `styles.css?v=2`, `data.js`, `app.js` — allt lokalt, inga CDN.
- **Röst: 50 mp3-filer** (`ljud/h*.mp3`, omni-rösten) + `ljud/lines.js` + `ljud/rosten.js`;
  `grep -c speechSynthesis` på app.js = 0 — ingen talsyntes, inte ens som reserv. Saknad
  fil → text visas, tystnad (console.warn).
- Allt ritat i kod (tegelbitar, Kotten-SVG, lucka), 474-färgs 512-ikon: tegel + bitmotiv.
- Kotten-kodsnutten (`https://www.skolappar.org/kotten.js`) med event: `round_start`,
  `round_done`, `level`, `hint`, `sound_off`.
- Ljudreglage (🔊/🔇, aria-pressed) som också stoppar rösten.
- `prefers-reduced-motion`: pulsen på rätt kort och Kottens gunga blir statiska.

## Kvalitetsbevis
- `node verify.cjs` — **435 kontroller, 0 fel**: exakt en rätt bit per uppgift, påståendet
  falsifierar inte ordet, felbiten är en faktisk fälla (inte nonsens), nivåintervallen,
  rösttäckning 50/50, Lgr22-citat ordagrant, scriptordning, kodsnutten.
- Hela rundan **15/15** spelad lokalt med `Input.dispatchTouchEvent`, felvägen prövad
  (fel 1 = uppmaning utan stjärnförlust, fel 2 = puls på rätt bit, stjärnan kräver 0 fel).
- **På driftsatt URL** (heleordet.shipholm.dev): 3 uppgifter besvarade, **4 mp3-anrop**
  (`performance.getEntriesByType('resource')`), slutskärm "Alla nivåer klara! ★ 4 av 15".
- 0 px scroll i 1024×768 / 768×1024 / 390×844 / 1440×900 (både start och spel).
- Minsta tryckyta: kort 116×60 px (mobil), alla knappar ≥ 44×44 px.
- Kottens hörn tomt (80×80 px) i start/spel/slut i alla tre storlekar — en bugg hittad och
  fixad: `#tema` låg i hörnet på mobil (padding-left 80 px + env(safe-area) tillagd,
  styles.css?v=2, cache-busted omtest).
- check_app: **passed, 0 fel, 0 varningar** (15 kontroller).
- Kortbild `kort.png` 1200×900 från nivå 3 (bygg-läge: led + bitar), byte-identisk med
  `https://heleordet.shipholm.dev/kort.png`.

## Katalog
- Rad `3ef78a9b-5830-4682-bdb0-a3250faf2153`, status **pending** (granskas av
  'Skolappar – granskning', aldrig egen godkännande).
- Kategorier: Språk / 3–6 / Öva / Alla enheter. Lgr22: SV.4-6.1.7. Bild satt.

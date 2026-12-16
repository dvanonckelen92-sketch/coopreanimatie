# DESIGN.md · Coop Reanimatie

Richting: **Eén rood**. Een merkprogramma in één kleur. Het logorood is de grond, de letter en de knop. Wit is de enige adempauze. Geen tweede accentkleur; oranje bestaat alleen in de kattenogen van het logo.

## Kleur

| Token | Waarde | Gebruik |
|---|---|---|
| `rood` | `#d0262c` | Standaardgrond van elke pagina, tekst op wit, volle knoppen op wit |
| `rood-diep` | `#b51f25` | Tweede rode band (lesgever, "vandaag al"), cijfers op wit |
| `rood-nacht` | `#7e1418` | Footer, ingevulde tekst in formuliervelden |
| `roze` | `#fbe3e3` | Enkel hover in het witte mobiele menu |
| `wit` | `#ffffff` | Adempauze-secties (`.wit`), knoppen op rood, lijnen |

Regels:
- Tekst op rood is wit of `white/92`. Lager dan 92% haalt 4,5:1 niet op `#d0262c`.
- `white/70` alleen voor grote, vette cijfers (≥ 20px black).
- Tekst op wit is `rood` of `rood-diep`, nooit zwart of grijs.
- Selectie, focusring, caret en scrollbalk komen uit het palet (zie `global.css`).

## Type

Montserrat Variable, zelf gehost. Koppen in Black (900), hoofdletters, `line-height: 0.92`, `letter-spacing: -0.02em`, `hyphens: auto` (lang `nl-BE`). Lopende tekst in regular, `text-lg`, `leading-relaxed`, maximaal ~60 tekens per regel. Prijzen en tellers met `tabular-nums` (`.tabcijfers`).

Geen labels of kickers boven koppen.

## Vorm

- **Knoppen**: pillen met 2,5px witte rand. `.knop-vol` = wit gevuld, rode tekst (primair). `.knop-lijn` = omlijnd (secundair). Op `.wit` keren ze om naar rood.
- **Panelen**: `.paneel`, afgeronde hoek 1,75rem, 2,5px rand, geen schaduw. Spaarzaam: de meeste structuur is lijnwerk.
- **Lijsten en tabellen**: een volle lijn bovenaan (2px), dunne lijnen ertussen (wit/35–40 op rood, rood/25 op wit). Dit is de hoofdvorm voor aanbod, prijzen, programma's en FAQ's, in plaats van kaarten.
- **Iconen**: `StapVisual` en `Pop` zijn lijntekeningen met `currentColor`, één lijndikte. Geen emoji.

## Ornament

De hartslaglijn (`Hartslag.astro`) is het enige ornament: een witte lijn over de volle breedte, één keer per compositie, meestal onder de paginakop.

## Beweging

- **Het ritme** (signatuur): elke knop met `data-ritme` zet de pagina op 110 slagen per minuut (`html.klopt`). Logo en hartpictogrammen knijpen samen (`.slag`), een zachte witte flits per slag, een lichtpuls loopt over de hartslaglijn, tellers lopen tot 30. Gedeelde logica in `BaseLayout.astro`.
- **Glans** (`.glans`): een lichtveeg over een knop of prijsregel bij hover.
- **Binnenkomen**: koppen schuiven omhoog uit een lat (`data-rijs`), andere blokken vervagen in (`data-reveal`). Failsafe: zonder JS of bij een fout is alles zichtbaar.
- **Kattenogen** knipperen af en toe in de header.
- `prefers-reduced-motion`: alle lussen uit, alles meteen zichtbaar.

## Ritme van een pagina

Rood (kop + hartslaglijn) → wit (uitleg) → rood → wit (vragen) → wit CTA-band → nachtrode footer. Wissel rood en wit af zodat elke witte sectie als adempauze werkt.

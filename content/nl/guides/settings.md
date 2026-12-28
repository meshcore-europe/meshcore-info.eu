---
title: Aanbevolen instellingen
layout: settings
lead: De radiopreset in jouw omgeving, en de instellingen die je buren hebben aangepast. Kies je land, stel de preset in en kopieer de commando's.
description: De MeshCore-radiopreset per gebied in Europa, de regio's daarvan, en de repeater- en companion-instellingen die lokale groepen hebben aangepast, met de commando's.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '74230746'
  seeded: '2026-12-28'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '9e5b0c9b', 'd85c203d', '13093e29']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'dca82e58', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506', 'c58f2c1f', 'b1ea2316', '3861e2bf', '58173ee6']
---

Elk gebied hieronder gebruikt een eigen radiopreset, of wijzigt een paar standaardinstellingen van MeshCore. Alles wat er niet bij staat, blijft op de standaardwaarde, dus je wijzigt alleen wat jouw gebied heeft gewijzigd. Een repeater geeft berichten door voor iedereen. Een companion is de node waarmee je berichten stuurt: gekoppeld aan je telefoon of laptop via Bluetooth of USB, of met een eigen scherm.

De [repeatergids](/repeater-guide/#config) laat zien hoe je de opdrachtregel van je repeater bereikt. Op de [seriële console](/firmware/console/) van deze site typ je zelf commando's. Onder elk onderdeel kun je de instellingen daarvan ook via USB versturen. Bekijk ook de [wettelijke grenzen](/repeater-guide/#legal) op 868 MHz.

**Heb je alleen een companion?** Dan heb je 2 dingen van deze pagina nodig: de preset van je omgeving, en de regio als je omgeving er een gebruikt. De rest is voor mensen met een repeater.

## Houd het verkeer laag {#traffic}

Deze instellingen gelden in elk gebied. Elke repeater geeft elk flood-bericht
door dat hij hoort. Eén bericht van jou kost één uitzending, plus één voor elke
repeater die het hoort. Onder de duty cycle van 10% mag een repeater 360
seconden per uur zenden. Een kort kanaalbericht duurt ongeveer 0,5 seconde op
de preset EU/UK (Narrow) en 0,23 seconden op een SF7-preset zoals Nederland.
Een repeater geeft er dan ongeveer 650 of 1.500 per uur door, en iedereen om
hem heen deelt dat aantal. Een bericht dat verder reist dan nodig, verbruikt
daar een deel van.

**Stuur naar de kleinste regio die de mensen bereikt aan wie je schrijft.** Regio's zijn genest: een land, een provincie, een lokale groep, elk met een eigen code, zoals `nl`, `nl-ov` en `nl-ov-zwo`. Een bericht voor `nl-ov-zwo` blijft bij de repeaters in die groep. Een repeater geeft alleen de regio's door die hij zelf heeft: met `nl` geeft hij `nl-ov` nog niet door. Zet elke repeater in elke regio die hij bedient, en alleen in die. Je [lokale groep](/community/) weet welke dat zijn. Bij [Regio's en scopes](/guides/regions/) lees je wat een regio doet, waar je hem instelt en wat `region denyf` kost.

**Spreek regio's af met je buren als je dicht bij een grens zit.** Een repeater
vlak bij een ander land kan ook de regio van dat land hebben, zoals `fr` aan de
Duitse kant van de Rijn. Hij geeft berichten voor die regio dan door over de grens.
Spreek dit eerst af met de groep aan de andere kant.

**Beperk wat je repeater doorgeeft.** Met deze instellingen blijft verkeer
dat niet ver hoeft te reizen dicht bij huis:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverts, waarmee een node zich bij de mesh meldt,
  reizen hooguit 3 hops.
- `flood.max.unscoped 1`: een bericht zonder regio gaat via hooguit één repeater.

**Kijk wat adverts kosten.** In de mesh van Montreal was meer dan 1 op de 6 pakketten
een advert: 188.927 van de 1.051.112 in 30 dagen, geteld op 20 september 2026.
De beheerders daar adviseren nu
[minder adverts en een lagere hoplimiet](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Die waarden gelden voor Montreal. Heeft jouw gebied deze instellingen aangepast, dan
staan de waarden van jouw gebied in de lijst hieronder.

## Snellere preset of minder verkeer? {#faster}

Op een drukke mesh botsen pakketten en raken berichten kwijt. Sommige groepen stappen dan
over op een snellere preset. Met een lagere spreading factor (SF) is elk pakket korter in de lucht,
maar het bereik is iets kleiner.

De Nederlandse community mat dit van 6 tot en met 8 maart 2026, met 138 nodeparen
van 24 beheerders. Hun
[SF-testrapport](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) kwam tot deze uitkomsten:

- Op dezelfde paren bereikte op SF8 33,5% van de traces de andere kant, op
  SF7 59,6% en op SF6 51,5%.
- Volgens de schatting in het rapport is SF7 3 dB minder gevoelig dan SF8.
- Drukte op de mesh was de belangrijkste oorzaak van mislukte traces. De spreading factor
  kwam op de tweede plaats.

In die mesh wogen de kortere pakketten op tegen de 3 dB. Nederland gebruikt nu
SF7, en [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) beschrijft de
instellingen stap voor stap.

Portugal koos in oktober 2025 voor SF7 op 868 MHz. De Portugese
[studie](https://www.meshcore.pt/en/docs/articles/estudo868) berekent hoelang
elk pakket in de lucht is. Het
[vervolgartikel](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
laat zien waarom een smal kanaal op 869.618 MHz uit de buurt blijft van LoRaWAN,
een netwerk dat veel sensoren gebruiken.

Op 14 november 2026 testten groepen in Hamburg en Kiel SF7, en de MeshCore
Analyzer deed de metingen. Observers die overstapten op SF7, waren minder lang bezig met ontvangen.
Het aandeel verbindingen dat standhield, bleef binnen de spreiding van gewone dagen.
De [resultaten](https://meshcore-analyzer.eu/#sf7-hamburg-results) staan in het Duits.
De repeaterbeheerders van HanseMesh stemden daarna met 16 tegen 2 voor SF7. Hamburg en
omgeving
[gebruiken het sinds 6 december 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Beperk eerst het verkeer.** De instellingen onder
[houd het verkeer laag](#traffic) kosten geen bereik. Zet alle nodes in het
gebied tegelijk over op een nieuwe preset: een node hoort alleen nodes op zijn eigen preset.
Spreek dit af in je [lokale groep](/community/).

## Grootte van de path hash {#path-hash}

Een pad noemt elke repeater waar een bericht langs kwam bij de eerste bytes van zijn sleutel, de prefix. De grootte van de path hash is een instelling van de afzender: die zegt hoeveel bytes van elke prefix in het pad komen. Met 1 byte, de standaard, bestaan er 256 prefixen en delen repeaters die. Een pad laat dan niet zien welke van 2 repeaters een bericht heeft doorgegeven. Met 2 bytes bestaan er 65,536 prefixen.

De groottes werken samen. Een repeater met firmware 1.14 of later geeft elke grootte door, wat hij zelf ook heeft ingesteld. Firmware 1.13 en ouder laat een bericht met 2 of 3 bytes vallen. Een langere hash verkort ook het langste pad: 64 repeaters met 1 byte, 32 met 2 en 21 met 3.

Gebruik de grootte die jouw gebied gebruikt, zodat elk pad in je gebied op dezelfde manier leest. De gebieden hieronder noemen hem waar ze hem hebben veranderd. Op een repeater is het commando `set path.hash.mode 1` voor 2 bytes. Op een companion stel je het in bij de experimentele instellingen van de app, en sommige presets in de app zetten 2 bytes voor je.

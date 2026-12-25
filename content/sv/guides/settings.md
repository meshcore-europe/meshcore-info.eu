---
title: Rekommenderade inställningar
layout: settings
lead: Radioförinställningen i ditt område och inställningarna som dina grannar har ändrat. Välj ditt land, ställ in förinställningen och kopiera kommandona.
description: MeshCore-förinställningen för radio per område i Europa, dess regioner och de repeater- och companion-inställningar som lokala grupper har ändrat, med kommandona.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Varje område nedan använder sin egen radioförinställning eller ändrar några av MeshCores
standardvärden. Allt som inte står med behåller standardvärdet. Du ändrar alltså bara det
som ditt område ändrade. En repeater skickar vidare meddelanden åt alla. En companion är
den nod du skickar meddelanden från. Du parkopplar den med din telefon eller bärbara dator via
Bluetooth eller USB, eller så har den en egen skärm.

[Repeaterguiden](/repeater-guide/#config) visar hur du når kommandoraden på din repeater. På den här webbplatsen skriver du själv kommandon i [seriekonsolen](/firmware/console/). Under varje område kan du också skicka dess inställningar via USB och se de [lagliga gränserna](/repeater-guide/#legal) på 868 MHz.

**Har du bara en companion?** Då behöver du 2 saker från den här sidan: förinställningen för ditt område, och dess region om det använder en. Resten är för den som driver en repeater.

## Håll nere trafiken {#traffic}

Inställningarna här gäller för alla områden. Varje repeater skickar vidare alla flood-meddelanden den hör. Ett meddelande från dig kostar en sändning, plus en för varje repeater som hör det. Med en duty cycle på 10 % får en repeater sända i 360 sekunder per timme. Ett kort kanalmeddelande tar cirka 0,5 sekunder med förinställningen EU/UK (Narrow). Med en SF7-förinställning som Netherlands tar det 0,23 sekunder. En repeater kan då skicka vidare cirka 650 respektive 1 500 sådana per timme. Alla runt omkring den delar på det antalet. Ett meddelande som når längre än nödvändigt förbrukar en del av det.

**Skicka till den minsta region som når dem du skriver till.** Regioner ligger
inuti varandra: ett land, en provins, en lokal grupp, var och en med en egen kod,
till exempel `nl`, `nl-ov` och `nl-ov-zwo`. Ett meddelande till `nl-ov-zwo`
stannar hos repeatrarna i den gruppen. En repeater skickar bara vidare de
regioner den själv har. En repeater med `nl` skickar alltså inte vidare
`nl-ov`. Lägg varje repeater i alla regioner den täcker, och bara i dem. Din
[lokala grupp](/community/) vet vilka det är.

**Nära en gräns: kom överens om regioner med dina grannar.** En repeater nära
ett annat land kan också ha det landets region, till exempel `fr` på tyska
sidan av Rhen. Den skickar då vidare meddelanden för den regionen över gränsen.
Kom först överens om det med gruppen på andra sidan.

**Begränsa vad din repeater skickar vidare.** De här inställningarna håller trafik
nära hemmet när den inte behöver nå långt:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: adverts, som presenterar en nod för mesh-nätet, går
  högst 3 hopp.
- `flood.max.unscoped 1`: ett meddelande utan region går genom högst en
  repeater.

**Se vad adverts kostar.** I meshen i Montreal var mer än 1 av 6 paket
en advert: 188 927 av 1 051 112 på 30 dagar, räknat den 20 september 2026.
Operatörerna där rekommenderar nu
[färre adverts och en lägre hoppgräns](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
De värdena gäller för Montreal. Om ditt område har ändrat de här inställningarna,
finns områdets egna värden i listan nedan.

## Snabbare förinställning eller mindre trafik? {#faster}

På ett mesh med mycket trafik krockar paket och meddelanden går förlorade. Vissa grupper byter då till en snabbare förinställning. En lägre spreading factor (SF) skickar varje paket på kortare tid, men når inte riktigt lika långt.

Den nederländska communityn mätte det här den 6 till 8 mars 2026, med 138 nodpar
från 24 operatörer. Deras
[SF-testrapport](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) kom fram till följande:

- På samma par nådde 33,5 % av spårningarna andra änden på SF8, 59,6 % på
  SF7 och 51,5 % på SF6.
- Enligt rapportens uppskattning hör SF7 3 dB sämre än SF8.
- Trängsel var huvudorsaken till misslyckade spårningar. Spridningsfaktorn kom
  på andra plats.

I det meshet vägde de kortare paketen upp för de 3 dB. Nederländerna använder nu
SF7, och [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) visar
inställningarna steg för steg.

Portugal valde SF7 för 868 MHz i oktober 2025. Deras
[studie](https://www.meshcore.pt/en/docs/articles/estudo868) räknar ut
hur lång tid varje paket tar. 
[Uppföljningen](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
visar varför en smal kanal på 869.618 MHz håller sig undan LoRaWAN, ett nätverk
som många sensorer använder.

Grupper i Hamburg och Kiel testade SF7 den 14 november 2026, och MeshCore
Analyzer mätte resultatet. Observers som bytte till SF7 tog emot under kortare tid.
Andelen förbindelser som höll låg inom variationen för vanliga dagar.
[Resultaten](https://meshcore-analyzer.eu/#sf7-hamburg-results) finns på tyska.
Därefter röstade repeateroperatörerna i HanseMesh 16 mot 2 för SF7. Hamburg med
omnejd
[har använt det sedan den 6 december 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Testa först att minska trafiken.** Inställningarna under
[håll nere trafiken](#traffic) kostar ingen räckvidd. Byt till en ny förinställning
på alla noder i området samtidigt: en nod hör bara noder med samma förinställning.
Kom överens om det i din [lokala grupp](/community/).

---
title: Berichten en kanalen
lead: Veelgestelde vragen over berichten sturen en kanalen gebruiken. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.
description: 'Antwoorden op veelgestelde MeshCore-vragen over berichten en kanalen: wie je hoort, aflevering, routes en hops, kanalen, room servers, bots en spam. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '04983733'
  seeded: '2026-12-28'
  fields: {title: '17713bc3', lead: '58a83197', description: 'b1bbc9ac'}
  sections: ['587fe5be', 'bf57ab79', '659cabf4', 'af4bccae', '08c0fa1b', 'ef6b3f5c', 'ba66c7e1', 'f0154a24', '8ca5f0ca', '071bbcc0', 'e959d495', 'feecbff2', 'a6967add', '43694fb6']
  blocks: ['587fe5be', 'fba1f83f', 'cd337fe3', '467f6920', '310d8183', '72b12644', 'e39ab147', '601aac16', 'fa76a2a0', 'cf9a6afa', '9788c4dc', 'c1c7ecd5', '39b0fdf7', '4c36ee67', '0e5f7645', 'c2b149d5', 'e1ff5ba3', '82876ad2', '072f6961', 'fac1a2a1', '33be28d8', 'c43b4235', '95873c25', '5343a199', '0624e7e2', 'ef73c569', '0d597f59', '13a8b300', 'eda96577', 'ab2b3533', 'b5e1711b', '7d034003', 'f770a3dc', '325ea10a', 'cee7a6d9', 'a18ed6c3', '13a8b300', '91a170f1', 'a18c6714', '39babdbe', 'cf53ad67', '4d53e596', 'b8349437', '6b6cc73d', '288da01e', '4ccf2f6b', '94f72654', 'ec49d154', 'fd324e3c', '6f928c78', '58ddf0f5', 'b5b6be63', 'd0bf7273', 'e863ed30', '13a8b300', 'f014d774', '5cdf8d09', '190798d5', '579bb764', 'd293ab6b']
---

Deze pagina volgt MeshCore-firmware 1.19.0. Menunamen kunnen per versie van de app een beetje verschillen.

## Hoort iemand mij, en waarom hoor ik niets? {#hear-me}

Open eerst de RX-log in de app. Daar staat elk pakket dat je node ontvangt terwijl de app verbonden is. Blijft de log leeg: je node hoort de mesh niet. Loopt de log vol en antwoordt niemand: de mesh hoort jou niet. Dat zijn 2 verschillende problemen.

Hoor je niets, controleer dan eerst de preset: de frequentie, bandbreedte, spreading factor en coding rate. Wijkt een van de eerste 3 af van de nodes om je heen, dan hoor je niets, hoe dichtbij ze ook zijn. Stuur daarna een flood-advert en geef het tijd. Een repeater stuurt zijn eigen advert standaard maar elke 47 uur, dus een lege lijst op de eerste dag is normaal. Zit je binnen, ga dan naar buiten of naar een hoog raam.

Hoort niemand jou, dan klopt je preset: met de verkeerde zou je de anderen niet lezen. Controleer eerst je regio. Een nieuwe companion heeft er geen, en waar repeaters een bericht zonder regio laten vallen, stopt het jouwe daar. Stel de regio van je gebied in. Helpt dat niet, dan bereikt een repeater jou wel en jij hem niet. Ga hoger of naar buiten, en controleer of de antenne vastgeschroefd zit.

Stuur om te testen een bericht in het kanaal `#test`. Zoek het daarna op bij Kanalen op meshcore-analyzer.eu. Daar zie je hoeveel observers het hebben gehoord en welke repeaters het hebben doorgegeven. Een observer is een node die via MQTT doorstuurt wat hij hoort. Een bericht dat er na 2 minuten niet staat, heeft geen observer bereikt.

Lees meer: [je bericht komt niet weg](/support/messages/#reach) en [er verschijnen geen nodes of contacten](/support/no-nodes/).

## Mijn privébericht komt niet aan: wat betekent het teken in de app? {#delivery-mark}

De app markeert een privébericht als de ontvanger bevestigt dat het is aangekomen. Zonder dat teken is het bericht niet aangekomen, of is de bevestiging op de terugweg verloren gegaan. Een kanaalbericht krijgt nooit een bevestiging. Daar kan de app alleen tellen hoe vaak je node hoorde dat een repeater je bericht doorgaf.

Komt een privébericht niet aan, controleer dan 3 dingen. Jij en de ander moeten elkaar als contact hebben, want een node laat een bericht vallen van iemand die hij niet kent. Stuur dus een flood-advert, en de ander ook. Werken oude contacten wel en een nieuw contact niet, kijk dan naar de regio: een eerste bericht gaat als flood, en een repeater geeft het alleen door als hij de regio heeft die het bericht meedraagt. Werkte het eerst wel en nu niet meer, dan is er een repeater op de route weggevallen. Reset het pad naar dat contact.

Lees meer: [een direct bericht komt niet aan](/support/messages/#direct).

## Een kanaalbericht komt niet aan: wat nu? {#channel-fails}

Controleer of jij en de ander hetzelfde kanaal gebruiken. Een kanaal is een naam en een sleutel. Bij een hashtagkanaal zoals `#nl` volgt de sleutel uit de naam, dus controleer de spelling, met de `#`. Bij een privékanaal hebben beide kanten dezelfde sleutel nodig.

Kijk daarna naar de regio. Een kanaalbericht gaat altijd als flood. Draagt het een regio mee, dan geeft een repeater die die regio niet heeft het niet door. Zonder regio gaat het door, tenzij de repeater zulke berichten blokkeert. Je lokale groep weet welke regio's de repeaters om je heen hebben.

Lees meer: [een kanaalbericht komt niet aan](/support/messages/#channel).

## Hoe zie ik het pad van een bericht, en hoe reset ik het? {#message-path}

Een privébericht leert zijn route vanzelf. Je eerste bericht aan een contact gaat als flood: elke repeater die het hoort, geeft het door. De bevestiging brengt de route terug, en je volgende berichten volgen die. Je node bewaart die route bij het contact, 1 route per contact, en de app leest hem daar uit.

Je reset de route in de app, bij het contact. Het volgende bericht gaat dan weer als flood en vindt een nieuwe route. Dat hoef je niet na elke mislukking te doen. Valt de route weg, dan stuurt de app het bericht opnieuw, en standaard gaat de laatste poging als flood.

Kijk voor een kanaalbericht bij Kanalen op meshcore-analyzer.eu. Open het bericht om te zien welke repeaters het hebben doorgegeven en welke observers het hebben gehoord.

Lees meer: [hoe een privébericht de weg vindt](/support/private-message/#route).

## Hoeveel hops legt een bericht af, en wat is een verstandig maximum? {#hops}

Een hop is 1 stap van de ene repeater naar de volgende. Een bericht kan langs hoogstens 64 repeaters, of 32 waar de preset path hashes van 2 bytes gebruikt. Op een companion stel je hiervoor niets in: de repeaters bepalen hoe ver ze een bericht doorgeven.

Een repeater heeft er 3 instellingen voor. `flood.max` geldt voor alles wat als flood gaat en is standaard 64. `flood.max.advert` geldt voor adverts en is standaard 8. `flood.max.unscoped` geldt voor berichten zonder regio en is standaard ook 64. Voor elk gebied raadt deze site `set flood.max.advert 3` en `set flood.max.unscoped 1` aan. Adverts blijven dan binnen 3 hops, en een bericht zonder regio gaat door 1 repeater. Een bericht met een regio wordt door deze 2 niet beperkt: het stopt aan de rand van zijn regio.

Lees meer: [houd het verkeer laag](/guides/settings/#traffic).

## Welke kanalen bestaan er, en welke volg ik? {#which-channels}

Public staat al in de app, en iedereen met MeshCore heeft het. Daarnaast zijn er de hashtagkanalen, zoals `#nl` of `#utrecht`. Niemand maakt die aan. Je typt de naam met de `#` in de app, en iedereen die dezelfde naam typt zit in hetzelfde kanaal.

Bij Kanalen vinden op deze site staan de kanalen die in jouw land zijn gehoord. Kanalen op meshcore-analyzer.eu laat zien waar mensen nu schrijven. Begin met Public en het kanaal van je land of gebied, en vraag je lokale groep welke zij gebruiken. Doe je tests in `#test`. Elk bericht kost zendtijd van iedereen om je heen, dus zo blijft Public vrij voor gesprekken.

Lees meer: [kanalen vinden](/guides/channels/).

## Hoe maak ik een kanaal of een privékanaal, en hoe doe ik mee? {#make-channel}

Een kanaal is een naam en een sleutel. Bij een hashtagkanaal volgt de sleutel uit de naam. Je maakt het door de naam te typen, en zo doe je ook mee. Iedereen die de naam kent of raadt, leest mee.

Een privékanaal krijgt een willekeurige sleutel. Open de kanalen in de app, voeg er een toe en kies een privékanaal. De app maakt de sleutel en toont een QR-code met de naam en de sleutel. Laat die code zien aan de mensen die je erbij wilt, of stuur de sleutel als privébericht via de mesh. Zet hem nooit in een kanaal of een groepschat. Wie de sleutel heeft kan lezen, schrijven en de sleutel doorgeven, en je kunt hem niet terugnemen.

Wil je meedoen met een kanaal dat iemand heeft gedeeld, scan dan de QR-code, of typ de naam en de sleutel. Je krijgt de berichten vanaf dat moment, niet de eerdere.

Lees meer: [een privékanaal maken](/support/private-channel/).

## Kan ik zien hoeveel mensen er in een kanaal zitten? {#channel-members}

Nee, want een kanaal heeft geen ledenlijst. Een kanaal is alleen een sleutel, en niemand meldt zich ergens aan. Wie meeleest zonder te schrijven, blijft onzichtbaar.

Je ziet wel wie er schrijft. Kanalen op meshcore-analyzer.eu toont per kanaal hoeveel berichten de observers hebben gehoord. Bij de cijfers van een kanaal staat ook het aantal verschillende afzenders dat erin schreef.

Lees meer: [kanalen vinden](/guides/channels/).

## Is het versleuteld, en wie kan er meelezen? {#encrypted}

Een privébericht is end-to-end versleuteld. Alleen het contact aan wie je schrijft kan het lezen. De repeaters onderweg geven het door zonder het te lezen.

Een kanaalbericht kan iedereen lezen die de sleutel van het kanaal heeft. Bij Public en de hashtagkanalen is dat iedereen, want iedereen kan die sleutel kennen. Observers vangen die berichten op, en sites zoals meshcore-analyzer.eu tonen ze. Schrijf daar dus niets wat niet iedereen mag lezen. Een privékanaal wordt alleen gelezen door de mensen met de sleutel. Een naam is daar geen bewijs: wie de sleutel heeft, kan onder elke naam schrijven.

Anderen zien altijd dat er een bericht is verstuurd, wanneer, en via welke repeaters. Je advert is niet versleuteld. Daarin staan je naam en je publieke sleutel, en je positie als je die deelt.

Lees meer: [versleuteling en privacy](/about/#encryption).

## Wat is een room server, en hoe kom ik erin? {#room-server-join}

Een room server is een prikbord voor je omgeving. Een kanaalbericht bereikt alleen de mensen die op dat moment binnen bereik zijn. Een room server bewaart de berichten. Als je inlogt, stuurt hij je de berichten die je hebt gemist, hoogstens de laatste 32.

Je komt erin met de app. De room server staat in je contactenlijst zodra zijn advert je heeft bereikt. Open hem en log in met het wachtwoord om mee te doen. Dat wachtwoord krijg je van de eigenaar of van je lokale groep.

Een room server bewaart zijn berichten alleen in het geheugen. Na een herstart of een stroomuitval zijn ze weg.

Lees meer: [inloggen op een room server](/guides/room-server/#login).

## Hoe sturen we als groep berichten zonder repeater? {#group-without-repeater}

Companions horen elkaar zonder repeater als ze binnen direct bereik zijn. Zet iedereen op dezelfde preset. Gebruik voor de hele groep een privékanaal met een gedeelde sleutel, of een hashtagkanaal. Voor privéberichten moeten beide kanten elkaar als contact hebben.

Wil je verder komen, neem dan een eigen repeater mee. Zet hem zo hoog als je kunt, op een tentstok, een mast of een heuvel, en voed hem met een powerbank. Stel alles thuis in, loop uit elkaar en kijk waar de berichten stoppen.

Lees meer: [als groep berichten sturen zonder repeater](/guides/without-a-repeater/).

## Wat doen de bots, en welke testkanalen zijn er? {#bots}

Een bot is een node van iemand uit de community die vanzelf antwoordt. Stuur een bericht in een testkanaal waar een bot luistert, en aan het antwoord zie je dat je bericht is aangekomen.

Doe je tests in `#test`. Op 28 december 2026 was dat het drukste kanaal op meshcore-analyzer.eu, gemeten over 24 uur, vóór Public. Ook `#bot` hoorde daar bij de drukste kanalen. Je lokale groep weet welke bots er bij jou in de buurt draaien en wat ze antwoorden. Test niet in Public: elk bericht kost zendtijd van iedereen om je heen.

Lees meer: [kanalen vinden](/guides/channels/).

## Wat is de spam, en kan ik die blokkeren? {#spam}

Spam is rommel die iemand met opzet verstuurt om de mesh te verstoppen. Je herkent het aan onleesbare tekst van verzonnen afzenders, met een datum van meer dan een jaar geleden. Of aan berichten uit Public die opnieuw langskomen onder een andere naam. De afzender verandert steeds van naam en sleutel.

Reageer er niet op: elk antwoord kost zendtijd van iedereen om je heen. Kanalen op meshcore-analyzer.eu markeert spam en heeft een knop om die te verbergen.

Spam stoppen gebeurt op de repeaters. Beheer je er een, dan staat in de handleiding voor een weerbare mesh welke instelling tegen welke soort helpt.

Lees meer: [floods met opzet](/guides/resilient/#purpose).

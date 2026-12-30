---
title: Een repeater plaatsen
lead: 'Veelgestelde vragen over het neerzetten van een MeshCore-repeater: de plek, de antenne, kabel en filter, zon en batterij, de mast, bliksem, toestemming en de wet. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over het plaatsen van een MeshCore-repeater: is je plek geschikt, welke antenne, kabel en connector, filters, zonnepaneel en batterij, mast en bliksem, toestemming en de wettelijke grenzen. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '7960fc4f'
  seeded: '2026-12-30'
  fields: {title: '6ce5c0a9', lead: 'dabffe91', description: 'f7753529'}
  sections: ['83a99ea7', 'c1196755', '7d917582', 'b1612dbf', '95903c5f', '07a8e569', 'd4cf9664', 'c3179336', 'b256e51f', '3318ff4d', 'c30b600f', '46c59723', 'e13fce47']
  blocks: ['83a99ea7', 'baed9485', '2d7ca0cd', '869df86f', '456c9f7b', 'd5fa69d4', '1146e66b', 'cc1fa03b', 'bf78bfa0', '7ff26d64', 'd5fa69d4', 'fa33ec43', 'f9c5eeb3', '0ccfb4c1', '030679f3', '08a004e1', 'ec891a5c', 'a4d66c1a', 'b9b484f7', '5020ebfa', '43a5bb24', '5ad10e5c', 'c6c21fb0', '1e3e7859', '135171e2', '72cee0d6', '2494abed', 'b96d0c47', '5faa7f7b', '1b5abffb', '0d9f0ad1', 'a25d312a', '8266dafc', 'ae9eb363', '40945e30', '7f340de1', 'dd7dcf2c', '6c548025', 'e26bcc43', 'cc98813c', '70ae3713', 'd92283c4', '42ac6bee', '1a28b511', 'd3c3749c', '70ae3713', '0e7b74f6', '68ee171c', 'bbb03692', 'df8edc77', '6ad1a84c', '8352036b', '3809eb46', '9e291514']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Is mijn plek geschikt, en heeft een repeater daar zin? {#suitable-spot}

Hoe hoger, hoe beter. Een repeater moet vrij om zich heen kunnen kijken, dus vanaf een dak, een mast of een heuvel bereik je veel meer dan vanaf de vensterbank. Harder zenden maakt dat niet goed. Met Antenna Coverage in de MeshCore-app zie je op een kaart hoe ver je antenne op die plek komt.

Kijk dan of er wel een nodig is. Komt de mesh er al, dan zorgt 1 repeater erbij vooral voor meer verkeer. Twee repeaters naast elkaar zenden allebei elk bericht uit, en er komt niets verder door.

Je kunt het vooraf testen met een companion. Neem hem mee naar die plek en open Discover nearby nodes in de app, dan zie je welke repeaters je hoort. Hoor je er geen, of laat de [dekkingskaart](/map/) er geen zien, dan heeft een repeater daar zin.

Lees meer: [kies een plek](/repeater-guide/#site).

## Werkt een repeater binnen, op zolder of op het balkon? {#repeater-indoors}

Dat werkt, maar je komt minder ver. Muren en het dak houden een deel van het signaal tegen, en metaal nog meer. Denk aan zonnepanelen, een metalen dak of isolatie met folie. Op een balkon kijk je maar één kant op.

Probeer het daarom eerst met een companion op die plek. Hoor je er alleen repeaters die je achter je bureau ook al hoort, dan voegt een repeater er niets toe. Een companion bij het zolderraam is dan genoeg.

Hoor je er repeaters die elkaar niet kunnen horen, dan verbind je die met een repeater op die plek. Kun je hem buiten hangen, boven de dakrand, dan werkt het nog beter.

Lees meer: [kies een plek](/repeater-guide/#site).

## Welke antenne neem ik? {#which-antenna}

Voor een repeater neem je een glasfiber collineaire antenne voor 868 MHz. Die zet je rechtop op een mast, en hij zendt rondom, richting de horizon.

Hoeveel winst je nodig hebt, hangt af van wat er om je heen ligt. Meer winst betekent verder weg, maar ook een plattere bundel. Woon je tussen heuvels of hoge gebouwen, neem dan ongeveer 3 dBi, want dan bereik je ook wat boven en onder je ligt. In een buitenwijk met lage daken past 5 tot 6 dBi, en in vlak, open land 8 tot 10 dBi. Let op de wet: met een board van 22 dBm ga je boven 7 dBi over de grens, dus dan moet je zachter zenden.

Bij een companion hoef je niets te kopen. De antenne die erbij zat is goed genoeg.

Lees meer: [antennetypes voor een repeater](/guides/antenna/#types).

## Hoe lang mag de kabel zijn, en welke connector heb ik nodig? {#cable-and-connector}

Houd hem zo kort mogelijk, want in elke meter kabel verlies je signaal, bij het zenden en bij het ontvangen. Bij 3 dB ben je de helft kwijt, en dat heb je al met 3 meter dunne RG174. Een dikkere kabel scheelt veel. Over 5 meter verlies je met RG58 2.2 dB en met LMR-400 maar 0.6 dB.

Zet het board dus vlak bij de antenne, met een kort kabeltje ertussen. Kan dat niet, neem dan dikke kabel. Kijk voor je bestelt welke connector er op je board zit. SMA en RP-SMA lijken op elkaar, maar ze passen niet. Een glasfiber antenne heeft een N-connector, dus daar heb je 1 verloopstukje van N naar SMA bij nodig.

Lees meer: [kabelverlies](/guides/antenna/#cable).

## Heb ik een SAW- of cavityfilter nodig, en welk? {#filter-needed}

Meestal niet. Je hebt er alleen iets aan als je node slecht hoort doordat er een sterke zender vlakbij staat, bijvoorbeeld een gsm-mast op hetzelfde dak. Een filter laat alleen jouw band door. Er gaat ook wat signaal in verloren, dus op een rustige plek hoor je er minder mee.

Er zijn er 2 die passen. Een SAW-filter is klein en goed voor een node die niet zo hard zendt, en een goede kan 500 mW aan. Een cavityfilter is groter, verliest minder en kan meerdere watt aan. Kijk in de datasheet of het filter jouw zendvermogen aankan, en of de frequentie van je preset erin past.

Lees meer: [filters](/guides/antenna/#filters).

## Hoe meet ik mijn antenne, en welke meter heb ik nodig? {#measure-antenna}

Met een NanoVNA. Dat is een klein meetapparaat dat laat zien op welke frequentie je antenne het best werkt. Neem de NanoVNA-H, die meet tot 1.5 GHz, dus 868 MHz zit daarbij.

Stel hem in op 800 tot 950 MHz en kalibreer hem met de stukjes die erbij zitten. Sluit dan je antenne aan, met hetzelfde verloopstukje dat je straks ook gebruikt. Houd hem rechtop en een eind van je af, want je lichaam verandert de meting. Op het scherm zie je een lijn met een dip, de SWR-curve. Die dip hoort op de frequentie van je preset te zitten, en bij EU/UK (Narrow) is dat 869.618 MHz. Zit hij er ver naast, dan is je antenne voor een andere band gemaakt.

Lees meer: [een antenne controleren met een NanoVNA](/guides/antenna/#nanovna).

## Gaat mijn apparaat kapot als ik de antenne wissel terwijl het aanstaat? {#swap-antenna}

Dat kan, dus zet hem altijd eerst uit. Als een LoRa-radio zendt zonder antenne, kan de chip stukgaan. Een repeater zendt telkens als hij een bericht doorgeeft, en je weet nooit wanneer dat is.

Haal de stroom eraf, wissel de antenne en zet hem dan weer aan. Doe het bij een nieuw board ook zo: eerst de antenne erop, dan pas de stroom.

Lees meer: [de antenne op je companion](/guides/antenna/#companion).

## Hoe groot moeten het paneel en de batterij zijn, en haalt hij de winter? {#solar-and-battery}

Reken met de donkerste maand. Als het dan lukt, lukt het de rest van het jaar ook. Meet eerst met een USB-vermogensmeter hoeveel je repeater op een dag gebruikt. Neem een batterij waar hij 5 tot 7 dagen zonder zon op kan draaien. Het paneel moet op een winterdag weer aanvullen wat hij op een dag gebruikt. Hoeveel zon je dan hebt, zoek je op in PVGIS, een gratis hulpmiddel van de EU.

Stel dat je repeater 1 Wh per dag gebruikt. Dan heb je een batterij van 7 Wh nodig. In Amsterdam haalt 1 W aan paneel op een gemiddelde dag in december 1.08 Wh als het onder 60° staat, en maar 0.37 Wh als het plat ligt. Zet het dus schuin, en neem het iets groter voor dagen met wolken of sneeuw. Dit is een voorbeeld, dus reken met wat je zelf hebt gemeten.

Je maakt het jezelf makkelijker met een nRF52-board en `powersaving on`. Woon je in het hoge noorden, dan red je de winter niet met alleen een zonnepaneel. Zet het paneel op het zuiden en zoek op hoeveel volt je board aankan, want te veel kan het stukmaken. Let ook op vorst. De meeste batterijen kun je niet opladen als het vriest, dus kijk in de datasheet wat de jouwe aankan.

Lees meer: [voeding en zonnepaneel uitrekenen](/repeater-guide/#power).

## Hoe zet ik de mast en de antenne vast, en krijg ik de kabel naar binnen? {#mast-and-cable-entry}

De antenne komt bovenop de mast, rechtop, boven de dakrand en niet vlak bij metaal. Gebruik een beugel voor antennemasten en zet hem vast aan een stevig deel van het gebouw. Houd de mast kort, want aan een lange trekt de wind veel harder.

Het makkelijkst is als er geen kabel naar binnen hoeft. Zet het board dan in een kastje bij de antenne, met een zonnepaneel. Moet er toch een kabel door, gebruik dan een gat dat er al is, zoals een dakdoorvoer. Laat de kabel buiten eerst een lus naar beneden maken, dan druipt het water daar af en loopt het niet naar binnen. Dicht de connectoren buiten goed af.

Lees meer: [montage](/guides/antenna/#mounting).

## Moet ik iets doen aan bliksem en aarding? {#lightning-and-earthing}

Ja, en liefst voordat hij op het dak staat, want een antenne op een dak kan door de bliksem worden geraakt. Hoe je een mast aardt, is per land anders geregeld. Vraag het dus aan een elektricien of een installateur van bliksembeveiliging.

De radio bescherm je met een gasontladingsafleider in de kabel. Die voert een spanningspiek af naar de aarde, dus hij werkt alleen als er een echte aardverbinding aan zit. Heeft je gebouw al bliksembeveiliging, laat de installateur daarvan dan de mast aansluiten.

Hangt je node buiten aan een zonnepaneel, zonder kabel naar binnen, dan kan zo'n piek het gebouw niet in.

Lees meer: [montage](/guides/antenna/#mounting).

## Hoe krijg ik toestemming voor een hoge plek, en is er een voorbeeldbrief? {#permission-for-a-spot}

Vraag het aan de eigenaar van het gebouw en neem iets mee op papier. Daar hebben we de pagina [Een repeater op je gebouw](/guides/host-a-repeater/) voor gemaakt. De eigenaar leest er wat er komt te hangen, wat dat van het gebouw vraagt, hoe sterk het radiosignaal is en wat er mis kan gaan.

Er staat ook een voorbeeldafspraak bij voor de 2 partijen, dus voor jou en de eigenaar. Daarin leg je vast wie erbij mag, wie schade betaalt en hoe de repeater er weer af gaat. Kopieer hem, vul hem in en onderteken 2 exemplaren. Het is een voorbeeld, dus geen juridisch advies.

Lees meer: [de afspraak](/guides/host-a-repeater/#agreement).

## Mag dit zonder vergunning, met dit vermogen en deze antenne? {#licence-needed}

Ja, zolang je binnen de grenzen blijft. De Europese presets zitten tussen 869.40 en 869.65 MHz, en die band is in de EU, het VK, Zwitserland en Noorwegen vrij te gebruiken. Je mag er 500 mW uitzenden (e.r.p.), met een duty cycle van 10%, en op je radio moet een CE-markering zitten. Zo staat het in ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026.

Die grens telt bij de antenne, dus reken het even uit. Neem het zendvermogen, tel de winst van je antenne erbij op, en trek het verlies in de kabel en 2.15 eraf. Kom je uit op 27 dBm of lager, dan zit je goed. Met een board van 22 dBm en een antenne van 5 dBi blijf je eronder. Met een extra versterker op je board kun je eroverheen gaan.

Lees meer: [wettelijke grenzen](/repeater-guide/#legal).

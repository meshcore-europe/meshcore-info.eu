---
title: Een repeater plaatsen
lead: 'Veelgestelde vragen over het neerzetten van een MeshCore-repeater: de plek, de antenne, kabel en filter, zon en batterij, de mast, bliksem, toestemming en de wet. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over het plaatsen van een MeshCore-repeater: is je plek geschikt, welke antenne, kabel en connector, filters, zonnepaneel en batterij, mast en bliksem, toestemming en de wettelijke grenzen. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '64003807'
  seeded: '2026-12-28'
  fields: {title: '6ce5c0a9', lead: 'dabffe91', description: 'f7753529'}
  sections: ['83a99ea7', 'c1196755', '7d917582', 'b1612dbf', '95903c5f', '07a8e569', 'd4cf9664', 'c3179336', '4f689c91', '3318ff4d', 'c30b600f', '46c59723', 'e13fce47']
  blocks: ['83a99ea7', 'baed9485', '2d7ca0cd', '869df86f', '456c9f7b', 'd5fa69d4', '1146e66b', 'cc1fa03b', 'bf78bfa0', '7ff26d64', 'd5fa69d4', 'fa33ec43', 'f9c5eeb3', '0ccfb4c1', '030679f3', '08a004e1', 'ec891a5c', 'a4d66c1a', 'b9b484f7', '5020ebfa', '43a5bb24', '5ad10e5c', 'c6c21fb0', '1e3e7859', '135171e2', '72cee0d6', '2494abed', 'b96d0c47', '5faa7f7b', '1b5abffb', '0d9f0ad1', 'a25d312a', '8266dafc', 'ae9eb363', '40945e30', '3cf2c22d', 'dd7dcf2c', '6c548025', 'e26bcc43', 'cc98813c', '70ae3713', 'd92283c4', '42ac6bee', '1a28b511', 'd3c3749c', '70ae3713', '0e7b74f6', '68ee171c', 'bbb03692', 'df8edc77', '6ad1a84c', '8352036b', '3809eb46', '9e291514']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Is mijn plek geschikt, en heeft een repeater daar zin? {#suitable-spot}

Hoogte is belangrijker dan vermogen. Een repeater heeft vrij zicht nodig, en een dak, een mast of een heuvel dekt veel meer dan een vensterbank. Met Antenna Coverage in de MeshCore-app zie je op een kaart wat een antenne op jouw plek kan bereiken.

Vraag je daarna af of de plek wel een repeater nodig heeft. Komt de mesh er al, dan zorgt 1 repeater erbij voor meer verkeer en niet voor meer dekking. Een tweede repeater naast de eerste laat geen bericht extra door, want ze zenden allebei elk bericht opnieuw uit.

Test het met een companion op die plek. Discover nearby nodes in de app laat zien welke repeaters je horen. Een repeater heeft zin op een plek waar een [dekkingskaart](/map/) er geen laat zien, of alleen repeaters die je companion niet kan bereiken.

Lees meer: [kies een plek](/repeater-guide/#site).

## Werkt een repeater binnen, op zolder of op het balkon? {#repeater-indoors}

Het werkt, maar met minder bereik. Muren en het dak halen signaal weg, en metaal houdt het tegen: folie in de isolatie, zonnepanelen, een metalen dak. Vanaf een balkon kijk je maar één kant op.

Test het voordat je hem ophangt. Zet een companion op de plek en kijk welke repeaters hem horen. Zijn dat alleen de repeaters die je vanaf je bureau ook al bereikt? Dan zorgt een repeater daar voor meer verkeer en niet voor meer dekking, en heb je genoeg aan een companion bij het zolderraam.

Bereik je vanaf die plek repeaters die elkaar niet horen, dan helpt een repeater wel. Buiten en boven de dakrand helpt hij nog meer.

Lees meer: [kies een plek](/repeater-guide/#site).

## Welke antenne neem ik? {#which-antenna}

Voor een repeater die een stad bedient, neem je een glasfiber collineaire antenne voor 868 MHz. Die staat rechtop op een mast en heeft rondom winst in de richting van de horizon.

Hoeveel winst je kiest, hangt af van je omgeving. Ongeveer 3 dBi past bij heuvels, dalen en een dichtbebouwde stad, want met de hoge bundel bereik je ook nodes boven en onder je. 5 tot 6 dBi past bij buitenwijken en lage daken, en 8 tot 10 dBi bij vlak, open land. Boven 7 dBi komt een board van 22 dBm over de wettelijke grens, dus dan moet je het zendvermogen verlagen.

Op een companion is de antenne die bij het board zat goed genoeg.

Lees meer: [antennetypes voor een repeater](/guides/antenna/#types).

## Hoe lang mag de kabel zijn, en welke connector heb ik nodig? {#cable-and-connector}

Zo kort mogelijk. Een kabel kost signaal in beide richtingen, en 3 dB is al de helft van je vermogen. Met 3 meter dunne RG174 ben je dat kwijt. Over 5 meter verliest LMR-400 0.6 dB en RG58 2.2 dB.

Monteer het board dus vlak bij de antenne, met een korte pigtail, of leg er dikke kabel naartoe. Bestel de antenne met de connector die op je board zit. SMA en RP-SMA lijken op elkaar, maar passen niet op elkaar. Een glasfiber antenne heeft een N-connector, dus voor een repeater heb je 1 adapter of pigtail van N naar SMA nodig.

Lees meer: [kabelverlies](/guides/antenna/#cable).

## Heb ik een SAW- of cavityfilter nodig, en welk? {#filter-needed}

Alleen als je node naast een sterke zender staat en daardoor minder hoort dan zou moeten, bijvoorbeeld bij een gsm-mast op hetzelfde dak. Een filter tussen de radio en de antenne laat jouw band door en houdt de rest tegen. Het kost ook signaal, dus op een rustige plek ben je beter af zonder.

Een SAW-filter is klein en past bij een node met weinig vermogen. Een goed filter kan 500 mW aan. Een cavityfilter verliest minder en kan meerdere watt aan. Kijk in de datasheet naar 2 dingen: het ingangsvermogen moet hoger zijn dan je zendvermogen, en de frequentie van je preset moet in de doorlaatband vallen.

Lees meer: [filters](/guides/antenna/#filters).

## Hoe meet ik mijn antenne, en welke meter heb ik nodig? {#measure-antenna}

Dat doe je met een NanoVNA, een analyzer op zakformaat die laat zien op welke frequentie een antenne is afgestemd. De NanoVNA-H meet tot 1.5 GHz, en daar valt 868 MHz binnen.

Kalibreer hem voor 800 tot 950 MHz met de stukjes uit de set. Sluit de antenne aan met de adapter die er straks ook tussen zit, en houd hem rechtop en van je lichaam af. Lees dan de SWR-curve af. De dip hoort op de frequentie van je preset te liggen, en dat is 869.618 MHz voor EU/UK (Narrow). Ligt de dip daar ver vandaan, dan is de antenne voor een andere band gemaakt.

Lees meer: [een antenne controleren met een NanoVNA](/guides/antenna/#nanovna).

## Gaat mijn apparaat kapot als ik de antenne wissel terwijl het aanstaat? {#swap-antenna}

Dat kan gebeuren. Een LoRa-radio die zendt zonder antenne, kan zijn eigen chip beschadigen. Een repeater zendt elke keer dat hij een bericht doorgeeft, dus een veilig moment is er niet.

Zet de node uit, wissel de antenne en zet hem dan weer aan. Bij een nieuw board geldt hetzelfde: sluit eerst de antenne aan en dan pas de voeding.

Lees meer: [de antenne op je companion](/guides/antenna/#companion).

## Hoe groot moeten het paneel en de batterij zijn, en haalt hij de winter? {#solar-and-battery}

Reken allebei uit voor de donkerste maand. Meet eerst met een USB-vermogensmeter wat je repeater op een dag verbruikt. Voor de batterij reken je met 5 tot 7 dagen zonder zon. Zoek daarna in PVGIS, het gratis hulpmiddel van de EU, op hoeveel zon je in de winter hebt. Kies het paneel zo dat het in die maand per dag aanvult wat de repeater op een dag verbruikt.

Een voorbeeld met aangenomen getallen. Verbruikt je repeater 1 Wh per dag, dan heb je een batterij van 7 Wh nodig. In Amsterdam levert 1 W aan paneel op een gemiddelde decemberdag 1.08 Wh als het onder 60° staat, en 0.37 Wh als het plat ligt. Neem een paneel met wat extra, voor dagen met wolken en sneeuw.

Neem een nRF52-board en zet `powersaving on` aan. In het hoge noorden komt een repeater op alleen zon de winter niet door.

Lees meer: [voeding en zonnepaneel uitrekenen](/repeater-guide/#power).

## Hoe zet ik de mast en de antenne vast, en krijg ik de kabel naar binnen? {#mast-and-cable-entry}

Zet de antenne bovenop de mast, rechtop, boven de dakrand en uit de buurt van metaal. Gebruik een beugel die voor antennemasten is gemaakt, en zet hem vast aan een deel van het gebouw dat hem kan dragen. Een korte mast trekt bij wind minder hard aan zijn beugel dan een lange.

De makkelijkste kabeldoorvoer is er geen: zet het board in een kastje bij de antenne, op zonne-energie. Moet er toch een kabel naar binnen, gebruik dan een opening die er al is, zoals een dakdoorvoer. Laat de kabel onder de doorvoer in een lus hangen, zodat het water er buiten afdruipt. Dicht elke connector die buiten zit goed af.

Lees meer: [montage](/guides/antenna/#mounting).

## Moet ik iets doen aan bliksem en aarding? {#lightning-and-earthing}

Ja. Een antenne op een dak is een doelwit voor bliksem, dus denk hierover na voordat je er een monteert. De regels voor het aarden van een mast zijn per land anders. Een elektricien of een installateur van bliksembeveiliging weet welke regels voor jou gelden.

Een gasontladingsafleider in de kabel voert een overspanning af naar de aarde. Daarmee bescherm je de radio, maar hij heeft er wel een echte aardverbinding voor nodig. Heeft je gebouw bliksembeveiliging, laat de installateur daarvan dan de mast aansluiten.

Bij een node op zonne-energie, zonder kabel het gebouw in, heeft een overspanning geen weg naar binnen.

Lees meer: [montage](/guides/antenna/#mounting).

## Hoe krijg ik toestemming voor een hoge plek, en is er een voorbeeldbrief? {#permission-for-a-spot}

Vraag het aan de eigenaar van het gebouw, en neem iets mee om te laten lezen. De pagina [Een repeater op je gebouw](/guides/host-a-repeater/) is voor de eigenaar geschreven. Daar staat in wat er komt te hangen, wat het van het gebouw vraagt, hoe sterk het radiosignaal is en wat er mis kan gaan.

Op dezelfde pagina staat een voorbeeldafspraak tussen de 2 partijen, jij en de eigenaar. Daarin regel je wie erbij mag, wie schade betaalt en hoe de repeater er weer af gaat. Kopieer hem, vul hem in en onderteken 2 exemplaren. Het is een voorbeeld en geen juridisch advies.

Lees meer: [de afspraak](/guides/host-a-repeater/#agreement).

## Mag dit zonder vergunning, met dit vermogen en deze antenne? {#licence-needed}

Ja, binnen bepaalde grenzen. De Europese presets zitten in de band van 869.40 tot 869.65 MHz. In de EU, het VK, Zwitserland en Noorwegen mag je die band zonder vergunning gebruiken. De grenzen zijn 500 mW uitgestraald vermogen (e.r.p.) en een duty cycle van 10%, en de radio moet een CE-markering hebben. Dat staat in ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026.

Bij de vermogensgrens gaat het om wat er uit de antenne komt. Het zendvermogen plus de antennewinst, min het kabelverlies en min 2.15, moet op of onder 27 dBm blijven. Een board van 22 dBm met een antenne van 5 dBi blijft daarbinnen. Een board met een extra versterker kan eroverheen gaan.

Lees meer: [wettelijke grenzen](/repeater-guide/#legal).

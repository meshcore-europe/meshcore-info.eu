---
title: Een repeater plaatsen
lead: 'Veelgestelde vragen over het neerzetten van een MeshCore-repeater: de plek, de antenne, kabel en filter, zon en batterij, de mast, bliksem, toestemming en de wet. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over het plaatsen van een MeshCore-repeater: is je plek geschikt, welke antenne, kabel en connector, filters, zonnepaneel en batterij, mast en bliksem, toestemming en de wettelijke grenzen. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '914b678b'
  seeded: '2026-12-28'
  fields: {title: '6ce5c0a9', lead: 'dabffe91', description: 'f7753529'}
  sections: ['83a99ea7', '03384762', '7d917582', 'b1612dbf', '95903c5f', '07a8e569', 'd4cf9664', 'c3179336', '4f689c91', '3318ff4d', 'c30b600f', 'f4510985', 'e13fce47']
  blocks: ['83a99ea7', 'baed9485', '2d7ca0cd', '869df86f', '2463002c', 'd5fa69d4', '1146e66b', 'cc1fa03b', 'bf78bfa0', '7ff26d64', 'd5fa69d4', 'fa33ec43', 'f9c5eeb3', '0ccfb4c1', '030679f3', '08a004e1', 'ec891a5c', 'a4d66c1a', 'b9b484f7', '5020ebfa', '43a5bb24', '5ad10e5c', 'c6c21fb0', '1e3e7859', '135171e2', '72cee0d6', '2494abed', 'b96d0c47', '5faa7f7b', '1b5abffb', '0d9f0ad1', 'a25d312a', '8266dafc', 'ae9eb363', '40945e30', '3cf2c22d', 'dd7dcf2c', '6c548025', 'e26bcc43', 'cc98813c', '70ae3713', 'd92283c4', '42ac6bee', '1a28b511', 'd3c3749c', '70ae3713', '0e7b74f6', 'c60c0dab', 'bbb03692', 'df8edc77', '6ad1a84c', '8352036b', '3809eb46', '9e291514']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Is mijn plek geschikt, en heeft een repeater daar zin? {#suitable-spot}

Hoogte wint het van vermogen. Een repeater heeft vrij zicht nodig: een dak, een mast of een heuvel dekt veel meer dan een vensterbank. Antenna Coverage in de MeshCore-app toont op een kaart wat een antenne op jouw plek kan bereiken.

Vraag je daarna af of de plek er een nodig heeft. Waar de mesh je al bereikt, voegt 1 repeater erbij verkeer toe en geen dekking. Een tweede repeater naast de eerste laat geen extra bericht door, want beide zenden elk bericht opnieuw.

Test het met een companion op de plek. Discover nearby nodes in de app toont welke repeaters je horen. Een repeater heeft zin waar een kaart er geen toont, of alleen repeaters die je companion niet bereikt.

Lees meer: [kies een plek](/repeater-guide/#site).

## Werkt een repeater binnen, op zolder of op het balkon? {#repeater-indoors}

Het werkt, met minder bereik. Muren en het dak nemen signaal weg, en metaal houdt het tegen: folie in de isolatie, zonnepanelen, een metalen dak. Een balkon kijkt maar één kant op.

Test voordat je hem plaatst. Zet een companion op de plek en kijk welke repeaters hem horen. Bereikt hij alleen de repeaters die je vanaf je bureau ook al bereikt? Dan voegt een repeater daar verkeer toe en geen dekking, en heb je genoeg aan een companion bij het zolderraam.

Bereikt de plek repeaters die elkaar niet horen? Dan helpt het. Buiten en boven de dakrand helpt het meer.

Lees meer: [kies een plek](/repeater-guide/#site).

## Welke antenne neem ik? {#which-antenna}

Neem voor een repeater die een stad bedient een glasfiber collineaire antenne voor 868 MHz. Die staat rechtop op een mast en heeft winst rondom de horizon.

Kies de winst naar je omgeving. Ongeveer 3 dBi past bij heuvels, dalen en een dichtbebouwde stad, want de hoge bundel bereikt nodes boven en onder je. 5 tot 6 dBi past bij buitenwijken en lage daken. 8 tot 10 dBi past bij vlak, open land. Boven 7 dBi gaat een board van 22 dBm over de wettelijke grens, dus verlaag dan het zendvermogen.

Op een companion volstaat de antenne die bij het board zat.

Lees meer: [antennetypes voor een repeater](/guides/antenna/#types).

## Hoe lang mag de kabel zijn, en welke connector heb ik nodig? {#cable-and-connector}

Zo kort als je hem kunt maken. Kabel kost signaal in beide richtingen, en 3 dB is de helft van je vermogen. 3 meter dunne RG174 verliest dat al. Over 5 meter verliest LMR-400 0.6 dB en RG58 2.2 dB.

Monteer het board dus bij de antenne met een korte pigtail, of leg er dikke kabel naartoe. Bestel de antenne met de connector die je board heeft. SMA en RP-SMA lijken op elkaar en passen niet op elkaar. Een glasfiber antenne heeft een N-connector, dus een repeater heeft 1 adapter of pigtail van N naar SMA nodig.

Lees meer: [kabelverlies](/guides/antenna/#cable).

## Heb ik een SAW- of cavityfilter nodig, en welk? {#filter-needed}

Alleen als je node minder hoort dan hij zou moeten naast een sterke zender, zoals een gsm-mast op hetzelfde dak. Een filter tussen radio en antenne laat jouw band door en houdt de rest tegen. Het kost ook signaal, dus een node op een rustige plek is beter af zonder.

Een SAW-filter is klein en past bij een node met weinig vermogen: een goed filter kan 500 mW aan. Een cavityfilter verliest minder en kan meerdere watt aan. Controleer 2 dingen in de datasheet: het ingangsvermogen moet hoger zijn dan je zendvermogen, en de doorlaatband moet de frequentie van je preset bevatten.

Lees meer: [filters](/guides/antenna/#filters).

## Hoe meet ik mijn antenne, en welke meter heb ik nodig? {#measure-antenna}

Dat kan met een NanoVNA: een analyzer in zakformaat die laat zien op welke frequentie een antenne is afgestemd. De NanoVNA-H meet tot 1.5 GHz, en daar valt 868 MHz binnen.

Kalibreer hem voor 800 tot 950 MHz met de stukjes uit de set. Sluit de antenne aan via de adapter die hij straks gebruikt, en houd hem rechtop en van je lichaam af. Lees daarna de SWR-curve. De dip moet op de frequentie van je preset liggen, 869.618 MHz voor EU/UK (Narrow). Een dip ver daarvandaan betekent dat de antenne voor een andere band is gemaakt.

Lees meer: [een antenne controleren met een NanoVNA](/guides/antenna/#nanovna).

## Gaat mijn apparaat kapot als ik de antenne wissel terwijl het aanstaat? {#swap-antenna}

Dat kan. Een LoRa-radio die zonder antenne zendt, kan zijn eigen chip beschadigen. Een repeater zendt elke keer dat hij een bericht doorgeeft, dus een veilig moment kun je niet kiezen.

Zet de node uit, wissel de antenne en zet hem weer aan. Hetzelfde geldt voor een nieuw board: sluit de antenne aan voordat je de voeding aansluit.

Lees meer: [de antenne op je companion](/guides/antenna/#companion).

## Hoe groot moeten het paneel en de batterij zijn, en haalt hij de winter? {#solar-and-battery}

Reken beide uit voor de donkerste maand. Meet eerst wat je repeater op een dag verbruikt, met een USB-vermogensmeter. Reken voor de batterij met 5 tot 7 dagen zonder zon. Zoek daarna je winterzon op in PVGIS, het gratis hulpmiddel van de EU, en kies het paneel zo dat het in die maand het verbruik van een dag aanvult.

Een voorbeeld met aangenomen getallen: bij 1 Wh per dag heb je een batterij van 7 Wh nodig. In Amsterdam levert 1 W paneel 1.08 Wh op een gemiddelde decemberdag als het onder 60° staat, en 0.37 Wh als het plat ligt. Neem een paneel met ruimte over voor wolken en sneeuw.

Neem een nRF52-board en zet `powersaving on` aan. In het hoge noorden draagt de zon een repeater niet de winter door.

Lees meer: [voeding en zonnepaneel uitrekenen](/repeater-guide/#power).

## Hoe zet ik de mast en de antenne vast, en krijg ik de kabel naar binnen? {#mast-and-cable-entry}

Zet de antenne boven op de mast, rechtop, boven de dakrand en weg van metaal. Gebruik een beugel die voor antennemasten is gemaakt, aan een deel van het gebouw dat hem kan dragen. Een korte mast trekt in de wind minder aan zijn beugel dan een lange.

De eenvoudigste kabeldoorvoer is geen doorvoer: zet het board in een kastje bij de antenne, op zonne-energie. Gaat er toch een kabel naar binnen? Gebruik een opening die er al is, zoals een dakdoorvoer. Laat de kabel in een lus onder de doorvoer hangen, zodat water er buiten af druipt. Dicht elke connector buiten af.

Lees meer: [montage](/guides/antenna/#mounting).

## Moet ik iets doen aan bliksem en aarding? {#lightning-and-earthing}

Een antenne op een dak is een doelwit, dus ja: denk erover na voordat je er een monteert. De regels voor het aarden van een mast verschillen per land. Een elektricien of een installateur van bliksembeveiliging kent de regels die voor jou gelden.

Een gasontladingsafleider in de kabel leidt een overspanning naar aarde. Hij beschermt de radio, en daarvoor heeft hij een echte aardverbinding nodig. Heeft je gebouw bliksembeveiliging? Laat de installateur daarvan de mast aansluiten.

Een node op zonne-energie, zonder kabel het gebouw in, geeft een overspanning geen weg naar binnen.

Lees meer: [montage](/guides/antenna/#mounting).

## Hoe krijg ik toestemming voor een hoge plek, en is er een voorbeeldbrief? {#permission-for-a-spot}

Vraag het de eigenaar van het gebouw, en neem iets mee om te lezen. De pagina Een repeater op je gebouw is voor de eigenaar geschreven. Er staat in wat er komt te hangen, wat het van het gebouw vraagt, hoe sterk het radiosignaal is en wat er mis kan gaan.

Op dezelfde pagina staat een voorbeeldafspraak tussen jou en de eigenaar, de 2 partijen. Die regelt wie er langs mag komen, wie schade betaalt en hoe de repeater er weer af gaat. Kopieer hem, vul hem in en onderteken 2 exemplaren. Het is een voorbeeld en geen juridisch advies.

Lees meer: [de afspraak](/guides/host-a-repeater/#agreement).

## Mag dit zonder vergunning, met dit vermogen en deze antenne? {#licence-needed}

Ja, binnen grenzen. De Europese presets liggen in de band 869.40 tot 869.65 MHz. In de EU, het VK, Zwitserland en Noorwegen is die band vrij te gebruiken zonder vergunning. De grenzen zijn 500 mW uitgestraald vermogen (e.r.p.) en een duty cycle van 10%, en de radio moet een CE-markering hebben. Dat volgt uit ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026.

De vermogensgrens telt wat de antenne verlaat. Zendvermogen plus antennewinst, min kabelverlies, min 2.15, moet op of onder 27 dBm blijven. Een board van 22 dBm met een antenne van 5 dBi blijft erbinnen. Een board met een extra versterker kan eroverheen gaan.

Lees meer: [wettelijke grenzen](/repeater-guide/#legal).

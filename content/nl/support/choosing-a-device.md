---
title: Een apparaat kiezen
lead: 'Veelgestelde vragen over het board dat je koopt: welk board, wat het nodig heeft, hoe ver het komt en wat erop kan draaien. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Antwoorden op veelgestelde MeshCore-vragen over apparaten: welk board voor een companion of een repeater, behuizingen, bereik, ondersteunde boards, de T-Deck, 433 MHz en Meshtastic. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f885951e'
  seeded: '2026-12-29'
  fields: {title: '10a8f8d6', lead: '2383aee6', description: 'd65b98b7'}
  sections: ['83a99ea7', 'a3a430d0', '006cfef6', 'd7a26285', '0466ba89', '2ecede45', '95eb307a', '923fae94', '89733cfb', '03f3b0f5']
  blocks: ['83a99ea7', 'df713b21', '1920e86f', '6248b441', 'cef77653', '345f4b62', 'de512ac7', 'aa2d2290', '12386d2a', '345f4b62', '70b92692', 'ae8c9c3f', '648c7f27', '782084f6', '0064ccfa', '03cdb1d0', '846c5ab3', '1aacf1d8', 'b5ecf1e0', '218d97f6', 'df2eae84', '08086b47', 'f2d5e44b', '6f6804de', 'e8e3d5c3', '15dc767f', 'f2d5e44b', '7682d1b7', 'e438d2f2', '5e07bcd9', '2bddafaa', '1e2b00a9', '2c7aded5', '478b9cd4', '4400de51', '2ba50a07', 'e2e5dcb4', '07bfbf8d', '1eec81ae', 'd6a90170']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Welk apparaat koop ik als companion of als repeater? {#which-device}

Neem als eerste node een companion met een ingebouwde batterij, in de versie voor 868 MHz. Een companion is de node die je bij je hebt en waarmee je berichten stuurt, via de app op je telefoon of laptop. De antenne die erbij zit is goed genoeg.

Voor een repeater, een node die berichten doorgeeft, neem je een zuinig board met de processor nRF52840. Een repeater staat dag en nacht aan en draait meestal op zonne-energie. ESP32-boards gebruiken meer stroom, en dan wordt draaien op zonne-energie lastig.

Op de apparatenpagina vind je per rol de boards waar een officiële MeshCore-build voor is.

Lees meer: [apparaten](/devices/).

## Waar koop ik het? {#where-to-buy}

Op meshcore-info.eu staan geen links naar winkels. Het is een niet-commerciële gids van vrijwilligers, zonder advertenties en zonder affiliate-links. Geen enkele winkel betaalt dus om erop te staan.

Elke kaart op de apparatenpagina linkt naar de specificaties van de maker zelf. Zoek op de exacte naam die op de kaart staat en let erop dat je de versie voor 868 MHz krijgt. Je lokale groep weet bij welke winkels de leden hebben besteld.

Lees meer: [apparaten](/devices/).

## Welke behuizing gebruik ik, en hoe houd ik die droog? {#enclosure}

Een repeater die buiten hangt, heeft een weerbestendig kastje nodig, IP65 of beter, met een kabelwartel voor de antennekabel. Zorg voor een ontluchting of een afvoergaatje tegen condens. Kies een lichte kleur of een zonnekap, want batterijen kunnen slecht tegen hitte.

Wil je een behuizing printen, vraag je lokale groep dan om een printbestand dat bij je board past. De Tsjechische community houdt een lijst bij van complete repeaters met hun onderdelen, en de repeatergids linkt daarnaar.

Lees meer: [hardware voor een repeater](/repeater-guide/#hardware).

## Hoe ver komt het? {#how-far}

Eén LoRa-radio komt in een stad een paar kilometer ver, en vanaf een heuvel of een dak veel verder. Het hangt af van de hoogte, de gebouwen eromheen en je antenne. Met een kleine radio binnenshuis kan het zijn dat je niemand bereikt, terwijl een repeater op een dak kilometers haalt.

Wat er in de praktijk gebeurt, zie je aan de observers van de MeshCore Analyzer, en bij [Nodes en verbindingen](https://meshcore-analyzer.eu/#links) op meshcore-analyzer.eu staat het op een kaart. Op 25 december 2026 was meer dan de helft van de verbindingen tussen 2 nodes korter dan 20 km, en 9 op de 10 waren korter dan 100 km. Via repeaters bereik je je stad en je regio, en soms het buurland.

Lees meer: [hoe ver een bericht komt](/about/#reach).

## Wordt mijn board ondersteund, ook oude hardware van Helium of Meshtastic? {#board-supported}

In de flasher staat elk board uit de nieuwste MeshCore-release, en op de apparatenpagina staan de boards die wij zelf hebben gecontroleerd. MeshCore draait op kleine LoRa-boards met een microcontroller, zoals die van Heltec, LILYGO, RAK, Seeed en Elecrow.

Meshtastic draait op bijna dezelfde boards, dus zoek in de flasher op de naam van jouw board. Flash je MeshCore, dan is Meshtastic van het board af.

Een Helium-hotspot is een ander soort apparaat: een kleine computer met een ontvanger die naar veel kanalen tegelijk luistert. Daar zit geen build voor in de MeshCore-release. Een Helium-tracker of -sensor die gebouwd is op een board uit de lijst van de flasher, flash je net als dat board.

Lees meer: [op welke boards de firmware draait](/firmware/#boards).

## Welke firmware gaat er op een T-Deck of een apparaat zonder telefoon? {#device-without-phone}

In de MeshCore-release zitten 3 builds voor de T-Deck: een companion via Bluetooth, een companion via USB en een repeater. Een companion-build koppel je aan de app, en in de app lees en typ je.

Firmware waarmee een T-Deck op zichzelf werkt, met zijn eigen toetsenbord en scherm, komt van andere projecten. meshcore-info.eu volgt de firmware van meshcore-dev/MeshCore. De flasher, de commando's en de release notes gaan dus over die 3 builds. Sommige boards hebben bij levering al eigen firmware die zonder telefoon werkt. Dat staat dan in de notities op de apparatenpagina.

Lees meer: [op welke boards de firmware draait](/firmware/#boards).

## Wat heb ik nodig om te beginnen, en heb ik een eigen repeater nodig? {#what-do-i-need}

Je hebt 1 board nodig, een USB-datakabel, een computer met Chrome, Edge of Opera om MeshCore op het board te zetten, en de app op je telefoon of laptop. Met [Aan de slag](/get-started/) ga je in 6 stappen van de doos naar je eerste bericht.

Een eigen repeater heb je niet nodig. Op plekken waar de mesh al komt, zorgt een extra repeater voor meer verkeer en niet voor meer dekking. Zet er dus alleen een neer waar nog geen dekking is. Dat is zo als de dekkingskaarten geen repeater bij jou in de buurt laten zien, of als je lokale groep zegt dat het gebied er een kan gebruiken.

Lees meer: [aan de slag](/get-started/).

## Werkt MeshCore op 433 MHz? {#frequency-band}

Ja, als je een board hebt met een radio voor 433 MHz. Een board is voor één band gemaakt, dus een board voor 868 MHz kun je niet op 433 MHz zetten. De app heeft presets voor beide banden.

Elk gebied op meshcore-info.eu heeft een preset in de 868 MHz-band. Portugal heeft er daarnaast een op 433.375 MHz. Vraag voordat je een board voor 433 MHz koopt eerst aan je lokale groep of iemand bij jou in de buurt die band gebruikt. Staat er geen repeater op die band, dan bereik je alleen radio's binnen direct bereik.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat is het verschil met Meshtastic, en kan ik overstappen of beide draaien? {#meshtastic}

Meshtastic is een ander systeem dat op bijna dezelfde boards draait. De 2 kunnen niet met elkaar praten. Bij MeshCore geven alleen repeaters berichten door, en een companion doet dat niet.

Overstappen doe je door te flashen. MeshCore komt dan in de plaats van Meshtastic, en als je Meshtastic opnieuw flasht, heb je dat weer terug. Je instellingen en berichten gaan niet mee van het ene naar het andere.

Op één board draait maar één van de 2 tegelijk, dus voor allebei heb je 2 boards nodig. Gebruiken ze op een plek dezelfde frequentie, dan delen ze daar de zendtijd.

Lees meer: [wat MeshCore niet is](/about/#not).

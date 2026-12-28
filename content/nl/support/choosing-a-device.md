---
title: Een apparaat kiezen
lead: 'Veelgestelde vragen over het board dat je koopt: welk board, wat het nodig heeft, hoe ver het komt en wat erop kan draaien. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Antwoorden op veelgestelde MeshCore-vragen over apparaten: welk board voor een companion of een repeater, behuizingen, bereik, ondersteunde boards, de T-Deck, 433 MHz en Meshtastic. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5351d421'
  seeded: '2026-12-28'
  fields: {title: '10a8f8d6', lead: '2383aee6', description: 'd65b98b7'}
  sections: ['83a99ea7', 'a3a430d0', '1c20e2b7', 'd7a26285', 'd88c3cc8', '2ecede45', '32d2ad60', '7d727eb4', '13d6558e', '03f3b0f5']
  blocks: ['83a99ea7', 'df713b21', '1920e86f', '6248b441', 'cef77653', '345f4b62', 'de512ac7', '4cc8bf89', '12386d2a', '345f4b62', '70b92692', 'ae8c9c3f', '648c7f27', '782084f6', '0064ccfa', '03cdb1d0', '868ad1f0', '1aacf1d8', 'b5ecf1e0', '218d97f6', 'df2eae84', '08086b47', 'f2d5e44b', '6f6804de', 'e8e3d5c3', 'fcb2b726', 'f2d5e44b', '7682d1b7', '998d4043', '5e07bcd9', '2bddafaa', '1e2b00a9', '2c7aded5', 'b36c7bcd', '4400de51', '2ba50a07', 'e2e5dcb4', '07bfbf8d', '1eec81ae', 'd6a90170']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Welk apparaat koop ik als companion of als repeater? {#which-device}

Kies voor je eerste node een companion met een ingebouwde batterij, in de versie voor 868 MHz. Een companion is de node die je bij je draagt en waarmee je berichten stuurt, met de app op je telefoon of laptop. De antenne uit de doos volstaat.

Kies voor een repeater, een node die berichten doorgeeft, een zuinig board met de processor nRF52840. Een repeater draait dag en nacht, meestal op zonne-energie. ESP32-boards verbruiken meer stroom, en dat maakt draaien op zonne-energie lastig.

Op de apparatenpagina staan de boards met een officiële MeshCore-build, per rol.

Lees meer: [apparaten](/devices/).

## Waar koop ik het? {#where-to-buy}

Deze site linkt naar geen enkele winkel. Het is een niet-commerciële gids van vrijwilligers, zonder advertenties of affiliate-links, dus geen winkel betaalt om hier te staan.

Elke kaart op de apparatenpagina linkt naar de specificaties van de maker zelf. Zoek op de exacte naam op die kaart, en controleer dat je de versie voor 868 MHz krijgt. Je lokale groep weet bij welke winkels de leden hebben besteld.

Lees meer: [apparaten](/devices/).

## Welke behuizing gebruik ik, en hoe houd ik die droog? {#enclosure}

Een repeater buiten heeft een weerbestendig kastje nodig, IP65 of beter, met een kabelwartel voor de antennekabel. Geef het een ontluchting of een afvoergaatje tegen condens, en een lichte kleur of een zonnekap: batterijen lijden onder hitte.

Vraag voor een geprinte behuizing je lokale groep om een printbestand dat bij je board past. De Tsjechische community heeft een lijst met complete repeaters en hun onderdelen, en de repeatergids linkt ernaar.

Lees meer: [hardware voor een repeater](/repeater-guide/#hardware).

## Hoe ver komt het? {#how-far}

Eén LoRa-radio haalt een paar kilometer in een stad, en veel verder vanaf een heuvel of een dak. Hoogte, gebouwen en je antenne bepalen het. Een kleine radio binnenshuis kan niemand bereiken, terwijl een repeater op een dak kilometers haalt.

De observers van de MeshCore Analyzer laten zien wat er in de praktijk gebeurt. Op 25 december 2026 was meer dan de helft van de verbindingen tussen 2 nodes korter dan 20 km, en 9 op de 10 waren korter dan 100 km. Via repeaters bereik je je stad en je regio, en soms het buurland.

Lees meer: [hoe ver een bericht komt](/about/#reach).

## Wordt mijn board ondersteund, ook oude hardware van Helium of Meshtastic? {#board-supported}

De flasher toont elk board uit de nieuwste MeshCore-release, en op de apparatenpagina staan de boards die wij hebben gecontroleerd. MeshCore draait op kleine LoRa-boards met een microcontroller, zoals die van Heltec, LILYGO, RAK, Seeed en Elecrow.

Meshtastic draait op bijna dezelfde boards, dus zoek de naam van het jouwe op in de flasher. Als je MeshCore flasht, vervangt dat Meshtastic.

Een Helium-hotspot is een ander soort apparaat: een kleine computer met een ontvanger voor veel kanalen tegelijk. De MeshCore-release heeft er geen build voor. Een Helium-tracker of -sensor die op een board uit de lijst van de flasher is gebouwd, flash je zoals dat board.

Lees meer: [op welke boards de firmware draait](/firmware/#boards).

## Welke firmware gaat er op een T-Deck of een apparaat zonder telefoon? {#device-without-phone}

De MeshCore-release heeft 3 builds voor de T-Deck: een companion via Bluetooth, een companion via USB en een repeater. Een companion-build koppel je met de app, en in de app lees en typ je.

Firmware waarmee een T-Deck zelfstandig werkt, met zijn toetsenbord en scherm, komt van andere projecten. Deze site volgt de firmware van meshcore-dev/MeshCore, dus de flasher, de commando's en de release notes zijn voor die 3 builds. Sommige boards worden geleverd met eigen firmware die zonder telefoon werkt. Dat staat dan in de notities op de apparatenpagina.

Lees meer: [op welke boards de firmware draait](/firmware/#boards).

## Wat heb ik nodig om te beginnen, en heb ik een eigen repeater nodig? {#what-do-i-need}

Je hebt 1 board nodig, een USB-datakabel, een computer met Chrome, Edge of Opera om MeshCore op het board te zetten, en de app op je telefoon of laptop. Aan de slag brengt je in 6 stappen van de doos naar je eerste bericht.

Een eigen repeater heb je niet nodig. Waar de mesh je al bereikt, voegt nog een repeater verkeer toe en geen dekking. Zet er alleen een neer waar dekking ontbreekt: de dekkingskaarten tonen geen repeater bij jou in de buurt, of je lokale groep zegt dat het gebied er een nodig heeft.

Lees meer: [aan de slag](/get-started/).

## Werkt MeshCore op 433 MHz? {#frequency-band}

Ja, op een board met een radio voor 433 MHz. Een board is voor één band gebouwd, dus een board voor 868 MHz kan niet naar 433 MHz. De app heeft presets voor beide banden.

Elk gebied op deze site heeft een preset in de 868 MHz-band. Portugal heeft er een op 433.375 MHz naast. Vraag voordat je een board voor 433 MHz koopt aan je lokale groep of iemand bij jou in de buurt die band gebruikt: zonder repeater erop bereik je alleen radio's binnen direct bereik.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat is het verschil met Meshtastic, en kan ik overstappen of beide draaien? {#meshtastic}

Meshtastic is een ander systeem dat op bijna dezelfde boards draait. De 2 kunnen niet met elkaar praten. In MeshCore geven alleen repeaters berichten door, een companion doet dat niet.

Je wisselt door te flashen: MeshCore vervangt Meshtastic op het board, en met opnieuw Meshtastic flashen haal je het terug. Je instellingen en berichten van het ene gaan niet mee naar het andere.

Op één board draait één van de 2 tegelijk. Voor beide heb je 2 boards nodig. Waar beide dezelfde frequentie gebruiken, delen ze de zendtijd daarvan.

Lees meer: [wat MeshCore niet is](/about/#not).

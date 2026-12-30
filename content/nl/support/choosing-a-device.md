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

Begin met een companion, want dat is de node waarmee je zelf berichten stuurt. Neem er een met een ingebouwde batterij, dan kun je hem in je zak meenemen. Let erop dat je de versie voor 868 MHz koopt. Een andere antenne heb je niet nodig: die erbij zit is goed genoeg.

Een repeater staat dag en nacht aan om berichten door te geven, en vaak hangt hij aan een zonnepaneel. Daarom telt daar vooral hoe weinig stroom het board gebruikt. Neem er een met de processor nRF52840. Een ESP32-board gebruikt meer, en dan wordt het lastig met zonne-energie.

Op de apparatenpagina staat per rol voor welke boards er een officiële MeshCore-versie is.

Lees meer: [apparaten](/devices/).

## Waar koop ik het? {#where-to-buy}

Winkels zul je op meshcore-info.eu niet vinden. Vrijwilligers maken de site zonder er iets aan te verdienen, dus er staan geen advertenties en geen affiliate-links op. Geen winkel betaalt om genoemd te worden.

Zoek je board op de apparatenpagina, neem de naam precies over en zoek daarop bij een winkel. Let op dat je de versie voor 868 MHz bestelt. Twijfel je, dan staan bij elk apparaat de specificaties van de maker. Vraag ook in je lokale groep waar de anderen hun board hebben gekocht.

Lees meer: [apparaten](/devices/).

## Welke behuizing gebruik ik, en hoe houd ik die droog? {#enclosure}

Hangt je repeater buiten, dan moet het kastje tegen regen kunnen. Neem er een met IP65 of beter, en gebruik een kabelwartel waar de antennekabel naar binnen gaat. Vocht komt er ook van binnenuit, want de lucht in het kastje condenseert. Een ontluchting of een gaatje onderin helpt daartegen. Batterijen kunnen slecht tegen warmte, dus kies een lichte kleur of zet er een zonnekap op.

Wil je zelf iets printen, vraag dan in je lokale groep of iemand een printbestand heeft voor jouw board. Wil je liever iets nabouwen dat al werkt? De Tsjechische community houdt een lijst bij van complete repeaters met alle onderdelen. De link staat in de repeatergids.

Lees meer: [hardware voor een repeater](/repeater-guide/#hardware).

## Hoe ver komt het? {#how-far}

In de stad kom je met één LoRa-radio een paar kilometer ver, en vanaf een dak of een heuvel een stuk verder. Dat verschil zit vooral in de hoogte, de gebouwen om je heen en je antenne. Ligt je radio binnen, dan bereik je misschien niemand, terwijl een repeater op een dak kilometers haalt.

Bij [Nodes en verbindingen](https://meshcore-analyzer.eu/#links) op meshcore-analyzer.eu zie je op een kaart welke afstanden echt worden gehaald. Op 25 december 2026 was meer dan de helft van de verbindingen tussen 2 nodes korter dan 20 km. Korter dan 100 km waren er 9 op de 10. Jouw bericht komt verder dan dat, want repeaters geven het door. Reken op je stad en je regio, en soms op het buurland.

Lees meer: [hoe ver een bericht komt](/about/#reach).

## Wordt mijn board ondersteund, ook oude hardware van Helium of Meshtastic? {#board-supported}

Open de flasher en zoek op de naam van je board. Staat hij in de lijst, dan werkt MeshCore erop, want daar staan alle boards uit de nieuwste release. Je vindt er bijvoorbeeld boards van Heltec, LILYGO, RAK, Seeed en Elecrow. Op de apparatenpagina staan de boards die we zelf hebben nagekeken.

Een board waar nu Meshtastic op staat, werkt bijna altijd ook met MeshCore. Zet je MeshCore erop, dan is Meshtastic er wel af.

Met een Helium-hotspot lukt het niet. Dat is een kleine computer met een ontvanger die naar veel kanalen tegelijk luistert, en daar is geen MeshCore voor. Een tracker of sensor van Helium kan wel, als er een board in zit dat in de lijst van de flasher staat. Die flash je dan net als dat board.

Lees meer: [op welke boards de firmware draait](/firmware/#boards).

## Welke firmware gaat er op een T-Deck of een apparaat zonder telefoon? {#device-without-phone}

Met de firmware van MeshCore zelf heb je bij een T-Deck nog een telefoon of computer nodig. Er zijn 3 versies: een companion via Bluetooth, een companion via USB en een repeater. Bij de eerste twee lees en typ je in de app.

Wil je de T-Deck gebruiken met zijn eigen scherm en toetsenbord, dan heb je firmware van een ander project nodig. Die vind je niet in de flasher op meshcore-info.eu, want daar staan alleen die 3 versies van meshcore-dev/MeshCore. Er zijn ook boards waar al firmware op staat die zonder telefoon werkt. Op de apparatenpagina staat dat er dan bij.

Lees meer: [op welke boards de firmware draait](/firmware/#boards).

## Wat heb ik nodig om te beginnen, en heb ik een eigen repeater nodig? {#what-do-i-need}

Je hebt 1 board nodig, een USB-kabel waar ook data door kan, een computer en een telefoon of laptop voor de app. Op die computer gebruik je Chrome, Edge of Opera, want daarmee zet je MeshCore op het board. In [Aan de slag](/get-started/) staat het in 6 stappen, van de doos tot je eerste bericht.

Een eigen repeater heb je niet nodig om mee te doen. Komt de mesh al bij jou, dan zorgt een extra repeater alleen voor meer verkeer. Kijk dus eerst op de dekkingskaarten of er een in de buurt staat, of vraag het in je lokale groep. Is er bij jou nog geen dekking, dan help je de hele buurt met een repeater.

Lees meer: [aan de slag](/get-started/).

## Werkt MeshCore op 433 MHz? {#frequency-band}

MeshCore werkt op 433 MHz als je board een radio voor die band heeft. Een board is voor één band gemaakt, dus een board voor 868 MHz zet je niet om naar 433 MHz. De app heeft wel presets voor allebei.

Kijk wel eerst of er bij jou iemand op zit. Elk gebied op meshcore-info.eu heeft een preset rond 868 MHz. Alleen Portugal heeft er ook een op 433.375 MHz. Vraag het dus in je lokale groep voordat je een board voor 433 MHz koopt. Is er geen repeater op die band, dan hoor je alleen de radio's die vlak bij je zijn.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat is het verschil met Meshtastic, en kan ik overstappen of beide draaien? {#meshtastic}

Het zijn 2 systemen die op bijna dezelfde boards draaien, maar ze kunnen niet met elkaar praten. Het grootste verschil is wie berichten doorgeeft. Bij MeshCore doen alleen repeaters dat, en je eigen companion niet.

Overstappen is een kwestie van flashen. Je zet MeshCore op je board en Meshtastic is er dan af. Bevalt het niet, dan flash je Meshtastic er weer op. Je instellingen en berichten neem je niet mee.

Tegelijk op één board kan niet. Wil je ze allebei blijven gebruiken, dan heb je 2 boards nodig. Zitten de 2 bij jou op dezelfde frequentie, dan delen ze wel de zendtijd.

Lees meer: [wat MeshCore niet is](/about/#not).

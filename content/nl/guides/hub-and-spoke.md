---
title: 'Hub and spoke: een backbone voor de mesh?'
lead: Een paar hoge repeaters als backbone, met kleine cellen van companions eromheen. Wat dat zou oplossen, waarom MeshCore het nu niet kan, en wat je vandaag al het meeste ervan geeft.
description: 'Hub and spoke voor MeshCore: een backbone op een eigen frequentie of op 2.4 GHz, met lokale cellen. Wat het zou oplossen, wat het tegenhoudt in firmware 1.19.0, en wat vandaag werkt.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '828eae25'
  seeded: '2026-12-28'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'e8f3bf08', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '652b1d09', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Het idee komt op zodra een lokale mesh volloopt. MeshCore kan het nu niet.
Met regio's, minder repeaters en meer companions krijg je het meeste van wat
het idee belooft, met de firmware die je al gebruikt. Deze pagina gaat uit van
MeshCore-firmware 1.19.0.

## Het idee {#idea}

Hub and spoke deelt de mesh op in twee lagen, zoals wifi-accesspoints in een
kantoor:

- **De backbone.** Een paar repeaters op hoge plekken geven verkeer door
  tussen gebieden, op een eigen frequentie of op 2.4 GHz.
- **De cellen.** Rond elke backbone-plek een cel van ongeveer 10 km met 1 tot
  3 repeaters. Naburige cellen gebruiken verschillende frequenties, zodat ze
  elkaar geen zendtijd afnemen.

Een repeater geeft berichten door voor iedereen. Een companion is de node
waarmee je berichten stuurt, gekoppeld aan je telefoon. In een cel praten
companions via hun eigen repeaters, en alleen verkeer voor verder weg gaat
over de backbone.

## Waarom het aanspreekt {#why}

Alle nodes die elkaar horen, delen één kanaal. Er kan er maar één tegelijk
zenden. Elke repeater zendt hooguit 360 seconden per uur: de 10%
[duty cycle](/repeater-guide/#duty-cycle). Op een SF7-preset zoals
Nederland duurt een kort kanaalbericht ongeveer 0,23 seconden, dus één
repeater geeft er ongeveer 1.500 per uur door.

Elke flood kost één uitzending voor elke repeater die hem hoort. Met 5
repeaters binnen bereik van elkaar gaat één bericht 6 keer de lucht in. Stel
je een stad voor waar 10.000 mensen elk één bericht sturen. Bij 1.500 per uur
is dat meer dan 6 uur zenden voor elke repeater.

Hub and spoke pakt beide getallen aan. Elke cel krijgt een eigen kanaal, en
een bericht blijft in zijn cel, tenzij het voor verder weg bedoeld is.

## Waarom MeshCore het nu niet kan {#why-not}

**Een node heeft één radio op één frequentie.** Een repeater luistert en
zendt op de frequentie die je instelt. Om verkeer door te geven tussen een cel
en een backbone op een andere frequentie, heb je 2 boards nodig die met een
bridge verbonden zijn. Dat heeft MeshCore: via een seriële kabel of via
ESP-NOW, de wifi-verbinding van Espressif tussen ESP32-boards
(`get bridge.type`).

**Een bridge geeft alles door.** De bridge stuurt door wat zijn repeater
uitzendt. De andere kant floodt het opnieuw. Zonder
[regio's](/guides/settings/#traffic) bereikt elke flood uit elke cel elke
andere cel, en bespaart de backbone niets. Hier doen de regio's het werk, niet
de aparte frequentie.

**De standaardfirmware heeft geen bridge via internet.** Andere projecten koppelen meshes op die manier. Zo'n koppeling haalt berichten van ver weg binnen, en elke repeater eromheen besteedt er zendtijd aan. Spreek er eerst een af met je [lokale groep](/community/).

**Companions wisselen niet van cel.** Een companion gebruikt de ene frequentie
die je in de app instelt. MeshCore kan een companion niet in een cel zetten,
en ook niet naar de volgende cel verplaatsen als je op reis bent. Voor allebei
is nieuwe firmware op elke companion nodig, en een app die meedoet.

**De band heeft ruimte voor 4 kanalen.** De Europese presets van MeshCore
liggen tussen 869.40 en 869.65 MHz, 250 kHz breed. Daar passen 4 kanalen
van 62.5 kHz in. Elke node op elk kanaal houdt zich aan de duty cycle van 10%.
Twee radio's in één kastje, op naburige kanalen, maken elkaar ook doof:
terwijl de een zendt, hoort de ander weinig.

**2.4 GHz komt minder ver.** In de 2.4 GHz-band mag een node hooguit
100 mW e.i.r.p. uitstralen, antenneversterking meegerekend. Op 869 MHz mag een
repeater 500 mW e.r.p. uitstralen, op een frequentie die verder draagt. Over
10 km heeft een verbinding op 2.4 GHz vrij zicht nodig en een schotel aan
beide kanten: een vaste straalverbinding tussen 2 masten, geen netwerk dat
zichzelf aanpast.

**Niemand beheert de mesh.** Iedereen kan een repeater neerzetten, op elk
dak, met elke instelling. Een backbone werkt alleen als de eigenaren van de
hoge plekken het eens worden over frequenties, regio's en wie met wie
verbindt. Daar is een lokale groep voor nodig, geen functie in de firmware.

## Wat vandaag werkt {#today}

Met deze stappen krijg je het meeste van wat hub and spoke belooft, met
firmware 1.19.0:

- **Minder repeaters, meer companions.** Waar de mesh je al bereikt, voegt een
  companion bij een zolderraam geen verkeer toe. Een repeater daar voegt bij
  elke flood een uitzending toe. Zie [heb je er een nodig?](/repeater-guide/#need)
- **Regio's als cellen.** Zet elke repeater alleen in de regio's die hij
  bedient. Een bericht voor `nl-ov-zwo` blijft dan bij de repeaters in die
  groep. Dat is de cel, zonder eigen frequentie.
- **Hoplimieten.** `set flood.max.unscoped 1` en `set flood.max.advert 3`
  houden verkeer zonder regio dicht bij huis. De
  [aanbevolen instellingen](/guides/settings/#traffic) noemen ze per gebied.
- **Hoge plekken, in overleg.** Plan de paar repeaters die gebieden met elkaar
  verbinden samen met je [lokale groep](/community/): waar ze staan, welke
  regio's ze hebben en met hoeveel vermogen ze zenden.
- **Houd floods buiten.** [Maak de mesh weerbaar](/guides/resilient/) laat zien
  hoe je een flood herkent en welke instelling hem stopt.

## Bronnen {#sources}

- Commando-overzicht van MeshCore 1.19.0:
  [bridge, regio's en hoplimieten](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 tot 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, band h1.7. Zie de [wettelijke grenzen](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clausule 4.3.2.2: hooguit 20 dBm (100 mW) e.i.r.p. Gecontroleerd op 15 december 2026.

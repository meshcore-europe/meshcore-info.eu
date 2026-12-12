---
title: Als groep berichten sturen zonder repeater
lead: Tijdens een wandeling, op een boot of op een festivalterrein bereikt geen enkele repeater je misschien. Je nodes horen elkaar dan nog steeds binnen direct bereik, en met een eigen repeater kom je verder.
description: 'Gebruik MeshCore als groep waar geen repeater je bereikt: stuur berichten binnen direct bereik, neem je eigen repeater mee of gebruik Repeat Mode op 869.495 MHz. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0.

## Binnen direct bereik {#direct}

Companions zijn de nodes waarmee je berichten stuurt. Binnen direct bereik
horen ze elkaar zonder repeater. Je hebt niets extra's nodig.

- Zet iedereen op dezelfde preset.
- Voor directe berichten moeten jij en de ander elkaar allebei als contact hebben.
  Stuur een advert. Binnen bereik is een zero-hop-advert genoeg.
- Gebruik voor de hele groep een privékanaal met een gedeelde sleutel, of
  een hashtagkanaal.

Muren, heuvels en menselijke lichamen beperken het bereik.

## Neem een repeater mee {#repeater}

Een repeater is een node die berichten doorgeeft. Een eigen repeater
meenemen is de beste manier om verder te komen. Flash een board als repeater in de
[flasher](/firmware/flasher/). Geef hem daarna je preset, een naam en een
nieuw beheerderswachtwoord. In de [repeatergids](/repeater-guide/#config)
staan de stappen.

Zet hem zo hoog als je kunt: op een tentstok, een mast of een heuvel. Een
powerbank of een accu levert de stroom.

Je eigen nodes houden hun normale instellingen. Zodra een repeater van de
mesh in de buurt is, zit je weer op de mesh.

- **Regio.** Een nieuwe repeater geeft berichten zonder regio door. Stuurt
  iemands app met een regio, als standaardregio of op het kanaal? Voeg
  die regio dan toe aan de repeater, of wis die in de app.
- **Zendtijd.** Typ `set dutycycle 10`. Een repeater begint op 50%. In
  Europa is de grens in deze band 10%.

Verplaats je een repeater, dan kloppen de routes die je nodes hebben geleerd
niet meer. Reset in de app het pad naar een contact, of gebruik een
kanaal.

Een [room server](/guides/room-server/) bewaart de laatste 32 berichten voor
mensen die buiten bereik waren. Standaard geeft hij geen berichten door.

## Repeat Mode {#repeat-mode}

Zet je Repeat Mode aan, dan geeft ook een companion berichten door. Die
functie bestaat sinds firmware 1.13 en werkt maar op 3 frequenties: 433.000,
869.495 en 918.000 MHz. In Europa past alleen 869.495 MHz. 433.000 ligt net
onder de vergunningvrije band, en voor 918 geldt in een groot deel van Europa
een heel strenge grens.

Gebruik het alleen als laatste redmiddel, vanwege deze beperkingen:

- **Je verlaat de mesh.** Geen Europese preset gebruikt 869.495 MHz.
  Iedereen in de groep stelt dezelfde 4 radiowaarden in, en zet ze achteraf
  weer terug.
- **Gebruik een bandbreedte van 62.5 of 125 kHz.** Met 250 kHz kom je over
  de rand van de band, die loopt van 869.4 tot 869.65 MHz.
- **Minstens één node heeft Repeat Mode aan.**
- **Houd de groep klein.** De firmware beperkt niet hoe ver een bericht
  wordt doorgegeven.
- **Zend weinig.** Wettelijk mag je 10% van de tijd zenden, en een
  companion houdt je pas bij 50% tegen.

## Test het thuis {#test}

Stel alles in voordat je vertrekt. Loop uit elkaar en kijk waar de berichten
ophouden. Laad elke node op en neem een reserveaccu mee.

## Noodgevallen {#emergencies}

Reken niet op MeshCore om hulp te roepen: misschien is niemand binnen
bereik, en niemand is verplicht te luisteren. Neem in de bergen een persoonlijk
noodbaken (PLB) mee. Neem op zee een PLB en een marifoon (VHF) mee.

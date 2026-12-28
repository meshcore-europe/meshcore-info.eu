---
title: Firmware
layout: firmware
lead: Zet MeshCore op je board, geef het commando's en bekijk wat er in elke release is veranderd.
description: 'Firmwaretools voor MeshCore: flash je board vanuit de browser, gebruik een seriële console via USB en lees de changelog van elke release.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '667fd293'
  seeded: '2026-12-28'
  fields: {title: 'c2a314c3', lead: 'de54af75', description: '63d00a41'}
  sections: ['e3b0c442', 'e77c853a', 'f4639583']
  blocks: ['e3b0c442', '736eb023', '911f2970', '7d4136f1', '0703098e', 'f65b0577', 'fb9d0c8a', 'ff9b653a', '158d717e', 'b179a276', '45ff38ce']
---

## Waar de firmware vandaan komt {#source}

De MeshCore-ontwikkelaars bouwen de firmware in het openbaar, op GitHub:
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore). Hun
website is [meshcore.io](https://meshcore.io). Daar vind je links naar de app,
de flasher, de kaart en de release notes.

Je komt misschien ook meshcore.co.uk tegen, waar je MeshOS vindt. Dat is een apart
project, met een eigen website en Discord-server. De flasher, de commando's en
de release notes op deze site horen bij de firmware van meshcore-dev/MeshCore.

Andere projecten bouwen op die firmware voort. De firmware van [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore), gebaseerd op MeshCore 1.19.0, voegt een [pakketfilter](/guides/filter/) voor repeaters toe en een observer-build die [via MQTT rapporteert](/guides/mqtt/). [ZephCore](https://github.com/liquidraver/ZephCore) is een port van MeshCore naar het besturingssysteem Zephyr. Heeft een handleiding op deze site een van die twee nodig, dan staat dat bovenaan.

## Op welke boards het draait {#boards}

De [flasher](/firmware/flasher/) toont elk board uit de nieuwste release, per rol. MeshCore draait op kleine LoRa-boards met een microcontroller.

**Een board waar Meshtastic op draait.** Meshtastic draait op bijna dezelfde boards, dus zoek de naam van het jouwe op in de flasher. Als je MeshCore flasht, vervangt dat Meshtastic.

**Een Helium-hotspot.** Dat is een kleine computer met een ontvanger voor veel kanalen tegelijk, en de MeshCore-release heeft er geen build voor. Een Helium-tracker of -sensor die op een board uit de lijst van de flasher is gebouwd, flash je zoals dat board.

**Een T-Deck.** MeshCore 1.19.0 heeft er 3 builds voor: een companion via Bluetooth, een companion via USB en een repeater. Met een companion-build lees en typ je in de app. Firmware waarmee een T-Deck zelfstandig werkt, komt van andere projecten.

**Een board voor 433 MHz.** Een board is voor één band gebouwd, dus een board voor 868 MHz kan niet naar 433 MHz. Elk gebied op deze site heeft een preset in de 868 MHz-band. Bij de [aanbevolen instellingen](/guides/settings/) zie je welke gebieden daarnaast een preset voor 433 MHz hebben.

---
title: Firmware
layout: firmware
lead: Spiel MeshCore auf dein Board, schick ihm Befehle und sieh nach, was sich in jedem Release geändert hat.
description: 'Werkzeuge für die MeshCore-Firmware: Flashe dein Board im Browser, nutze eine serielle Konsole über USB und lies das Changelog jedes Releases.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '667fd293'
  seeded: '2026-12-28'
  fields: {title: 'c2a314c3', lead: 'de54af75', description: '63d00a41'}
  sections: ['e3b0c442', 'e77c853a', 'f4639583']
  blocks: ['e3b0c442', '736eb023', '911f2970', '7d4136f1', '0703098e', 'f65b0577', 'fb9d0c8a', 'ff9b653a', '158d717e', 'b179a276', '45ff38ce']
---

## Woher die Firmware kommt {#source}

Die MeshCore-Entwickler entwickeln die Firmware offen auf GitHub:
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore). Ihre
Website ist [meshcore.io](https://meshcore.io). Dort findest du Links zur App,
zum Flasher, zur Karte und zu den Release Notes.

Du stößt vielleicht auch auf meshcore.co.uk, das MeshOS anbietet. Das ist ein eigenes
Projekt mit eigener Website und eigenem Discord-Server. Der Flasher, die Befehle und
die Release Notes auf dieser Website gelten für die Firmware von meshcore-dev/MeshCore.

Andere Projekte bauen auf dieser Firmware auf. Die Firmware von [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore), die auf MeshCore 1.19.0 beruht, ergänzt einen [Paketfilter](/guides/filter/) für Repeater und einen Observer-Build, der [über MQTT meldet](/guides/mqtt/). [ZephCore](https://github.com/liquidraver/ZephCore) ist eine Portierung von MeshCore auf das Betriebssystem Zephyr. Braucht eine Anleitung auf dieser Website eine der beiden, steht das ganz oben.

## Auf welchen Boards sie läuft {#boards}

Der [Flasher](/firmware/flasher/) zeigt jedes Board der neuesten Version, für jede Rolle. MeshCore läuft auf kleinen LoRa-Boards mit Mikrocontroller.

**Ein Board, auf dem Meshtastic läuft.** Meshtastic läuft auf fast den gleichen Boards, also suche den Namen deines Boards im Flasher. Wenn du MeshCore flashst, ersetzt das Meshtastic.

**Ein Helium-Hotspot.** Das ist ein kleiner Computer mit einem Empfänger für viele Kanäle gleichzeitig, und die MeshCore-Version hat keinen Build dafür. Einen Helium-Tracker oder -Sensor, der auf einem Board aus der Liste des Flashers aufbaut, flashst du wie dieses Board.

**Ein T-Deck.** MeshCore 1.19.0 hat 3 Builds dafür: einen Companion über Bluetooth, einen Companion über USB und einen Repeater. Mit einem Companion-Build liest und tippst du in der App. Firmware, mit der ein T-Deck allein arbeitet, kommt von anderen Projekten.

**Ein Board für 433 MHz.** Ein Board ist für ein Band gebaut, ein Board für 868 MHz kann also nicht auf 433 MHz wechseln. Jedes Gebiet auf dieser Website hat ein Preset im 868 MHz-Band. Die [empfohlenen Einstellungen](/guides/settings/) zeigen, welche Gebiete daneben ein Preset für 433 MHz haben.

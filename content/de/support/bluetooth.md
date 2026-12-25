---
title: Die App findet deinen Knoten nicht oder verliert ihn
lead: 'Die MeshCore-App sieht deinen Knoten nicht über Bluetooth, die Kopplung schlägt fehl oder die Verbindung bricht immer wieder ab. Prüf zuerst die Firmware: Dort liegt die häufigste Ursache.'
description: Die MeshCore-App findet deinen Knoten nicht über Bluetooth? Prüf die geflashte Firmware, den Kopplungscode, die alte Kopplung auf deinem Handy und den Rettungsmodus. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0.

## 1. Prüfe, ob du den Bluetooth-Companion geflasht hast {#firmware}

Nur die Companion-Firmware für Bluetooth spricht über Bluetooth mit der App.

- **Companion USB** funktioniert nur über ein Kabel.
- **Repeater und Room Server** haben überhaupt kein Bluetooth. Du erreichst sie
  von deinem Companion aus über das Mesh oder per USB in der
  [seriellen Konsole](/firmware/console/).

Flash die Firmware mit dem [Flasher](/firmware/flasher/) neu und wähl den
Companion für Bluetooth.

## 2. Der Kopplungscode {#pin}

Die App fragt nach einer PIN. Ein Board mit Display zeigt sie an. Ohne Display
ist die Standard-PIN `123456`.

## 3. Die Kopplung schlägt immer wieder fehl {#pairing}

Vielleicht ist auf deinem Handy noch eine alte Kopplung gespeichert, etwa nachdem
du das Board neu geflasht hast. Entfern den Knoten in den Bluetooth-Einstellungen
deines Handys, schalte Bluetooth aus und wieder ein und kopple neu.

## 4. Die Verbindung bricht immer wieder ab {#drops}

Halte das Handy nah am Knoten. Beim Heltec V3 ist die eingebaute
Bluetooth-Antenne klein und reicht nur wenige Meter weit.

## 5. Nichts hilft {#rescue}

**Manche Boards haben eine Benutzertaste**, etwa einige RAK-Boards und der Heltec
T114. Halte sie in den ersten 8 Sekunden nach dem Start des Boards gedrückt.
Dann öffnet der Companion eine Rettungskonsole über USB. In der Konsole auf
[flasher.meshcore.io](https://flasher.meshcore.io) setzt du mit `set pin <pin>`
eine neue Bluetooth-PIN, und mit `erase` löschst du das Gerät.

**Fang neu an.** Lösch im Flasher den Flash-Speicher und flash den
Bluetooth-Companion erneut. Dabei löschst du auch deinen Schlüssel und deine
Kontakte. Wenn die App noch eine Verbindung aufbaut, exportier vorher deine
Einstellungen und importier sie danach wieder.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/)
oder sieh dir die anderen [Probleme](/support/) an.

---
title: Schlüssel ändern
lead: Dein öffentlicher Schlüssel ist die Identität deines Knotens. Gib einem Repeater einen Schlüssel mit freiem Präfix, oder zieh den Schlüssel deines Companions auf ein neues Board um.
description: 'Den öffentlichen Schlüssel eines MeshCore-Knotens ändern: Auf einem Repeater setzt du per USB einen neuen Schlüssel, in deinen Companion importierst du einen Schlüssel über die App. Dazu, was sich für deine Kontakte ändert. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Die Menünamen können
sich je nach App-Version leicht unterscheiden.

Jeder Knoten hat einen privaten und einen öffentlichen Schlüssel. Beide entstehen
zufällig, wenn du ihn zum ersten Mal flashst. Der öffentliche Schlüssel ist seine
Identität: Deine Kontakte erkennen ihn an diesem Schlüssel. Ein Pfad benennt einen
Repeater über seine ersten Bytes, das *Präfix*.

**Mit einem neuen Schlüssel bist du für alle anderen ein neuer Knoten.** Kontakte,
die deinen alten Schlüssel kannten, erreichen dich nicht mehr. Schick danach ein
Flood-Advert, damit sie dich neu hinzufügen können.

## Schlüssel erzeugen {#make}

Mit [Einen Schlüssel erzeugen](/guides/keygen/) erstellst du einen Schlüssel im Browser,
mit einem Präfix deiner Wahl. Wähl eines, das kein Repeater in deiner Nähe nutzt.

## Auf einem Repeater oder Room Server {#repeater}

Per USB, in der [seriellen Konsole](/firmware/console/):

1. Mit `get prv.key` zeigst du den aktuellen privaten Schlüssel an. Bewahr ihn sicher auf.
2. Mit `set prv.key <key>` setzt du den neuen.
3. Mit `reboot` startest du neu, damit er wirksam wird.

## Auf deinem Companion {#companion}

Exportier in der App den privaten Schlüssel deines Companions, bevor du etwas
änderst. Importier dann den neuen Schlüssel in den Einstellungen der App.

Mit denselben Schritten ziehst du deine Identität auf ein neues Board um: Exportier
den Schlüssel vom alten Companion und importier ihn auf dem neuen. Deine Kontakte
erreichen dich dann wie bisher.

## Schlüssel sicher aufbewahren {#safe}

Wer deinen privaten Schlüssel hat, kann in deinem Namen senden. Gib ihn nicht
weiter und zeig ihn auf keinem Screenshot.

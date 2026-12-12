---
title: Eine private Nachricht senden
lead: 'Öffne einen Kontakt und schreib los. Nur diese Person kann die Nachricht lesen: Sie ist Ende-zu-Ende-verschlüsselt, und die App zeigt dir, wann sie angekommen ist.'
description: 'Eine private MeshCore-Nachricht (Direktnachricht) senden: Kontakt öffnen und schreiben, sehen, wann sie angekommen ist, und was du tust, wenn sie nicht ankommt. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Die Menünamen
können sich je nach App-Version etwas unterscheiden.

Eine private Nachricht, auch Direktnachricht genannt, geht an einen einzelnen
Kontakt. Eine Kanalnachricht geht an alle, die den Kanal eingerichtet haben.

## Nachricht senden {#send}

1. Du und die andere Person müssen einander als Kontakt haben. Wie das
   geht, liest du unter [Kontakt hinzufügen](/support/add-contact/).
2. Öffne den Kontakt in der App und tippe deine Nachricht.
3. Sende sie ab. Die App markiert die Nachricht, sobald die Gegenseite den
   Empfang bestätigt.

Nur dieser Kontakt kann sie lesen: Sie ist Ende-zu-Ende-verschlüsselt. Die
Repeater unterwegs geben sie weiter, ohne sie zu lesen.

## So findet die Nachricht ihren Weg {#route}

Deine erste Nachricht an einen Kontakt geht als Flood raus: Jeder Repeater,
der sie empfängt, gibt sie weiter. Die Bestätigung bringt den Pfad mit
zurück, den die Nachricht genommen hat. Deine nächsten Nachrichten folgen
diesem Pfad, und nur die Repeater darauf senden.

Wenn der Pfad abreißt, sendet die App die Nachricht erneut. Den letzten
Versuch schickt sie standardmäßig als Flood. Ein neuer Pfad ersetzt dann den
alten. Du kannst den Pfad zu diesem Kontakt auch selbst in der App
zurücksetzen.

## Die Nachricht kommt nicht an {#fails}

Fehlt die Bestätigung, hat die Nachricht die Gegenseite nicht erreicht, oder
die Bestätigung ist auf dem Rückweg verloren gegangen. Die Ursachen findest
du unter [Nachrichten kommen nicht an](/support/messages/#direct), die
wahrscheinlichste zuerst.

Weiter: [Einen Repeater erreichen](/support/reach-repeater/).

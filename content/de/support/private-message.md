---
title: Eine private Nachricht senden
lead: 'Öffne einen Kontakt und schreib los. Nur diese Person kann die Nachricht lesen: Sie ist Ende-zu-Ende-verschlüsselt, und die App zeigt dir, wann sie angekommen ist.'
description: 'Eine private MeshCore-Nachricht (Direktnachricht) senden: Kontakt öffnen und schreiben, sehen, wann sie angekommen ist, und was du tust, wenn sie nicht ankommt. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19f06a4a'
  seeded: '2026-12-28'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', 'bd4306c8', '2dd0c476']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', '581490bc', '35ba6c14', '03251437', '71af397b', '3dc83098', '0dcfcae6']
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

Deine erste Nachricht an einen Kontakt geht als Flood: Jeder Repeater, der sie hört, gibt sie weiter. Die Bestätigung bringt die Route zurück, die sie genommen hat. Deine nächsten Nachrichten folgen dieser Route, und nur die Repeater darauf senden. Dein Knoten speichert die Route beim Kontakt, 1 Route je Kontakt, und die App liest sie von dort.

Wenn der Pfad abreißt, sendet die App die Nachricht erneut. Den letzten
Versuch schickt sie standardmäßig als Flood. Ein neuer Pfad ersetzt dann den
alten. Du kannst den Pfad zu diesem Kontakt auch selbst in der App
zurücksetzen.

Eine Kanalnachricht hat keine gespeicherte Route: Sie geht immer als Flood. Um den Pfad zu sehen, den eine genommen hat, öffne sie unter Kanäle im [MeshCore Analyzer](https://meshcore-analyzer.eu/). Dort siehst du, welche Repeater die Nachricht weitergegeben und welche Observer sie gehört haben. Ein Observer ist ein Knoten, der über MQTT weiterleitet, was er hört.

## Die Nachricht kommt nicht an {#fails}

Die App markiert eine private Nachricht, wenn der Empfänger bestätigt, dass sie angekommen ist. Eine Nachricht ohne dieses Zeichen hat die andere Seite nicht erreicht, oder die Bestätigung ging auf dem Rückweg verloren. Unter [Nachrichten kommen nicht an](/support/messages/#direct) stehen die Ursachen, die wahrscheinlichste zuerst.

Weiter: [Einen Repeater erreichen](/support/reach-repeater/).

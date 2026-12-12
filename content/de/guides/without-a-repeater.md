---
title: Als Gruppe schreiben ohne Repeater
lead: Auf einer Wanderung, einem Boot oder einem Festivalgelände erreicht dich vielleicht kein Repeater. Deine Knoten hören sich in direkter Reichweite trotzdem, und mit einem eigenen Repeater kommst du weiter.
description: 'Nutze MeshCore als Gruppe, wo dich kein Repeater erreicht: Schreib in direkter Reichweite, bring deinen eigenen Repeater mit oder nutze Repeat Mode auf 869.495 MHz. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0.

## In direkter Reichweite {#direct}

Companions sind die Knoten, von denen aus du schreibst. Sie hören sich ohne
Repeater, wenn sie in direkter Reichweite sind. Du brauchst nichts zusätzlich.

- Stell bei allen dasselbe Preset ein.
- Für Direktnachrichten brauchen du und die andere Person einander als Kontakt. Sende ein
  Advert. In Reichweite reicht ein Zero-Hop-Advert.
- Für die ganze Gruppe nutzt du einen privaten Kanal mit gemeinsamem
  Schlüssel oder einen Hashtag-Kanal.

Wände, Hügel und menschliche Körper verkürzen die Reichweite.

## Einen Repeater mitbringen {#repeater}

Ein Repeater ist ein Knoten, der Nachrichten weitergibt. Mit einem eigenen
Repeater kommst du am besten weiter. Flashe ein Board im
[Flasher](/firmware/flasher/) als Repeater. Gib ihm dann dein Preset, einen
Namen und ein neues Admin-Passwort. Die Schritte findest du im
[Repeater-Leitfaden](/repeater-guide/#config).

Stell ihn so hoch auf wie möglich: an eine Zeltstange, einen Mast oder auf
einen Hügel. Eine Powerbank oder ein Akku versorgt ihn mit Strom.

Deine eigenen Knoten behalten ihre normalen Einstellungen. Sobald einer der
Repeater des Mesh in der Nähe ist, bist du wieder im Mesh.

- **Region.** Ein neuer Repeater gibt Nachrichten ohne Region weiter. Sendet
  die App von jemandem mit einer Region, als Standardregion oder im Kanal?
  Dann füge diese Region dem Repeater hinzu oder entferne sie in der App.
- **Sendezeit.** Gib `set dutycycle 10` ein. Ein Repeater startet mit 50%,
  und in Europa liegt die Grenze in diesem Band bei 10%.

Ein Repeater, der sich bewegt, macht die Routen ungültig, die deine Knoten
gelernt haben. Setz in der App den Pfad zu einem Kontakt zurück oder nutze
einen Kanal.

Ein [Room Server](/guides/room-server/) speichert die letzten 32 Beiträge für
Leute, die außer Reichweite waren. Standardmäßig gibt er nichts weiter.

## Repeat Mode {#repeat-mode}

Wenn du Repeat Mode einschaltest, gibt auch ein Companion Nachrichten weiter.
Die Funktion gibt es seit Firmware 1.13. Sie funktioniert nur auf 3
Frequenzen: 433.000, 869.495 und 918.000 MHz. In Europa passt nur
869.495 MHz. 433.000 liegt knapp unter dem lizenzfreien Band. Für 918 gilt in
weiten Teilen Europas eine sehr enge Grenze.

Nutze ihn nur als letzten Ausweg, denn er hat Grenzen:

- **Du verlässt das Mesh.** Kein europäisches Preset nutzt 869.495 MHz. Alle
  in der Gruppe stellen dieselben 4 Funkwerte ein und danach wieder zurück.
- **Nutze 62.5 oder 125 kHz Bandbreite.** Mit 250 kHz gehst du über den Rand
  des Bands hinaus. Es reicht von 869.4 bis 869.65 MHz.
- **Mindestens ein Knoten hat Repeat Mode eingeschaltet.**
- **Halte die Gruppe klein.** Die Firmware begrenzt nicht, wie weit eine
  Nachricht weitergegeben wird.
- **Sende wenig.** Gesetzlich erlaubt sind 10% der Zeit. Ein Companion hält
  dich erst bei 50% auf.

## Zu Hause testen {#test}

Richte alles ein, bevor du losgehst. Geh mit den anderen auseinander und schau, wo die
Nachrichten nicht mehr ankommen. Lade jeden Knoten auf und pack einen
Ersatzakku ein.

## Notfälle {#emergencies}

Verlass dich nicht auf MeshCore, um Hilfe zu rufen: Vielleicht ist niemand in
Reichweite, und niemand muss zuhören. Nimm in den Bergen ein persönliches
Notfunkgerät (PLB) mit. Nimm auf See ein PLB und ein UKW-Funkgerät mit.

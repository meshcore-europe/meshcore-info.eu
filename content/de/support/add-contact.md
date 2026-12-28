---
title: Kontakt hinzufügen
lead: Jemand erscheint in deinen Kontakten, sobald sein Advert dich erreicht oder du seinen QR-Code scannst. Schick dein eigenes Advert, damit die andere Person dich auch hinzufügen kann.
description: 'Einen MeshCore-Kontakt hinzufügen: über ein Advert, mit einem QR-Code oder indem du deinen eigenen teilst. Warum ein Kontakt nicht erscheint und was du prüfen solltest. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'fa071656'
  seeded: '2026-12-28'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', 'ca5756eb']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', '0e9671ac', '1f643418']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Die Namen der Menüs
können je nach App-Version etwas abweichen.

Ein Kontakt ist ein Knoten, den dein Companion kennt: eine Person, ein Repeater
oder ein Room Server. Für Direktnachrichten müssen du und die andere Person einander als Kontakt haben.

## Über ein Advert {#advert}

Ein *Advert* ist das kurze Paket, mit dem ein Knoten seinen Namen und Schlüssel
bekannt gibt.

1. Bitte die andere Person, in ihrer App ein Flood-Advert zu senden.
2. Ihr Name erscheint in deinen Kontakten, sobald das Advert dich erreicht.
3. Sende selbst ein Flood-Advert, damit sie auch dich empfängt.

Ein Flood-Advert läuft über die Repeater. Ein Zero-Hop-Advert erreicht nur die
Funkgeräte, die dich direkt empfangen.

**Dein Companion fügt neue Knoten automatisch hinzu**, außer du hast das
abgeschaltet. In den Einstellungen der App siehst du, welche Arten er hinzufügt:
Personen, Repeater, Room Server, Sensoren. Ist die Funktion aus, fügst du einen
Knoten selbst aus der Liste der empfangenen Adverts hinzu.

## Mit einem QR-Code {#qr}

Öffne in der App deinen eigenen Kontakt und zeig seinen QR-Code. Die andere
Person scannt ihn, und du bist in ihren Kontakten. Das klappt ohne Funk, zum
Beispiel bei einem [Treffen](/meetings/).

## Der Kontakt erscheint nicht {#missing}

- **Das Advert der anderen Person hat dich nicht erreicht.** Ohne Repeater in Reichweite hörst du nur Funkgeräte in der Nähe. Siehe [keine Knoten oder Kontakte](/support/no-nodes/).
- **Deine Kontaktliste ist voll.** Ein Board fasst 350 Kontakte, manche Boards 100 bis 300. Die App kann den ältesten Kontakt ersetzen, der kein Favorit ist. Entferne Kontakte, die du nicht mehr nutzt, und markiere die Leute, die du behalten willst, als Favoriten.
- **Deine Liste füllt sich mit Repeatern.** Schalte in den Einstellungen der App das automatische Hinzufügen für die Arten aus, die du nicht willst. Diese fügst du dann von Hand aus der Liste der gehörten Adverts hinzu.

Weiter: [eine private Nachricht senden](/support/private-message/).

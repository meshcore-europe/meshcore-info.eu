---
title: Abdeckungskarten
layout: map
lead: Hier siehst du, wie weit das Mesh reicht, wo Knoten stehen und welchen Weg Nachrichten nehmen. Communitys in ganz Europa betreiben diese Karten.
description: 'Live-Karten, Abdeckungskarten und Paketanalysen für MeshCore in Europa und pro Land: Sieh dir die Knoten in deiner Nähe an und wie weit das Mesh reicht.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6063c41f'
  seeded: '2026-12-12'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['6063c41f']
  blocks: ['dd5f039e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Ein Knoten erscheint auf diesen Karten, wenn sein Besitzer ihn veröffentlicht oder wenn
ein *Observer* ihn hört: ein Knoten, der alles Gehörte per MQTT weitergibt. Deshalb ist
keine Karte vollständig. Analysatoren zeigen den Verkehr, den ihre Observer empfangen: Pakete,
Routen und Kanalaktivität. Direktnachrichten bleiben verschlüsselt. Ihren Inhalt zeigt
deshalb kein Analysator.

Ein Knoten steht dort auf der Karte, wo sein Besitzer ihn eingetragen hat. Diese Angabe kann falsch
oder veraltet sein. Eine Flood-Nachricht läuft über mehrere Pfade gleichzeitig. Die Route auf einer Karte ist der Pfad
der Kopie, die zuerst ankam. Die anderen Pfade werden nicht erfasst.

Wirkt eine Route auf einer Karte unwahrscheinlich? Prüfe 2 ihrer Knoten in der
MeshCore-App mit Line of Sight. Der [Repeater-Leitfaden](/repeater-guide/#check-site) zeigt, wie das geht.

Diese Karten brauchen das Internet, das Mesh nicht. [Das Netz](/network/) erklärt, warum.

Betreibst du einen Repeater, also einen Knoten, der Nachrichten weitergibt? Trag seine Position mit `set lat` und `set lon` ein. Dann
können Karten ihn einzeichnen. Wie das geht, steht im [Repeater-Leitfaden](/repeater-guide/#config).

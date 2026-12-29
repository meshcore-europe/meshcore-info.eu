---
title: Ein Gerät wählen
lead: 'Häufige Fragen zum Board, das du kaufst: welches, was es braucht, wie weit es reicht und was darauf laufen kann. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Antworten auf häufige MeshCore-Fragen zu Geräten: welches Board für einen Companion oder einen Repeater, Gehäuse, Reichweite, unterstützte Boards, das T-Deck, 433 MHz und Meshtastic. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f885951e'
  seeded: '2026-12-29'
  fields: {title: '10a8f8d6', lead: '2383aee6', description: 'd65b98b7'}
  sections: ['83a99ea7', 'a3a430d0', '006cfef6', 'd7a26285', '0466ba89', '2ecede45', '95eb307a', '923fae94', '89733cfb', '03f3b0f5']
  blocks: ['83a99ea7', 'df713b21', '1920e86f', '6248b441', 'cef77653', '345f4b62', 'de512ac7', 'aa2d2290', '12386d2a', '345f4b62', '70b92692', 'ae8c9c3f', '648c7f27', '782084f6', '0064ccfa', '03cdb1d0', '846c5ab3', '1aacf1d8', 'b5ecf1e0', '218d97f6', 'df2eae84', '08086b47', 'f2d5e44b', '6f6804de', 'e8e3d5c3', '15dc767f', 'f2d5e44b', '7682d1b7', 'e438d2f2', '5e07bcd9', '2bddafaa', '1e2b00a9', '2c7aded5', '478b9cd4', '4400de51', '2ba50a07', 'e2e5dcb4', '07bfbf8d', '1eec81ae', 'd6a90170']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Welches Gerät kaufe ich als Companion oder als Repeater? {#which-device}

Nimm für deinen ersten Knoten einen Companion mit eingebautem Akku, in der Version für 868 MHz. Ein Companion ist der Knoten, den du bei dir trägst und von dem aus du schreibst, mit der App auf deinem Telefon oder Laptop. Die Antenne aus der Packung reicht aus.

Nimm für einen Repeater, einen Knoten, der Nachrichten weitergibt, ein sparsames Board mit dem Prozessor nRF52840. Ein Repeater läuft Tag und Nacht, meist mit Solarstrom. ESP32-Boards brauchen mehr Strom, und das macht den Betrieb mit Solar schwer.

Die Geräteseite listet die Boards mit einem offiziellen MeshCore-Build, nach Rolle.

Mehr dazu: [Geräte](/devices/).

## Wo kaufe ich es? {#where-to-buy}

meshcore-info.eu verlinkt keinen Shop. Es ist ein nicht kommerzieller Leitfaden von Freiwilligen, ohne Werbung und ohne Affiliate-Links, also zahlt kein Shop dafür, dort genannt zu werden.

Jede Karte auf der Geräteseite verlinkt die Spezifikationen des Herstellers selbst. Suche nach dem genauen Namen auf dieser Karte, und prüfe, dass du die Version für 868 MHz bekommst. Deine lokale Gruppe weiß, bei welchen Shops ihre Mitglieder bestellt haben.

Mehr dazu: [Geräte](/devices/).

## Welches Gehäuse nehme ich, und wie halte ich es trocken? {#enclosure}

Ein Repeater im Freien braucht eine wetterfeste Box, IP65 oder besser, mit einer Kabelverschraubung für das Antennenkabel. Gib ihr eine Entlüftung oder ein Ablaufloch gegen Kondenswasser, und eine helle Farbe oder einen Sonnenschutz: Akkus leiden unter Hitze.

Für ein gedrucktes Gehäuse fragst du deine lokale Gruppe nach einer Druckdatei, die zu deinem Board passt. Die tschechische Community führt eine Liste kompletter Repeater mit ihren Teilen, und der Repeater-Leitfaden verlinkt sie.

Mehr dazu: [Hardware für einen Repeater](/repeater-guide/#hardware).

## Wie weit reicht es? {#how-far}

Ein LoRa-Funkgerät reicht in einer Stadt ein paar Kilometer, und viel weiter von einem Hügel oder einem Dach. Höhe, Gebäude und deine Antenne entscheiden das. Ein kleines Funkgerät im Haus erreicht manchmal niemanden, während ein Repeater auf einem Dach Kilometer schafft.

Die Observer des MeshCore Analyzer zeigen, was in der Praxis passiert, und [Nodes und Verbindungen](https://meshcore-analyzer.eu/#links) auf meshcore-analyzer.eu zeichnet es auf eine Karte. Am 25. Dezember 2026 waren mehr als die Hälfte der Verbindungen zwischen 2 Knoten kürzer als 20 km, und 9 von 10 waren kürzer als 100 km. Über Repeater erreichst du deine Stadt und deine Region, und manchmal das Nachbarland.

Mehr dazu: [wie weit eine Nachricht kommt](/about/#reach).

## Wird mein Board unterstützt, auch alte Hardware von Helium oder Meshtastic? {#board-supported}

Der Flasher zeigt jedes Board der neuesten MeshCore-Version, und die Geräteseite zeigt die Boards, die wir geprüft haben. MeshCore läuft auf kleinen LoRa-Boards mit Mikrocontroller, wie denen von Heltec, LILYGO, RAK, Seeed und Elecrow.

Meshtastic läuft auf fast den gleichen Boards, also suche den Namen deines Boards im Flasher. Wenn du MeshCore flashst, ersetzt das Meshtastic.

Ein Helium-Hotspot ist eine andere Art von Gerät: ein kleiner Computer mit einem Empfänger für viele Kanäle gleichzeitig. Die MeshCore-Version hat keinen Build dafür. Einen Helium-Tracker oder -Sensor, der auf einem Board aus der Liste des Flashers aufbaut, flashst du wie dieses Board.

Mehr dazu: [auf welchen Boards die Firmware läuft](/firmware/#boards).

## Welche Firmware kommt auf ein T-Deck oder ein Gerät ohne Telefon? {#device-without-phone}

Die MeshCore-Version hat 3 Builds für das T-Deck: einen Companion über Bluetooth, einen Companion über USB und einen Repeater. Ein Companion-Build wird mit der App gekoppelt, und in der App liest und tippst du.

Firmware, mit der ein T-Deck allein arbeitet, mit seiner Tastatur und seinem Display, kommt von anderen Projekten. meshcore-info.eu folgt der Firmware von meshcore-dev/MeshCore, also sind der Flasher, die Befehle und die Versionshinweise für diese 3 Builds. Manche Boards werden mit eigener Firmware geliefert, die ohne Telefon funktioniert. Das steht dann in den Hinweisen auf der Geräteseite.

Mehr dazu: [auf welchen Boards die Firmware läuft](/firmware/#boards).

## Was brauche ich zum Anfangen, und brauche ich einen eigenen Repeater? {#what-do-i-need}

Du brauchst 1 Board, ein USB-Datenkabel, einen Computer mit Chrome, Edge oder Opera, um MeshCore auf das Board zu bringen, und die App auf deinem Telefon oder Laptop. [Erste Schritte](/get-started/) führt dich in 6 Schritten von der Packung zu deiner ersten Nachricht.

Einen eigenen Repeater brauchst du nicht. Wo das Mesh dich schon erreicht, bringt ein weiterer Repeater mehr Verkehr und keine Abdeckung. Stell nur dort einen auf, wo Abdeckung fehlt: Die Abdeckungskarten zeigen keinen Repeater in deiner Nähe, oder deine lokale Gruppe sagt, dass das Gebiet einen braucht.

Mehr dazu: [Erste Schritte](/get-started/).

## Funktioniert MeshCore auf 433 MHz? {#frequency-band}

Ja, auf einem Board mit einem Funkchip für 433 MHz. Ein Board ist für ein Band gebaut, ein Board für 868 MHz kann also nicht auf 433 MHz wechseln. Die App hat Presets für beide Bänder.

Jedes Gebiet auf meshcore-info.eu hat ein Preset im 868 MHz-Band. Portugal hat daneben eines auf 433.375 MHz. Frag deine lokale Gruppe, bevor du ein Board für 433 MHz kaufst, ob jemand in deiner Nähe dieses Band nutzt: Ohne Repeater darauf erreichst du nur Funkgeräte in direkter Reichweite.

Mehr dazu: [empfohlene Einstellungen](/guides/settings/).

## Worin unterscheidet es sich von Meshtastic, und kann ich wechseln oder beides nutzen? {#meshtastic}

Meshtastic ist ein anderes System, das auf fast den gleichen Boards läuft. Die 2 können nicht miteinander sprechen. In MeshCore geben nur Repeater Nachrichten weiter, ein Companion tut das nicht.

Du wechselst durch Flashen: MeshCore ersetzt Meshtastic auf dem Board, und wenn du wieder Meshtastic flashst, ist es zurück. Deine Einstellungen und Nachrichten des einen wandern nicht ins andere.

Auf einem Board läuft immer nur eines der 2. Für beide brauchst du 2 Boards. Wo beide dieselbe Frequenz nutzen, teilen sie sich deren Sendezeit.

Mehr dazu: [was MeshCore nicht ist](/about/#not).

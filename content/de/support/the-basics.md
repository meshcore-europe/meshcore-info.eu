---
title: Die Grundlagen
lead: 'Was MeshCore ist und was seine Begriffe bedeuten: Knoten, Repeater, Companion, Observer, Kanal, Preset und Flood. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Die Grundlagen von MeshCore in kurzen Antworten: was MeshCore ist, was ein Repeater, ein Companion, ein Observer, ein Kanal, ein Funk-Preset und ein Flood sind. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5b1cc5c2'
  seeded: '2026-12-28'
  fields: {title: '4dde0394', lead: '61ca7cd1', description: 'ed5b3720'}
  sections: ['83a99ea7', '2a7e9180', 'b4d4129a', 'd68109cb', '4f397216', '4f4d119c', 'bfb540a7', '59f9e9e0', 'c18151c9']
  blocks: ['83a99ea7', '432d0f0b', '2e2792ed', '958d67af', 'd868d3f7', '166957e9', 'ba3bb51f', 'a7ce02d6', 'a1f80426', '104ef3d6', 'dbc215ac', '996d00b3', '9ad5b437', '6f2313a8', 'd302ec41', '9f210737', '00223886', 'f08cdd44', '4556ff3a', '63d7658e', '13a8b300', '9e785ec4', '7f0aa067', '6a174c3d', '4400de51', '9ae25082', 'a1ea5198', '293da383', 'ac6f1ae5', 'ed42195e', '0c9b4af0', 'eafe8bc9', 'e5b7616c']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Was ist MeshCore? {#what-is-meshcore}

MeshCore sendet Textnachrichten per Funk, von Knoten zu Knoten. Es funktioniert ohne Internet und ohne Abo. Es ist freie Software für kleine LoRa-Funkgeräte, und ein Funkgerät mit MeshCore heißt Knoten. LoRa ist eine Funktechnik, die kleine Datenmengen über große Entfernungen sendet, mit sehr wenig Strom.

Ein Funkgerät reicht in einer Stadt einige Kilometer weit, und von einem Hügel oder einem Dach viel weiter. Um weiter zu kommen, geben Funkgeräte Nachrichten füreinander weiter: Das ist das Mesh. Es gehört niemandem. Jeder Knoten gehört jemandem aus der Community, und das Mesh reicht so weit wie ihre Repeater.

Mehr dazu: [Was ist MeshCore?](/about/)

## Was ist ein Repeater? {#what-is-a-repeater}

Ein Repeater ist ein hoch aufgestelltes Funkgerät, das Nachrichten für alle in seiner Umgebung weitergibt. Ein Repeater, der eine Nachricht hört, sendet sie noch einmal, so kann die Nachricht eine ganze Region durchqueren. Er hat keine eigene App: Sein Besitzer richtet ihn über USB ein, oder meldet sich mit einem Passwort an und verwaltet ihn über Funk.

Einen eigenen Repeater brauchst du nur dort, wo das Mesh noch nicht hinreicht.

Mehr dazu: [die Arten von Knoten](/about/#roles) und der [Repeater-Leitfaden](/repeater-guide/).

## Was ist ein Companion? {#what-is-a-companion}

Ein Companion ist dein eigenes Funkgerät, der Knoten, von dem aus du schreibst. Er koppelt sich über Bluetooth oder USB mit der MeshCore-App auf deinem Telefon oder Laptop, und manche haben ein eigenes Display und eine Tastatur. In der App liest und tippst du.

Der Companion speichert deine Kontakte und Kanäle, und die Nachrichten, die ankamen, während die App nicht verbunden war. Er gibt keine Nachrichten für andere weiter. Dein erster Knoten ist ein Companion.

Mehr dazu: [die Arten von Knoten](/about/#roles) und [Erste Schritte](/get-started/).

## Was ist ein Observer? {#what-is-an-observer}

Ein Observer ist ein Knoten, der außerdem über MQTT meldet, was er hört, per WLAN. Aus diesen Meldungen entstehen die [Abdeckungskarten](/map/) und der MeshCore Analyzer. [Observer](https://meshcore-analyzer.eu/#observers) auf meshcore-analyzer.eu listet sie, und jeder Observer zeigt dort ein Stück mehr vom Mesh.

Die Standard-Firmware von MeshCore hat kein MQTT: Ein Observer läuft mit einer Firmware, die es ergänzt. Ein Repeater gibt weiter Nachrichten weiter, während er meldet. Die Meldung geht in eine Richtung, und nichts kommt zurück ins Mesh.

Mehr dazu: [MQTT auf deinem Observer](/guides/mqtt/).

## Was ist ein Kanal? {#what-is-a-channel}

Ein Kanal ist ein Gruppenchat im Mesh. Er ist ein Name und ein Schlüssel. Public ist schon in der App. Bei einem Hashtag-Kanal wie `#nl` ergibt sich der Schlüssel aus dem Namen, derselbe Name ergibt also für alle denselben Kanal.

Ein privater Kanal bekommt einen zufälligen Schlüssel, und nur die Leute, denen du ihn gibst, können mitlesen. Eine Kanalnachricht erreicht die Leute, die in diesem Moment in Reichweite sind: Niemand bestätigt sie, und ein Knoten außer Reichweite verpasst sie.

Mehr dazu: [Kanäle finden](/guides/channels/).

## Was ist ein Funk-Preset? {#what-is-a-preset}

Ein Funk-Preset sind 4 Werte zusammen: die Frequenz, die Bandbreite, der Spreading Factor und die Coding Rate. Zwei Knoten hören einander nur auf derselben Frequenz, Bandbreite und demselben Spreading Factor. Weicht einer davon ab, hört dein Knoten nichts, egal wie nah die anderen sind.

Jedes Gebiet wählt sein Preset. Schlag also nach, welches dein Gebiet nutzt, und stelle dasselbe in der App ein. Der Name des Presets allein reicht nicht: Prüfe die 4 Werte.

Mehr dazu: [empfohlene Einstellungen](/guides/settings/).

## Was ist ein Flood? {#what-is-a-flood}

Ein Flood ist eine Nachricht, die jeder Repeater einmal weitergibt. Deine erste Nachricht an einen Kontakt geht als Flood, und jede Kanalnachricht auch. Jeder Repeater fügt unterwegs seine eigene kurze ID hinzu, und die Antwort bringt diese Liste zurück. Deine nächsten Nachrichten an diesen Kontakt folgen der gespeicherten Route, und nur die Repeater darauf senden.

Jeder Flood kostet Sendezeit auf jedem Repeater, der ihn hört. Deshalb kann eine Nachricht eine Region tragen, die sie in ihrem Gebiet hält. Deshalb begrenzen Repeater auch, wie weit sie einen Flood weitergeben.

Mehr dazu: [wie eine Nachricht ihren Weg findet](/about/#routing).

## Ich habe einen Kasten mit Antenne gefunden: Was ist das? {#found-a-box}

Es ist wahrscheinlich ein MeshCore-Repeater: ein Funkgerät, das kurze Textnachrichten für Leute in der Nähe weitergibt, ohne Internet. Ein Freiwilliger hat ihn dort angebracht. Der Kasten gibt nur Nachrichten weiter. Er filmt nicht, zeichnet nichts auf und funktioniert ohne WLAN.

Ein Kasten, der nicht stört, kann bleiben, wo er ist. Sag jemandem Bescheid, wenn er beschädigt ist, heruntergefallen ist oder im Weg steht, und öffne ihn nicht und nimm ihn nicht mit. Auf dem Etikett am Kasten steht, wer sich um ihn kümmert. Ohne Etikett fragst du die lokale Gruppe deines Gebiets.

Mehr dazu: [Kasten mit Antenne gefunden?](/found-a-repeater/)

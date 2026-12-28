---
title: Was ist MeshCore?
lead: MeshCore schickt Textnachrichten per Funk von Knoten zu Knoten. Dafür brauchst du weder Internet noch Abo.
description: MeshCore sendet Textnachrichten per LoRa-Funk von Knoten zu Knoten, ohne Internet und ohne Abo. Knotenarten, Routing, Verschlüsselung und das 868-MHz-Band.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6a6448ca'
  seeded: '2026-12-28'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '59580400', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', '4f6d10f7', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore ist freie Software für kleine LoRa-Funkgeräte. LoRa ist eine Funktechnik, die
kleine Datenmengen mit sehr wenig Strom über große Entfernungen sendet. Ein Funkgerät mit MeshCore
heißt *Knoten*. Du koppelst es mit der App auf deinem Handy oder Laptop oder nutzt
seinen eigenen Bildschirm und seine Tastatur. Dann schickst du Text an Menschen, die Kilometer entfernt sind. Dazwischen steht kein Mast, kein Router und kein Anbieter.

Die Software ist Open Source. Sie wird unter der MIT-Lizenz bei
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) entwickelt.

## Was MeshCore nicht ist {#not}

Funk ist neu für dich? Das erwarten Leute am häufigsten von MeshCore, und das
kann es nicht.

- **Es ist kein Internet und kein Telefon.** MeshCore sendet kurze Textnachrichten, ungefähr so lang wie eine SMS. Keine Sprache, keine Fotos, kein Video und keine Websites, und eine normale Telefonnummer erreichst du damit nicht.
- **Es ist kein Notdienst.** Kein Notdienst verspricht, im Mesh mitzuhören. Wir wissen, dass das Mesh funktionieren kann. Ob es im Notfall funktioniert, weiß niemand.
- **Es ist nicht sofort da, und nicht überall.** Eine Nachricht springt von Funkgerät zu Funkgerät und braucht manchmal ein paar Sekunden, oder sie kommt gar nicht an. Ob sie ankommt, hängt von den Repeatern um dich herum ab, von Höhe, Gebäuden und deiner Antenne. Ein kleines Funkgerät im Haus erreicht oft niemanden, ein Repeater auf einem Dach schafft Kilometer.
- **Es ist kein Dienst, den jemand für dich betreibt.** Es gibt keinen Anbieter, keinen Helpdesk und kein Versprechen zur Abdeckung. Das Mesh gibt es dort, wo Leute aus der Community Repeater aufgestellt haben.
- **Nicht alles darin ist privat.** Direktnachrichten sind verschlüsselt, aber Public und die Hashtag-Kanäle kann jeder lesen, und den Namen deines Knotens und deine geteilte Position sieht jeder in Reichweite. [Observer](/network/) melden, was sie hören, an öffentliche Karten. Im Abschnitt [Verschlüsselung](#encryption) steht, was privat bleibt.
- **Es ist nicht unbegrenzt.** Alle in einem Gebiet teilen sich einen Funkkanal, und die Regeln für das [868 MHz-Band](#band) begrenzen, wie lange jedes Funkgerät senden darf. Jede Nachricht kostet Sendezeit von allen anderen, deshalb bremsen Bots, häufige Adverts und Testnachrichten das Mesh für alle.
- **Es ist nicht Meshtastic.** Meshtastic ist ein anderes System, das auf fast den gleichen Boards läuft. Die beiden können nicht miteinander sprechen. Du wechselst durch Flashen: MeshCore ersetzt Meshtastic auf dem Board, und wenn du wieder Meshtastic flashst, ist es zurück. Auf einem Board läuft immer nur eines der 2.

## Das Mesh in einer Minute {#mesh}

Ein LoRa-Funkgerät reicht in einer Stadt ein paar Kilometer weit, von einem Hügel
oder Dach aus viel weiter. Für größere Strecken geben Funkgeräte Nachrichten
füreinander weiter: Das ist ein *Mesh*. Bei MeshCore übernehmen das Funkgeräte,
die *Repeater* heißen. Hört ein Repeater eine Nachricht, sendet er sie erneut.
So kommt sie durch eine ganze Region.

Das Mesh gehört niemandem. Jeder Knoten und jeder Repeater gehört jemandem aus
der Community. Das Mesh reicht so weit wie ihre Repeater.

## Die Arten von Knoten {#roles}

Welche Art von Knoten es wird, wählst du, wenn du MeshCore darauf installierst. Dein erster Knoten ist ein Companion. Neben den 3 unten gibt es noch den Sensorknoten, der Dinge misst: siehe [wofür Leute es nutzen](#uses).

**Companion.** Dein eigenes Funkgerät. Du koppelst es per Bluetooth oder USB mit
der MeshCore-App auf deinem Handy oder Laptop. Manche haben einen eigenen
Bildschirm und eine Tastatur. In der App liest und schreibst du. Der Companion
speichert deine Kontakte und Kanäle und die Nachrichten, die ankamen, während die
App nicht verbunden war. Ein Companion gibt keine Nachrichten für andere weiter.

**Repeater.** Ein hoch angebrachtes Funkgerät, das Nachrichten für alle weitergibt.
Die meisten laufen mit Solarstrom. Einen eigenen brauchst du nur dort, wo das
Mesh noch nicht hinkommt. Er hat keine eigene App. Du richtest ihn per USB ein
oder meldest dich mit einem Passwort an und verwaltest ihn über Funk. Wie das
geht, zeigt der [Repeater-Leitfaden](/repeater-guide/).

**Room Server.** Ein kleines Schwarzes Brett im Mesh. Wenn du dich anmeldest,
bekommst du die Beiträge, die du außer Reichweite verpasst hast, bis zu den
letzten 32. Er hält sie nur im Arbeitsspeicher. Ein Neustart oder ein Stromausfall
löscht sie also. Eine lokale Gruppe nutzt einen Room Server für Ankündigungen.

## Wie eine Nachricht ihren Weg findet {#routing}

Jeder Knoten hat einen privaten Schlüssel und einen öffentlichen Schlüssel. Der
öffentliche Schlüssel ist seine Identität. Ein Knoten macht sich mit einem
*Advert* bekannt: einem signierten Paket mit seinem Namen und, wenn du willst,
seiner Position. Jemand erscheint in deinen Kontakten, nachdem dich eines
seiner Adverts erreicht hat oder wenn du seinen QR-Code scannst. Mit einem Button in der App sendest du dein eigenes.

Deine erste Nachricht an einen Kontakt geht als *Flood* raus. Jeder Repeater,
der sie hört, gibt sie einmal weiter und hängt unterwegs seine eigene kurze ID an.
Die Antwort bringt diese ID-Liste zurück. Von da an folgen deine Nachrichten an
diesen Kontakt dem gespeicherten Pfad, und nur die Repeater auf diesem Pfad senden.
Bricht der Pfad ab, sendet die App wieder als Flood. Jede Richtung hat einen eigenen Pfad.
Deine Nachrichten und die Antworten können also über verschiedene Repeater laufen.

Der Empfänger bestätigt jede Direktnachricht, und deine App markiert sie dann als angekommen. Manchmal geht nur die Bestätigung auf dem Rückweg verloren. Die andere Person hat deine Nachricht dann gelesen, während deine App noch wartet.

Nachrichten an einen Kanal haben keine einzelne Adresse, deshalb gehen sie immer als Flood raus.
Niemand bestätigt sie: Du siehst nicht, wer eine empfangen hat, und ein Knoten außer Reichweite
verpasst sie endgültig. Nur ein [Room Server](#roles) speichert Beiträge für später.

Repeater merken sich, was sie kürzlich weitergegeben haben, und verwerfen Kopien, die auf einem anderen Weg erneut ankommen. Eine Nachricht kann bis zu 64 Repeater durchlaufen, oder 32, wenn das Preset 2-Byte-IDs verwendet.

## Wie weit eine Nachricht kommt {#reach}

Observer sind Knoten, die an [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) melden, was sie hören. Ihre Meldungen zeigen, wie weit Nachrichten in der Praxis kommen. Diese Zahlen sind vom 25. Dezember 2026.

Die Observer hörten in 24 Stunden etwa 590.000 verschiedene Pakete, aus 38 Ländern. Allein im Kanal Public schrieben Leute in der Woche davor 7.500 bis 9.500 Nachrichten am Tag.

Die meisten Verbindungen sind kurz. Mehr als die Hälfte der Verbindungen zwischen 2 Knoten ist kürzer als 20 km, und 9 von 10 sind kürzer als 100 km. Die längste Verbindung aus den Niederlanden, die in beide Richtungen funktioniert, reicht 149 km weit, bis nach Deutschland.

Die meisten Pakete kommen nach wenigen Hops an. Ein Hop ist ein Schritt von einem Repeater zum nächsten. Die Hälfte aller Adverts wird innerhalb von 4 Hops gehört, und 9 von 10 innerhalb von 8.

Du erreichst also deine Stadt und deine Region, und manchmal das Nachbarland. Mit dem anderen Ende Europas chattest du nicht, und das ist Absicht: [Regionen](/guides/settings/) halten Nachrichten lokal, damit Sendezeit für die Leute in der Nähe bleibt.

## Verschlüsselung und Privatsphäre {#encryption}

Deine Direktnachrichten sind Ende-zu-Ende-verschlüsselt: Nur du und die andere
Person können sie lesen. Ein Repeater sieht nur einen 1-Byte-Hinweis darauf, an
wen ein Paket geht.

Kanäle sind mit einem gemeinsamen Schlüssel verschlüsselt. Wer sie lesen kann,
hängt also davon ab, wer diesen Schlüssel hat:

- **Public** ist auf jedem Companion eingerichtet. Sein Schlüssel ist
  öffentlich bekannt, deshalb kann jeder mitlesen.
- **Hashtag-Kanäle** wie `#utrecht` leiten ihren Schlüssel aus ihrem Namen ab.
  Wer den Namen kennt, kann beitreten. Behandle sie deshalb ebenfalls als öffentlich.
- **Private Kanäle** nutzen einen zufälligen Schlüssel, den du selbst teilst, zum
  Beispiel als QR-Code.

Der Absendername in einer Kanalnachricht ist einfacher Text. Niemand prüft ihn,
also kann jeder mit dem Schlüssel unter beliebigem Namen schreiben. Eine
Direktnachricht ist mit dem Schlüssel des Absenders signiert, dort weißt du also, wer sie geschrieben hat.

Adverts sind signiert, aber nicht verschlüsselt. Den Namen deines Knotens und
seine Position, falls du sie teilst, sieht jeder in Reichweite. Wähl einen Namen,
der nicht mehr verrät, als du willst.

## Das 868-MHz-Band in Europa {#band}

In Europa nutzt MeshCore einen kleinen Teil des 868-MHz-Bands, den jeder ohne Lizenz nutzen darf. Ein *Preset* ist ein fertiger Satz von Funkwerten. Das europäische, EU/UK (Narrow), nutzt 869.618 MHz mit einem 62.5 kHz breiten Kanal. Das liegt im Teilband 869.40-869.65 MHz, in dem bis zu 500 mW e.r.p. erlaubt sind. Ein Gerät darf dort höchstens 10% der Zeit senden. Der [rechtliche Abschnitt der Repeater-Anleitung](/repeater-guide/#legal) nennt die Details und die Grenzen pro Land.

Alle in einer Gegend nutzen dasselbe Preset, sonst hören sich ihre Funkgeräte
nicht. Manche Länder und Regionen nutzen eine Variante: Deine
[lokale Gruppe](/community/) weiß, welche.

## Wofür Leute es nutzen {#uses}

- Beim Wandern, auf See und auf Festivals in Kontakt bleiben, wo das Mobilfunknetz
  überlastet ist oder fehlt. Das geht auch
  [ohne Repeater](/guides/without-a-repeater/).
- Ein Ersatzkanal für Familie oder Nachbarn, wenn Strom oder Mobilfunknetze
  ausfallen. Am 28. April 2025 fiel in Spanien und Portugal der Strom aus, an manchen
  Orten bis zu 20 Stunden lang. [Wenn der Strom tagelang ausfällt](/guides/power-cut/)
  zeigt, was du vorher einrichtest.
- Ein Ersatz für lokale Behörden, wenn ihre üblichen Netze ausfallen. In
  Amsterdam haben [Waag und die Stadt](https://waag.org/en/project/nodenet/)
  das von Dezember 2025 bis Mai 2026 getestet, mit 30 MeshCore-Knoten, die
  Bewohner bei sich zu Hause hatten.
  In Drenthe haben die [Sicherheitsregion und 2 Firmen](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) einen
  Repeater auf dem Fernsehturm in Hoogersmilde installiert, um es zu testen.
- Lokaler Chat auf Funkgeräten, die den Leuten selbst gehören.
- Ein Such- und Rettungsteam in Kontakt halten, wo es kein Mobilfunknetz gibt.
  MeshCore SAR, eine Community-App unter [Projekte](/projects/), ergänzt Karten und
  geteilte Standorte.
- Einen entfernten Standort von zu Hause aus prüfen. Repeater und Sensorknoten melden
  ihre Akkuspannung und andere Messwerte, wenn du sie abfragst.
- Einen Sensor überwachen. Auf einem Sensorknoten läuft die MeshCore-Firmware zum
  Messen. Er speichert einen Verlauf seiner Akkuspannung. Meldest du dich als
  Admin an, warnt er dich, wenn der Akku schwach wird. Warnungen für andere
  Messwerte ergänzt du mit eigenem Code.
- Etwas aus der Ferne schalten, zum Beispiel eine Pumpe. Das ergänzt du in der
  Sensor-Firmware mit eigenem Code.
- Mit Funk, Antennen, Solarstrom und Open-Source-Software experimentieren.

Einige Behörden bauen oder testen eine Rückfallebene auf Basis von MeshCore. Wir haben diese Beispiele im November 2026 geprüft.

- Der Zyklon Gabrielle legte in Tairāwhiti, Neuseeland, die gesamte Kommunikation lahm. Im
  September 2025 nannte der Katastrophenschutz der Region MeshCore
  [einen von mindestens 6 Ausweichwegen für die Kommunikation](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Er baute außerdem Solar-Repeater als Rückgrat auf.
- Der Landkreis Bad Kissingen baut für Behörden, Einsatzkräfte und kritische Standorte
  [ein Textnetz auf MeshCore-Basis auf](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html).
  Die Feuerwachen gehen zuerst ans Netz.
- Der Gemeinderat von Hilversum in den Niederlanden
  [stimmte mit 34 zu 1 für einen Testbetrieb](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  mit einem Repeater auf dem Rathausturm. Die Gemeinde
  [wertet ihn im Herbst 2027 aus](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 niederländische Sicherheitsregionen, die die Krisenbewältigung organisieren,
  experimentieren mit MeshCore:
  [Süd-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  und [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Laut Drenthe ist es zu früh, um zu sagen, wie oder wann es MeshCore einsetzen könnte.
- In Dalfsen, ebenfalls in den Niederlanden, betreiben Freiwillige
  [gemeinsam mit den Gemeinden einen Pilotversuch](https://noodnetoverijssel.nl/).
  Sie nutzen in erster Linie Sprechfunk und MeshCore als zweite Ebene für Text.

Ob das Mesh in deiner Nähe im Notfall funktioniert, weiß niemand.

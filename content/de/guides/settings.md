---
title: Empfohlene Einstellungen
layout: settings
lead: Das Funk-Preset deiner Gegend und die Einstellungen, die deine Nachbarn geändert haben. Wähl dein Land, stell das Preset ein und kopier die Befehle.
description: Das MeshCore-Funk-Preset für jedes Gebiet in Europa, seine Regionen und die Repeater- und Companion-Einstellungen, die lokale Gruppen geändert haben, mit den Befehlen.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Jedes der folgenden Gebiete nutzt ein eigenes Funk-Preset oder ändert einige
Standardwerte von MeshCore. Alles, was hier nicht steht, bleibt beim Standardwert,
du änderst also nur, was dein Gebiet geändert hat. Ein Repeater gibt Nachrichten
für alle weiter. Ein Companion ist der Knoten, von dem aus du Nachrichten
schickst: per Bluetooth oder USB mit deinem Handy oder Laptop gekoppelt oder
mit eigenem Bildschirm.

Der [Repeater-Leitfaden](/repeater-guide/#config) zeigt, wie du die
Kommandozeile deines Repeaters erreichst. In der [seriellen Konsole](/firmware/console/)
auf dieser Website tippst du Befehle selbst ein. Unter jedem Bereich kannst du
auch dessen Einstellungen per USB senden. Sieh dir außerdem die
[gesetzlichen Grenzen](/repeater-guide/#legal) für 868 MHz an.

**Hast du nur einen Companion?** Dann brauchst du 2 Dinge von dieser Seite: das Preset deiner Gegend, und ihre Region, falls sie eine nutzt. Der Rest ist für Leute, die einen Repeater betreiben.

## Datenverkehr gering halten {#traffic}

Diese Einstellungen gelten in jedem Gebiet. Jeder Repeater leitet jede
Flood-Nachricht weiter, die er hört. Eine Nachricht von dir kostet eine
Aussendung, plus eine für jeden Repeater, der sie hört. Unter dem Duty Cycle von
10% darf ein Repeater 360 Sekunden pro Stunde senden. Eine kurze Kanalnachricht
dauert etwa 0,5 Sekunden auf dem Preset EU/UK (Narrow) und 0,23 Sekunden auf
einem SF7-Preset wie Niederlande. Ein Repeater leitet dann etwa 650 oder 1.500
davon pro Stunde weiter, und alle um ihn herum teilen sich diese Zahl. Eine
Nachricht, die weiter reist als nötig, verbraucht einen Teil davon.

**Sende an die kleinste Region, die deine Empfänger erreicht.**
Regionen sind ineinander verschachtelt: ein Land, eine Provinz, eine lokale
Gruppe. Jede hat einen eigenen Code, etwa `nl`, `nl-ov` und `nl-ov-zwo`. Eine
Nachricht für `nl-ov-zwo` bleibt bei den Repeatern dieser Gruppe. Ein Repeater
gibt nur die Regionen weiter, die er selbst führt. Führt er `nl`, gibt er
deshalb noch kein `nl-ov` weiter. Trag jeden Repeater in jede Region ein, die
er bedient, und nur in diese. Welche das sind, weiß deine
[lokale Gruppe](/community/).

**In Grenznähe stimmst du die Regionen mit deinen Nachbarn ab.** Ein Repeater
in der Nähe eines anderen Landes kann auch dessen Region führen, etwa `fr` auf der
deutschen Seite des Rheins. Er gibt dann Nachrichten für diese Region über die
Grenze weiter. Sprich das vorher mit der Gruppe auf der anderen Seite ab.

**Begrenze, was dein Repeater weitergibt.** Mit diesen Einstellungen bleibt
Datenverkehr, der nicht weit reisen muss, in deiner Nähe:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: Adverts, mit denen sich ein Knoten im Mesh bekannt
  macht, reisen höchstens 3 Hops weit.
- `flood.max.unscoped 1`: Eine Nachricht ohne Region läuft höchstens durch
  einen Repeater.

**Sieh dir an, was Adverts kosten.** Im Mesh von Montreal war mehr als 1 von 6 Paketen
ein Advert: 188.927 von 1.051.112 in 30 Tagen, gezählt am 20. September 2026.
Die Betreiber dort raten jetzt zu
[weniger Adverts und einem niedrigeren Hop-Limit](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Diese Werte gelten für Montreal. Hat deine Gegend diese Einstellungen geändert,
stehen ihre eigenen Werte in der Liste unten.

## Schnelleres Preset oder weniger Datenverkehr? {#faster}

In einem stark genutzten Mesh stoßen Pakete zusammen und Nachrichten gehen verloren. Manche Gruppen wechseln dann zu einem schnelleren Preset. Ein niedrigerer Spreading Factor (SF) sendet jedes Paket in kürzerer Zeit. Dafür reicht er nicht ganz so weit.

Die niederländische Community hat das vom 6. bis 8. März 2026 mit 138 Knotenpaaren
von 24 Betreibern gemessen. Ihr
[SF-Testbericht](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) kam zu diesen Ergebnissen:

- Bei denselben Paaren erreichten mit SF8 33,5 % der Traces die Gegenseite,
  mit SF7 59,6 % und mit SF6 51,5 %.
- Nach der Schätzung des Berichts hört SF7 3 dB schlechter als SF8.
- Überlastung war die Hauptursache für fehlgeschlagene Traces. Der Spreading
  Factor stand an zweiter Stelle.

In diesem Mesh haben die kürzeren Pakete die 3 dB wettgemacht. Die Niederlande
nutzen jetzt SF7, und [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) erklärt
die Einstellungen Schritt für Schritt.

Portugal hat sich im Oktober 2025 für SF7 auf 868 MHz entschieden. Seine
[Studie](https://www.meshcore.pt/en/docs/articles/estudo868) berechnet die
Zeit, die jedes Paket braucht. Die
[Folgestudie](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
zeigt, warum ein schmaler Kanal auf 869.618 MHz nicht mit LoRaWAN in die Quere
kommt, einem Netz, das viele Sensoren nutzen.

Gruppen in Hamburg und Kiel testeten am 14. November 2026 SF7, und der MeshCore
Analyzer hat den Test gemessen. Observer, die auf SF7 umgestellt hatten, verbrachten weniger Zeit mit dem Empfang.
Der Anteil der Verbindungen, die hielten, blieb innerhalb der Schwankung normaler Tage.
Die [Ergebnisse](https://meshcore-analyzer.eu/#sf7-hamburg-results) gibt es auf Deutsch.
Die Repeater-Betreiber von HanseMesh stimmten danach mit 16 zu 2 Stimmen für SF7. Hamburg und
Umgebung
[nutzen es seit dem 6. Dezember 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Versuch es zuerst mit weniger Datenverkehr.** Die Einstellungen unter
[Datenverkehr gering halten](#traffic) kosten keine Reichweite. Wechsle mit
allen Knoten im Gebiet gleichzeitig auf ein neues Preset: Ein Knoten hört nur
Knoten mit seinem eigenen Preset. Sprich das in deiner [lokalen Gruppe](/community/) ab.

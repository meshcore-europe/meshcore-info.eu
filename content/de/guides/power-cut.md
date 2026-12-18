---
title: Wenn der Strom tagelang ausfällt
lead: MeshCore braucht kein Internet und keinen Netzstrom, aber nur, wenn du es einrichtest, bevor der Strom ausfällt. Was du jetzt regelst und wie du das Mesh nutzt, solange der Strom weg ist.
description: 'Bereite MeshCore auf einen langen Stromausfall vor: lade und teste deinen Companion, kenne den Kanal deiner lokalen Gruppe, halte deinen Repeater mit Akku oder Sonne am Laufen und sende weniger, solange der Strom weg ist.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Ein Companion und ein Repeater mit Akku leiten weiter Nachrichten weiter, wenn
Strom und Internet weg sind. Das klappt nur, wenn du vorher alles einrichtest.
Während eines Stromausfalls kannst du keine App herunterladen, keinen Kanal
nachschlagen und kein Board kaufen. Diese Seite bezieht sich auf die
MeshCore-Firmware 1.19.0.

{{< callout type="warning" >}}
MeshCore ist kein Notdienst. Ruf bei Gefahr die 112 an. Niemand weiß, ob das
Mesh bei dir in einer Krise eine Nachricht überträgt: Das hängt von den
Repeatern um dich herum ab, von ihren Akkus und vom Verkehr.
{{< /callout >}}

## Bevor der Strom ausfällt {#before}

- **Richte deinen Companion jetzt ein.** Ein Companion ist der Knoten, von dem
  aus du schreibst, gekoppelt mit deinem Handy. Die MeshCore-App spricht über
  Bluetooth mit ihm, ohne Internet. Flashe ihn, kopple ihn und stell heute das
  [Preset](/guides/settings/) deines Gebiets ein.
- **Speichere deine Kontakte und Kanäle.** Füge die Menschen, die du erreichen
  willst, als Kontakte hinzu, und tritt deinen lokalen Kanälen bei. Während des
  Ausfalls gibt es keine Website, auf der du sie nachschlagen kannst.
- **Vereinbare einen Kanal mit deinem Haushalt.** Wählt einen Kanal und eine
  Zeit, zu der ihr nachschaut, etwa jede volle Stunde. Schreib es auf Papier.
- **Kenne deine lokale Gruppe.** Deine [lokale Gruppe](/community/) weiß, welche
  Repeater einen Akku haben, und betreibt vielleicht einen Kanal dafür. Frag
  jetzt.
- **Lade auf und halte geladen.** Halte eine Powerbank für dein Handy und deinen
  Companion bereit, und lade beide jeden Monat. Prüfe, wie lange dein Companion
  mit einer Ladung läuft.
- **Teste es.** Schick einmal im Monat eine Nachricht an jemanden ein paar
  Straßen weiter. Dann weißt du, dass es funktioniert, bevor du es brauchst.

## Dein Repeater {#repeater}

Ein Repeater leitet Nachrichten für alle weiter. Am Netzstrom hört er auf, wenn
der Strom aufhört. So hältst du ihn am Laufen:

- **Gib ihm einen Akku.** Plane mindestens 5 bis 7 Tage ohne Sonne ein. Der
  [Repeater-Leitfaden](/repeater-guide/#power) zeigt, wie du den Verbrauch misst
  und Akku und Panel bemisst.
- **Schalte den Stromsparmodus ein.** Mit `powersaving on` schläft der Repeater
  zwischen den Paketen.
- **Sorg dafür, dass die Uhr überlebt.** Ein Repeater ohne Uhrenmodul verliert
  bei jedem Stromausfall die Zeit. Mit `clock sync` von deinem Handy stellst du
  sie wieder.

## Solange der Strom weg ist {#during}

- **Sende weniger.** Jeder Repeater, der deine Nachricht hört, sendet sie
  erneut, und alle teilen sich die Sendezeit. Halte Nachrichten kurz, und
  wiederhole keine Nachricht, auf die noch keine Antwort kam.
- **Bleib in deiner Region.** Sende an die kleinste
  [Region](/guides/settings/#traffic), die die Menschen erreicht, denen du schreibst.
- **Schone deine Akkus.** Dreh die Helligkeit deines Handydisplays herunter, und
  schau zu den vereinbarten Zeiten ins Mesh statt den ganzen Tag.
- **Rechne mit Lücken.** Die [Abdeckungskarten](/map/) und die Analyser
  brauchen Internet, also fallen sie aus. Ein Repeater mit leerem Akku fällt aus
  dem Mesh, und Nachrichten nehmen dann vielleicht einen anderen Pfad oder kommen
  nicht an.

## Was du sonst noch brauchst {#else}

MeshCore überträgt kurze Textnachrichten. Es ersetzt weder ein Radio für die
Nachrichten noch eine Telefonleitung zu den Notdiensten. Deine Regierung sagt,
was du sonst noch zu Hause haben solltest, etwa
[Denk vooruit](https://www.denkvooruit.nl) in den Niederlanden und das
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
in Deutschland.

Die [Leitlinien zur Vorsorge der Bevölkerung](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
der Europäischen Kommission vom November 2026 empfehlen, dass ein Notfallplan
für deinen Haushalt festhält, wie du Familie und Freunde erreichst, wenn das
Mobilfunknetz ausfällt. Das Mesh kann ein Weg dafür sein, wenn du es von zu
Hause aus getestet hast. Die Leitlinien nennen kein Mesh-Funkgerät.

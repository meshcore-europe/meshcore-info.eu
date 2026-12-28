---
title: 'Hub and Spoke: ein Backbone für das Mesh?'
lead: Ein paar hohe Repeater als Backbone, mit kleinen Zellen aus Companions drumherum. Was das lösen würde, warum MeshCore es heute nicht kann und was dich jetzt schon fast ans Ziel bringt.
description: 'Hub and Spoke für MeshCore: ein Backbone auf eigener Frequenz oder auf 2.4 GHz, mit lokalen Zellen. Was es lösen würde, was es in Firmware 1.19.0 verhindert und was heute funktioniert.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '828eae25'
  seeded: '2026-12-28'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'e8f3bf08', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '652b1d09', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Die Idee kommt auf, sobald ein lokales Mesh voll wird. MeshCore kann es heute
nicht. Regionen, weniger Repeater und mehr Companions bringen dir das meiste
von dem, was sie verspricht, mit der Firmware, die du schon nutzt. Diese Seite
bezieht sich auf die MeshCore-Firmware 1.19.0.

## Die Idee {#idea}

Hub and Spoke teilt das Mesh in zwei Schichten, wie WLAN-Access-Points in
einem Büro:

- **Das Backbone.** Ein paar Repeater an hohen Standorten leiten Verkehr
  zwischen Gebieten weiter, auf einer eigenen Frequenz oder auf 2.4 GHz.
- **Die Zellen.** Um jeden Backbone-Standort eine Zelle von etwa 10 km mit 1
  bis 3 Repeatern. Benachbarte Zellen nutzen verschiedene Frequenzen, damit sie
  sich gegenseitig keine Sendezeit wegnehmen.

Ein Repeater leitet Nachrichten für alle weiter. Ein Companion ist der Knoten,
von dem aus du schreibst, gekoppelt mit deinem Handy. In einer Zelle sprechen
Companions über ihre eigenen Repeater, und nur Verkehr für weiter weg läuft
über das Backbone.

## Warum es reizt {#why}

Alle Knoten, die sich hören, teilen sich einen Kanal. Nur einer von ihnen kann
gleichzeitig senden. Jeder Repeater sendet höchstens 360 Sekunden pro Stunde:
der [Duty Cycle](/repeater-guide/#duty-cycle) von 10%. Auf einem SF7-Preset
wie Niederlande dauert eine kurze Kanalnachricht etwa 0,23 Sekunden, also
leitet ein Repeater etwa 1.500 davon pro Stunde weiter.

Jeder Flood kostet eine Aussendung für jeden Repeater, der ihn hört. Mit 5
Repeatern in Reichweite zueinander geht eine Nachricht 6-mal raus. Stell dir
eine Stadt vor, in der 10.000 Menschen je eine Nachricht senden. Bei 1.500 pro
Stunde sind das mehr als 6 Stunden Senden für jeden Repeater.

Hub and Spoke packt beide Zahlen an. Jede Zelle bekommt einen eigenen Kanal,
und eine Nachricht bleibt in ihrer Zelle, außer sie ist für weiter weg gedacht.

## Warum MeshCore es heute nicht kann {#why-not}

**Ein Knoten hat ein Funkmodul auf einer Frequenz.** Ein Repeater hört und
sendet auf der Frequenz, die du einstellst. Um Verkehr zwischen einer Zelle und
einem Backbone auf einer anderen Frequenz weiterzugeben, brauchst du 2 Boards,
die über eine Bridge verbunden sind. Das hat MeshCore: über ein serielles Kabel
oder über ESP-NOW, die WLAN-Verbindung von Espressif zwischen ESP32-Boards
(`get bridge.type`).

**Eine Bridge gibt alles weiter.** Die Bridge schickt hinüber, was ihr Repeater
sendet. Die andere Seite floodet es erneut. Ohne
[Regionen](/guides/settings/#traffic) erreicht jeder Flood aus jeder Zelle jede
andere Zelle, und das Backbone spart nichts. Hier leisten die Regionen die
Arbeit, nicht die eigene Frequenz.

**Die Standard-Firmware hat keine Bridge über das Internet.** Andere Projekte verbinden Meshes auf diese Weise. So eine Verbindung holt Nachrichten von weit her herein, und jeder Repeater in der Umgebung verbraucht Sendezeit dafür. Sprich so etwas zuerst mit deiner [lokalen Gruppe](/community/) ab.

**Companions wechseln die Zelle nicht.** Ein Companion nutzt die eine
Frequenz, die du in der App einstellst. MeshCore kann einen Companion weder
einer Zelle zuordnen noch in die nächste Zelle verschieben, wenn du unterwegs
bist. Beides bräuchte neue Firmware auf jedem Companion und eine App, die
mitspielt.

**Das Band hat Platz für 4 Kanäle.** Die europäischen Presets von MeshCore
liegen zwischen 869.40 und 869.65 MHz, 250 kHz breit. Darin passen 4 Kanäle
mit 62.5 kHz. Jeder Knoten auf jedem Kanal hält den Duty Cycle von 10% ein.
Zwei Funkmodule in einem Gehäuse, auf benachbarten Kanälen, machen sich
außerdem gegenseitig taub: Während eines sendet, hört das andere wenig.

**2.4 GHz reicht weniger weit.** Im 2.4-GHz-Band darf ein Knoten höchstens
100 mW e.i.r.p. abstrahlen, Antennengewinn eingerechnet. Auf 869 MHz darf ein
Repeater 500 mW e.r.p. abstrahlen, auf einer Frequenz, die weiter trägt. Über
10 km braucht eine Verbindung auf 2.4 GHz freie Sicht und eine Parabolantenne
an beiden Enden: eine feste Richtfunkstrecke zwischen 2 Masten, kein Netz, das
sich von selbst anpasst.

**Niemand betreibt das Mesh.** Jeder kann einen Repeater aufstellen, auf jedem
Dach, mit jeder Einstellung. Ein Backbone funktioniert nur, wenn sich die
Besitzer der hohen Standorte auf Frequenzen, Regionen und darauf einigen, wer
sich mit wem verbindet. Dafür braucht es eine lokale Gruppe, keine Funktion der
Firmware.

## Was heute funktioniert {#today}

Diese Schritte bringen dir das meiste von dem, was Hub and Spoke verspricht,
mit Firmware 1.19.0:

- **Weniger Repeater, mehr Companions.** Wo das Mesh dich schon erreicht, fügt
  ein Companion am Dachfenster keinen Verkehr hinzu. Ein Repeater dort fügt
  jedem Flood eine Aussendung hinzu. Siehe [brauchst du einen?](/repeater-guide/#need)
- **Regionen als Zellen.** Nimm jeden Repeater nur in die Regionen auf, die er
  bedient. Eine Nachricht für `nl-ov-zwo` bleibt dann bei den Repeatern dieser
  Gruppe. Das ist die Zelle, ohne eigene Frequenz.
- **Hop-Limits.** `set flood.max.unscoped 1` und `set flood.max.advert 3`
  halten Verkehr ohne Region in der Nähe. Die
  [empfohlenen Einstellungen](/guides/settings/#traffic) nennen sie pro Gebiet.
- **Hohe Standorte, abgesprochen.** Plane die wenigen Repeater, die Gebiete
  verbinden, mit deiner [lokalen Gruppe](/community/): wo sie stehen, welche
  Regionen sie tragen und mit wie viel Leistung sie senden.
- **Halte Floods draußen.** [Mach das Mesh widerstandsfähig](/guides/resilient/)
  zeigt, wie du einen Flood erkennst und welche Einstellung ihn stoppt.

## Quellen {#sources}

- Befehlsreferenz von MeshCore 1.19.0:
  [Bridge, Regionen und Hop-Limits](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 bis 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Annex 1, Band h1.7. Siehe die [gesetzlichen Grenzen](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  Abschnitt 4.3.2.2: höchstens 20 dBm (100 mW) e.i.r.p. Geprüft am 15. Dezember 2026.

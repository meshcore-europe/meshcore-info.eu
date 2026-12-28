---
title: Dein Repeater hört nichts
lead: Dein Repeater läuft, aber kein Knoten in der Nähe taucht in seiner Liste auf. Prüfe das Preset, die Empfangsverstärkung, die Antenne, das Grundrauschen und Störungen, in dieser Reihenfolge.
description: Dein MeshCore-Repeater hört nichts? Prüfe sein Funk-Preset, die verstärkte Empfangsverstärkung, die Antenne, das Grundrauschen und Störungen nahe seiner Frequenz, mit den Befehlen für jeden Schritt. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '9109c0d4'
  seeded: '2026-12-28'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '73c86d00', '5121cbf7', '90cf5c96', '04bbd63a', '2430b060', '3e5c4a49', '495cf9f3']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'c37a3f78', '56edc486', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '707c582a', '019e3f1a', 'a3db6910', '7249a2e7', 'd126def0', '56871313', '9f6efd17']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Gib die Befehle in der
[seriellen Konsole](/firmware/console/) über USB ein oder per Remote-Login von
deinem Companion aus. Die Seite [CLI-Befehle](/guides/cli/) erklärt jeden
einzelnen Befehl.

## 1. Prüfe, was er hört {#check}

`neighbors` listet die Repeater, die er direkt gehört hat, anhand ihrer letzten 8 Adverts.
`stats-radio` funktioniert nur über USB. Der Befehl zeigt das Grundrauschen, die
letzte Signalstärke und die Empfangsfehler.

## 2. Das Preset passt zu deiner Gegend {#preset}

```
get radio
```

Die 4 Werte Frequenz, Bandbreite, Spreading Factor und Coding Rate sollten zum Preset in den [Einstellungen für dein Gebiet](/guides/settings/) passen. Weicht die Frequenz, die Bandbreite oder der Spreading Factor ab, hört der Repeater nichts.

Die Coding Rate ist die Ausnahme. Jedes Paket nennt seine eigene Coding Rate im Header, ein Repeater empfängt also auch Pakete, die mit einer anderen gesendet wurden. Stelle trotzdem die Coding Rate deines Gebiets ein: Eine höhere macht jedes Paket länger, das dein Repeater sendet.

## 3. Die erhöhte Empfangsverstärkung ist an {#rxgain}

```
get radio.rxgain
```

Die Antwort sollte `on` lauten. Hast du einen Repeater auf 1.14.1 oder neuer
aktualisiert, ohne den Flash zu löschen, steht sie vielleicht auf `off`. Schalte
sie mit `set radio.rxgain on` ein.

## 4. Die Antenne {#antenna}

Prüfe, ob die Antenne fest angeschraubt ist und zu 868 MHz passt. Prüfe auch, ob
ihr Kabel gequetscht oder nass ist. Im [Antennen-Ratgeber](/guides/antenna/)
findest du mehr zu Steckern und Kabelverlust.

## 5. Lies das Grundrauschen ab {#noise}

`stats-radio` zeigt das Grundrauschen in dBm: das Funkrauschen, das dein Repeater
hört, wenn niemand sendet. Je niedriger der Wert, desto ruhiger. Am 2. Dezember 2026
lag die Hälfte der 1.543 Observer im [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
bei -109 dBm oder niedriger. Das ruhigste Viertel lag bei -115 oder niedriger,
das lauteste Zehntel bei -91 oder höher.

- **-110 oder niedriger:** ein ruhiger Standort. Hört er trotzdem nichts, liegt
  die Ursache in den Schritten 2 bis 4.
- **Über -100:** Dein Repeater ist halb taub. Jedes dB über -110 bedeutet, dass
  ein Knoten ein dB mehr Signal braucht, um ihn zu erreichen. Deshalb verpasst er
  die schwachen Knoten, die ein ruhiger Repeater hört. Suche nach einem starken
  Sender nahe der Antenne, etwa einem Mobilfunkmast auf demselben Dach. Probiere
  dann Schritt 6 und, wenn das nicht hilft, einen Filter.

**Wähle den Filter.** Ein Filter zwischen Funkmodul und Antenne lässt dein Band
durch und sperrt den Rest. Für einen Knoten mit geringer Leistung reicht ein
kleiner SAW-Filter. Auf einem Mast mit Mobilfunkantennen oder oberhalb der
Nennleistung des SAW-Filters nimmst du einen Hohlraumfilter: Er dämpft weniger
und verträgt mehrere Watt. Der [Antennen-Ratgeber](/guides/antenna/#filters)
vergleicht die beiden und zeigt, worauf du im Datenblatt achten musst.

Ist dein Repeater auch ein Observer, zeigt seine Seite im MeshCore Analyzer sein
Grundrauschen pro Stunde als Diagramm. Springt der Wert zu festen Uhrzeiten, deutet
das auf einen Sender hin, der zu diesen Zeiten eingeschaltet ist.

## 6. Störungen machen das Funkmodul taub {#agc}

Ein starker Sender nahe der Frequenz deines Repeaters kann sein Funkmodul für
schwache Signale taub machen. Es hilft, die Verstärkungsregelung des Funkmoduls
alle paar Sekunden zurückzusetzen:

```
set agc.reset.interval 4
```

Der Wert ist in Sekunden angegeben und wird auf ein Vielfaches von 4 abgerundet.
`0` schaltet die Funktion aus, das ist die Voreinstellung.

## 7. Er hängt oder startet neu {#restarts}

Melde dich an und frag seinen Status ab. Eine kurze Laufzeit heißt, der Repeater hat neu gestartet. `get pwrmgt.bootreason` zeigt, warum er zuletzt zurückgesetzt wurde: der Watchdog, der Reset-Pin oder ein Neustart, den du ausgelöst hast.

Startet ein Repeater mit Solar nachts oder im Winter neu? Schau zuerst auf seine Stromversorgung: die Akkuspannung in seinem Status, und die [Größe von Modul und Akku](/repeater-guide/#power).

## 8. Die Empfangsfehler lesen {#errors}

`stats-packets`, über USB, zeigt `recv` und `recv_errors`. Ein Empfangsfehler ist ein Paket, das das Funkgerät zu empfangen begann und nicht lesen konnte: Die Prüfung am Ende schlug fehl, oder der Header war beschädigt. Das passiert, wenn 2 Knoten gleichzeitig senden, und bei Signalen am Rand dessen, was das Funkgerät hört.

Lies die Fehler als Anteil der empfangenen Pakete. Ein Anteil, der weiter wächst, deutet auf Kollisionen oder auf Störungen. Geh zurück zu [dem Grundrauschen](#noise), und lies [Verkehr gering halten](/guides/settings/#traffic).

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/) oder sieh dir
die anderen [Probleme](/support/) an.

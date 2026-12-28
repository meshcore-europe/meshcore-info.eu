---
title: Dein Knoten fehlt auf der Karte
lead: Dein Knoten funktioniert, aber eine Karte zeigt ihn nicht an. Jede Karte erfährt auf ihre eigene Weise von Knoten. Finde deshalb zuerst heraus, welche Karte du dir ansiehst.
description: Dein MeshCore-Knoten fehlt auf der Karte? Auf der MeshCore-Karte musst du deinen Knoten selbst eintragen. Im MeshCore Analyzer muss ein Observer sein Advert hören. Beide brauchen einen Standort. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'ae11b32f'
  seeded: '2026-12-28'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', 'ceb49881', '48d1bc24']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'b826b06a', 'a13b20c9', '18b0edca', '69bc4fe1', 'ee0db989', '60cf70ad', '9f6efd17']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Auf der
[Kartenseite](/map/) findest du die Karten für Europa und für jedes Land.

## Die MeshCore-Karte {#meshcore-map}

Die [MeshCore-Karte](https://map.meshcore.io) zeigt nur Knoten, die ihr Besitzer
eingetragen hat. Von selbst erscheint dort nichts.

- **Dein Companion:** Öffne in der App das Menü oben rechts, dann
  `Internet Map`, und wähle `Add me to the Map`.
- **Dein Repeater oder Room Server:** Öffne in der Kontaktliste das Menü daneben,
  dann `Share`, und wähle `Upload to Internet Map`.

Mit demselben Companion entfernst du sie wieder.

## Der MeshCore Analyzer und andere Live-Karten {#live}

Eine Live-Karte zeigt einen Knoten, sobald ein Observer sein Advert gehört hat.
Ein Observer ist ein Repeater, der per MQTT meldet, was er empfängt.

- **Sende ein Advert.** Ein Repeater sendet standardmäßig nur alle 47 Stunden
  ein Flood-Advert. Wenn du einen aufgestellt hast, sende einmal `advert`, per
  Remote-Login oder über USB. So erfährt die Karte sofort davon.
- **Ein Observer muss es hören.** Gibt es keinen Observer in deiner Nähe,
  erreichen deine Adverts die Karte nie. Unter [Das Netz](/network/) siehst du,
  wo es Observer gibt. In [MQTT auf deinem Observer](/guides/mqtt/) erfährst du,
  wie dein eigener Repeater zum Observer wird.

**Gehört der Repeater dir?** Öffne seine Seite im [MeshCore Analyzer](https://meshcore-analyzer.eu/) und beanspruche ihn. Die Seite führt dich durch die Schritte, und du brauchst dort ein Konto. Wer die Person hinter einem Repeater sucht, findet dann eine.

## Jede Karte braucht einen Standort {#location}

Ein Knoten ohne Standort hat auf keiner Karte einen Platz. Auf einem Companion stellst du ihn in der App ein. Ein Companion mit GPS nimmt seine eigene Position, sobald du den Empfänger einschaltest: `gps on` unter Command Line, in den Einstellungen der App. Sein Advert trägt die Position nur, wenn das Teilen in den Einstellungen der App eingeschaltet ist.

Auf einem Repeater oder Room Server stellst du ihn so ein:

```
set lat 52.0907
set lon 5.1214
```

Nimm den Breiten- und Längengrad des Repeater-Standorts, nicht den deines Hauses.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/) oder sieh
dir die anderen [Probleme](/support/) an.

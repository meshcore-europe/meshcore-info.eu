---
title: Keine Knoten oder Kontakte zu sehen
lead: Dein Companion ist an, die App ist verbunden, und die Kontaktliste bleibt leer. Prüf diese 4 Punkte, den wahrscheinlichsten zuerst.
description: MeshCore zeigt keine Knoten oder Kontakte? Prüf das Funk-Preset, sende ein Flood-Advert, such einen Repeater in Reichweite und prüf die Uhrzeit. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2a6e875a'
  seeded: '2026-12-28'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['31f49b96', '6e8d955f', '2697fe93', 'e7d1fd3c', '0e4e6163', 'c4963153']
  blocks: ['83a99ea7', '2bfbadae', '55d07a06', '8852436b', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '60c35995', 'ed578a03']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0.

**Schau zuerst ins RX-Log.** Das RX-Log in der App listet jedes Paket, das dein Knoten empfängt, solange die App verbunden ist. Bleibt es leer? Dann hört dein Knoten nichts: Fang bei Schritt 1 an. Kommen Pakete an, während deine Liste leer bleibt? Dann funktioniert der Funk: Geh zu Schritt 2.

## 1. Prüfe dein Preset {#preset}

Zwei Knoten hören einander nur, wenn sie dieselbe Frequenz, Bandbreite, denselben Spreading Factor und dieselbe Coding Rate nutzen. Zusammen sind das das Funk-Preset. Weicht die Frequenz, die Bandbreite oder der Spreading Factor ab, hört dein Knoten gar nichts, egal wie nah die anderen sind.

Schau in den [Einstellungen für deine Gegend](/guides/settings/) nach, welches Preset dort gilt,
und stell in der App dasselbe ein. Der Name des Presets reicht nicht: Prüf die
4 Werte.

## 2. Sende einen Advert {#advert}

Mit einem Advert teilt ein Knoten dem Mesh seinen Namen und Schlüssel mit. Ein Companion,
also der Knoten, von dem aus du Nachrichten schreibst, sendet nur eins, wenn du in der App auf den Advert-Button tippst.
Wähl das Flood-Advert: Repeater geben es weiter. So erfahren auch weiter entfernte Knoten von dir,
und ihre Antworten kommen bei dir an.

Repeater senden von sich aus einen Flood-Advert, aber standardmäßig nur alle 47 Stunden, und manche Besitzer schalten das ab. Deine Liste kann 2 Tage leer bleiben, nachdem du dazugekommen bist. Um einen Repeater früher zu sehen, bitte seinen Besitzer oder deine [lokale Gruppe](/community/), einen Advert zu senden.

## 3. Finde einen Repeater in Reichweite {#reach}

Dein Companion gibt keine Nachrichten weiter. Ohne Repeater in Reichweite hörst du
nur die Funkgeräte in deiner Nähe. Drinnen verringern Wände die Reichweite.

- Geh mit dem Knoten nach draußen oder an ein hohes Fenster und sende erneut ein Flood-Advert.
- Such auf den [Karten](/map/) nach Repeatern in deiner Nähe oder frag deine
  [lokale Gruppe](/community/), wo der nächste Repeater steht.
- Prüf, ob die Antenne festgeschraubt ist. Ein Funkgerät, das ohne Antenne sendet, kann
  kaputtgehen.

## 4. Lass die App neue Kontakte hinzufügen {#auto-add}

In der App gibt es eine Einstellung, die neue Kontakte automatisch hinzufügt. Ist sie aus,
landen Knoten, die du hörst, nicht in deiner Liste. Außerdem fügt die App nur Knoten innerhalb ihres Hop-Limits hinzu.
Prüf beides in den Einstellungen der App.

## Außerdem prüfen {#also}

**Ein Kontakt zeigt "zuletzt gesehen" vor Tagen, obwohl die Person aktiv ist.** Einer der 2 Knoten hat die falsche Zeit. Ein Companion übernimmt die Zeit von deinem Telefon. Ein Repeater oder Room Server bekommt seine Zeit von seinem Besitzer: `clock sync` über einen Fern-Login, oder `time` über USB. Die Uhr läuft nur vorwärts: Die Firmware lehnt eine Zeit ab, die vor ihrer eigenen liegt. Geht die Uhr auf einem Board ohne Uhrenchip vor? Nimm den Strom weg, auch den Akku, und stelle die Zeit neu ein.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/) oder schau dir die anderen
[Probleme](/support/) an.

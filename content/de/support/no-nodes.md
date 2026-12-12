---
title: Keine Knoten oder Kontakte zu sehen
lead: Dein Companion ist an, die App ist verbunden, und die Kontaktliste bleibt leer. Prüf diese 4 Punkte, den wahrscheinlichsten zuerst.
description: MeshCore zeigt keine Knoten oder Kontakte? Prüf das Funk-Preset, sende ein Flood-Advert, such einen Repeater in Reichweite und prüf die Uhrzeit. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0.

## 1. Dein Preset passt zu deiner Gegend {#preset}

Zwei Knoten hören einander nur, wenn sie dieselbe Frequenz, Bandbreite,
denselben Spreading Factor und dieselbe Coding Rate nutzen. Zusammen bilden sie das Funk-Preset.
Weicht ein Wert ab, hört dein Knoten gar nichts, egal wie nah die anderen sind.

Schau in den [Einstellungen für deine Gegend](/guides/settings/) nach, welches Preset dort gilt,
und stell in der App dasselbe ein. Der Name des Presets reicht nicht: Prüf die
4 Werte.

## 2. Du hast ein Advert gesendet {#advert}

Mit einem Advert teilt ein Knoten dem Mesh seinen Namen und Schlüssel mit. Ein Companion,
also der Knoten, von dem aus du Nachrichten schreibst, sendet nur eins, wenn du in der App auf den Advert-Button tippst.
Wähl das Flood-Advert: Repeater geben es weiter. So erfahren auch weiter entfernte Knoten von dir,
und ihre Antworten kommen bei dir an.

Repeater senden von sich aus ein Flood-Advert, standardmäßig aber nur alle 47 Stunden.
Ein ruhiges Mesh kann nach deinem Einstieg einen Tag lang leer wirken. Willst du einen Repeater früher sehen,
bitte seinen Betreiber oder deine [lokale Gruppe](/community/), ein Advert zu senden.

## 3. Ein Repeater ist in Reichweite {#reach}

Dein Companion gibt keine Nachrichten weiter. Ohne Repeater in Reichweite hörst du
nur die Funkgeräte in deiner Nähe. Drinnen verringern Wände die Reichweite.

- Geh mit dem Knoten nach draußen oder an ein hohes Fenster und sende erneut ein Flood-Advert.
- Such auf den [Karten](/map/) nach Repeatern in deiner Nähe oder frag deine
  [lokale Gruppe](/community/), wo der nächste Repeater steht.
- Prüf, ob die Antenne festgeschraubt ist. Ein Funkgerät, das ohne Antenne sendet, kann
  kaputtgehen.

## 4. Die App fügt neue Kontakte hinzu {#auto-add}

In der App gibt es eine Einstellung, die neue Kontakte automatisch hinzufügt. Ist sie aus,
landen Knoten, die du hörst, nicht in deiner Liste. Außerdem fügt die App nur Knoten innerhalb ihres Hop-Limits hinzu.
Prüf beides in den Einstellungen der App.

## Außerdem prüfen {#also}

**Bei einem Kontakt liegt „zuletzt gesehen“ Tage zurück, obwohl er aktiv ist.** Einer der 2
Knoten hat die falsche Uhrzeit. Ein Companion übernimmt die Zeit von deinem Handy. Bei einem
Repeater oder Room Server stellt der Betreiber die Zeit ein: mit `clock sync` über einen
Remote-Login oder mit `time` über USB.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/) oder schau dir die anderen
[Probleme](/support/) an.

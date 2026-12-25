---
title: Serielle Konsole
layout: console
lead: Gib deinem Repeater Befehle über USB, direkt im Browser.
description: Richte einen MeshCore Repeater, Room Server oder Sensor über USB ein, in Chrome, Edge oder Opera, mit einer seriellen Konsole im Browser und ohne Installation.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Ein Repeater gibt Nachrichten weiter, ein Room Server speichert Beiträge für eine Gruppe und ein Sensor meldet Messwerte. Sie haben keine App, also richtest du sie ein, indem du Befehle über USB eintippst. Schließe deinen Knoten an deinen Computer an, öffne diese Seite in Chrome, Edge oder Opera auf einem Computer und wähle den Port deines Knotens. Die Konsole sendet zuerst `get role` und `ver`, damit sie weiß, was dein Knoten ist. Beide lesen nur. Dann zeigt sie, was dein Knoten sagt; tippe einen Befehl wie `get name` und drücke Enter. Während du tippst, schlägt sie die Befehle vor, die dein Knoten versteht, und Tab setzt den ersten ein.

Ein Companion, also der Knoten, von dem aus du Nachrichten schreibst, spricht stattdessen über USB mit der App. Seine Kommandozeile findest du in der
MeshCore-App ab Version 1.50.

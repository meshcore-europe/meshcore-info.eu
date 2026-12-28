---
title: CLI-Befehle
layout: cli
lead: Jeder Befehl für deinen Repeater, Room Server, Sensor oder Companion, sortiert nach dem, was du tun willst. Lies, was er bewirkt und mit welchem Wert er startet, trag deinen eigenen ein und kopier ihn.
description: 'Alle Befehle der MeshCore-Firmware 1.19.0 für Repeater, Room Server, Sensoren und Companions, nach Aufgabe sortiert: was der Befehl tut, mit welchem Wert die Firmware startet und welche Knoten ihn haben.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2f18380e'
  seeded: '2026-12-28'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['2f18380e']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', '943afbc7', 'f28cf8b4']
---

Diese Befehle gelten für die MeshCore-Firmware 1.19.0 und stammen aus ihrem Quellcode. Kam ein Befehl erst in einer neueren Version dazu, steht dabei, welche Version er braucht. Ein Repeater gibt Nachrichten weiter, ein Room Server speichert Beiträge für eine Gruppe, ein Sensor meldet Messwerte. Room Server, Sensoren und Companions haben viele Befehle gemeinsam. Bei jedem Befehl steht, welche Knoten ihn kennen. „Welcher Knoten?“ zeigt dir nur die Befehle für deinen Knoten.

Auf einem Repeater, Room Server oder Sensor gibst du die Befehle über USB an
deinem Computer ein, zum Beispiel in der [seriellen Konsole](/firmware/console/) auf dieser Website. Die MeshCore-App schickt sie über das Mesh. Im
[Repeater-Leitfaden](/repeater-guide/#config) findest du beide Wege.

Seit 1.18 hat auch ein Companion eine Kommandozeile. Das ist der Knoten, von dem aus du Nachrichten schickst. Er ist mit deinem Handy oder Laptop gekoppelt oder hat einen eigenen Bildschirm. Öffne in den Einstellungen der MeshCore-App ab Version 1.50 den Punkt „Command Line“. Ein Kontakt mit der Berechtigung „Remote CLI“ kann deinem Companion dieselben Befehle über das Mesh schicken. Dazu gehören auch die Befehle für WLAN und PIN.

Ein Companion mit WLAN-Build bekommt sein Netz über Befehle: `set wifi.ssid <name>`, `set wifi.pwd <password>`, dann `reboot`. `get wifi.status` zeigt, ob er verbunden ist, und seine Adresse in deinem Netz. Die App verbindet sich mit dieser Adresse auf Port 5000.

Der Startwert eines Befehls ist der Wert des Repeaters. Bei einem Room Server,
Sensor oder Companion kann der Startwert anders sein. Gibt es einen Befehl nur
beim Companion, steht dort sein eigener Startwert.

---
title: MeshCore-Apps
lead: Finde die MeshCore-App für dein Handy oder deinen Computer. Die offizielle App läuft auf Android, iOS, Windows, macOS und Linux sowie im Browser.
description: Welche MeshCore-App auf deinem Handy oder Computer läuft. Die offizielle App für Android, iOS, Windows, macOS, Linux und das Web, was sie kostet und weitere Apps wie KiekR. Geprüft mit App-Version 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f160e0a7'
  seeded: '2026-12-28'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', 'caf1acec', 'd9c87eb3', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4ceebc17', 'f028a4ba', '79b9eeb3', '94bea591', '98336366', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Diese Seite bezieht sich auf die offizielle MeshCore-App 1.52.0, geprüft am
2. Dezember 2026, und auf die MeshCore-Firmware 1.19.0.

Die App spricht mit deinem eigenen Funkgerät, dem *Companion*: dem Knoten, von
dem aus du Nachrichten schreibst. Ohne Companion kann die App nichts senden.
Such dir auf der [Geräteseite](/devices/) ein Board aus, bei dem Companion
angegeben ist.

## Die offizielle App {#official}

Liam Cottle entwickelt die offizielle MeshCore-App. Auf jeder Plattform läuft
dieselbe App. Auf [meshcore.io](https://meshcore.io) findest du Links zu allen
Versionen.

| Plattform | Bezugsquelle |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) oder die APK von [der Download-Seite](https://files.liamcottle.net/MeshCore/) |
| iPhone und iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), ab iOS 15 |
| Windows, macOS, Linux | [Die Download-Seite](https://files.liamcottle.net/MeshCore/) |
| Browser | [app.meshcore.nz](https://app.meshcore.nz) in Chrome oder Edge, ohne Installation |

Mit dem Handy verbindest du dich per Bluetooth mit deinem Companion. Die
Web-App verbindet sich über ein USB-Kabel. Flashe die passende
Companion-Firmware: Im [Flasher](/firmware/flasher/) gibt es eine Version für
Bluetooth und eine für USB. [Erste Schritte](/get-started/) führt dich vom
neuen Board bis zu deiner ersten Nachricht.

## Was sie kostet {#cost}

Die App ist kostenlos, und für Nachrichten musst du nichts kaufen. Unter
Android und iOS entfernt ein In-App-Kauf die Wartezeit, wenn du einen Repeater
oder Room Server über Funk verwaltest. In den Versionen für Windows und macOS
ist diese Funktion kostenlos freigeschaltet.

Die offizielle App ist nicht Open Source. Die Firmware schon, unter der
MIT-Lizenz.

## Einstellungen auf deinem Companion {#companion}

Manche Einstellungen liegen auf dem Companion und nicht in der App. Seit Firmware 1.18 tippst du sie unter Command Line ein, in den Einstellungen der App, Version 1.50 oder neuer. Unter [CLI-Befehle](/guides/cli/) stehen sie alle.

- **Der Piepton:** `set buzzer off` oder `set buzzer on`, auf einem Board mit Summer. Benachrichtigungen sind eine Einstellung der App auf deinem Telefon.
- **Das Display:** Es geht nach 15 Sekunden aus. `set ui.auto_off_delay <seconds>` ändert das, und mit `0` bleibt es an.
- **GPS:** aus, bis du `gps on` tippst. `gps off` spart Akku.
- **Ausschalten:** `poweroff`, auf einem Board, das sich selbst ausschalten kann. Der Knoten schickt keine Antwort.

## Eine App zur selben Zeit {#connection}

Ein Companion hält 1 Bluetooth-Verbindung zur selben Zeit. Um ein anderes Telefon oder einen anderen Computer zu nutzen, trennst du zuerst die erste Verbindung. Dein Schlüssel, deine Kontakte und Kanäle sind auf dem Companion gespeichert, also zeigt jede App, die du verbindest, dieselben. Eine Nachricht wird einmal an die App übergeben, also erscheint sie nur auf 1 Telefon.

## Weitere Apps {#others}

Diese Apps stammen von anderen Entwicklern. Jede hat eine eigene Seite mit
Downloads und Support. Alle sprechen mit einem MeshCore-Companion.

### Zum Schreiben von Nachrichten {#messaging}

- [KiekR](https://kiekr.app/) ist eine Handy-App für Nachrichten. Sie
  kartiert auch die Abdeckung und kann Empfangenes an Analysedienste
  hochladen. Sie ist in der Betaphase: Android über Google Play, iPhone über
  TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) ist eine
  Open-Source-App für Android, iOS, Windows, macOS und Linux. Die Web-Version
  funktioniert nur über USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) ist eine native App für
  iPhone, iPad und Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) ist eine
  Desktop-App für macOS, Linux und Windows. Sie spricht auch mit
  Meshtastic- und Reticulum-Funkgeräten.
- [mc-webui](https://github.com/MarekWo/mc-webui) legt eine Weboberfläche über
  meshcore-cli. So schreibst du Nachrichten aus dem Browser.

### Für eine bestimmte Aufgabe {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) protokolliert jedes Paket, das dein
  Companion empfängt, mit deiner GPS-Position. Du gehst oder fährst in
  Richtung der Quelle des unerwünschten Verkehrs.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kartiert unter Android die Abdeckung, während du gehst oder fährst.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) ist eine Offline-App
  für Such- und Rettungsteams, mit Nachrichten, Sprache, Bildern, Karten und
  geteilten Standorten.
- Mit [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) sendest und
  liest du Nachrichten auf der Kommandozeile, über Bluetooth, USB oder TCP.
- Die [Home-Assistant-Integration](https://github.com/meshcore-dev/meshcore-ha)
  verbindet deinen Companion mit Home Assistant, über USB, Bluetooth oder TCP.

Unter [Projekte](/projects/) findest du weitere Tools, die auf MeshCore
aufbauen.

## Etwas funktioniert nicht? {#help}

Die App findet deinen Knoten nicht, oder die Kopplung schlägt fehl: Lies
[Die App findet deinen Knoten nicht oder verliert ihn](/support/bluetooth/).

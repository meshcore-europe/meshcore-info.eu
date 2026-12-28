---
title: Einen Repeater verwalten
lead: Melde dich in der App als Admin an und ändere die Einstellungen deines Repeaters über Funk. So musst du nicht zu ihm hinaufklettern. Für einige Befehle brauchst du das USB-Kabel.
description: 'Einen MeshCore-Repeater aus der Ferne einrichten: Melde dich in der App als Admin an, ändere seine Einstellungen über das Mesh und stelle seine Uhr. Dazu: was USB braucht. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'ae068ac6'
  seeded: '2026-12-28'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '5e0c1d83', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', 'd8ef299a', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Die Menünamen können je nach App-Version etwas abweichen.

Einen neuen Repeater richtest du zuerst über USB ein: Preset, Name und
Passwörter. Wie das geht, steht im [Repeater-Leitfaden](/repeater-guide/#config).
Sobald er im Mesh ist, verwaltest du ihn von überall, wohin das Mesh reicht.

## Als Admin anmelden {#login}

1. Such den Repeater in deinen Kontakten und öffne ihn.
2. Melde dich mit dem Admin-Passwort an. Antwortet er nicht, hilft dir
   [Einen Repeater erreichen](/support/reach-repeater/).
3. Öffne seine Einstellungen oder seine Kommandozeile, um Befehle einzugeben.

Unter Android und iOS musst du in der App zwischen Anfragen warten. Das fällt
weg, wenn du die Fernverwaltung per In-App-Kauf freischaltest. In den Apps für
Windows und macOS ist sie schon freigeschaltet. Mehr dazu unter
[MeshCore-Apps](/apps/#cost).

## Was du ändern kannst {#settings}

Über Funk nutzt du dieselben Befehle wie über USB. Diese brauchst du am
häufigsten:

| Was | Befehl |
| --- | --- |
| Name | `set name <name>` |
| Position | `set lat <degrees>` und `set lon <degrees>` |
| Uhr, nach der Zeit deines Handys | `clock sync` |
| Stunden zwischen Flood-Adverts | `set flood.advert.interval <hours>` |
| Jetzt ankündigen | `advert` |
| Neu starten | `reboot` |

**Nimm die Werte deiner Gegend.** In deiner Gegend wurden vielleicht einige
Standardwerte geändert, etwa die Stunden zwischen Adverts. Unter
[Empfohlene Einstellungen](/guides/settings/) findest du sie pro Gegend, mit den
Befehlen zum Kopieren. Der Abschnitt
[Datenverkehr gering halten](/guides/settings/#traffic) gilt für jede Gegend.

**Stell ab und zu die Uhr.** Ohne Uhrmodul verliert ein Repeater bei jedem
Stromausfall die Zeit. Mit `clock sync` stellst du sie nach deinem Handy.

**Behalte ihn im Blick.** Der Status nach einem Login zeigt den Akku, die Laufzeit und die gesendeten und gehörten Pakete. Mit dem Nur-Lesen-Passwort, seit 1.19, liest jemand auch die Sensoren aus und ändert nichts. Frag nicht mit einem kurzen Timer ab: Jede Anfrage ist Verkehr im Mesh.

**Aktualisiere ihn über Funk.** Mit `start ota` startest du ein
Firmware-Update, sofern das Board das unterstützt. Die Schritte stehen im
[Repeater-Leitfaden](/repeater-guide/#update).

## Wofür du USB brauchst {#usb}

Einige Befehle funktionieren nur über USB, etwa `set freq` und der
Werksreset `erase`. Wechselst du das Preset über Funk, kannst du dich auch
aussperren: Der Repeater hört deinen Companion dann nicht mehr. Wechsle das
Preset deshalb über USB.

Alle Befehle findest du unter [CLI-Befehle](/guides/cli/), jeweils mit ihrer
Wirkung und ihrem Startwert.

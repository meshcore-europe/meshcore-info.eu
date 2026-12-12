---
title: Einen Room Server einrichten
lead: Ein Room Server ist ein Schwarzes Brett für deine Gegend. Wer außer Reichweite war, meldet sich später an und bekommt die verpassten Beiträge.
description: 'Richte einen MeshCore Room Server ein: Flashe ihn, setze Preset, Name und Passwörter, stell ihn dort auf, wo das Mesh ihn erreicht, und melde dich in der App an. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-12'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0.

Eine Nachricht im Kanal erreicht nur die Leute, die gerade in Reichweite sind.
Ein Room Server speichert die Beiträge. Wenn du dich anmeldest, schickt er dir
die verpassten, bis zu den letzten 32. Eine lokale Gruppe nutzt ihn etwa für
Ankündigungen und Notizen von Treffen.

## Was du vorher wissen solltest {#limits}

- **Er speichert Beiträge nur im Arbeitsspeicher.** Ein Neustart oder ein
  Stromausfall löscht sie. Versorge ihn deshalb mit stabilem Strom.
- **Er gibt nichts weiter.** Dafür stellst du einen [Repeater](/repeater-guide/)
  auf einem eigenen Board auf.
- **Ein Beitrag fasst bis zu 151 Bytes**, etwas weniger als eine SMS.

## 1. Flashen {#flash}

Jedes Board auf der [Geräteseite](/devices/), bei dem Room Server steht, ist
geeignet. Öffne den [Flasher](/firmware/flasher/), wähle dein Board und dann
**Room server**.

Die MeshCore-Firmware läuft auf LoRa-Boards, nicht auf einem Raspberry Pi.
Im Quellcode gibt es eine Room-Server-Version für den Raspberry Pi Pico W,
ein kleines Mikrocontroller-Board.

## 2. Über USB einrichten {#setup}

Lass das Board am USB-Kabel. Öffne die [serielle Konsole](/firmware/console/)
in Chrome oder Edge und gib diese Befehle ein:

| Was | Befehl |
| --- | --- |
| Das Preset deiner Gegend | `set radio <freq>,<bw>,<sf>,<cr>` |
| Sein Name | `set name <name>` |
| Admin-Passwort | `password <new password>` |
| Passwort zum Beitreten | `set guest.password <password>` |
| Seine Position, optional | `set lat <lat>` und `set lon <lon>` |
| Neu starten | `reboot` |

In [Empfohlene Einstellungen](/guides/settings/) stehen die Werte des Presets für jede Gegend.
Ohne das richtige Preset hört der Room Server das Mesh nicht.

**Ändere das Admin-Passwort.** Am Anfang lautet es `password`, und wer sich damit
anmeldet, wird Admin. Seit 1.19 muss es sich vom Passwort zum Beitreten
unterscheiden.

**Wähl das Passwort zum Beitreten.** Die meisten Builds beginnen mit `hello`; `get
guest.password` zeigt deins. Wer es kennt, kann lesen und schreiben. Gib es
den Leuten, die du im Raum haben willst.

**Lass andere ohne Passwort mitlesen**, wenn du willst: Mit `set allow.read.only on`
kann jeder zum Lesen hinein, aber nicht schreiben. Es ist standardmäßig aus, und dann bekommt
ein falsches Passwort keine Antwort.

## 3. Aufstellen {#place}

Stell ihn dort auf, wo ein Repeater des Mesh ihn hört. Er sendet alle 47
Stunden ein Flood-Advert, damit andere ihn hinzufügen können. Gib nach dem
Aufstellen einmal `advert` ein, damit niemand so lange warten muss.

## 4. In der App anmelden {#login}

1. Such den Room Server in deinen Kontakten. Er erscheint, sobald dich sein
   Advert erreicht hat.
2. Öffne ihn und melde dich mit dem Passwort zum Beitreten an.
3. Die verpassten Beiträge kommen nacheinander herein. Einen Beitrag schreibst
   du wie eine Nachricht in einem Chat.

Mit dem Admin-Passwort kommst du auch an seine Einstellungen. Dann verwaltest
du ihn über Funk, mit denselben Befehlen wie über USB. Manche Befehle gehen nur
über USB, etwa `set freq` und `erase`.

Mit `room.post <text>` postest du eine Nachricht im Namen des Room Servers,
zum Beispiel eine Ankündigung.

Alle Befehle, was sie tun und mit welchem Wert sie starten, findest du unter
[CLI-Befehle](/guides/cli/).

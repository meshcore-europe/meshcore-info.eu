---
title: Der Web-Flasher funktioniert nicht
lead: Der Browser erkennt dein Board nicht, oder das Flashen bricht mittendrin ab. Prüf den Browser, das Kabel und den Modus des Boards.
description: Der MeshCore Web-Flasher funktioniert nicht? Nimm Chrome, Edge oder Opera, ein Datenkabel und den richtigen Port. Ein nRF52-Board braucht den DFU-Modus, unter Linux brauchst du Zugriff auf den seriellen Port. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '3e7e867b'
  seeded: '2026-12-28'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '95a94eea']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '971a74a3', '9f6efd17']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0 und den Flasher auf dieser Website.

## 1. Nimm Chrome, Edge oder Opera {#browser}

Der [Flasher](/firmware/flasher/) spricht über die serielle Schnittstelle deines
Browsers mit dem Board. Öffne ihn in Chrome, Edge oder Opera auf einem Computer.

## 2. Nimm ein Datenkabel {#cable}

Manche USB-Kabel können nur laden. Damit bekommt das Board Strom, aber der
Browser erkennt es nie. Probier ein anderes Kabel und schließ das Board direkt
am Computer an, ohne Hub.

## 3. Wähl den richtigen Port {#port}

Wenn der Browser nach einem Port fragt, zieh das Board ab und schau, welcher
Eintrag verschwindet. Das ist dein Board.

## 4. Versetz ein nRF52-Board in den DFU-Modus {#dfu}

Boards mit einem nRF52-Chip, etwa RAK und das Seeed T1000-E, nehmen neue Firmware
im DFU-Modus an. Drück auf [flasher.meshcore.io](https://flasher.meshcore.io)
zuerst `Enter DFU mode` und flash danach. Du kannst die UF2-Datei aus dem
[Flasher](/firmware/flasher/) auch auf das Laufwerk kopieren, das das Board im DFU-Modus anzeigt.

## 5. Gib dir unter Linux Zugriff auf den Port {#linux}

Unter Linux kann der Flasher mit `Failed to open serial port` abbrechen.
Dein Benutzer braucht Zugriff auf den Port:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Boards, die über den eigenen USB-Anschluss des Chips verbinden, etwa der Heltec V4, erscheinen
stattdessen als `/dev/ttyACM0`. Nimm diesen Namen im Befehl. Um deinen zu finden, führ
`ls /dev/ttyACM* /dev/ttyUSB*` einmal mit angestecktem Board aus und einmal ohne.
Der Name, der verschwindet, ist dein Board.

Oder füg dich der Gruppe `dialout` hinzu und melde dich neu an.

## 6. Das Flashen hat geklappt, aber das Board startet nicht {#erase}

Drück auf [flasher.meshcore.io](https://flasher.meshcore.io) `Erase Flash`
und flash danach erneut. Dabei löschst du auch den Schlüssel und die Kontakte des Knotens.

So setzt du einen Knoten auch auf die Werkseinstellungen zurück. Auf einem Repeater oder einem Room Server macht der Befehl `erase` dasselbe über USB: Er löscht den Speicher des Knotens, mit seinen Einstellungen und seiner Identität, und das lässt sich nicht rückgängig machen. Ein Companion mit Benutzertaste hat eine [Rettungskonsole](/support/bluetooth/#rescue), in der `erase` auch funktioniert.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/) oder sieh dir die anderen
[Probleme](/support/) an.

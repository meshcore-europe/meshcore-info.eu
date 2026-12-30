---
title: Flashen und Firmware
lead: Häufige Fragen dazu, MeshCore auf ein Board zu bringen und es aktuell zu halten. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.
description: 'Antworten auf häufige MeshCore-Fragen zur Firmware: wie du flashst, welche Datei, drahtlos aktualisieren, DFU-Modus, WLAN-Builds, was ein Flash löscht und welche Firmwares es gibt. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f7d3ebea'
  seeded: '2026-12-30'
  fields: {title: 'a38c999e', lead: '5f040e4e', description: '87e8a250'}
  sections: ['bf132b25', '44dedbb4', 'f7402943', '16d04888', '90533cfa', 'dd5affc0', '4f75ccb7', '61f43be7', '17ca5c30', 'c5748d7b', '8e56a6b6', '4cae540b', '9be1cdf6', '581193fb']
  blocks: ['bf132b25', 'f7de719c', '2d4e955c', '977c106a', 'c89d3ec3', '1012efc0', '7311b27e', 'ee76df20', 'e284fb28', '9aef0a2b', '5835a483', '6591950f', 'a29245d5', '81292238', 'b994db7a', 'b84034a5', 'dadc38c3', 'bb19a188', '658ebbc6', '89ecc8e6', 'c1136e86', 'f3dadd46', '0f72f8da', '2ca60e60', 'c1136e86', '678bb7ba', 'd787feed', 'cdc8cc4e', '99078a1d', '16e4542d', '897e07db', '756725ab', 'a65c7061', '16e4542d', 'b30f9ed2', '0b9480bd', '6ab5f5f6', 'db403dbc', '9e9b264e', '0bf893f1', '7d799906', '131387d5', '41ae0bb4', 'd43534f5', 'f5c73859', '6e7045c8', 'd9bff652', 'a456bbdc', 'fc8a2f01', '49967199', '75cbcf48', 'd804157e', '95ec6c75', '00e44c6e', '8302b759']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0 und dem Flasher auf dieser Website.

## Wie flashe ich, und gibt es eine Anleitung? {#how-to-flash}

Flashen heißt, die Firmware auf das Board zu bringen. Verbinde das Board mit einem USB-Datenkabel mit deinem Computer und öffne den [Flasher](/firmware/flasher/) auf meshcore-info.eu in Chrome, Edge oder Opera. Wähle dein Board und seine Rolle, wähle Neuinstallation für ein neues Board und drücke Verbinden und flashen. Bei manchen Boards kopierst du stattdessen eine Datei auf das Board, und die Seite zeigt, wie.

[Erste Schritte](/get-started/) führt dich als Schritt 2 von 6 hindurch, von der Packung zu deiner ersten Nachricht.

Mehr dazu: [MeshCore aufspielen](/get-started/#flash).

## Welche Firmware-Datei nehme ich für mein Gerät? {#which-firmware-file}

Im Flasher wählst du 2 Dinge: dein Board und seine Rolle. Ein Companion ist der Knoten, von dem aus du schreibst, über Bluetooth oder USB. Ein Repeater gibt Nachrichten weiter. Ein Room Server bewahrt Nachrichten für eine Gruppe auf. Die Seite nimmt dann die richtige Datei aus der neuesten MeshCore-Version.

Nur für ein drahtloses Update wählst du selbst eine Datei. Ein nRF52-Board bekommt die ZIP seiner Firmware. Ein ESP32-Board bekommt die `.bin` ohne "merged" im Namen.

Mehr dazu: [der Flasher](/firmware/flasher/).

## Der Web-Flasher sieht mein Board nicht oder bricht mittendrin ab: Was nun? {#flasher-fails}

Öffne den Flasher in Chrome, Edge oder Opera, an einem Computer: Er spricht über die serielle Schnittstelle des Browsers mit dem Board. Probiere dann ein anderes USB-Kabel, denn manche Kabel laden nur, und schließe direkt am Computer an, ohne Hub.

Fragt der Browser nach einem Port, zieh das Board ab und schau, welcher Eintrag verschwindet: Das ist dein Board. Ein Board mit nRF52-Chip bekommt neue Firmware im DFU-Modus. Hat das Flashen geklappt und das Board startet nicht, lösche den Flash und flashe neu. Unter Linux siehst du vielleicht `Failed to open serial port`. Dein Benutzer hat dann keinen Zugriff auf den Port: Füge ihn der Gruppe `dialout` hinzu und melde dich neu an.

Mehr dazu: [der Web-Flasher funktioniert nicht](/support/flasher/).

## Wie komme ich in den DFU- oder Bootloader-Modus? {#dfu-mode}

Boards mit nRF52-Chip, wie RAK und das Seeed T1000-E, bekommen neue Firmware im DFU-Modus. Drücke auf flasher.meshcore.io zuerst Enter DFU mode, und flashe dann.

Im DFU-Modus erscheint das Board an deinem Computer als Laufwerk. Du kannst auch die UF2-Datei aus dem [Flasher](/firmware/flasher/) auf meshcore-info.eu auf dieses Laufwerk kopieren.

Mehr dazu: [ein nRF52-Board in den DFU-Modus bringen](/support/flasher/#dfu).

## Bleiben meine Einstellungen und mein Schlüssel bei einem Flash erhalten, und lösche ich zuerst? {#flash-keeps-settings}

Wähle Update im Flasher, wenn du eine neuere Version installierst. Dabei bleiben deine Kontakte erhalten, und dein Schlüssel, an dem andere deinen Knoten erkennen. Eine Neuinstallation löscht beides.

Lösche nur, wenn etwas nicht stimmt: Das Flashen hat geklappt und das Board startet nicht, oder du willst es leer haben. Löschen entfernt auch den Schlüssel und die Kontakte des Knotens. Verbindet sich die App noch, exportiere zuerst deine Einstellungen und importiere sie danach.

Mehr dazu: [geflasht, aber das Board startet nicht](/support/flasher/#erase).

## Wie setze ich mein Gerät auf die Werkseinstellungen zurück? {#factory-reset}

Lösche den Flash auf flasher.meshcore.io und flashe die Firmware neu. Dann hast du einen leeren Knoten mit einem neuen Schlüssel, deine Kontakte müssen dich also neu hinzufügen.

Auf einem Repeater oder einem Room Server macht der Befehl `erase` dasselbe über USB. Er löscht den Speicher des Knotens, mit seinen Einstellungen und seiner Identität, und das lässt sich nicht rückgängig machen. Ein Companion mit Benutzertaste hat eine Rettungskonsole: Halte die Taste in den ersten 8 Sekunden nach dem Start des Boards gedrückt, und tippe `erase` in der Konsole auf flasher.meshcore.io.

Mehr dazu: [geflasht, aber das Board startet nicht](/support/flasher/#erase).

## Wie aktualisiere ich einen Repeater drahtlos? {#ota-update}

Melde dich aus der MeshCore-App mit dem Admin-Passwort am Repeater an, öffne seine Kommandozeile und tippe `start ota`. Ein nRF52-Board erscheint dann über Bluetooth, und du lädst die ZIP der neuen Firmware mit der App nRF Device Firmware Update auf deinem Telefon hoch. Ein ESP32-Board öffnet ein WLAN mit dem Namen `MeshCore-OTA`, mit einer Upload-Seite für die `.bin`-Datei.

Du musst in der Nähe des Repeaters sein: in Reichweite von Bluetooth oder WLAN. Jedes andere Board antwortet `Error`, und du aktualisierst es über USB. `start ota` ist ein Befehl für Repeater, Room Server und Sensoren. Einen Companion aktualisierst du mit dem Flasher.

Spiele auf ein nRF52-Board den OTAFIX-Bootloader auf, bevor es nach oben kommt. Scheitert ein Update mit dem Standard-Bootloader, bekommst du das Board nur über USB wieder hin. Mit OTAFIX versuchst du es über Bluetooth noch einmal. `get bootloader.ver` zeigt, welchen dein Board hat, und nach dem Update zeigt `ver`, ob die neue Version läuft.

Mehr dazu: [drahtlos aktualisieren](/repeater-guide/#update).

## Kann ich ohne Computer flashen, vom Telefon aus? {#flash-from-phone}

Der [Flasher](/firmware/flasher/) auf meshcore-info.eu braucht einen Computer mit Chrome, Edge oder Opera. Die erste Installation eines Boards läuft von dort über ein USB-Kabel.

Ein Update ist etwas anderes. Ein Repeater auf einem nRF52-Board bekommt sein Update über Bluetooth von der App nRF Device Firmware Update auf deinem Telefon, nach `start ota`. Ein Repeater auf einem ESP32-Board bekommt es aus dem Browser deines Telefons, über sein eigenes WLAN.

Mehr dazu: [drahtlos aktualisieren](/repeater-guide/#update).

## Wie stelle ich WLAN auf einem Companion mit WLAN-Firmware ein? {#companion-wifi}

Ein Companion mit WLAN-Build bekommt das Netz über Befehle. Tippe `set wifi.ssid <name>` und `set wifi.pwd <password>`, und starte den Knoten neu. `get wifi.status` zeigt danach, ob er verbunden ist, und seine Adresse in deinem Netz. Die App verbindet sich mit dieser Adresse auf Port 5000.

Du tippst die Befehle unter Command Line, in den Einstellungen der MeshCore-App, Version 1.50 oder neuer. Ein Companion hat seit Firmware 1.18 eine Kommandozeile.

Mehr dazu: [CLI-Befehle](/guides/cli/).

## Kann ein Repeater oder ein Observer WLAN nutzen? {#repeater-wifi}

Ein Repeater mit Standard-MeshCore meldet sich nicht in deinem WLAN an. Auf einem ESP32-Board öffnet `start ota` ein eigenes WLAN, und das ist nur zum Hochladen neuer Firmware da. Standard-MeshCore hat kein MQTT.

Ein Observer ist ein Knoten, der außerdem über MQTT meldet, was er hört, per WLAN. Dafür braucht es Firmware, die das ergänzt, wie die Observer-Firmware von DMC, auf einem ESP32-Board mit WLAN. nRF52-Boards wie das RAK4631 haben kein WLAN.

Mehr dazu: [MQTT auf deinem Observer](/guides/mqtt/) und [drahtlos aktualisieren](/repeater-guide/#update).

## Kann ein Gerät gleichzeitig Companion und Repeater sein? {#companion-and-repeater}

Nein. Du legst fest, welche Art Knoten ein Board ist, wenn du MeshCore aufspielst, und ein Companion gibt keine Nachrichten für andere weiter. Für beides nimmst du 2 Boards.

Es gibt eine Ausnahme, Repeat Mode: Ist er an, gibt auch ein Companion Nachrichten weiter. Es gibt ihn seit Firmware 1.13, und er funktioniert nur auf 3 Frequenzen, von denen nur 869.495 MHz nach Europa passt. Kein europäisches Preset nutzt diese Frequenz, er ist also für eine Gruppe für sich, abseits vom Mesh.

Mehr dazu: [die Arten von Knoten](/about/#roles).

## Welche Firmwares gibt es, und worin unterscheiden sie sich? {#firmware-kinds}

Standard-MeshCore ist die Firmware, die die MeshCore-Entwickler offen bauen, unter meshcore-dev/MeshCore. Der Flasher, die Befehle und die Versionshinweise auf meshcore-info.eu sind für diese Firmware.

Andere Projekte bauen darauf auf. Die Dutch-MeshCore-Firmware ergänzt einen Paketfilter für Repeater und einen Observer-Build, der über MQTT meldet. ZephCore ist eine Portierung von MeshCore auf das Betriebssystem Zephyr. MeshOS, von meshcore.co.uk, ist ein eigenes Projekt mit eigener Website.

Die Dutch-MeshCore-Firmware beruht auf MeshCore 1.19.0, ihre Knoten sprechen also mit Knoten mit Standard-MeshCore: Der Unterschied liegt in dem, was der Knoten selbst kann. Braucht eine Anleitung auf meshcore-info.eu sie, steht das ganz oben.

Mehr dazu: [woher die Firmware kommt](/firmware/#source).

## Wann kommt die nächste Version, und was hat sich geändert? {#next-version}

Der [Changelog](/firmware/changelog/) auf meshcore-info.eu listet jede MeshCore-Version, die neueste zuerst. Bei jeder steht in einfachen Worten, was sie für einen Companion, einen Repeater oder einen Room Server ändert, und ob dein Knoten sie braucht.

meshcore-info.eu weiß nicht, wann die nächste Version kommt. Eine neue Version steht im Changelog und im Flasher, sobald die MeshCore-Entwickler sie veröffentlichen.

Mehr dazu: [der Changelog](/firmware/changelog/).

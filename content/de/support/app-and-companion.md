---
title: App und Companion
lead: 'Häufige Fragen zur MeshCore-App und zum Knoten, von dem aus du schreibst: welche App, die Uhr, dein Schlüssel, GPS, Kontakte, Bluetooth, der Piepton, Strom und mehr. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Häufige Fragen zur MeshCore-App und zu deinem Companion: welche App du installierst, die Uhr, deinen Schlüssel mitnehmen, GPS, Kontakte, Bluetooth, der Piepton, Strom sparen und Ausschalten. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4444e2e'
  seeded: '2026-12-30'
  fields: {title: 'e16b55fe', lead: '375b6d1b', description: '6f6ad5a2'}
  sections: ['a3491512', 'e9d0ac41', '8798b780', '8ec1f6b0', 'fdf0ce04', 'de31978b', 'eba17bb3', 'a96240d0', '80393e6a', 'e4c4a992', 'b0f1df1f', '46e9d268', 'b6f8498b', 'da57b3d5']
  blocks: ['a3491512', '68cf8eae', '467e1346', 'f8918c93', 'c3fa70d5', 'cf29c198', 'f966d534', '0a3ddbae', '29ee265f', '0131d26a', '4047dbda', 'ec97e444', '7cf1247d', 'f35f3227', '79373962', 'ce35a826', '9836db2b', '97606252', '5bf733b5', 'c4b515c0', 'f1465572', '93017d1c', 'c85c82e9', 'de13c999', 'f14493ca', 'caa6bdca', 'b10f50c9', 'c9df922c', 'f13bc194', '4eb6dd12', '88dae6f3', '5803ada1', '36eb3392', '4d58f275', 'fe3ff45e', '88dae6f3', '833805a1', '9d7a256b', '83d8f7f9', '88dae6f3', 'e76c90b0', 'e28515a8', '13d25cf7', '5fad4842', '69462f75', '97e6f8d5', '7c7d93fb', 'd4950e2d', '3f211f24', '1a8d4397', 'b553f159', '09b48db7', 'b74fab9a', 'b7ee1905', 'a61e89f9', 'e10777c2', 'd5daebf9']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0 und der offiziellen MeshCore-App 1.52.0. Menünamen können je nach App-Version etwas abweichen.

## Welche App installiere ich, und worin unterscheidet sich KiekR? {#which-app}

Installiere die offizielle MeshCore-App. Sie läuft auf Android, iPhone und iPad, Windows, macOS und Linux, und im Browser. Ein Telefon verbindet sich über Bluetooth mit deinem Companion, die Web-App über ein USB-Kabel.

KiekR ist eine andere App, von einem anderen Entwickler. Auch sie sendet Nachrichten, und sie kartiert außerdem die Abdeckung und kann, was sie hört, an Analyzer hochladen. Sie ist in der Beta. Beide Apps sprechen mit demselben Companion, du kannst also eine ausprobieren und zur anderen zurückkehren.

Mehr dazu: [die offizielle App](/apps/#official).

## Die Uhr geht falsch: Wie stelle ich die Zeit ein? {#clock-wrong}

Ein Companion übernimmt die Zeit von deinem Telefon, wenn die App sich verbindet. Ein Repeater oder Room Server bekommt sie von seinem Besitzer: `clock sync` über einen Fern-Login, oder `time` über USB. Ein Repeater ohne Uhrenmodul verliert bei jedem Stromausfall die Zeit, und auch im Betrieb geht seine Uhr mit der Zeit falsch. Mach es also ab und zu wieder.

Die Uhr läuft nur vorwärts. Die Firmware lehnt eine Zeit ab, die vor ihrer eigenen liegt, und ein Repeater antwortet dann `ERR: clock cannot go backwards`.

Geht die Uhr auf einem Board ohne Uhrenchip vor? Nimm den Strom weg, auch den Akku. Der Knoten startet dann an einem festen Datum in der Vergangenheit, und du stellst die richtige Zeit neu ein. Bis dahin kann ein Kontakt "zuletzt gesehen" vor Tagen zeigen, obwohl die Person aktiv ist.

Mehr dazu: [eine falsche Uhr](/support/no-nodes/#also).

## Wie bewahre ich meinen Schlüssel auf und nehme ihn auf ein neues Gerät mit? {#move-to-new-device}

Dein privater Schlüssel ist deine Identität im Mesh. Exportiere in der App den privaten Schlüssel von deinem alten Companion und bewahre ihn an einem sicheren Ort auf. Importiere diesen Schlüssel auf dem neuen Board in den Einstellungen der App. Deine Kontakte erreichen dich dann wie zuvor, denn sie kennen dich an diesem Schlüssel.

Exportiere ihn, bevor du ein Board löschst oder flashst. Ohne den Schlüssel ist ein geflashtes Board für alle ein neuer Knoten, und deine Kontakte müssen dich neu hinzufügen. Gib den Schlüssel nicht weiter und zeig ihn auf keinem Screenshot: Wer ihn hat, kann als du senden.

Mehr dazu: [dein Schlüssel auf einem Companion](/support/change-key/#companion).

## Wie schalte ich GPS ein und teile meine Position? {#gps-position}

Auf einem Board mit GPS ist der Empfänger aus, bis du ihn einschaltest. Tippe `gps on` unter Command Line, in den Einstellungen der App. `gps off` schaltet ihn wieder aus, und `gps once` holt 1 Position.

GPS einschalten teilt deine Position noch nicht. Ein Advert trägt sie nur, wenn das Teilen der Position in den Einstellungen der App eingeschaltet ist. Ein Board ohne GPS nimmt die Position, die du in der App einstellst.

Mehr dazu: [jede Karte braucht einen Standort](/support/map/#location).

## Wie füge ich einen Kontakt hinzu und schicke jemandem eine Nachricht? {#add-a-contact}

Bitte die andere Person, aus der App ein Flood-Advert zu senden. Der Name erscheint in deinen Kontakten, sobald das Advert dich erreicht. Sende selbst auch ein Flood-Advert, damit die andere Person dich bekommt. Steht die andere Person neben dir? Scanne den QR-Code des Kontakts, dann wird der Funk nicht gebraucht.

Öffne danach den Kontakt und tippe deine Nachricht. Für eine Direktnachricht müssen du und die andere Person einander in den Kontakten haben. Erscheint der Name nicht, obwohl von beiden Seiten ein Advert kam? Prüfe in den Einstellungen der App, ob sie Personen von selbst hinzufügt, oder füge die Person von Hand aus der Liste der gehörten Adverts hinzu.

Mehr dazu: [einen Kontakt hinzufügen](/support/add-contact/).

## Bluetooth verbindet sich nicht oder bricht immer wieder ab: Was nun? {#bluetooth-drops}

Prüfe zuerst die Firmware. Nur die Companion-Firmware für Bluetooth spricht über Bluetooth mit der App: Ein USB-Companion, ein Repeater und ein Room Server tun das nicht.

Schlägt die Kopplung fehl, nachdem du das Board neu geflasht hast? Entferne den Knoten aus den Bluetooth-Einstellungen deines Telefons, schalte Bluetooth aus und ein, und kopple neu. Die PIN steht auf dem Display des Boards. Ein Board ohne Display nutzt `123456`. Bricht die Verbindung ab? Halte das Telefon nah am Knoten. Bei einem Heltec V3 heißt das höchstens ein paar Meter, denn seine Bluetooth-Antenne ist klein.

Mehr dazu: [die App findet deinen Knoten nicht oder verliert ihn](/support/bluetooth/).

## Wie schalte ich den Piepton oder die Benachrichtigungen aus? {#notifications-and-beep}

Der Piepton kommt vom Board, die Benachrichtigungen kommen von deinem Telefon. Das sind 2 getrennte Einstellungen.

Tippe auf einem Board mit Summer `set buzzer off` unter Command Line, in den Einstellungen der App. `set buzzer on` holt ihn zurück. Ein Board mit Display hat denselben Schalter in seinem eigenen Menü.

Benachrichtigungen gehören zur App auf deinem Telefon. Schalte sie in den Einstellungen deines Telefons aus, bei den Benachrichtigungen der MeshCore-App.

Mehr dazu: [Einstellungen auf deinem Companion](/apps/#companion).

## Wie hält der Akku meines Companions länger? {#companion-power}

Schalte aus, was du nicht nutzt: das Display und das GPS. Das Display geht nach 15 Sekunden von selbst aus. `set ui.auto_off_delay <seconds>` ändert das, und mit `0` bleibt es an, was Akku kostet.

Lass GPS aus, wenn du deine Position nicht brauchst: `gps off`. Mit `gps period <value>` schläft der Empfänger zwischen 2 Positionen.

Ein Companion hat keinen Befehl `powersaving`. Der ist für einen Repeater.

Mehr dazu: [Einstellungen auf deinem Companion](/apps/#companion).

## Wie schalte ich mein Gerät aus? {#switch-off}

Tippe `poweroff` unter Command Line, in den Einstellungen der App. Dafür brauchst du Firmware 1.18 oder neuer. Der Knoten schickt keine Antwort: Er schaltet sich aus, und die App verliert die Verbindung.

Der Befehl funktioniert auf einem Board, das sich selbst ausschalten kann. Nimm auf einem anderen Board den Ein-Aus-Schalter oder zieh den Akku ab.

Mehr dazu: [Einstellungen auf deinem Companion](/apps/#companion).

## Meine Kontaktliste füllt sich mit Repeatern: Wie räume ich auf? {#contacts-full}

Dein Companion fügt jeden Knoten hinzu, von dem er ein Advert hört, außer du änderst das. In den Einstellungen der App steht, welche Arten er hinzufügt: Leute, Repeater, Room Server und Sensoren. Schalte die Arten aus, die du nicht willst, und füge diese von Hand aus der Liste der gehörten Adverts hinzu.

Entferne danach die Kontakte, die du nicht nutzt. Ein Board fasst 350 Kontakte, manche Boards 100 bis 300. Bei voller Liste kann die App den ältesten Kontakt ersetzen, der kein Favorit ist. Markiere die Leute, die du behalten willst, als Favoriten.

Mehr dazu: [ein Kontakt erscheint nicht](/support/add-contact/#missing).

## Kann ich einen Absender oder einen Kanal blockieren oder stummschalten? {#block-or-mute}

Einen Kanal, den du hinzugefügt hast, stoppst du, indem du ihn von deinem Companion entfernst. Ohne den Schlüssel kann dein Companion den Kanal nicht lesen, also bleibt er still. Füge den Kanal wieder hinzu, wenn du ihn zurückhaben willst.

Die Companion-Firmware führt in 1.19.0 keine Sperrliste für einen einzelnen Absender. Müll in einem Kanal wird auf den Repeatern gestoppt, die ihn weitergeben. Der Besitzer eines Repeaters kann einen Kanal oder einen Pfad mit dem Paketfilter sperren.

Mehr dazu: [Was ist der Spam, und kann ich ihn blockieren?](/support/messages-and-channels/#spam)

## Kann ich 1 Gerät mit 2 Telefonen nutzen, oder 2 Geräte? {#several-devices}

Ein Companion hält 1 Bluetooth-Verbindung zur selben Zeit. Trenne das erste Telefon, dann kann sich das zweite verbinden. Dein Schlüssel, deine Kontakte und Kanäle sind auf dem Companion gespeichert, also zeigt das zweite Telefon dieselben.

Eine Nachricht wird einmal an die App übergeben. Was das erste Telefon abgeholt hat, erscheint nicht auf dem zweiten.

2 Companions sind 2 Knoten im Mesh. Jeder hat seinen eigenen Schlüssel, seine Kontakte und Kanäle, egal mit welcher App du ihn verbindest.

Mehr dazu: [eine App zur selben Zeit](/apps/#connection).

## Kostet die App etwas? {#app-cost}

Die App ist kostenlos, und zum Schreiben musst du nichts kaufen. Auf Android und iPhone entfernt 1 In-App-Kauf die Wartezeit, wenn du einen Repeater oder Room Server über Funk verwaltest. In den Versionen für Windows und macOS ist das kostenlos freigeschaltet.

Die Firmware auf deinem Board ist kostenlos und Open Source.

Mehr dazu: [was die App kostet](/apps/#cost).

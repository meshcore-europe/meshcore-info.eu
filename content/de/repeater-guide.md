---
title: Repeater-Leitfaden
lead: Ein hoch platzierter Repeater gibt Nachrichten für alle in seiner Umgebung weiter, über eine ganze Stadt oder ein ganzes Tal. Such dir einen Standort, versorge ihn mit Solarstrom, richte ihn ein und halte dich an die gesetzlichen Vorgaben.
description: 'Einen MeshCore-Repeater in Europa planen, mit Strom versorgen, konfigurieren und legal betreiben: Standortwahl, Solarauslegung, CLI-Einstellungen, Sendeleistung und Duty-Cycle-Grenzen bei 868 MHz.'
eyebrow: 868 MHz · bis 500 mW · lizenzfrei
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00c4be8b'
  seeded: '2026-12-28'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', '31696fe2', '29faa3e7', '12436b2b', 'b9991666', '6011f584', 'b6f31ccc', '107fb99a', 'b174bbb7', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', '900b7129', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '841c9a95', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '1cf814f7', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '19f7f037', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeater tragen das Mesh. Companions, also die Funkgeräte, mit denen du Nachrichten schreibst, geben keine Nachrichten weiter. Ohne Repeater erreichst du darum nur die Leute in direkter Reichweite. Ein Repeater am richtigen Ort erweitert das Mesh für alle in seiner Umgebung. Dieser Leitfaden bezieht sich auf die MeshCore-Firmware 1.19.0.

Sprich vor dem Start mit deiner [lokalen Gruppe](/community/). Sie weiß, wo die
Abdeckung fehlt, welches [Preset deine Gegend nutzt](/guides/settings/) und wie man
Repeater benennt. Schau auf den [Abdeckungskarten](/map/) nach Repeatern in deiner
Nähe und sag Hallo in den öffentlichen oder lokalen [Kanälen](/guides/channels/).

## Brauchst du einen? {#need}

Ein Repeater gibt jede Flood-Nachricht weiter, die er empfängt. Alle Repeater in
Reichweite teilen sich dieselbe Sendezeit. Wo das Mesh dich schon erreicht, bringt
ein weiterer Repeater mehr Verkehr, aber keine Abdeckung. Ein hoch platzierter Companion,
etwa am Dachbodenfenster oder auf dem Balkon, kann schon alles sein, was du brauchst.

Mehr Repeater an einem Ort teilen sich die Arbeit nicht. Jeder, der eine
Nachricht hört, sendet sie nach einer kurzen zufälligen Wartezeit erneut. Mit 5
Repeatern in Reichweite zueinander geht eine Nachricht 6-mal raus, und jeder
Repeater verbraucht dafür seinen eigenen [Duty Cycle](#duty-cycle). Ein sechster
Repeater dort lässt keine zusätzliche Nachricht durch; er fügt nur eine siebte
Aussendung hinzu. Repeater schaffen nur dort Platz, wo sie verschiedene
Nachrichten tragen: wo sie sich nicht hören, oder in verschiedenen
[Regionen](/guides/settings/#traffic). Warum ein eigenes Backbone mit Zellen
drumherum das noch nicht löst, steht bei [Hub and Spoke](/guides/hub-and-spoke/).

Stell einen Repeater dort auf, wo Abdeckung fehlt:

- Die [Abdeckungskarten](/map/) zeigen keinen Repeater in deiner Nähe oder nur
  solche, die dein Companion nicht empfängt.
- Deine lokale Gruppe sagt, dass die Gegend einen braucht.

Eine Karte zeigt, wo Repeater stehen, aber nicht, ob dein Companion sie erreicht.
Prüf das, bevor du dich entscheidest:

- **Knoten in der Nähe suchen.** Dieses Werkzeug in der MeshCore-App bittet die
  Repeater in direkter Reichweite um eine Antwort. Es zeigt, wie gut dich jeder
  einzelne hört. Dein Companion braucht dafür Firmware 1.10.0 oder neuer.
- **Lauf die Gegend ab.** Nimm deinen Companion mit, pinge die Repeater an
  und schick Testnachrichten. Wo sie nicht mehr durchkommen, fehlt die
  Abdeckung.
- **Verfolge eine Testnachricht.** Schick eine Nachricht in einem Kanal und schlag sie
  in einem [Analyser](/map/) nach. Er zeigt, welche Repeater sie weitergegeben haben.

In einer belebten Gegend hört dein Repeater viele andere. Dann kann eine niedrigere
[Sendeleistung](#erp) reichen. Sie verhindert auch, dass dein Repeater weit entfernt
zusätzlichen Verkehr erzeugt.

## Standort wählen {#site}

Höhe schlägt Leistung. LoRa auf 868 MHz kommt bei freier Sichtlinie am weitesten.
Hügel, Gebäude und dichte Bäume kosten weit mehr Reichweite, als ein paar
zusätzliche Milliwatt zurückholen.

- **Geh nach oben.** Ein Dach, ein Mast, ein hohes Gebäude oder ein Hügel deckt viel mehr ab als eine Fensterbank. Schon ein paar Meter über den umliegenden Dächern helfen. Beispiele sind die [Standorte, die DTIS nutzt](https://www.dtis.io/locaties), in den Niederlanden: 30 Repeater, 10 bis 208 m hoch. In Drenthe steht ein Repeater auf dem [Fernsehturm von Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Halte die Antenne frei.** Montiere sie über Dachkanten, weg von Metall, Dachrinnen und anderen Antennen.
- **Drinnen kostet Reichweite.** Ein Repeater auf dem Dachboden oder auf dem Balkon funktioniert, mit weniger Reichweite. Wände und das Dach nehmen Signal weg, und Metall blockiert es: Folie in der Dämmung, Solarmodule, ein Metalldach. Teste zuerst mit einem Companion an der Stelle. Erreicht er nur Repeater, die du schon erreichst? Dann bringt ein Repeater dort mehr Verkehr und keine Abdeckung.
- **Prüfe die Sicht.** Werkzeuge wie [HeyWhatsThat](https://www.heywhatsthat.com/) zeigen, was von einem Standort aus zu sehen ist. Die MeshCore-App [berechnet, was ein Repeater dort erreichen kann](#check-site).
- **Lass Freiraum.** Eine Funkstrecke braucht freien Raum um die direkte Linie, nicht nur die Linie selbst. Bei 868 MHz sind das ungefähr 20 m um die Mitte einer Strecke von 5 km. Über 20 km sind es ungefähr 40 m.
- **Frag um Erlaubnis.** Hol die Zustimmung des Eigentümers für das Dach oder den Mast ein, und vereinbare, wie du für die Wartung zum Repeater kommst. Schick ihm [Ein Repeater auf deinem Gebäude](/guides/host-a-repeater/). Die Seite beantwortet seine Fragen und hat eine kurze Vereinbarung zum Unterschreiben.

### Standort in der App prüfen {#check-site}

Ab Version 1.33 hat die MeshCore-App diese Werkzeuge im Menü unter
**Tools**. Sie funktionieren ohne verbundenes Funkgerät.

- **Line of Sight** zeichnet das Gelände zwischen 2 Punkten und den Raum, den
  das Signal darüber braucht. Drück lange auf 2 Punkte auf der Karte oder tippe
  auf Repeater.
- **Antenna Coverage** zeigt auf der Karte, was eine Antenne an 1 Punkt erreichen
  kann. Drück lange auf einen Punkt oder tippe auf einen Repeater. Füg weitere
  Punkte hinzu, um Standorte zu vergleichen.

Am Computer wählst du **Add Point** im Menü des Werkzeugs und gibst die Koordinaten ein.

Beide Werkzeuge gehen anfangs von einer Antennenhöhe von 5 m an deinem Standort aus. Stell deshalb in den Einstellungen des Werkzeugs die Höhe ein, die du planst. Antenna Coverage geht anfangs von einer Empfangsantenne auf 1 m aus. Ohne verbundenes Funkgerät startet Line of Sight mit 915 MHz: Stell in seinen Einstellungen die Frequenz deines [Presets](/guides/settings/) ein.

Die Werkzeuge rechnen mit Höhendaten und testen dein Funkgerät nicht. Prüf Bäume
und neue Gebäude selbst. Geh dann mit einem Companion an den Ort und schau, welche
Repeater er empfängt.

Eine [Messung in Bonn](https://github.com/mclab-hbrs/lora-bonn) zeigt, warum.
Sensoren auf Müllwagen schickten 230 Tage lang LoRa-Nachrichten an 9 Empfänger
auf Dächern. Bei gleicher Entfernung unterschied sich das Signal von Straße zu
Straße oft um das Zehnfache. Eine Berechnung mit genauen Höhendaten sagte es
nicht besser voraus als eine einfache Formel. Die meisten Nachrichten kamen aus
etwa 3 km an, die weiteste aus 13 km, mit LoRaWAN-Einstellungen statt denen von
MeshCore.

![Line of Sight in der MeshCore-App: das Gelände zwischen 2 Punkten und der Raum, den das Signal darüber braucht](/media/guides/line-of-sight.webp)

![Antenna Coverage in der MeshCore-App: auf einer Karte der Bereich, den eine Antenne auf einem Hügel erreichen kann](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Nimm ein sparsames nRF52-Board wie das [Heltec T114](/devices/), RAK WisBlock oder den SenseCAP Solar Node. ESP32-Boards brauchen mehr Strom (die Geräteseite markiert sie mit Hoch), und das macht den Betrieb mit Solar schwer.
- **Antenne.** Nimm eine Antenne für 868 MHz, senkrecht montiert. Der [Antennen-Ratgeber](/guides/antenna/) behandelt Typen, Stecker, Kabel und Montage. Der Antennengewinn zählt zur gesetzlichen Leistungsgrenze, siehe [Gesetzliche Grenzen](#legal).
- **Kabel.** Halte Koaxialkabel kurz, oder nimm dämpfungsarmes Kabel. Bei 868 MHz können ein paar Meter dünnes Kabel die Hälfte deiner Leistung kosten.
- **Gehäuse.** Eine wetterfeste Box (IP65 oder besser) mit Kabelverschraubung, einer Entlüftung oder einem Ablaufloch gegen Kondenswasser, und einer hellen Farbe oder einem Sonnenschutz. Akkus leiden unter Hitze und lassen sich unter dem Gefrierpunkt nicht laden. Für ein gedrucktes Gehäuse fragst du deine [lokale Gruppe](/community/) nach einer Druckdatei, die zu deinem Board passt.
- **Blitz.** Eine Antenne auf einem Dach ist ein Ziel. Halte dich an die örtlichen Regeln für die Erdung, oder montiere sie dort, wo ein Einschlag die Leitungen des Gebäudes nicht erreicht.
- **Sensoren.** Ein Sensor wie ein BME280 (Temperatur, Luftfeuchte, Luftdruck) oder ein INA3221 (Spannung und Strom) wird über I2C angeschlossen: 4 Adern für 3.3 V, Masse, SDA und SCL. Die Pins sind je nach Board verschieden. Die Firmware sucht beim Start nach den Sensoren, mit denen sie gebaut wurde, an deren üblicher Adresse: 0x76 für einen BME280, 0x42 für einen INA3221. Nicht der Build jedes Boards enthält jeden Sensor.

**Komplette Aufbauten ansehen.** Die tschechische Community listet
[Repeater-Aufbauten](https://meshcore.cz/en:hardware:stavby) mit Teilen,
Preisen und einer Einschätzung des Brandrisikos. Es sind Beispiele, und das Wiki hat sie
nicht geprüft. Akkus können in Brand geraten: Bau nur dann selbst einen, wenn du dich mit
Elektronik auskennst.

## Strom und Solarauslegung {#power}

Ein Solar-Repeater muss die dunkelsten Wochen des Winters überstehen.
Schalte zuerst den Stromsparmodus ein: Nach `powersaving on` schläft der Repeater
zwischen den Paketen. Das funktioniert auf nRF52-Boards und auf ESP32-Boards,
deren Firmware keine Bridge hat. Dimensioniere dann Akku und Solarpanel:

1. **Miss den Verbrauch.** Häng den konfigurierten Repeater für einen Tag an ein
   USB-Strommessgerät. Lies die verbrauchte Energie in Wattstunden (Wh) ab. Der
   Verkehr in deiner Gegend verändert den Wert, miss also möglichst vor Ort.
2. **Plan Reserve ein.** Leg die Akkukapazität für mindestens 5 bis 7 Tage ohne
   brauchbare Sonne aus.
3. **Ermittle deine Wintersonne.** Das kostenlose
   [PVGIS-Tool](https://re.jrc.ec.europa.eu/pvg_tools/en/) der EU zeigt für jeden
   Standort, wie viel Energie ein Panel pro Monat liefert. Nimm den Monat mit der
   wenigsten Sonne.
4. **Leg das Panel aus.** Das Panel muss im schlechtesten Monat den Tagesverbrauch
   ersetzen, mit Spielraum für Ladeverluste.

Ein Rechenbeispiel mit angenommenen Werten: Ein Repeater, der 1 Wh pro Tag
verbraucht, braucht für eine Woche Reserve einen Akku mit mindestens 7 Wh. Das sind
etwa 2 Ah nutzbare Kapazität bei 3,7 V. Liefert ein 1-W-Panel an deinem Standort
laut PVGIS im Dezember 0,5 Wh pro Tag, brauchst du mindestens ein 2-W-Panel. Mit
3 bis 5 W hast du Reserve für Wolken, Schnee und Alterung.

### Panel neigen {#panel}

Die Wintersonne steht tief, deshalb fängt ein flach liegendes Panel wenig Licht ein. Richte es
nach Süden aus und neige es um 60 bis 70°. Schnee rutscht dann auch schneller ab.

So viel liefert jedes Watt Panelleistung an einem durchschnittlichen Tag im Dezember:

| Ort | Flach | 60° geneigt |
| --- | --- | --- |
| Rom | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Berechnet mit PVGIS 5.2 für ein nach Süden ausgerichtetes Panel und 14 % Verluste. Bäume,
Gebäude und Schnee senken diese Werte. Zuletzt geprüft: 3. Dezember 2026.

**Im hohen Norden** bringt die Sonne einen Repeater nicht über den Winter. Bei
Tromsø liefert sie im Dezember und Januar nichts, egal in welchem Winkel. Wähl einen
Standort mit Netzstrom oder rechne damit, dass der Repeater ausfällt, bis die Sonne zurück ist.

### Panel passend zum Board wählen {#panel-voltage}

Zu hohe Spannung kann den Solareingang eines Boards zerstören. Prüf den Grenzwert deines Boards, bevor du ein Panel kaufst:

- Die Basisplatine RAK19007 verträgt
  [höchstens 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Für das Heltec T114 empfiehlt Heltec
  [ein Panel mit etwa 5 V](https://heltec.org/project/mesh-node-t114/).
- Das Heltec MeshSolar braucht ein Panel mit
  [18 bis 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Ein 12-V-Panel braucht einen passenden Laderegler zwischen Panel und Akku.

## Einrichten {#config}

**Flashen.** Nutze den [Flasher](/firmware/flasher/) und wähle **Repeater** als Rolle deines Boards. Die Schritte zum Flashen stehen bei [Erste Schritte](/get-started/#flash).

**Über USB einrichten.** Lass den Repeater am Computer und öffne die [serielle Konsole](/firmware/console/) auf dieser Seite, oder [config.meshcore.io](https://config.meshcore.io). Du kannst auch jedes serielle Terminal mit 115200 Baud nutzen. Die wichtigsten Befehle:

| Was | Befehl |
|---|---|
| Admin-Passwort ändern | `password <new password>` |
| Passwort für Gäste, die seinen Status lesen können | `set guest.password <password>` |
| Passwort, um auch seine Sensoren zu lesen, ab 1.19 | `set ro.password <password>` |
| Namen vergeben | `set name <name>` |
| Funk-Preset: Frequenz, Bandbreite, SF, CR (wirkt nach Neustart) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Duty-Cycle-Grenze in Prozent | `set dutycycle 10` |
| Sendeleistung des Funkchips in dBm | `set tx <dBm>` |
| Position, damit er auf Karten erscheint | `set lat <degrees>` und `set lon <degrees>` |
| Kontaktdaten für andere Betreiber | `set owner.info <text>` |
| Stunden zwischen Flood-Adverts, die das ganze Mesh hört | `set flood.advert.interval <hours>` |
| Jetzt ankündigen | `advert` |
| Neu starten | `reboot` |

Das Standard-Admin-Passwort ist `password`. Wer sich damit anmeldet, wird Admin.
Ändere es, bevor der Repeater auf Sendung geht.

Das Gastpasswort ist anfangs leer. Dann kann sich jeder ohne Passwort als Gast
anmelden und den Status und die Nachbarn des Repeaters abrufen. Jede Anfrage
erzeugt Verkehr im Mesh. Leg ein Gastpasswort fest und gib es den Leuten, die es
brauchen.

Seit 1.19 kann ein Repeater zusätzlich ein Nur-Lese-Passwort haben. Wer sich damit
anmeldet, liest auch die Sensoren des Repeaters, ändert aber nichts. Anfangs ist es
leer, und solange kann es niemand nutzen. Die 3 Passwörter müssen sich voneinander
unterscheiden.

**Sende wenige Adverts.** Ein Repeater gibt auch ohne Adverts weiter. Seine Adverts
bringen ihn nur in die Kontaktlisten anderer Leute. Ein Flood-Advert verbreitet sich wie
eine erste Nachricht: Jeder Repeater, der es hört, sendet es erneut. Standardmäßig
geht das über bis zu 8 Hops. Ein Repeater sendet standardmäßig alle 47 Stunden einen.
Schalte ihn mit `set flood.advert.interval 0` ab, es sei denn, deine
[lokale Gruppe](/community/) wünscht ihn. Behältst du ihn, sind 168 Stunden das längste
Intervall. Ein Zero-Hop-Advert erreicht nur Knoten in direkter Reichweite und kostet
eine Aussendung. Ein neuer Repeater sendet alle 2 Minuten einen, bis du eine Einstellung
speicherst. Willst du sie behalten, stell `advert.interval` auf 60 bis 240 Minuten.

**Lass die Verzögerungen in Ruhe.** `txdelay` (0.5) und `direct.txdelay` (0.3) legen die zufällige Wartezeit fest, bevor dein Repeater ein Paket weitersendet, damit 2 Repeater, die dasselbe Paket gehört haben, nicht im selben Moment senden. `rxdelay` (0, aus) ist experimentell. Ändere sie nur, wenn die [Einstellungen deines Gebiets](/guides/settings/) einen anderen Wert nennen.

**Namen wählen.** Benenne ihn so, wie deine lokale Gruppe ihre Repeater benennt.
Ohne Gruppe schreib das Land, den Ort und einen kurzen Namen hinein, etwa
`DE-63477-MUF1`. Andere Betreiber sehen dann, wo der Repeater steht. Ein Name
fasst bis zu 31 Bytes, und in ein Advert, das auch eine Position enthält, passen 23.

**Nutze das Preset deiner Gegend.** [Empfohlene Einstellungen](/guides/settings/) nennt die Werte für `set radio` pro Land. Mit anderen Werten hört dein Repeater das Mesh nicht. Für EU/UK (Narrow) lautet der Befehl `set radio 869.618,62.5,8,8`.

**Uhr stellen.** Ohne Uhrenmodul (RTC) verliert ein Repeater bei jedem Stromausfall
die Uhrzeit und fängt wieder bei Mai 2024 an. Im laufenden Betrieb driftet seine Uhr außerdem:
Sie geht immer weiter vor oder nach. Stell die Uhr deshalb ab und zu: Melde dich
in der App per Fernzugriff an und nutze `clock sync`, oder stell die Zeit per USB.
Mit einem RTC-Modul musst du das selten tun: Es hält die Zeit auch bei Stromausfällen
und driftet viel weniger. Die Firmware erkennt ein DS3231-, RV3028-, PCF8563- oder
RX8130-Modul von selbst.

**Ein Board mit GPS** stellt beides für dich ein. Nach `gps on` holt sich der Repeater
alle 30 Minuten die Zeit vom GPS, und `gps setloc` überträgt seine Position in
`lat` und `lon`. Das GPS verbraucht Strom, solange es eingeschaltet ist. Im Solarbetrieb
führst du `gps setloc` einmal am Standort aus und schaltest das GPS mit `gps off` ab. Die
Uhr musst du dann wieder mit `clock sync` stellen. Seit 1.19 weckt `gps period 1h` das GPS einmal
pro Stunde, statt es dauerhaft eingeschaltet zu lassen.

**Aus der Ferne verwalten.** Sobald er im Mesh ist, meldest du dich in der
MeshCore-App mit dem Admin-Passwort an. Dort liest du seinen Status ab und nutzt
dieselben Befehle über Funk. Manche Befehle funktionieren nur per USB, etwa
`set freq` und der Werksreset `erase`.

**Identität behalten.** Gib vor einem Erase per USB `get prv.key` ein. Bewahr den
angezeigten privaten Schlüssel sicher auf. Nach dem Erase bekommt der Repeater mit
`set prv.key <key>` und einem `reboot` seine alte Identität zurück. Knoten, die ihn
kennen, finden ihn dann unter demselben Präfix.

Die vollständige Befehlsliste steht in der
[MeshCore-CLI-Referenz](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Über Funk aktualisieren {#update}

Sobald der Repeater hoch oben hängt, aktualisierst du ihn vom Boden aus. Melde dich
in der MeshCore-App mit dem Admin-Passwort an, öffne seine Kommandozeile und gib
`start ota` ein. Unten folgen die Schritte für nRF52- und ESP32-Boards. Jedes andere Board antwortet mit `Error`:
Aktualisiere es per USB.

**nRF52-Boards** wie RAK, Heltec T114, Seeed XIAO und SenseCAP Solar:

1. Lade im [Web-Flasher](https://flasher.meshcore.io) die **ZIP**-Datei der neuen
   Firmware für dein Board herunter.
2. Gib `start ota` ein. Der Repeater antwortet mit `OK` und erscheint per Bluetooth
   als `<board>_OTA`, zum Beispiel `RAK4631_OTA`.
3. Öffne auf deinem Handy die App nRF Device Firmware Update, wähl die ZIP-Datei
   und den Repeater und starte den Upload. Das dauert ein paar Minuten.

Installier den [OTAFIX-Bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
auf einem nRF52-Board, bevor es nach oben kommt. Mit dem Standard-Bootloader kannst du
ein fehlgeschlagenes Update nur per USB reparieren. Mit OTAFIX fällt das Board in
den Update-Modus zurück, und du versuchst es noch mal per Bluetooth.
`get bootloader.ver` zeigt, welchen Bootloader ein Board hat: Mit OTAFIX steht in der
Antwort `OTAFIX`.

Nach einem Update zeigt `ver` die Firmware-Version, die jetzt läuft.

**ESP32-Boards** wie Heltec V3 und V4:

1. Lade aus dem Web-Flasher die **nicht zusammengeführte** `.bin`-Datei für dein Board herunter:
   die Datei ohne "merged" im Namen.
2. Gib `start ota` ein. Der Repeater öffnet ein WLAN namens `MeshCore-OTA`
   und antwortet mit der Adresse seiner Upload-Seite.
3. Verbinde in WLAN-Reichweite dein Handy oder deinen Laptop mit diesem Netz, öffne
   die Adresse und lade die Datei hoch.

Dieses Netz ist nur für den Upload da. Ein Repeater mit Standard-MeshCore meldet sich nicht in deinem eigenen WLAN an.

## Gesetzliche Grenzen {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Die europäischen Presets von MeshCore liegen im Teilband **869.40-869.65 MHz**. In
der EU, im Vereinigten Königreich, in der Schweiz und in Norwegen steht es
Funkanwendungen mit geringer Reichweite ohne Lizenz offen, innerhalb dieser Grenzen:

- höchstens **500 mW e.r.p.** Strahlungsleistung;
- höchstens **10% Duty Cycle**: höchstens 360 Sekunden Sendezeit pro Stunde und
  Gerät. Alternativ darf ein Gerät Listen-before-Talk mit adaptiver Frequenzagilität
  nach ETSI EN 300 220-2 nutzen;
- das ganze Signal, höchstens 250 kHz breit, muss im Teilband bleiben.

Das Band ist geteilt: Du darfst lizenzierte Dienste nicht stören, und andere
dürfen dich stören.
Das Funkgerät muss eine CE-Kennzeichnung tragen (in Großbritannien CE oder UKCA).
{{< /callout >}}

Quellen: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
Anhang 1, Band h1.7;
[Entscheidung 2006/771/EG der Kommission](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
und ihre Änderungen;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
Band O.

### Leistung: e.r.p. und deine Antenne {#erp}

Die Grenze gilt für die *abgestrahlte* Leistung, gemessen gegen eine einfache
Dipolantenne (e.r.p.). Der Antennengewinn zählt mit, der Kabelverlust zieht ab.
Hersteller geben den Antennengewinn in dBi an. Das sind 2.15 dB mehr als derselbe
Gewinn in dBd (bezogen auf einen Dipol). Halte diese Summe bei höchstens 27 dBm
(500 mW):

> Sendeleistung (dBm) + Antennengewinn (dBi) − Kabelverlust (dB) − 2.15 ≤ 27

- Ein Board sendet 22 dBm über 1 dB Kabelverlust in eine 5-dBi-Antenne:
  22 + 5 − 1 − 2.15 = 23.85 dBm, etwa 240 mW e.r.p. Das liegt innerhalb der Grenze.
- Ein Board mit einem 30-dBm-Verstärker (1 W) an einer 3-dBi-Antenne:
  30 + 3 − 2.15 = 30.85 dBm, etwa 1.2 W e.r.p. Das liegt über der Grenze. Senk die
  Sendeleistung.

`set tx` legt die Ausgangsleistung des LoRa-Chips in dBm fest. Der SX1262-Chip
selbst schafft höchstens 22 dBm. Die Firmware prüft den eingegebenen Wert nicht.
Boards mit zusätzlichem Verstärker, etwa der Heltec V4 oder die Station G2, senden
mit viel mehr Leistung als dem eingestellten Wert. Prüf die Tabelle des Herstellers,
bevor du den Wert einstellst, und fang niedrig an.

### Duty Cycle {#duty-cycle}

Ein Repeater sendet für alle in seiner Umgebung. Deshalb verbraucht er seine
Sendezeit schneller als ein Companion. Der Duty-Cycle-Begrenzer von MeshCore steht
standardmäßig auf 50%, mehr als dieses Band erlaubt. Stell ihn auf jedem Repeater
auf 10%:

```text
set dutycycle 10
```

### Frequenzgenauigkeit {#frequency}

Der Kanal EU/UK (Narrow), 869.618 MHz mit 62.5 kHz Bandbreite, reicht bis
869.649 MHz: weniger als 1 kHz unter der Obergrenze des Teilbands. Das Signal
muss bei jeder Temperatur im Band bleiben. Dafür braucht das Board einen
temperaturkompensierten Quarz (TCXO). Fast jedes aktuelle Board hat einen;
ältere Boards ohne, etwa der Heltec V2, driften zu weit, um bei 62.5 kHz
zuverlässig zu funktionieren.

### Hinweise nach Ländern {#countries}

- **EU-Mitgliedstaaten** müssen dieses Teilband zu diesen Bedingungen bereitstellen
  (Entscheidung 2006/771/EG, Artikel 3).
- **Vereinigtes Königreich:** dieselben Grenzen, in Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Schweiz und Liechtenstein:** dieselben Grenzen, in BAKOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norwegen:** dieselben Grenzen, in der
  [Verordnung über Allgemeinzuteilungen](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Diese Hinweise sind keine Rechtsberatung. Regeln ändern sich. Frag im Zweifel bei
deiner nationalen Regulierungsbehörde nach.

## Checkliste für die Installation {#checklist}

Bevor du den Repeater montierst, geh die
[Repeater-Checkliste](/guides/repeater-checklist/) durch. Sie nennt jeden Prüfpunkt
und den Befehl, der ihn anzeigt.

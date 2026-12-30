---
title: Einen Repeater aufstellen
lead: 'Häufige Fragen zum Aufstellen eines MeshCore-Repeaters: der Standort, die Antenne, Kabel und Filter, Solar und Akku, der Mast, Blitz, Erlaubnis und das Gesetz. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Häufige Fragen zum Aufstellen eines MeshCore-Repeaters: Ist dein Standort geeignet, welche Antenne, Kabel und Stecker, Filter, Solarmodul und Akku, Mast und Blitz, Erlaubnis und die gesetzlichen Grenzen. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '7960fc4f'
  seeded: '2026-12-30'
  fields: {title: '6ce5c0a9', lead: 'dabffe91', description: 'f7753529'}
  sections: ['83a99ea7', 'c1196755', '7d917582', 'b1612dbf', '95903c5f', '07a8e569', 'd4cf9664', 'c3179336', 'b256e51f', '3318ff4d', 'c30b600f', '46c59723', 'e13fce47']
  blocks: ['83a99ea7', 'baed9485', '2d7ca0cd', '869df86f', '456c9f7b', 'd5fa69d4', '1146e66b', 'cc1fa03b', 'bf78bfa0', '7ff26d64', 'd5fa69d4', 'fa33ec43', 'f9c5eeb3', '0ccfb4c1', '030679f3', '08a004e1', 'ec891a5c', 'a4d66c1a', 'b9b484f7', '5020ebfa', '43a5bb24', '5ad10e5c', 'c6c21fb0', '1e3e7859', '135171e2', '72cee0d6', '2494abed', 'b96d0c47', '5faa7f7b', '1b5abffb', '0d9f0ad1', 'a25d312a', '8266dafc', 'ae9eb363', '40945e30', '7f340de1', 'dd7dcf2c', '6c548025', 'e26bcc43', 'cc98813c', '70ae3713', 'd92283c4', '42ac6bee', '1a28b511', 'd3c3749c', '70ae3713', '0e7b74f6', '68ee171c', 'bbb03692', 'df8edc77', '6ad1a84c', '8352036b', '3809eb46', '9e291514']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Ist mein Standort geeignet, und ist ein Repeater dort sinnvoll? {#suitable-spot}

Höhe schlägt Leistung. Ein Repeater braucht freie Sicht: Ein Dach, ein Mast oder ein Hügel deckt viel mehr ab als eine Fensterbank. Antenna Coverage in der MeshCore-App zeigt auf einer Karte, was eine Antenne an deinem Standort erreichen kann.

Frag dich dann, ob der Standort einen braucht. Wo das Mesh dich schon erreicht, bringt 1 weiterer Repeater mehr Verkehr und keine Abdeckung. Ein zweiter Repeater neben dem ersten lässt keine zusätzliche Nachricht durch, denn beide senden jede Nachricht noch einmal.

Teste es mit einem Companion am Standort. Discover nearby nodes in der App zeigt, welche Repeater dich hören. Ein Repeater ist dort sinnvoll, wo eine [Abdeckungskarte](/map/) keinen zeigt, oder nur solche, die dein Companion nicht erreicht.

Mehr dazu: [Standort wählen](/repeater-guide/#site).

## Funktioniert ein Repeater drinnen, auf dem Dachboden oder auf dem Balkon? {#repeater-indoors}

Er funktioniert, mit weniger Reichweite. Wände und das Dach nehmen Signal weg, und Metall blockiert es: Folie in der Dämmung, Solarmodule, ein Metalldach. Ein Balkon schaut nur in eine Richtung.

Teste, bevor du ihn aufstellst. Stell einen Companion an die Stelle und schau, welche Repeater ihn hören. Erreicht er nur die Repeater, die du auch vom Schreibtisch aus erreichst? Dann bringt ein Repeater dort mehr Verkehr und keine Abdeckung, und ein Companion am Dachfenster ist alles, was du brauchst.

Erreicht die Stelle Repeater, die einander nicht hören? Dann hilft es. Draußen und über der Dachkante hilft es mehr.

Mehr dazu: [Standort wählen](/repeater-guide/#site).

## Welche Antenne nehme ich? {#which-antenna}

Nimm für einen Repeater, der eine Stadt versorgt, eine kollineare Glasfaserantenne für 868 MHz. Sie steht senkrecht auf einem Mast und hat Gewinn rund um den Horizont.

Wähle den Gewinn nach deiner Umgebung. Ungefähr 3 dBi passen zu Hügeln, Tälern und einer dichten Stadt, denn die hohe Keule erreicht Knoten über und unter dir. 5 bis 6 dBi passen zu Vororten und niedrigen Dächern. 8 bis 10 dBi passen zu flachem, offenem Land. Über 7 dBi geht ein Board mit 22 dBm über die gesetzliche Grenze, senke dann also die Sendeleistung.

Auf einem Companion reicht die Antenne, die beim Board dabei war.

Mehr dazu: [Antennentypen für einen Repeater](/guides/antenna/#types).

## Wie lang darf das Kabel sein, und welchen Stecker brauche ich? {#cable-and-connector}

So kurz, wie du es machen kannst. Kabel kostet Signal in beide Richtungen, und 3 dB sind die Hälfte deiner Leistung. 3 Meter dünnes RG174 verlieren das schon. Über 5 Meter verliert LMR-400 0.6 dB und RG58 2.2 dB.

Montiere das Board also mit einem kurzen Pigtail an der Antenne, oder lege dickes Kabel dorthin. Bestelle die Antenne mit dem Stecker, den dein Board hat. SMA und RP-SMA sehen gleich aus und passen nicht zueinander. Eine Glasfaserantenne hat einen N-Stecker, ein Repeater braucht also 1 Adapter oder Pigtail von N auf SMA.

Mehr dazu: [Kabeldämpfung](/guides/antenna/#cable).

## Brauche ich einen SAW- oder Hohlraumfilter, und welchen? {#filter-needed}

Nur wenn dein Knoten neben einem starken Sender weniger hört, als er sollte, zum Beispiel neben einem Mobilfunkmast auf demselben Dach. Ein Filter zwischen Funkgerät und Antenne lässt dein Band durch und sperrt den Rest. Er kostet auch Signal, ein Knoten an einem ruhigen Standort ist also ohne besser dran.

Ein SAW-Filter ist klein und passt zu einem Knoten mit wenig Leistung: Ein guter verträgt 500 mW. Ein Hohlraumfilter dämpft weniger und verträgt mehrere Watt. Prüfe 2 Dinge im Datenblatt: Seine Eingangsleistung muss über deiner Sendeleistung liegen, und sein Durchlassbereich muss die Frequenz deines Presets enthalten.

Mehr dazu: [Filter](/guides/antenna/#filters).

## Wie messe ich meine Antenne, und welches Messgerät brauche ich? {#measure-antenna}

Das geht mit einem NanoVNA: einem Analyzer im Taschenformat, der zeigt, auf welche Frequenz eine Antenne abgestimmt ist. Der NanoVNA-H misst bis 1.5 GHz, und das deckt 868 MHz ab.

Kalibriere ihn für 800 bis 950 MHz mit den Teilen aus seinem Set. Schließe die Antenne über den Adapter an, den sie später nutzt, und halte sie senkrecht und weg von deinem Körper. Lies dann die SWR-Kurve. Die Senke muss auf der Frequenz deines Presets liegen, 869.618 MHz für EU/UK (Narrow). Eine Senke weit daneben heißt, die Antenne ist für ein anderes Band gemacht.

Mehr dazu: [eine Antenne mit einem NanoVNA prüfen](/guides/antenna/#nanovna).

## Geht mein Gerät kaputt, wenn ich die Antenne tausche, während es an ist? {#swap-antenna}

Das kann passieren. Ein LoRa-Funkgerät, das ohne Antenne sendet, kann seinen eigenen Chip beschädigen. Ein Repeater sendet jedes Mal, wenn er eine Nachricht weitergibt, du kannst also keinen sicheren Moment wählen.

Schalte den Knoten aus, tausche die Antenne, und schalte ihn wieder ein. Dasselbe gilt für ein neues Board: Schließe die Antenne an, bevor du den Strom anschließt.

Mehr dazu: [die Antenne an deinem Companion](/guides/antenna/#companion).

## Wie groß müssen Modul und Akku sein, und reicht es über den Winter? {#solar-and-battery}

Lege beides für den dunkelsten Monat aus. Miss zuerst, was dein Repeater an einem Tag verbraucht, mit einem USB-Leistungsmesser. Plane den Akku für 5 bis 7 Tage ohne Sonne. Schlag dann deine Wintersonne in PVGIS nach, dem kostenlosen Werkzeug der EU, und wähle das Modul so, dass es in diesem Monat den Verbrauch eines Tages ersetzt.

Ein Beispiel mit angenommenen Zahlen: Bei 1 Wh am Tag brauchst du einen Akku mit 7 Wh. In Amsterdam liefert 1 W Modul 1.08 Wh an einem durchschnittlichen Dezembertag, wenn es um 60° geneigt ist, und 0.37 Wh, wenn es flach liegt. Nimm ein Modul mit Reserve für Wolken und Schnee.

Nimm ein nRF52-Board und schalte `powersaving on` ein. Im hohen Norden trägt die Sonne einen Repeater nicht durch den Winter. Richte das Modul nach Süden aus und prüfe, wie viel Volt der Solareingang deines Boards verträgt: Zu viel kann ihn zerstören. Auch Frost zählt: Die meisten Akkus lassen sich unter dem Gefrierpunkt nicht laden, schau also im Datenblatt nach, was deiner verträgt.

Mehr dazu: [Stromversorgung und Solar auslegen](/repeater-guide/#power).

## Wie befestige ich Mast und Antenne, und bekomme das Kabel ins Haus? {#mast-and-cable-entry}

Setze die Antenne oben auf den Mast, senkrecht, über der Dachkante und weg von Metall. Nimm eine Halterung, die für Antennenmasten gemacht ist, an einem Teil des Gebäudes, der ihn tragen kann. Ein kurzer Mast zieht im Wind weniger an seiner Halterung als ein langer.

Die einfachste Kabeldurchführung ist keine: Setze das Board in eine Box an der Antenne, mit Solar. Geht doch ein Kabel ins Haus? Nimm eine Öffnung, die es schon gibt, zum Beispiel eine Dachdurchführung. Lass das Kabel in einer Schleife unter der Durchführung hängen, damit Wasser draußen abtropft. Dichte jeden Stecker im Freien ab.

Mehr dazu: [Montage](/guides/antenna/#mounting).

## Muss ich etwas wegen Blitz und Erdung tun? {#lightning-and-earthing}

Eine Antenne auf einem Dach ist ein Ziel, also ja: Denk darüber nach, bevor du eine montierst. Die Regeln für die Erdung eines Masts sind je nach Land verschieden. Eine Elektrofachkraft oder ein Blitzschutzbetrieb kennt die Regeln, die für dich gelten.

Ein Gasableiter im Kabel leitet eine Überspannung zur Erde ab. Er schützt das Funkgerät, und dafür braucht er eine echte Erdverbindung. Hat dein Gebäude einen Blitzschutz? Lass dessen Errichter den Mast anschließen.

Ein Knoten mit Solar, ohne Kabel ins Gebäude, gibt einer Überspannung keinen Weg nach innen.

Mehr dazu: [Montage](/guides/antenna/#mounting).

## Wie bekomme ich die Erlaubnis für einen hohen Standort, und gibt es einen Musterbrief? {#permission-for-a-spot}

Frag den Eigentümer des Gebäudes, und bring etwas zum Lesen mit. Die Seite [Ein Repeater auf deinem Gebäude](/guides/host-a-repeater/) ist für den Eigentümer geschrieben. Dort steht, was aufgehängt wird, was es vom Gebäude verlangt, wie stark das Funksignal ist und was schiefgehen kann.

Auf derselben Seite steht eine Beispielvereinbarung für die 2 Parteien, dich und den Eigentümer. Sie regelt, wer vorbeikommen darf, wer für Schäden zahlt und wie der Repeater wieder abkommt. Kopiere sie, fülle sie aus und unterschreibe 2 Exemplare. Sie ist ein Beispiel und keine Rechtsberatung.

Mehr dazu: [die Vereinbarung](/guides/host-a-repeater/#agreement).

## Ist das ohne Lizenz erlaubt, mit dieser Leistung und Antenne? {#licence-needed}

Ja, in Grenzen. Die europäischen Presets liegen im Band 869.40 bis 869.65 MHz. In der EU, im Vereinigten Königreich, in der Schweiz und in Norwegen ist dieses Band ohne Lizenz frei nutzbar. Die Grenzen sind 500 mW Strahlungsleistung (e.r.p.) und ein Duty Cycle von 10%, und das Funkgerät muss ein CE-Zeichen tragen. Das folgt der ERC Recommendation 70-03, geprüft am 2. Oktober 2026.

Die Leistungsgrenze zählt, was die Antenne verlässt. Sendeleistung plus Antennengewinn, minus Kabeldämpfung, minus 2.15, muss bei 27 dBm oder darunter bleiben. Ein Board mit 22 dBm und einer Antenne mit 5 dBi bleibt darin. Ein Board mit zusätzlichem Verstärker kann darüber liegen.

Mehr dazu: [gesetzliche Grenzen](/repeater-guide/#legal).

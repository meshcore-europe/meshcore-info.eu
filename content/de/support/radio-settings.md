---
title: Funkeinstellungen
lead: 'Häufige Fragen zu den Funkeinstellungen eines MeshCore-Knotens: das Preset deines Gebiets, SF7, Coding Rate, Größe des Path Hash, Sendeleistung, Duty Cycle, Rauschen und Adverts. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Häufige Fragen zu den Funkeinstellungen von MeshCore: welches Preset wo gilt, der Wechsel auf SF7, Coding Rate, Größe des Path Hash, Sendeleistung, Duty Cycle, Grundrauschen, Signalwerte, Adverts und Verzögerungen. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '0771db1a'
  seeded: '2026-12-30'
  fields: {title: 'a8c7904c', lead: '212114a9', description: '5ba1cf95'}
  sections: ['83a99ea7', 'ce96bc7c', 'edfaf17a', 'a23f8a3e', 'dec70fa1', '015ec40c', '1c391449', 'ec7581ed', '5652fd71', 'fafdda53', 'de9ad7b3', 'f535baef', 'b13bfdc4', '4590fbab']
  blocks: ['83a99ea7', '4b024d86', '32b08b2c', '9a073628', '4400de51', '1d195d55', 'a5f2f1f5', '9720052e', 'ad89f583', 'b2b79153', 'ac49f718', 'e9b86680', '0177170c', '63a1bd9b', '42ca2b7c', '60188d58', '0177170c', '05ec54cc', 'a468d204', '65aaec27', '54a50d4a', '0177170c', 'b97235ab', 'a9c7bb30', '03f3806c', '673da7f9', '6f292151', '678c1fee', '80a52534', '9928c657', '59120be7', 'aa1db617', '86a9e13c', '276afd18', 'd1853a2a', '5475b40c', '60463856', '663fe124', '045ef9c4', '68922a48', '46016ae9', '9cd26bd2', 'e89ae7d1', '82ac9fbc', 'c4f35fc1', 'e79a956f', '89c3b650', 'aea4caa1', '6a11ea46', 'cecbdbf2', '35b46cab', '89c7ad55', '6c9c6138', '085c136e', '5d6d88e8', 'd08eb87b', 'ed67eb96', '54e54282', '11299755', 'd08eb87b']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Welche Funkeinstellungen gelten hier, oder dort, wohin ich reise? {#which-settings}

Jedes Gebiet wählt sein eigenes Funk-Preset: eine Frequenz, eine Bandbreite, einen Spreading Factor und eine Coding Rate. [Empfohlene Einstellungen](/guides/settings/) nennt das Preset je Land und Gebiet, mit der Region, wenn das Gebiet eine nutzt. [Funkeinstellungen und Regionen](https://meshcore-analyzer.eu/#radio-settings) auf meshcore-analyzer.eu zeigt auf einer Karte, was die Repeater rund um einen Ort nutzen. Ist dein Land nicht aufgeführt? Dann nimm EU/UK (Narrow).

Stelle auf Reisen das Preset des Gebiets ein, in dem du bist. Dein Knoten hört nur Knoten auf seiner eigenen Frequenz, Bandbreite und seinem Spreading Factor. Stelle zu Hause wieder dein eigenes Preset ein.

Mehr dazu: [empfohlene Einstellungen](/guides/settings/).

## Was stelle ich nach dem Flashen ein, und gibt es eine Checkliste? {#after-flashing}

Auf einem Companion stellst du 2 Dinge ein: das Preset deines Gebiets, und dessen Region, wenn das Gebiet eine nutzt. Schritt 5 von [Erste Schritte](/get-started/) zeigt, wo.

Ein Repeater braucht mehr: ein neues Admin-Passwort, einen Namen, das Preset, den Duty Cycle auf 10% und seine Position. Die Repeater-Checkliste nennt jede Prüfung, mit dem Befehl, der sie zeigt. Geh sie durch, solange der Repeater noch auf deinem Schreibtisch liegt, denn ein Repeater auf einem Dach ist schwer zu erreichen.

Mehr dazu: [die Repeater-Checkliste](/guides/repeater-checklist/).

## Warum wechseln Gebiete auf SF7, und was kostet das an Reichweite? {#why-a-faster-preset}

In einem vollen Mesh kollidieren Pakete, und Nachrichten gehen verloren. Ein niedrigerer Spreading Factor (SF) sendet jedes Paket in kürzerer Zeit. Eine kurze Kanalnachricht dauert ungefähr 0.5 Sekunden auf EU/UK (Narrow), das SF8 nutzt. Auf dem niederländischen Preset, das SF7 nutzt, dauert sie 0.23 Sekunden. In dieselbe Sendezeit passen also mehr Nachrichten.

Der Preis ist Reichweite. Nach der Schätzung des niederländischen SF-Tests vom März 2026 hört SF7 3 dB weniger als SF8. In diesem Test kamen auf SF7 trotzdem mehr Traces an: 59.6% gegenüber 33.5% auf SF8, auf denselben Knotenpaaren.

Mehr dazu: [schnelleres Preset oder weniger Verkehr?](/guides/settings/#faster)

## Muss ich auf SF7 wechseln, auch mit meinem Companion? {#must-i-switch-preset}

Du folgst deinem Gebiet. Ein Knoten hört nur Knoten auf seinem eigenen Spreading Factor, ein Companion auf SF8 hört also nichts in einem Gebiet, das auf SF7 läuft. Das gilt für jeden Knoten: Companion, Repeater und Room Server.

Ein Gebiet wechselt an einem Datum, auf das sich die lokale Gruppe einigt, mit allen Knoten gleichzeitig. Bis zu diesem Datum bleibst du auf dem alten Preset. Die Niederlande nutzen SF7, und Hamburg nutzt es seit dem 6. Dezember 2026. Wechselt dein Gebiet nicht? Dann änderst du nichts.

Mehr dazu: [schnelleres Preset oder weniger Verkehr?](/guides/settings/#faster)

## Wie stelle ich meinen Repeater und meinen Companion auf ein anderes Preset um? {#how-to-switch-preset}

Wähle auf deinem Companion das neue Preset in den Funkeinstellungen der App. Steht es nicht in der Liste? Tippe die 4 Werte von Hand ein.

Tippe auf einem Repeater `set radio <freq>,<bw>,<sf>,<cr>` mit den Werten des neuen Presets, dann `reboot`. Die Werte stehen unter [Empfohlene Einstellungen](/guides/settings/). Du kannst beide Befehle als Admin über das Mesh senden. Prüfe sie doppelt, wenn du es über das Mesh machst: Mit einem Tippfehler kommst du nur noch mit einem Kabel hinein.

Stelle zuerst den Repeater um und danach deinen Companion. Läuft der Repeater einmal auf dem neuen Preset, erreicht ihn ein Companion auf dem alten nicht mehr.

Mehr dazu: [schnelleres Preset oder weniger Verkehr?](/guides/settings/#faster)

## Muss die Coding Rate übereinstimmen, und ist es CR5 oder CR8? {#coding-rate}

Stelle die Coding Rate des Presets deines Gebiets ein. EU/UK (Narrow) nutzt 8, das niederländische Preset nutzt 5.

Die Coding Rate ist der eine Wert des Presets, der abweichen darf. Jedes Paket nennt seine eigene Coding Rate im Header, ein Knoten auf CR5 empfängt also auch ein Paket, das mit CR8 gesendet wurde. Frequenz, Bandbreite und Spreading Factor müssen dagegen übereinstimmen.

Eine höhere Coding Rate gibt jedem Paket mehr Fehlerkorrektur mit, und das Senden des Pakets dauert länger. CR8 kostet also mehr Sendezeit als CR5.

Mehr dazu: [das Preset passt zu deinem Gebiet](/support/repeater-hears-nothing/#preset).

## Path Hash mit 1, 2 oder 3 Bytes: Was stelle ich ein, und funktionieren sie zusammen? {#path-hash-size}

Die Größe des Path Hash sagt, wie viele Bytes vom Präfix jedes Repeaters in den Pfad einer Nachricht kommen, die du sendest. Mit 1 Byte gibt es 256 Präfixe, und Repeater teilen sie sich. Mit 2 Bytes gibt es 65,536.

Sie funktionieren zusammen: Ein Repeater mit Firmware 1.14 oder neuer gibt jede Größe weiter. Firmware 1.13 und älter verwirft eine Nachricht mit 2 oder 3 Bytes.

Stelle ein, was dein Gebiet nutzt. [Empfohlene Einstellungen](/guides/settings/) nennt es je Gebiet, und manche Presets in der App stellen 2 Bytes für dich ein. Eine Nachricht durchläuft höchstens 64 Repeater mit 1 Byte, 32 mit 2 und 21 mit 3.

Mehr dazu: [Größe des Path Hash](/guides/settings/#path-hash).

## Wie viel Sendeleistung darf ich einstellen, und wie viel ist sinnvoll? {#transmit-power}

Die Grenze ist 500 mW Strahlungsleistung (e.r.p.), das sind 27 dBm, im Band der europäischen Presets. Das folgt der ERC Recommendation 70-03, geprüft am 2. Oktober 2026. Es zählt, was die Antenne verlässt: Sendeleistung plus Antennengewinn, minus Kabeldämpfung.

`set tx` stellt die Ausgangsleistung des Funkchips in dBm ein. Der Chip SX1262 schafft höchstens 22 dBm. Ein Board mit zusätzlichem Verstärker sendet viel mehr als die Zahl, die du einstellst. Schau also zuerst in die Tabelle des Herstellers und fang niedrig an.

Mehr Leistung lässt deinen Knoten nicht besser hören. Ein höherer Standort und eine gute Antenne helfen in beide Richtungen.

Mehr dazu: [Leistung und deine Antenne](/repeater-guide/#erp).

## Duty Cycle und Sendezeit: Was bedeuten sie, und wo sehe ich sie? {#duty-cycle}

Sendezeit ist die Zeit, die dein Knoten mit Senden verbringt. Der Duty Cycle ist der Anteil der Zeit, in dem er das darf. Im Band der europäischen Presets sind das 10%: höchstens 360 Sekunden in jeder Stunde, je Gerät. Das folgt der ERC Recommendation 70-03, geprüft am 2. Oktober 2026.

Der Begrenzer von MeshCore steht anfangs auf 50%, stelle also auf jedem Repeater `set dutycycle 10` ein. `stats-radio`, über USB, zeigt die Zeit, die der Knoten mit Senden und Empfangen verbracht hat.

Mehr dazu: [Duty Cycle](/repeater-guide/#duty-cycle).

## Grundrauschen, rxgain und AGC: Was ist normal, und was stelle ich ein? {#noise-floor}

Das Grundrauschen ist das Funkrauschen, das dein Knoten hört, wenn niemand sendet. `stats-radio` zeigt es in dBm, und niedriger ist ruhiger. Bei -110 oder darunter ist dein Standort ruhig. Über -100 verpasst dein Repeater die schwachen Knoten, die ein ruhiger hört.

`get radio.rxgain` sollte `on` anzeigen. Bei einem Repeater, der ohne Löschen auf 1.14.1 oder neuer aktualisiert wurde, kann es aus sein: `set radio.rxgain on`.

Neben einem starken Sender setzt `set agc.reset.interval 4` die Verstärkungsregelung alle 4 Sekunden zurück. Der Wert steht anfangs auf 0, das heißt aus. Ein Filter zwischen Funkgerät und Antenne ist der nächste Schritt.

Mehr dazu: [das Grundrauschen ablesen](/support/repeater-hears-nothing/#noise).

## Welche Signalwerte, RSSI und SNR, sind gut? {#signal-values}

Schau zuerst auf das SNR: wie weit das Signal über oder unter dem Rauschen liegt, in dB. LoRa liest ein Signal auch noch unter dem Rauschen. Die Firmware rechnet mit -10 dB als niedrigstem SNR auf SF8 und -7.5 dB auf SF7.

Die Firmware bewertet eine Verbindung an dieser Grenze mit 0, und eine Verbindung 10 dB darüber als sicher. Auf SF8 ist also ein SNR von 0 dB oder höher gut, und auf SF7 2.5 dB oder höher. Zwischen der Grenze und diesem Wert kommt eine Nachricht nur manchmal durch.

RSSI ist die Stärke des Signals in dBm. Lies es neben deinem Grundrauschen. Ein Signal von -105 dBm liegt 10 dB über einem Grundrauschen von -115, und 5 dB unter einem von -100.

Mehr dazu: [prüfen, ob er antwortet](/support/reach-repeater/#ping).

## Adverts: Was sind sie, wie oft kommen sie, und warum sendet mein Repeater keine? {#adverts}

Ein Advert ist das kurze Paket, mit dem ein Knoten seinen Namen und seinen Schlüssel bekannt gibt. Ein Flood-Advert läuft durch die Repeater. Ein Zero-Hop-Advert erreicht nur die Knoten in direkter Reichweite.

Ein Repeater sendet standardmäßig alle 47 Stunden ein Flood-Advert. Ein neuer Repeater sendet außerdem alle 2 Minuten ein Zero-Hop-Advert, bis du eine Einstellung speicherst. Sendet deiner keine? Dann steht `flood.advert.interval` auf 0, oder es sind noch keine 47 Stunden vergangen. `advert` sendet sofort eines.

Ein Repeater gibt Nachrichten auch ohne Adverts weiter. Sie bringen ihn nur in die Kontaktlisten anderer Leute, halte sie also selten.

Mehr dazu: [einen Repeater einrichten](/repeater-guide/#config).

## Was stelle ich bei rxdelay und txdelay ein? {#delays}

Lass sie auf dem Standardwert, außer die Einstellungen deines Gebiets nennen einen anderen Wert. `txdelay` ist die zufällige Wartezeit, bevor ein Repeater ein Flood-Paket weitersendet: standardmäßig 0.5. Ein höherer Wert heißt weniger Kollisionen zwischen Repeatern und ein langsameres Mesh. `direct.txdelay` macht dasselbe für Direktnachrichten, mit 0.3.

`rxdelay` hält Pakete zurück, die schwach ankamen, damit ein Repeater, der das Paket gut gehört hat, zuerst sendet. Der Wert steht anfangs auf 0, das heißt aus, und die Firmware nennt ihn experimentell.

Mehr dazu: [einen Repeater einrichten](/repeater-guide/#config).

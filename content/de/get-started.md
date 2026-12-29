---
title: Erste Schritte
lead: Von einem neuen Funkgerät bis zu deiner ersten Nachricht im Mesh. Du brauchst ein kleines LoRa-Funkgerät, einen Computer, um MeshCore darauf zu installieren, und ein Handy oder einen Laptop für die App.
description: Installiere MeshCore aus dem Browser auf deinem Funkgerät, kopple die App, stelle das Preset und die Region deiner Gegend ein und sende deine erste Nachricht.
eyebrow: 6 Schritte · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Diese Schritte folgen der MeshCore-Firmware 1.19.0. Menünamen in der App können sich je nach Version etwas unterscheiden.

Diese Wörter kommen in jedem Schritt vor:

- Ein **Board** ist das kleine LoRa-Funkgerät, das du kaufst. LoRa trägt kurze Nachrichten weit, mit wenig Strom.
- **Firmware** ist die Software auf dem Board. **Flashen** heißt, sie darauf zu installieren.
- Ein **Knoten** ist ein Board, auf dem MeshCore läuft. Deiner wird ein **Companion**: der Knoten, von dem du Nachrichten schreibst.
- Ein **Repeater** ist ein Knoten, der Nachrichten von anderen weitergibt.

## 1. Wähle ein Board {#device}

Wähle auf der [Geräteseite](/devices/) ein Board, bei dem Companion steht. Du koppelst es über Bluetooth oder USB mit deinem Handy oder Laptop. Manche Boards haben ein eigenes Display und eine Tastatur und funktionieren ohne Handy.

Nimm die 868-MHz-Version. Die mitgelieferte Antenne reicht aus.

Läuft auf deinem Board jetzt Meshtastic? MeshCore ersetzt es, und die 2 können nicht miteinander sprechen.

{{< callout type="warning" >}}
Schraub die Antenne an, bevor du das Funkgerät einschaltest. Ein LoRa-Funkgerät,
das ohne Antenne sendet, kann seinen eigenen Chip beschädigen.
{{< /callout >}}

## 2. Installiere MeshCore darauf {#flash}

1. Verbinde das Board mit einem USB-Datenkabel mit deinem Computer. Manche Kabel laden nur, und dann sieht der Computer das Board nicht.
2. Öffne den [Flasher](/firmware/flasher/) in Chrome, Edge oder Opera.
3. Wähle dein Board und als Rolle **Companion, Bluetooth**. Wähle **Companion, USB**, wenn du es nur mit einem Kabel nutzt.
4. Wähle für ein neues Board **Neuinstallation** und klicke auf **Verbinden und flashen**. Bei manchen Boards kopierst du stattdessen eine Datei auf das Board; der Flasher zeigt, wie.

Wähle **Update**, wenn du später eine neuere Version installierst. Das behält deine Kontakte und deinen Schlüssel, an dem andere deinen Knoten erkennen. Eine Neuinstallation löscht beides.

Bricht es mittendrin ab? Sieh bei [der Web-Flasher funktioniert nicht](/support/flasher/) nach.

## 3. App installieren {#app}

Die offizielle MeshCore-App läuft auf Android, iOS, Windows, macOS und Linux. [MeshCore-Apps](/apps/) verlinkt jede Version und sagt, was sie kostet. Auf einem Computer kannst du auch [app.meshcore.nz](https://app.meshcore.nz) in Chrome oder Edge nutzen, über ein USB-Kabel.

Wir mögen auch [KiekR](https://kiekr.app/), eine Handy-App zum Schreiben, die außerdem die Abdeckung kartiert. Sie ist in der Beta. Die nächsten Schritte folgen der offiziellen App.

## 4. Knoten koppeln {#pair}

Schalte deinen Knoten ein, öffne die App und verbinde dich per Bluetooth mit
ihm. Wenn die App nach einer PIN fragt:

- Ein Knoten **mit** Display zeigt eine PIN an. Gib diese ein.
- Ein Knoten **ohne** Display nutzt `123456`.

Gib deinem Knoten dann einen Namen. Jeder im Mesh kann ihn sehen, also lass deinen vollen Namen und deine Adresse weg, außer du willst sie teilen.

## 5. Stelle das Preset und die Region deiner Gegend ein {#preset}

**Das Preset ist Pflicht.** Es legt die Frequenz und 3 weitere Funkwerte fest. Mit anderen Werten als die Knoten um dich herum hörst du nichts. Wähle in den Funkeinstellungen der App das Preset, das deine Gegend nutzt:

{{< presets >}}

Steht dein Land nicht dabei? Dann nimm **EU/UK (Narrow)**. Steht dein Preset nicht in der App? Tippe seine Werte von Hand ein.

**Stelle die Region ein, wenn deine Gegend eine nutzt.** Eine Region ist ein kurzer Code für das Gebiet, für das eine Nachricht gedacht ist, etwa `nl` für die Niederlande. Ein neuer Companion hat keine, und in manchen Gegenden verwerfen Repeater eine Nachricht ohne Region. Du liest dann die anderen, während deine eigenen Nachrichten nicht durchkommen.

1. Suche deine Gegend in den [empfohlenen Einstellungen](/guides/settings/), oder frag deine [lokale Gruppe](/community/), welchen Code du brauchst.
2. Trag ihn als Standardregion ein, in den experimentellen Einstellungen der App.

Nutzt deine Gegend keine Regionen? Lass das Feld leer.

## 6. Sag Hallo {#hello}

1. **Melde dich an.** Drücke in der App auf die Advert-Taste und wähle *Flood*. Ein *Advert* ist eine kurze Nachricht mit dem Namen deines Knotens. Repeater geben einen Flood-Advert weiter, damit dich auch Leute weiter weg hinzufügen können.
2. **Schreib in Public.** Dieser Kanal ist schon in der App, und du brauchst dafür keine Kontakte. Jeder, der deine Nachricht empfängt, kann sie lesen.
3. **Gib deiner Kontaktliste Zeit.** Jemand erscheint dort, sobald sein Advert dich erreicht. Repeater senden standardmäßig alle 47 Stunden einen Flood-Advert, eine leere Liste am ersten Tag ist also normal.
4. **Füge jemanden von Hand hinzu.** Du musst nicht auf einen Advert warten: Scanne den QR-Code des Knotens mit der App. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) zeigt einen auf der Seite jedes Knotens, den es gehört hat.
5. **Sende eine private Nachricht.** Öffne einen Kontakt und schreib. Die andere Person muss dich auch als Kontakt haben.
6. **Füg einen Kanal hinzu.** Tipp in der App oben rechts auf die 3 Punkte, wähle *Add Channel* und dann *Join a Hashtag Channel* und gib den Namen ein. Zum Ausprobieren nimmst du `#test`. Deine [lokale Gruppe](/community/) weiß, welche Kanäle in deiner Nähe aktiv sind, etwa `#nl`.

Willst du die anderen persönlich treffen? Sieh dir die [Treffen](/meetings/) in deiner Nähe an.

## Wenn etwas nicht klappt {#troubleshooting}

- **Die App findet deinen Knoten nicht, oder das Koppeln klappt nicht.** Vielleicht läuft auf dem Board die USB-Version. Sieh bei [Bluetooth und Kopplung](/support/bluetooth/) nach.
- **Deine Kontaktliste ist nach 2 Tagen noch leer.** Sieh bei [keine Knoten oder Kontakte](/support/no-nodes/) nach.
- **Du liest andere, und niemand antwortet.** Prüfe zuerst deine Region. Sieh bei [Nachrichten kommen nicht an](/support/messages/#reach) nach.
- **Etwas anderes.** [Hilfe](/support/) hat eine Seite pro Problem, und deine [lokale Gruppe](/community/) kennt das Mesh um dich herum.

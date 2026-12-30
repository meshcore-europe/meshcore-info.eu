---
title: Erste Schritte
lead: Von einem neuen Funkgerät bis zu deiner ersten Nachricht im Mesh. Du brauchst ein kleines LoRa-Funkgerät, einen Computer, um MeshCore darauf zu installieren, und ein Handy oder einen Laptop für die App.
description: Installiere MeshCore aus dem Browser auf deinem Funkgerät, kopple die App, stelle das Preset und die Region deiner Gegend ein und sende deine erste Nachricht.
eyebrow: 6 Schritte · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Diese Schritte sind für die MeshCore-Firmware 1.19.0 geschrieben. In deiner Version der App können die Menüs etwas anders heißen.

Diese Wörter kommen in jedem Schritt vor:

- Ein **Board** ist das kleine LoRa-Gerät, das du kaufst. LoRa ist eine Funktechnik, die kurze Nachrichten über große Entfernungen sendet und wenig Strom braucht.
- **Firmware** ist die Software, die auf dem Board läuft. Sie aufzuspielen heißt **flashen**.
- Ein **Knoten** ist ein Board mit MeshCore. Der Knoten, mit dem du selbst Nachrichten schreibst, heißt **Companion**.
- Ein **Repeater** ist ein Knoten, der Nachrichten von anderen weitergibt.

## 1. Wähle ein Board {#device}

Auf der [Geräteseite](/devices/) steht bei jedem Board, wofür es sich eignet. Nimm eins, bei dem Companion steht. Du koppelst es über Bluetooth oder USB mit deinem Handy oder Laptop. Es gibt auch Boards mit eigenem Display und eigener Tastatur, und dafür brauchst du kein Handy.

Nimm die Version für 868 MHz. Mit der Antenne, die dabei ist, kannst du einfach loslegen.

Ist auf deinem Board gerade Meshtastic? Dann ersetzt du es durch MeshCore. Mit Meshtastic-Knoten kannst du danach nicht mehr schreiben.

{{< callout type="warning" >}}
Schließ immer zuerst die Antenne an und schalte das Board erst dann ein. Wenn ein LoRa-Funkgerät ohne Antenne sendet, kann der Chip kaputtgehen.
{{< /callout >}}

## 2. Installiere MeshCore darauf {#flash}

1. Verbinde das Board mit einem USB-Kabel mit deinem Computer. Sieht dein Computer das Board nicht, probier ein anderes Kabel. Manche Kabel können nur laden.
2. Öffne den [Flasher](/firmware/flasher/) in Chrome, Edge oder Opera.
3. Wähle dein Board und danach die Rolle **Companion, Bluetooth**. Nutzt du es später nur mit Kabel, nimm **Companion, USB**.
4. Wähle bei einem neuen Board **Neuinstallation** und klicke auf **Verbinden und flashen**. Bei manchen Boards kopierst du selbst eine Datei auf das Board. Der Flasher zeigt dir dann, wie das geht.

Willst du später eine neuere Version, wähle **Update**. Du behältst dann deine Kontakte und auch den Schlüssel, an dem andere deinen Knoten erkennen. Bei einer Neuinstallation ist beides weg.

Klappt es nicht, dann hilft [der Web-Flasher funktioniert nicht](/support/flasher/) weiter.

## 3. App installieren {#app}

Die offizielle MeshCore-App gibt es für Android, iOS, Windows, macOS und Linux. Unter [MeshCore-Apps](/apps/) stehen alle Versionen und was sie kosten. Auf einem Computer musst du nichts installieren: Öffne [app.meshcore.nz](https://app.meshcore.nz) in Chrome oder Edge und schließ deinen Knoten mit einem USB-Kabel an.

Wir sind auch Fans von [KiekR](https://kiekr.app/). Mit dieser App schreibst du Nachrichten und siehst auf einer Karte, wo du Empfang hast. KiekR ist noch in der Beta und nur für dein Handy. Bei den nächsten Schritten geht es um die offizielle App.

## 4. Knoten koppeln {#pair}

Schalte deinen Knoten ein, öffne die App und verbinde dich über Bluetooth. Fragt die App nach einer PIN, steht sie auf dem Display deines Knotens. Hat dein Knoten kein Display, ist es `123456`.

Gib deinem Knoten danach einen Namen. Alle im Mesh sehen diesen Namen, also nimm lieber nicht deinen vollen Namen oder deine Adresse.

## 5. Stell dein Preset und deine Region ein {#preset}

Dein Funkgerät muss dieselben Werte haben wie die Knoten um dich herum, sonst hörst du nichts. Dafür gibt es **Presets**: 1 Auswahl stellt alle Werte richtig ein. Wähle in den Funkeinstellungen der App das Preset, das die Leute in deiner Nähe nutzen.

{{< presets >}}

Steht dein Land nicht dabei, nimm **EU/UK (Narrow)**. Fehlt dein Preset in der App, kannst du die Werte auch selbst eintragen.

In manchen Gegenden brauchst du auch eine **Region**. Das ist ein kurzer Code für das Gebiet, in das deine Nachricht soll, etwa `nl` für die Niederlande. Auf einem neuen Companion ist noch keine eingestellt. Du kannst dann zwar lesen, was andere schreiben, aber Repeater, die auf die Region achten, geben deine Nachrichten nicht weiter.

1. Such deine Gegend in den [empfohlenen Einstellungen](/guides/settings/) oder frag deine [lokale Gruppe](/community/), welchen Code du brauchst.
2. Trag diesen Code in der App als Standardregion ein. Das Feld findest du in den experimentellen Einstellungen.

Nutzt bei dir niemand Regionen, lass das Feld leer.

## 6. Sag Hallo {#hello}

1. **Zeig, dass du da bist.** Drücke in der App auf die Advert-Taste und wähle *Flood*. Ein *Advert* ist eine kurze Nachricht mit dem Namen deines Knotens. Repeater geben ihn weiter, damit dich auch Leute weiter weg hinzufügen können.
2. **Schreib etwas in Public.** Diesen Kanal gibt es in deiner App schon. Du brauchst dafür keine Kontakte, und alle, die deine Nachricht empfangen, können sie lesen.
3. **Gib deiner Kontaktliste etwas Zeit.** Du siehst jemanden erst, wenn du einen Advert von diesem Knoten empfangen hast. Repeater senden standardmäßig alle 47 Stunden einen, am ersten Tag kann deine Liste also noch leer sein.
4. **Füg selbst jemanden hinzu.** Das geht auch ohne Advert: Scann mit der App den QR-Code des Knotens. Auf [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) findest du ihn auf der Seite jedes Knotens, der dort gehört wurde.
5. **Schick eine private Nachricht.** Öffne einen Kontakt und tipp deine Nachricht. Die andere Person muss dich auch als Kontakt haben.
6. **Füg einen Kanal hinzu.** Tipp oben rechts auf die 3 Punkte, wähle *Kanal hinzufügen* und dann *Einem Hashtag-Kanal beitreten* und gib den Namen ein. Für einen Test nimmst du `#test`. Deine [lokale Gruppe](/community/) weiß, welche Kanäle es in deiner Nähe gibt, etwa `#nl`.

Willst du die anderen auch mal persönlich treffen? Dann schau, ob es ein [Treffen](/meetings/) in deiner Nähe gibt.

## Wenn etwas nicht klappt {#troubleshooting}

- **Die App findet deinen Knoten nicht, oder das Koppeln klappt nicht.** Vielleicht hast du die USB-Version auf dein Board gespielt. Lies weiter bei [Bluetooth und Kopplung](/support/bluetooth/).
- **Deine Kontaktliste ist nach 2 Tagen noch leer.** Lies weiter bei [keine Knoten oder Kontakte](/support/no-nodes/).
- **Du liest andere, aber niemand antwortet.** Prüf zuerst, ob deine Region stimmt. Lies weiter bei [Nachrichten kommen nicht an](/support/messages/#reach).
- **Etwas anderes.** In der [Hilfe](/support/) gibt es zu jedem Problem eine Seite, und deine [lokale Gruppe](/community/) kennt das Mesh in deiner Nähe.

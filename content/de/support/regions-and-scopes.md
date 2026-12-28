---
title: Regionen und Scopes
lead: 'Häufige Fragen zu Regionen in MeshCore: welche du einstellst, was ein Scope ist, was region denyf bewirkt, was du weiterhin empfängst und wie du eine andere Region erreichst. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Häufige Fragen zu Regionen und Scopes in MeshCore: welche Region du auf Companion und Repeater einstellst, region denyf, Nachrichten von außerhalb deiner Region, andere Länder, IATA-Codes und eine eigene Region anlegen. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '2d3c6033'
  seeded: '2026-12-28'
  fields: {title: '72142362', lead: '3511b26f', description: '8398bdea'}
  sections: ['83a99ea7', '92f74f3e', '90b85b40', 'ba3d849d', '6e925390', 'f96a1ed7', '64941f65', '34f42e73', '62f1f5b4', '6d129e67']
  blocks: ['83a99ea7', 'b67991a9', '9dd20a62', '1b8b697f', '6d253f4c', 'cd294716', '034d0d8d', 'dcfadf0a', '520569c0', '69447622', '7e23bfd0', '502ccb93', '8b576137', 'de5a7c1e', '6c57859f', '656337c0', 'f3508808', 'bc94cc9a', '8d624d27', 'f5af6793', '374f51db', 'b02f64d4', 'cf9a4b2b', '45db6642', '57453182', 'd23bac96', 'f4a23039', '1707f6ee', '20293423', '04d8014f', '2c027670', 'b96e4b7e', '36466284', '0b618108', '932c07e4', '9f4bcf0c', 'a5da7bf5', '40c927c7', '83204c11', '76855692', '50d612c3', '7e000594', '42eea994']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Welche Region stelle ich ein, und auch auf meinem Companion? {#which-region}

Stelle die Region ein, die dein Gebiet nutzt, auf deinem Companion und auf deinem Repeater. [Empfohlene Einstellungen](/guides/settings/) listet die Regionen je Gebiet, und [Funkeinstellungen und Regionen](https://meshcore-analyzer.eu/#radio-settings) auf meshcore-analyzer.eu zeigt sie auf einer Karte. Deine lokale Gruppe kennt sie auch. Nutzt um dich herum niemand Regionen? Dann lass das Feld leer.

Ein neuer Companion hat keine Region. Stelle darauf 1 Standardregion ein: Sie kommt auf jede Kanalnachricht, die du sendest, auf deine Flood-Adverts und auf deine erste Nachricht an einen Kontakt. Auf einem Repeater fügst du jede Region hinzu, die er versorgt, und keine anderen.

Ohne Region liest dein Companion trotzdem alles. In einem Gebiet, in dem Repeater Nachrichten ohne Region verwerfen, hört dich niemand.

Mehr dazu: [welche Region du einstellst](/guides/regions/#which).

## Wozu gibt es Regionen, und was bedeuten Scope, Heimat und Standard? {#what-are-regions}

Eine Region ist ein kurzer Code für ein Gebiet, wie `nl` oder `nl-nh`. Eine Nachricht mit Region endet am Rand dieser Region, denn ein Repeater gibt sie nur weiter, wenn er diese Region hat. So bleibt die Sendezeit anderswo frei.

Region und Scope sind 2 Wörter für dieselbe Sache. Die Region ist das Gebiet, und der Scope einer Nachricht ist die Region, die sie trägt.

Ein Repeater hat 2 davon. Die Standardregion kommt auf die Flood-Pakete, die er selbst sendet, wie seine Adverts. Die Heimatregion markiert, wo der Repeater steht, und in der Standard-Firmware 1.19.0 ändert sie nichts daran, was der Repeater weitergibt. Ein Companion hat nur eine Standardregion.

Mehr dazu: [wozu es Regionen gibt](/guides/regions/#what).

## Was bewirkt region denyf *, und soll ich es einstellen? {#region-denyf}

Der Stern in `region denyf *` steht für Nachrichten ohne Region. Nach diesem Befehl und `region save` gibt dein Repeater keine Flood-Nachrichten mehr weiter, die keine tragen. Nachrichten mit einer Region, die er hat, gehen weiter durch, und Nachrichten auf einer gelernten Route auch.

Stelle es ein, wenn deine lokale Gruppe darum bittet, und füge zuerst deine Regionen hinzu. Ohne Regionen gibt dein Repeater dann gar keinen Flood weiter.

Es hat einen Preis. Wer einen neuen Companion hat, hat noch keine Region, und dein Repeater gibt diese Person nicht mehr weiter. `set flood.max.unscoped 1` ist milder: Eine Nachricht ohne Region geht dann durch 1 Repeater und nicht weiter.

Mehr dazu: [Nachrichten ohne Region](/guides/regions/#denyf).

## Bekomme ich noch Nachrichten von außerhalb meiner Region, und warum sehe ich Nachrichten aus dem Ausland? {#outside-my-region}

Ja. Deine Region entscheidet, wie weit deine eigenen Nachrichten kommen. Sie filtert nicht, was du empfängst: Dein Companion zeigt jede Nachricht, die ihn erreicht, in jedem Kanal, den du hast.

Eine Nachricht aus dem Ausland erreicht dich, wenn die Repeater zwischen dir und dem Absender sie weitergeben. Das tun sie, wenn sie eine Region trägt, die sie haben, wie `eu`. Sie tun es auch, wenn sie keine Region trägt und sie solche Nachrichten weitergeben.

Mehr dazu: [was du weiterhin empfängst](/guides/regions/#receive).

## Wo stelle ich die Region ein: in der App, auf einem T-Deck, auf dem Repeater? {#where-to-set-region}

Öffne in der App die experimentellen Einstellungen und trage die Standardregion ein.

Ein T-Deck mit der Companion-Firmware von MeshCore hat in seinem eigenen Menü keine Einstellung für die Region. Verbinde die App einmal und stelle die Standardregion dort ein. Der Companion speichert sie, und Nachrichten, die du auf dem Gerät tippst, tragen sie.

Auf einem Repeater tippst du Befehle, über USB oder über einen Fern-Login: `region put <name>` fügt eine Region hinzu, `region default <name>` legt die Standardregion fest, und `region save` speichert sie. [Empfohlene Einstellungen](/guides/settings/) hat die Befehle für dein Gebiet, fertig zum Kopieren.

Mehr dazu: [wo du sie einstellst](/guides/regions/#where).

## Wie erreiche ich jemanden in einer anderen Region oder einem anderen Land? {#other-region}

Bei einem Kontakt, dem du schon schreibst, ändert sich nichts. Deine Nachrichten folgen der Route, die sie gelernt haben, und bei denen prüft ein Repeater die Region nicht.

Eine erste Nachricht an einen neuen Kontakt geht als Flood und trägt deine Standardregion. Jeder Repeater zwischen dir und der anderen Person muss diese Region haben. Sprich mit der anderen Person also eine Region ab, die dich und sie abdeckt: den Ländercode innerhalb von 1 Land, oder `eu` über eine Grenze, wo die Repeater auf dem Weg sie haben. Die andere Person stellt dieselbe ein, denn die Bestätigung kommt in ihrer Region zurück.

Der Funk setzt die Grenze, bevor es die Regionen tun. Du erreichst deine Stadt und deine Region, und manchmal das Nachbarland.

Mehr dazu: [jemanden in einer anderen Region erreichen](/guides/regions/#reach).

## Welcher IATA-Code ist meiner, und muss ich ihn einstellen? {#iata-code}

Ein IATA-Code ist der Code eines Flughafens aus 3 Buchstaben, wie `AMS`. Nur ein Observer braucht einen: ein Repeater, der den Karten meldet, was er hört. Der Code sagt den Karten, in welchem Gebiet der Observer steht. Nimm den Flughafen, der deinem Knoten am nächsten liegt.

Der Code ist keine Region. Er ändert nicht, welche Nachrichten dein Knoten weitergibt. Hast du nur einen Companion, stellst du nie einen ein.

Mehr dazu: [die Einstellungen eines Observers](/guides/mqtt/#settings).

## Gibt es eine Liste aller Regionen? {#list-of-regions}

Nein, es gibt keine gemeinsame Liste. Niemand vergibt Regionen: Jede lokale Gruppe wählt ihre eigenen Codes.

Die Regionen, die für dich zählen, findest du an 3 Stellen. [Empfohlene Einstellungen](/guides/settings/) listet die Regionen je Gebiet, für die Gebiete, die wir kennen. Deine lokale Gruppe kennt die Regionen um dich herum. Und `region` auf deinem eigenen Repeater zeigt die Regionen, die er hat.

Mehr dazu: [die Regionen um dich herum finden](/guides/regions/#list).

## Kann ich eine eigene Region anlegen, für mein Dorf oder für einen Kanal? {#own-region}

Ja. Eine Region ist nur ein Name, und ein Repeater berechnet den Schlüssel aus dem Namen. Du meldest nichts an: `region put my-village` und `region save` legen sie an.

Eine Region wirkt nur auf den Repeatern, die sie haben. Trage sie auf 1 Repeater ein, und eine Nachricht mit dieser Region endet dort. Sprich eine neue Region also mit deiner lokalen Gruppe ab, und trage sie auf jedem Repeater im Gebiet ein. Ein Repeater hat höchstens 32 Regionen.

Ein Kanal hat auf dem Companion in Firmware 1.19.0 keine eigene Region. Was du dort sendest, trägt deine Standardregion.

Mehr dazu: [eine eigene Region anlegen](/guides/regions/#own).

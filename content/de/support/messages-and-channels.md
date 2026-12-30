---
title: Nachrichten und Kanäle
lead: Häufige Fragen zum Senden von Nachrichten und zum Nutzen von Kanälen. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.
description: 'Antworten auf häufige MeshCore-Fragen zu Nachrichten und Kanälen: wer dich hört, Zustellung, Routen und Hops, Kanäle, Room Server, Bots und Spam. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8855f39f'
  seeded: '2026-12-30'
  fields: {title: '17713bc3', lead: '58a83197', description: 'b1bbc9ac'}
  sections: ['587fe5be', 'c706bf95', '572987f4', 'af4bccae', 'b3e8ddd7', '50ad708b', '5aae6bf5', '0796c16a', '2c469796', 'fcb67317', 'e959d495', 'feecbff2', '7c08c43f', '6d9f5abc']
  blocks: ['587fe5be', 'fba1f83f', '6383dc70', '467f6920', 'ba19b1e4', '63dd34b8', 'e39ab147', '601aac16', 'fa76a2a0', '5196ff0e', '9788c4dc', 'c1c7ecd5', '39b0fdf7', '4c36ee67', '0e5f7645', 'c2b149d5', 'e1ff5ba3', '82876ad2', '855e94d9', 'fac1a2a1', '33be28d8', 'c43b4235', '3f686b3c', '5343a199', '0624e7e2', 'ef73c569', '4eec21c4', '13a8b300', 'eda96577', '86071ce1', 'b5e1711b', '7d034003', 'f770a3dc', '325ea10a', 'cee7a6d9', '1229fe18', '13a8b300', '91a170f1', 'a18c6714', '80f80b1b', 'cf53ad67', '4d53e596', 'b8349437', '6b6cc73d', '288da01e', '4ccf2f6b', '94f72654', 'ec49d154', 'fd324e3c', '6f928c78', '58ddf0f5', 'b5b6be63', 'd0bf7273', '10a7fa78', '13a8b300', 'f014d774', '5cdf8d09', '3a8f8452', '579bb764', 'd293ab6b']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0. Menünamen können je nach App-Version etwas abweichen.

## Hört mich jemand, und warum höre ich nichts? {#hear-me}

Öffne zuerst das RX-Log in der App. Es listet jedes Paket, das dein Knoten empfängt, solange die App verbunden ist. Bleibt das Log leer: Dein Knoten hört das Mesh nicht. Füllt sich das Log und niemand antwortet dir: Das Mesh hört dich wahrscheinlich nicht. Das sind 2 verschiedene Probleme.

Hörst du nichts, prüfe zuerst das Preset: Frequenz, Bandbreite, Spreading Factor und Coding Rate. Weicht einer der ersten 3 Werte von den Knoten um dich herum ab, hörst du nichts, egal wie nah sie sind. Sende dann ein Flood-Advert und gib ihm Zeit. Ein Repeater sendet sein eigenes Advert standardmäßig nur alle 47 Stunden, eine leere Liste am ersten Tag ist also normal. Bist du drinnen, geh nach draußen oder an ein hohes Fenster.

Hört dich niemand, dann stimmt dein Preset: Mit dem falschen würdest du die anderen nicht lesen. Prüfe zuerst deine Region. Ein neuer Companion hat keine, und wo Repeater eine Nachricht ohne Region verwerfen, endet deine dort. Stelle die Region deines Gebiets ein. Hilft das nicht, dann erreicht ein Repeater dich und du ihn nicht. Geh höher oder nach draußen, und prüfe, ob die Antenne festgeschraubt und wirklich für 868 MHz ist. Manche werden als 868 MHz verkauft und sind für 915 MHz gebaut. Noch eine Einstellung kann dich aufhalten: Mit einem Path Hash von 2 oder 3 Bytes verwerfen Repeater mit Firmware 1.13 oder älter deine Nachricht. Stell ihn in den experimentellen Einstellungen der App auf 1 Byte, dann liegt es daran nicht.

Sende zum Testen eine Nachricht im Kanal `#test`. Fehlt er noch in deiner App, tipp oben rechts auf die 3 Punkte, wähle *Kanal hinzufügen* und dann *Einem Hashtag-Kanal beitreten* und gib `#test` ein. Suche deine Nachricht dann unter [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu. Dort siehst du, wie viele Observer sie gehört haben und welche Repeater sie weitergegeben haben. Ein Observer ist ein Knoten, der über MQTT weiterleitet, was er hört. Eine Nachricht, die nach 2 Minuten nicht dort steht, hat keinen Observer erreicht.

Mehr dazu: [deine Nachricht kommt nicht raus](/support/messages/#reach) und [keine Knoten oder Kontakte zu sehen](/support/no-nodes/).

## Meine private Nachricht kommt nicht an: Was bedeutet das Zeichen in der App? {#delivery-mark}

Die App markiert eine private Nachricht, wenn der Empfänger bestätigt, dass sie angekommen ist. Ohne dieses Zeichen ist die Nachricht nicht angekommen, oder die Bestätigung ging auf dem Rückweg verloren. Eine Kanalnachricht bekommt nie eine Bestätigung. Dort kann die App nur zählen, wie oft dein Knoten gehört hat, dass ein Repeater deine Nachricht weitergab.

Kommt eine private Nachricht nicht an, prüfe 3 Dinge. Du und die andere Person müssen einander als Kontakt haben, denn ein Knoten verwirft eine Nachricht von jemandem, den er nicht kennt. Sende also ein Flood-Advert, und die andere Person auch. Funktionieren alte Kontakte und ein neuer nicht, schau auf die Region: Eine erste Nachricht geht als Flood, und ein Repeater gibt sie nur weiter, wenn er die Region hat, die die Nachricht trägt. Hat es vorher funktioniert und jetzt nicht mehr, ist ein Repeater auf der Route weggefallen. Setze den Pfad zu diesem Kontakt zurück. Kann die andere Person deine Nachricht lesen, und das Zeichen bleibt aus? Dann geht nur die Bestätigung verloren. Bei einer ersten Nachricht kommt sie in der Region der anderen Person zurück, stell also auf beiden Seiten dieselbe Region ein.

Mehr dazu: [eine Direktnachricht kommt nicht an](/support/messages/#direct).

## Eine Kanalnachricht kommt nicht an: Was nun? {#channel-fails}

Prüfe, ob du und die andere Person denselben Kanal nutzen. Ein Kanal ist ein Name und ein Schlüssel. Bei einem Hashtag-Kanal wie `#nl` ergibt sich der Schlüssel aus dem Namen, prüfe also die Schreibweise, mit dem `#`. Bei einem privaten Kanal brauchen beide Seiten denselben Schlüssel.

Schau dann auf die Region. Eine Kanalnachricht geht immer als Flood. Trägt sie eine Region, gibt ein Repeater, der diese Region nicht hat, sie nicht weiter. Ohne Region geht sie durch, außer der Repeater sperrt solche Nachrichten. Deine lokale Gruppe weiß, welche Regionen die Repeater um dich herum haben.

Mehr dazu: [eine Kanalnachricht kommt nicht an](/support/messages/#channel).

## Wie sehe ich den Pfad einer Nachricht, und wie setze ich ihn zurück? {#message-path}

Eine private Nachricht lernt ihre Route von selbst. Deine erste Nachricht an einen Kontakt geht als Flood: Jeder Repeater, der sie hört, gibt sie weiter. Die Bestätigung bringt die Route zurück, und deine nächsten Nachrichten folgen ihr. Dein Knoten speichert diese Route beim Kontakt, 1 Route je Kontakt, und die App liest sie von dort.

Du setzt die Route in der App zurück, beim Kontakt. Die nächste Nachricht geht dann wieder als Flood und findet eine neue Route. Das musst du nicht nach jedem Fehlschlag tun. Fällt die Route aus, sendet die App die Nachricht noch einmal, und standardmäßig geht der letzte Versuch als Flood.

Für eine Kanalnachricht schaust du unter [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu. Öffne die Nachricht, um zu sehen, welche Repeater sie weitergegeben und welche Observer sie gehört haben.

Mehr dazu: [wie eine private Nachricht den Weg findet](/support/private-message/#route).

## Wie viele Hops legt eine Nachricht zurück, und was ist ein sinnvolles Maximum? {#hops}

Ein Hop ist 1 Schritt von einem Repeater zum nächsten. Eine Nachricht kann bis zu 64 Repeater durchlaufen, oder 32, wo das Preset Path Hashes mit 2 Bytes nutzt. Auf einem Companion stellst du dafür nichts ein: Die Repeater entscheiden, wie weit sie eine Nachricht weitergeben.

Ein Repeater hat 3 Einstellungen dafür. `flood.max` gilt für alles, was als Flood geht, und ist standardmäßig 64. `flood.max.advert` gilt für Adverts und ist standardmäßig 8. `flood.max.unscoped` gilt für Nachrichten ohne Region und ist standardmäßig ebenfalls 64. Für jedes Gebiet empfiehlt meshcore-info.eu `set flood.max.advert 3` und `set flood.max.unscoped 1`. Adverts bleiben dann innerhalb von 3 Hops, und eine Nachricht ohne Region geht durch 1 Repeater. Eine Nachricht mit Region wird von diesen 2 nicht begrenzt: Sie endet am Rand ihrer Region.

Mehr dazu: [Verkehr gering halten](/guides/settings/#traffic).

## Welche Kanäle gibt es, und welchen folge ich? {#which-channels}

Public ist schon in der App, und jeder mit MeshCore hat ihn. Daneben gibt es die Hashtag-Kanäle, wie `#nl` oder `#utrecht`. Niemand legt sie an. Du tippst den Namen mit dem `#` in der App, und jeder, der denselben Namen tippt, ist im selben Kanal.

[Kanäle finden](/guides/channels/) auf meshcore-info.eu listet die Kanäle, die in deinem Land gehört wurden. [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu zeigt, wo Leute gerade schreiben. Fang mit Public und dem Kanal deines Landes oder Gebiets an, und frag deine lokale Gruppe, welche sie nutzt. Mach deine Tests in `#test`. Jede Nachricht kostet Sendezeit von allen um dich herum, so bleibt Public frei für Gespräche.

Mehr dazu: [Kanäle finden](/guides/channels/).

## Wie lege ich einen Kanal oder einen privaten Kanal an, und wie trete ich bei? {#make-channel}

Ein Kanal ist ein Name und ein Schlüssel. Bei einem Hashtag-Kanal ergibt sich der Schlüssel aus dem Namen. Anlegen und beitreten geht deshalb gleich: Tipp in der App oben rechts auf die 3 Punkte, wähle *Kanal hinzufügen* und dann *Einem Hashtag-Kanal beitreten* und gib den Namen ein. Jeder, der den Namen kennt oder errät, liest mit.

Ein privater Kanal bekommt einen zufälligen Schlüssel. Öffne die Kanäle in der App, füge einen hinzu und wähle einen privaten Kanal. Die App erzeugt den Schlüssel und zeigt einen QR-Code mit dem Namen und dem Schlüssel. Zeig diesen Code den Leuten, die du dabeihaben willst, oder schick den Schlüssel als private Nachricht über das Mesh. Poste ihn nie in einem Kanal oder einem Gruppenchat. Wer den Schlüssel hat, kann lesen, schreiben und den Schlüssel weitergeben, und du kannst ihn nicht zurücknehmen.

Um einem Kanal beizutreten, den jemand geteilt hat, scannst du den QR-Code, oder du tippst den Namen und den Schlüssel. Du bekommst die Nachrichten ab diesem Moment, nicht die früheren.

Mehr dazu: [einen privaten Kanal anlegen](/support/private-channel/).

## Kann ich sehen, wie viele Leute in einem Kanal sind? {#channel-members}

Nein, denn ein Kanal hat keine Mitgliederliste. Ein Kanal ist nur ein Schlüssel, und niemand meldet sich irgendwo an. Wer mitliest, ohne zu schreiben, bleibt unsichtbar.

Du siehst aber, wer schreibt. [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu zeigt je Kanal, wie viele Nachrichten die Observer gehört haben. Bei den Zahlen eines Kanals steht auch, wie viele verschiedene Absender darin geschrieben haben.

Mehr dazu: [Kanäle finden](/guides/channels/).

## Ist es verschlüsselt, und wer kann mitlesen? {#encrypted}

Eine private Nachricht ist Ende-zu-Ende verschlüsselt. Nur der Kontakt, dem du schreibst, kann sie lesen. Die Repeater auf dem Weg geben sie weiter, ohne sie zu lesen.

Eine Kanalnachricht kann jeder lesen, der den Schlüssel des Kanals hat. Bei Public und den Hashtag-Kanälen ist das jeder, denn jeder kann diesen Schlüssel kennen. Observer fangen diese Nachrichten auf, und Websites wie meshcore-analyzer.eu zeigen sie, unter [Kanäle](https://meshcore-analyzer.eu/#channels). Schreib dort also nichts, was nicht jeder lesen darf. Einen privaten Kanal lesen nur die Leute mit seinem Schlüssel. Ein Name ist dort kein Beweis: Wer den Schlüssel hat, kann unter jedem Namen schreiben.

Andere sehen immer, dass eine Nachricht gesendet wurde, wann, und über welche Repeater. Dein Advert ist nicht verschlüsselt. Darin stehen dein Name und dein öffentlicher Schlüssel, und deine Position, wenn du sie teilst.

Mehr dazu: [Verschlüsselung und Privatsphäre](/about/#encryption).

## Was ist ein Room Server, und wie komme ich hinein? {#room-server-join}

Ein Room Server ist ein Schwarzes Brett für deine Gegend. Eine Kanalnachricht erreicht nur die Leute, die in diesem Moment in Reichweite sind. Ein Room Server bewahrt die Beiträge auf. Wenn du dich anmeldest, schickt er dir die, die du verpasst hast, höchstens die letzten 32.

Du kommst mit der App hinein. Der Room Server steht in deiner Kontaktliste, sobald sein Advert dich erreicht hat. Öffne ihn und melde dich mit dem Passwort an, um beizutreten. Dieses Passwort bekommst du von seinem Besitzer oder von deiner lokalen Gruppe.

Ein Room Server hält seine Beiträge nur im Arbeitsspeicher. Nach einem Neustart oder einem Stromausfall sind sie weg.

Mehr dazu: [an einem Room Server anmelden](/guides/room-server/#login).

## Wie schreiben wir als Gruppe ohne Repeater? {#group-without-repeater}

Companions hören einander ohne Repeater, wenn sie in direkter Reichweite sind. Stell alle auf dasselbe Preset. Nimm für die ganze Gruppe einen privaten Kanal mit gemeinsamem Schlüssel, oder einen Hashtag-Kanal. Für private Nachrichten müssen beide Seiten einander als Kontakt haben.

Um weiter zu kommen, nimm einen eigenen Repeater mit. Stell ihn so hoch auf, wie du kannst, auf eine Zeltstange, einen Mast oder einen Hügel, und versorge ihn aus einer Powerbank. Richte alles zu Hause ein, geh mit den anderen auseinander und schau, wo die Nachrichten enden.

Mehr dazu: [als Gruppe schreiben ohne Repeater](/guides/without-a-repeater/).

## Was machen die Bots, und welche Testkanäle gibt es? {#bots}

Ein Bot ist ein Knoten, den jemand aus der Community betreibt und der von selbst antwortet. Sende eine Nachricht in einem Testkanal, in dem ein Bot mithört, und seine Antwort zeigt, dass deine Nachricht angekommen ist.

Mach deine Tests in `#test`. Am 28. Dezember 2026 war das der Kanal mit den meisten Nachrichten unter [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu, gemessen über 24 Stunden, vor Public. Auch `#bot` gehörte dort zu den Kanälen mit den meisten Nachrichten. Deine lokale Gruppe weiß, welche Bots in deiner Gegend laufen und was sie antworten. Teste nicht in Public: Jede Nachricht kostet Sendezeit von allen um dich herum.

Mehr dazu: [Kanäle finden](/guides/channels/).

## Was ist der Spam, und kann ich ihn blockieren? {#spam}

Spam ist Müll, den jemand absichtlich sendet, um das Mesh zu verstopfen. Du erkennst ihn an unlesbarem Text von erfundenen Absendern, mit einem Datum von vor mehr als einem Jahr. Oder an Nachrichten aus Public, die unter einem anderen Namen noch einmal vorbeikommen. Der Absender wechselt ständig Name und Schlüssel.

Antworte nicht darauf: Jede Antwort kostet Sendezeit von allen um dich herum. [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu markiert Spam und hat eine Schaltfläche, um ihn auszublenden.

Spam wird auf den Repeatern gestoppt. Betreibst du einen, steht in der Anleitung für ein widerstandsfähiges Mesh, welche Einstellung gegen welche Art hilft.

Mehr dazu: [Floods mit Absicht](/guides/resilient/#purpose).

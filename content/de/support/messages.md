---
title: Nachrichten kommen nicht an
lead: Du schickst eine Nachricht, und die andere Seite bekommt sie nie. Kläre zuerst, ob es eine Direktnachricht oder eine Kanalnachricht ist. Prüf dann die Ursachen für diese Art.
description: MeshCore-Nachrichten kommen nicht an? Prüf die Kontakte auf beiden Seiten, die Regionen auf den Repeatern, Kanalname und Schlüssel und die Reichweite deines Knotens. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Prüf zuerst, ob dein Knoten
überhaupt andere Knoten sieht. Falls nicht, fang mit
[keine Knoten oder Kontakte](/support/no-nodes/) an.

## Eine Direktnachricht kommt nicht an {#direct}

**Du und die andere Person müssen einander als Kontakt haben.** Ein Knoten verwirft eine Nachricht von
jemandem, den er nicht kennt, und der Absender erfährt davon nichts. Schick ein Flood-Advert
und bitte die andere Person, auch eins zu schicken. Dann steht jeder in der Liste des anderen.

**Alte Kontakte funktionieren, neue nie.** Eine erste Nachricht geht als Flood raus. Trägt sie
eine Region, gibt ein Repeater sie nur weiter, wenn er diese Region hat. Eine Nachricht ohne
Region geht durch, außer der Repeater blockiert solche Nachrichten. Spätere Nachrichten folgen
einer gelernten Route, und die stoppt keine Regionsprüfung. Frag deine
[lokale Gruppe](/community/), welche Regionen die Repeater bei dir haben, und
schau dir [die Einstellungen für deine Gegend](/guides/settings/#traffic) an.

**Die Nachricht kommt an, die Bestätigung nicht.** Die andere Person hat deine
Nachricht gelesen, und deine App wartet trotzdem noch. Der Rückweg kann schwächer sein als der
Hinweg. Bei einer ersten Nachricht schickt die App des Empfängers die Bestätigung als Flood in
ihrer eigenen Region. Wenn deine Region eine andere ist als die deines Kontakts und kein Repeater beide hat, erreicht
dich die Bestätigung nie. Einige dich mit deinem Kontakt auf eine Region, oder frag deine
[lokale Gruppe](/community/), welche du nehmen sollst.

**Es hat funktioniert und dann aufgehört.** Eine Nachricht an einen bekannten Kontakt folgt der
gelernten Route. Fällt ein Repeater auf dieser Route weg, geht die Nachricht unterwegs
verloren. Setz in der App den Pfad zu diesem Kontakt zurück. Dann geht die nächste Nachricht
als Flood raus und findet eine neue Route.

## Eine Kanalnachricht kommt nicht an {#channel}

**Du und die andere Person nutzen denselben Kanal.** Ein Kanal besteht aus einem Namen und einem Schlüssel. Bei einem
Hashtag-Kanal wie `#nl` ergibt sich der Schlüssel aus dem Namen. Derselbe Name ergibt also
denselben Kanal. Prüf die Schreibweise, mit dem `#`. Bei einem privaten Kanal brauchen du und die andere Person denselben Schlüssel. Unter [Kanäle finden](/guides/channels/) siehst du die Kanäle, die in
deinem Land zu hören sind, mit ihren Schlüsseln.

**Die Repeater bei dir haben die Region des Kanals.** Eine Kanalnachricht geht immer als Flood
raus. Trägt sie eine Region, gibt ein Repeater ohne diese Region sie nicht weiter, wie oben
bei einer ersten Direktnachricht. Ohne Region geht sie durch, außer der Repeater blockiert
solche Nachrichten.

## Deine Nachricht kommt nicht raus {#reach}

Du liest, was andere schreiben, aber niemand antwortet dir. Dein Preset stimmt also: Mit dem
falschen würdest du gar nichts hören.

**Prüf, ob ein Repeater dich gehört hat.** Die App kann zählen, wie oft dein Knoten gehört hat,
dass ein Repeater deine Nachricht weitergegeben hat. Ist das passiert, hat ein Repeater in
deiner Nähe deine Nachricht. Über den Empfänger sagt das nichts. Bei einer Direktnachricht
schickt der Empfänger eine Bestätigung, bei einer Kanalnachricht nie.

**Ein Repeater erreicht dich, du ihn aber nicht.** Ein hoch gelegener Repeater mit guter Antenne
erreicht einen kleinen Knoten. Das Signal dieses Knotens ist dort aber zu schwach, um aus dem
Rauschen herauszukommen. Ein Repeater in deiner Kontaktliste ist nicht immer in Reichweite:
Repeater geben Adverts weiter, standardmäßig bis zu 8 Hops. Auf den [Karten](/map/) siehst du,
wo Repeater stehen. Bring deinen Knoten nach draußen oder an ein hohes Fenster, und prüf, ob die
Antenne festgeschraubt ist. Bastler berichten von Antennen, die für 868 MHz verkauft werden, aber
für 915 MHz gebaut sind. Mehr dazu im [Antennen-Ratgeber](/guides/antenna/).
[Verfolge die Route](/support/reach-repeater/#ping), um zu sehen, welcher Hop schwach ist.

**Deine Nachrichten tragen keine Region.** Ein neuer Companion hat keine Region eingestellt.
Viele Gegenden stellen ihre Repeater so ein, dass sie Nachrichten ohne Region verwerfen, sofort
oder nach einer bestimmten Zahl von Hops. Dein Knoten filtert eingehende Nachrichten nicht nach
Region, deshalb liest du die anderen weiterhin. Frag deine [lokale Gruppe](/community/), welche
Region du einstellen sollst.

**Du hast längere Pfad-Hashes eingestellt.** Repeater mit Firmware 1.13 oder älter verwerfen
Nachrichten mit einem Pfad-Hash von 2 oder 3 Bytes. Stell ihn in den experimentellen
Einstellungen der App wieder auf 1 Byte und schick die Nachricht erneut.

**Die App zeigt auf einem Heltec V4 10 dBm an.** Das stimmt so, also erhöh den Wert nicht: Der
Verstärker auf dem Board macht daraus etwa 22 dBm.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/), oder schau dir
die anderen [Probleme](/support/) an.

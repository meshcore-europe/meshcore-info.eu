---
title: Nachrichten kommen nicht an
lead: Du schickst eine Nachricht, und die andere Seite bekommt sie nie. Kläre zuerst, ob es eine Direktnachricht oder eine Kanalnachricht ist. Prüf dann die Ursachen für diese Art.
description: MeshCore-Nachrichten kommen nicht an? Prüf die Kontakte auf beiden Seiten, die Regionen auf den Repeatern, Kanalname und Schlüssel und die Reichweite deines Knotens. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8cc07d2d'
  seeded: '2026-12-28'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '536e3f78']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'd8bc4251', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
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

**Prüfe, ob du und die andere Person denselben Kanal nutzen.** Ein Kanal ist ein Name und ein Schlüssel. Bei einem Hashtag-Kanal wie `#nl` folgt der Schlüssel aus dem Namen, also ergibt derselbe Name denselben Kanal. Prüfe die Schreibweise, mit dem `#`. Bei einem privaten Kanal braucht jeder von beiden denselben Schlüssel. [Kanäle finden](/guides/channels/) zeigt die Kanäle, die in deinem Land gehört werden, mit ihren Schlüsseln.

**Prüfe die Region des Kanals.** Eine Kanalnachricht geht immer als Flood. Trägt sie eine Region, gibt ein Repeater, der diese Region nicht hat, sie nicht weiter, wie bei einer ersten Direktnachricht oben. Ohne Region kommt sie durch, außer der Repeater blockiert solche Nachrichten.

## Deine Nachricht kommt nicht raus {#reach}

Du liest, was andere schreiben, aber niemand antwortet dir. Dein Preset stimmt also: Mit dem falschen würdest du gar nichts hören. Das RX-Log in der App zeigt dasselbe: Es füllt sich mit den Paketen, die dein Knoten empfängt.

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

**Prüfe, ob deine Nachrichten eine Region tragen.** Bei einem neuen Companion ist keine Region eingestellt. In vielen Gegenden verwerfen Repeater eine Nachricht ohne Region, sofort oder nach einigen Hops. Dein Knoten filtert nicht nach Region, was er empfängt, also liest du die anderen weiter. Frag deine [lokale Gruppe](/community/), welche Region du einstellen sollst.

**Prüfe die Größe des Path Hash.** Repeater mit Firmware 1.13 oder älter verwerfen Nachrichten mit einem Path Hash von 2 oder 3 Bytes. Stell ihn in den experimentellen Einstellungen der App auf 1 Byte zurück und sende erneut.

**Die App zeigt auf einem Heltec V4 10 dBm an.** Das stimmt so, also erhöh den Wert nicht: Der
Verstärker auf dem Board macht daraus etwa 22 dBm.

**Kommst du nicht weiter?** Frag deine [lokale Gruppe](/community/), oder schau dir
die anderen [Probleme](/support/) an.

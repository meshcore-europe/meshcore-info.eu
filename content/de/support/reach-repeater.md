---
title: Einen Repeater erreichen
lead: 'Einen Repeater erreichst du über das Mesh, von deinem Companion aus: Du meldest dich mit seinem Passwort an und liest seinen Status. Über Bluetooth kannst du dich nicht mit einem Repeater verbinden.'
description: 'Mit einem MeshCore-Repeater verbinden: Melde dich in der App über das Mesh als Gast oder Admin an, prüfe, ob er antwortet, und verfolge die Route zu ihm. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '394d122b'
  seeded: '2026-12-28'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '9b5a2e98', '132ddc0b', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', 'a7f85cc4', '52d278f6', 'd47efac6', '2dd5c78f', 'df304104', '9e32cba7', '0dfff463', '4d146221']
---

Diese Seite bezieht sich auf die MeshCore-Firmware 1.19.0. Die Menünamen können sich
je nach App-Version etwas unterscheiden.

Ein Repeater hat kein Bluetooth. Du erreichst ihn über das Mesh oder per Kabel:

- **Über das Mesh**, mit der App auf deinem Companion. Das klappt überall,
  wohin das Mesh reicht.
- **Über USB**, mit einem Kabel, in der [seriellen Konsole](/firmware/console/).

## Über das Mesh anmelden {#login}

1. Such den Repeater in deinen Kontakten. Er erscheint dort, sobald dich sein
   Advert erreicht hat. Repeater senden alle 47 Stunden ein Advert.
2. Öffne ihn und melde dich an.
   - Als **Gast**, mit dem Gastpasswort, oder ohne Passwort, wenn er keins hat.
     Du siehst seinen Status und seine Nachbarn.
   - Mit dem **Nur-Lese-Passwort**, wenn sein Besitzer eins festgelegt hat. Du
     siehst dann auch seine Sensoren. Repeater haben dieses Passwort seit 1.19.
   - Als **Admin**, mit dem Admin-Passwort. Du änderst dann auch seine
     Einstellungen. Siehe [Einen Repeater verwalten](/support/manage-repeater/).
3. Sobald du angemeldet bist, frag seinen Status ab: seinen Akku, seine
   Laufzeit und wie viele Pakete er gesendet und empfangen hat.

Jede Anfrage erzeugt Verkehr im Mesh. Melde dich an, wenn du es brauchst,
nicht nach Zeitplan.

## Prüfen, ob er antwortet {#ping}

Die Antwort auf deine Anmeldung ist der Test: Der Repeater hat dich gehört,
und du hast ihn gehört. Kommt keine Antwort, ist eine der beiden Richtungen
nicht durchgekommen. Versuch es von einem höheren Standort aus, oder prüf die
Route wie unten beschrieben.

**Route verfolgen.** In der App kannst du einen Trace entlang der Route zu
einem Kontakt senden. Jeder Repeater auf dem Weg fügt hinzu, wie gut er den
vorherigen gehört hat. So siehst du, welcher Hop schwach ist.

**Lies die Zahlen.** Der Wert je Hop ist das SNR in dB: wie weit das Signal über oder unter dem Rauschen lag. LoRa liest ein Signal auch noch unter dem Rauschen. Die Firmware rechnet mit -10 dB als niedrigstem SNR auf SF8 und -7.5 dB auf SF7, und bewertet einen Hop 10 dB über dieser Grenze als sicher. Ein Hop mit 0 dB oder höher auf SF8 ist also gut. Ein Hop nahe der Grenze verliert Nachrichten.

## Wem gehört er? {#owner}

Ein Repeater gehört der Person, die ihn aufgestellt hat. Es gibt 3 Wege, sie zu finden:

- **Im MeshCore Analyzer.** Suche den Repeater mit seinem Namen auf [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Seine Seite zeigt, wann er zuletzt gehört wurde. Hat ein Besitzer den Repeater dort beansprucht, steht er auf der Seite. Sonst steht dort, dass niemand ihn beansprucht hat.
- **Auf dem Repeater.** Ein Besitzer kann einen Kontakttext auf dem Repeater speichern, und andere Knoten können diesen Text über das Mesh abfragen.
- **Über die lokale Gruppe.** Frag die [lokale Gruppe](/community/) des Gebiets, und nenne den Repeater.

Betreibst du selbst einen Repeater? `set owner.info <text>` speichert, wie man dich erreicht, mit bis zu 119 Zeichen. Beanspruche deinen Repeater auch im Analyzer.

## Er antwortet nicht {#fails}

- **Das Passwort ist falsch.** Auf ein falsches Passwort antwortet ein
  Repeater überhaupt nicht. Es sieht dann so aus, als wäre er außer Reichweite.
- **Er ist außer Reichweite.** Unter
  [keine Knoten oder Kontakte](/support/no-nodes/#reach) erfährst du, wie du
  einen Repeater in Reichweite findest.
- **Die Route zu ihm ist unterbrochen.** Setz in der App den Pfad zum Repeater
  zurück. Die nächste Anmeldung läuft dann als Flood.

Weiter: [Einen Repeater verwalten](/support/manage-repeater/).

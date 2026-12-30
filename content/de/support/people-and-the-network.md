---
title: Leute und das Netz finden
lead: 'Häufige Fragen zum Mesh um dich herum: wer in deiner Nähe aktiv ist, wem ein Repeater gehört, wo du eine Frage stellst, Treffen, und wie du hilfst. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Häufige Fragen zum MeshCore-Mesh um dich herum: Abdeckung und Leute in deiner Nähe, wem ein Repeater gehört, wo du fragst, Treffen, Projekte und wie du hilfst. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '0f3e9724'
  seeded: '2026-12-30'
  fields: {title: '9345e0f9', lead: '8467e656', description: '73ce1e16'}
  sections: ['83a99ea7', '70118670', '6510a7af', '6ac5611f', '33c18810', 'c2a5d9b3', 'ab42c239', '47ebec06', '077bd593', 'efeee8e6']
  blocks: ['83a99ea7', 'b2c9b4f9', '8777c9a8', '1c71a768', 'd58b35a2', 'a93b9822', 'c18e6c36', 'ec43ea66', '3b8af7ad', 'c1544a34', '83f2b84e', '8d9285ee', '7bb69d9e', 'ce469e93', '2bddafaa', '5f62b588', '85e92957', 'cc8701b8', 'd66319c3', '1b3a97e8', '9335d1dd', '2b10b6b1', 'f52525ce', '008732d7', 'a223a860', '2b27584a', '8de7a3c9', 'd5eb1b15', '45c6b872', 'b2213e08', '312386e6', '82e5b59a', '6745e3b8', '01f11977', '8d3ebc92', 'd4ff8105', '725c54df', 'e4479cf8', 'c3dfa08a']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Ist jemand in meiner Nähe aktiv, und gibt es Abdeckung? {#around-me}

Öffne eine [Abdeckungskarte](/map/) und schau auf deine eigene Gegend. Die Kartenseite listet die Karten für Europa und für jedes Land. Sie zeigen die Knoten um dich herum und wo das Mesh hinreicht. [Nodes und Verbindungen](https://meshcore-analyzer.eu/#links) auf meshcore-analyzer.eu ist eine davon.

Keine Karte ist vollständig. Ein Knoten erscheint nur, wenn sein Besitzer ihn veröffentlicht hat, oder wenn ein Observer ihn gehört hat: ein Knoten, der über das Internet meldet, was er hört. Eine leere Stelle auf der Karte beweist also nicht, dass dort niemand ist.

Deine lokale Gruppe weiß, wo die Repeater stehen und in welchen Kanälen viel los ist. Hast du schon einen Knoten? Discover nearby nodes in der MeshCore-App bittet die Repeater in direkter Reichweite um eine Antwort, du siehst also sofort, welche du erreichst. Sende danach eine Nachricht in einem Testkanal und schau, wer antwortet.

Mehr dazu: [Abdeckungskarten](/map/).

## Wem gehört dieser Repeater, und ist er noch auf Sendung? {#who-runs-repeater}

Suche den Repeater mit seinem Namen unter [Nodes](https://meshcore-analyzer.eu/#nodes) auf meshcore-analyzer.eu. Seine Seite zeigt, wann der Repeater zuletzt gehört wurde, du siehst also, ob er auf Sendung ist. Hat der Besitzer den Repeater dort beansprucht, zeigt die Seite das auch. Sonst steht dort, dass niemand den Repeater beansprucht hat.

Kein Besitzer auf der Seite? Frag die lokale Gruppe des Gebiets, und nenne den Repeater. Von deinem eigenen Companion aus kannst du einen Repeater selbst prüfen: Melde dich als Gast an, und eine Antwort heißt, er ist auf Sendung. Keine Antwort beweist nichts: Ein Repeater mit Gastpasswort schweigt, wenn du das Passwort weglässt.

Betreibst du selbst einen Repeater? Trage in `set owner.info` ein, wie man dich erreicht, und beanspruche ihn im Analyzer. Dann muss dich niemand suchen.

Mehr dazu: [wem ein Repeater gehört](/support/reach-repeater/#owner).

## Wo gibt es eine Anleitung für Einsteiger? {#beginners-guide}

[Erste Schritte](/get-started/) führt dich in 6 Schritten von einem neuen Board zu deiner ersten Nachricht. Du wählst ein Board, spielst MeshCore auf und installierst die App. Dann koppelst du deinen Knoten, stellst Preset und Region deines Gebiets ein und sagst Hallo.

Im letzten Teil dieser Seite steht, was du prüfst, wenn ein Schritt nicht klappt.

Mehr dazu: [Erste Schritte](/get-started/).

## Wo stelle ich meine Frage? {#where-to-ask}

Frag deine lokale Gruppe. Sie kennt die Funkeinstellungen deines Gebiets, weiß, wo die Repeater stehen und welche Kanäle aktiv sind. Und sie antwortet in deiner eigenen Sprache. Die Seite [Lokale Gruppen](/community/) listet die Gruppen je Land, mit ihren Chats und Foren.

Geht deine Frage über eine Grenze, oder hat dein Gebiet noch keine Gruppe? Frag auf dem Discord von meshcore-info.eu. Schau zuerst in die [Hilfe](/support/): Vielleicht steht deine Frage dort mit Antwort.

Mehr dazu: [lokale Gruppen](/community/).

## Gibt es ein Treffen in meiner Nähe? {#meeting-near-me}

Die Seite [Treffen](/meetings/) listet die nächsten Treffen lokaler Gruppen in ganz Europa, das früheste zuerst. Manche sind vor Ort, manche online und manche in einem Kanal. Jeder kann mitmachen.

Die Seite hat einen Kalender-Feed für Europa, für dein Land oder für 1 Gruppe. Füge ihn deinem eigenen Kalender hinzu. Jede Uhrzeit ist die Ortszeit des Treffens. Nichts in deiner Nähe? Frag deine lokale Gruppe, wann sie sich das nächste Mal trifft.

Mehr dazu: [Treffen](/meetings/).

## Wie groß ist das Mesh, und wie sieht man das? {#how-big-is-the-mesh}

Das Mesh führt kein Buch über sich selbst: Eine Nachricht geht von Knoten zu Knoten und ist weg. Was du auf Karten und in Zahlen siehst, kommt von Observern. Ein Observer ist ein Knoten, der außerdem über das Internet meldet, was er hört.

Die Seite [Das Netz](/network/) zeigt Live-Zahlen des Mesh in Europa, aus diesen Meldungen. Sie zählen, was Observer gehört haben, das echte Mesh ist also größer. Jeder neue Observer zeigt ein Stück mehr davon.

Mehr dazu: [das Netz](/network/).

## Welche Projekte bauen auf MeshCore auf? {#projects-on-meshcore}

Communitys bauen Apps, Analyzer, Bridges zu MQTT und Home Assistant, Bibliotheken, Firmware-Forks und Hardware-Entwürfe. Die Seite [Projekte](/projects/) listet eine Auswahl, jedes mit einem Link zum Code oder zur Website.

Jedes Projekt kommt von seinen eigenen Machern, die Dokumentation und der Support stehen also auf der Seite des Projekts selbst. Ein Firmware-Fork ist eine veränderte Kopie von MeshCore und kann sich anders verhalten als die offizielle Firmware.

Mehr dazu: [Projekte](/projects/).

## Wie kann ich helfen? {#how-to-help}

Freiwillige schreiben, prüfen und übersetzen meshcore-info.eu. Du kannst deine lokale Gruppe eintragen, ein Gerät oder ein Projekt vorschlagen, eine Übersetzung gegenlesen oder eine Anleitung verbessern. Kleine Änderungen gehen über ein Formular auf GitHub. Kein GitHub-Konto? Sag es auf Discord, und ein Freiwilliger übernimmt ab da.

Dem Mesh selbst hilfst du mit einem Observer, der mehr vom Mesh auf den Karten zeigt. Ein Repeater hilft nur dort, wo das Mesh noch nicht hinreicht.

Mehr dazu: [mitmachen](/contribute/).

## Würde ein Backbone aus schnellen Strecken dem Mesh helfen? {#backbone}

Die Idee sind ein paar hohe Repeater als Backbone, mit kleinen Zellen aus Companions darum herum. Das kann MeshCore in Firmware 1.19.0 nicht. Ein Knoten hat 1 Funkchip auf 1 Frequenz, und eine Bridge zwischen 2 Boards gibt alles weiter.

Du kommst nah heran mit dem, was du schon betreibst. Nutze weniger Repeater und mehr Companions, trage jeden Repeater nur in die Regionen ein, die er versorgt, und setze Hop-Grenzen.

Mehr dazu: [Hub and Spoke](/guides/hub-and-spoke/).

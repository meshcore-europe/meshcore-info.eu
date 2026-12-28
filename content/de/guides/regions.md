---
title: Regionen und Scopes
lead: Eine Region hält eine Nachricht in dem Gebiet, für das sie gedacht ist. Stelle die Region ein, die dein Gebiet nutzt, auf deinem Companion und auf deinem Repeater, sonst kommen deine Nachrichten vielleicht nicht durch.
description: Was eine MeshCore-Region ist, welche du auf Companion und Repeater einstellst, wo du das machst, was region denyf * bewirkt und wie du jemanden in einer anderen Region erreichst. Geprüft mit Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'fd0a4324'
  seeded: '2026-12-28'
  fields: {title: '72142362', lead: 'cf6eae66', description: '2c6ed987'}
  sections: ['1544cbf9', '9cd04f36', '403063ee', 'aa902cfc', '02e0ff44', '8bbc4f99', 'b479375e', '4bd29838', '97683d9b', '795ab083']
  blocks: ['35e7ce38', 'a1fe1bd2', 'a47ab996', '270afe28', '7ba94191', '1e38985f', '6bf23bf6', '91eb9388', 'cc8ca1ba', 'e6dc8279', 'a4de639a', '4444a224', '7e24cc15', 'a7f9aa04', '6b97f1dd', '375c63d6', 'f2ee649c', '6d8ac922', '5fd6cd3b', 'edae5a56', 'd88677d3', '9a21b9bb', 'd6ccdf54', '13b3f10e', 'cbb15f0d', 'b0f3f0e7', '28c064ec', 'cc9e22b2', 'b8f28f11', '13e7b9a0', '11866deb', 'df499c97', '6f405072', '67c8bbf5', 'f0cc0334', '958dfa03', '17a30876', '56f405b8', '8db25f7a', '614c6d31', 'f450b4ba', '5b5aed36', '141d2e23', 'ff356cee', 'f1812a52', '7e000594']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0. Menünamen in der App können je nach Version etwas abweichen.

Eine Region ist ein kurzer Code für ein Gebiet, etwa `nl` für die Niederlande oder `nl-nh` für Nordholland. Eine Nachricht kann eine tragen. Ein Repeater, ein Knoten, der Nachrichten weitergibt, gibt sie dann nur weiter, wenn er diese Region hat. So bleibt die Nachricht in ihrem Gebiet, und die Sendezeit überall sonst bleibt frei.

## Wofür Regionen da sind {#what}

Ohne Regionen reist eine Kanalnachricht so weit, wie Repeater sie weitergeben. Jeder Repeater auf dem Weg verbraucht Sendezeit dafür, auch weit weg von den Leuten, für die sie gedacht ist. Eine Nachricht mit Region endet am Rand dieser Region.

**Region und Scope sind 2 Wörter für dasselbe.** Die Region ist das Gebiet und sein Code. Der Scope einer Nachricht ist die Region, die sie trägt. Die App benutzt beide Wörter.

**Ein Repeater hat eine Standardregion und eine Heimatregion.**

- Die Standardregion kommt auf die Flood-Pakete, die der Repeater selbst sendet, etwa seine Adverts. Du stellst sie mit `region default <name>` ein.
- Die Heimatregion markiert die Region, in der der Repeater steht. Die Regionsliste zeigt sie mit einem `^`. In der Standard-Firmware 1.19.0 ändert sie nicht, was der Repeater weitergibt. Du stellst sie mit `region home <name>` ein.

Ein Companion, der Knoten, von dem aus du schreibst, hat nur eine Standardregion.

### Die Ebenen einer Region {#layers}

`region put nl-nh nl` setzt `nl-nh` in `nl` hinein. Die Standard-Firmware prüft jede Region für sich, dort ordnen die Ebenen also nur die Liste. Ein Repeater, der `nl` hat, gibt `nl-nh` nicht schon deshalb weiter.

Die Dutch-MeshCore-Firmware nutzt die Ebenen. Das Region Gate dieser Firmware, aus, bis der Besitzer es einschaltet, beobachtet, wie viel der Zeit der Repeater sendet. Wird das zu viel, gibt der Repeater zuerst die weiteste Ebene nicht mehr weiter: Nachrichten ohne Region, dann das Land, dann die nächste Ebene nach innen. Die innerste Ebene und seine Heimatregion lässt er nie fallen. Verschachtele auf dieser Firmware also deine Regionen und stelle die Heimatregion ein. Das folgt dem Branch `dmc-dev` vom 27. Dezember 2026.

## Welche Region du einstellst {#which}

Stelle die Region ein, die dein Gebiet nutzt, auf deinem Companion und auf deinem Repeater. Die [Empfohlenen Einstellungen](/guides/settings/) nennen die Regionen je Gebiet. Ist dein Gebiet nicht dabei? Frag deine [lokale Gruppe](/community/). Nutzt niemand um dich herum Regionen? Dann lass das Feld leer.

Ein neuer Companion hat keine Region. Stelle 1 Standardregion darauf ein. Sie kommt auf jede Kanalnachricht, die du sendest, auf deine Flood-Adverts und auf deine erste Nachricht an einen Kontakt.

Auf einem Repeater fügst du jede Region hinzu, die er versorgt, und keine anderen. Deine lokale Gruppe weiß, welche das sind. Füge sie verschachtelt hinzu: zuerst das Land, dann die Provinz darin, wie in `region put nl-nh nl`.

Ohne Region liest dein Companion trotzdem alles. In einem Gebiet, in dem Repeater Nachrichten ohne Region verwerfen, hört dich niemand. Siehe [deine Nachricht kommt nicht raus](/support/messages/#reach).

## Wo du sie einstellst {#where}

**In der App.** Öffne die experimentellen Einstellungen und trage die Standardregion ein.

**Auf einem Companion mit eigenem Display**, etwa einem T-Deck mit der Companion-Firmware von MeshCore. Sein eigenes Menü hat keine Einstellung für die Region. Verbinde die App einmal und stelle die Standardregion dort ein. Der Companion speichert sie, und Nachrichten, die du am Gerät tippst, tragen sie. Andere Firmware für diese Geräte hat eigene Menüs: siehe die Seiten des Herstellers.

**Auf einem Repeater.** Tippe die Befehle über USB in der [seriellen Konsole](/firmware/console/) ein, oder über einen Fern-Login von deinem Companion:

```text
region put nl
region put nl-nh nl
region default nl-nh
region save
```

`region put nl-nh nl` fügt `nl-nh` innerhalb von `nl` hinzu. Tippe `region`, um zu sehen, was dein Repeater hat. Die [Empfohlenen Einstellungen](/guides/settings/) haben die Befehle für dein Gebiet, fertig zum Kopieren.

## Nachrichten ohne Region: region denyf {#denyf}

In `region denyf *` steht das `*` für Nachrichten ohne Region. Nach diesen 2 Befehlen gibt dein Repeater keine Flood-Nachrichten mehr weiter, die keine tragen:

```text
region denyf *
region save
```

Nachrichten mit einer Region, die dein Repeater hat, gehen weiterhin durch. Das gilt auch für Nachrichten, die einer gelernten Route folgen: Ein Repeater prüft nur die Region eines Floods.

Stelle es ein, wenn deine lokale Gruppe darum bittet, und füge zuerst deine Regionen hinzu. Mit `region denyf *` und ohne Regionen gibt dein Repeater gar keinen Flood weiter.

Wisse, was es kostet. Jemand mit einem neuen Companion hat noch keine Region. Dein Repeater gibt diese Person dann nicht mehr weiter: Sie liest die anderen, und niemand hört sie.

Es gibt eine mildere Einstellung. Mit `set flood.max.unscoped 1` geht eine Nachricht ohne Region durch 1 Repeater und nicht weiter. [Verkehr gering halten](/guides/settings/#traffic) empfiehlt das für jedes Gebiet.

## Was du trotzdem empfängst {#receive}

Deine Region bestimmt, wie weit deine eigenen Nachrichten reisen. Sie filtert nicht, was du empfängst: Dein Companion zeigt jede Nachricht, die ihn erreicht, in jedem Kanal, den du hast.

Eine Nachricht aus dem Ausland erreicht dich, wenn die Repeater zwischen dir und dem Absender sie weitergeben. Das tun sie, wenn sie eine Region trägt, die sie haben, etwa `eu`. Sie tun es auch, wenn sie keine Region trägt und sie solche Nachrichten weitergeben. In Grenznähe kann ein Repeater die Region des Nachbarlands absichtlich haben.

## Jemanden in einer anderen Region erreichen {#reach}

**Ein Kontakt, mit dem du schon schreibst.** Es ändert sich nichts. Deine Nachrichten folgen der Route, die sie gelernt haben, und bei diesen prüft ein Repeater die Region nicht.

**Ein neuer Kontakt, oder eine Route, die ausgefallen ist.** Deine Nachricht geht als Flood und trägt deine Standardregion. Jeder Repeater zwischen dir und der anderen Person muss diese Region haben. Vereinbare also eine Region, die dich und die andere Person abdeckt: den Ländercode innerhalb eines Landes, oder `eu` über eine Grenze, wo die Repeater auf dem Weg sie haben. Die andere Person stellt dieselbe ein, denn die Bestätigung kommt in der Region ihres Companions zurück.

**Ein Kanal.** Eine Kanalnachricht trägt die Standardregion des Companions, der sie sendet. Alle im Kanal stellen eine Region ein, die die ganze Gruppe abdeckt.

Der Funk setzt die Grenze, bevor es die Regionen tun. Siehe [wie weit eine Nachricht kommt](/about/#reach).

## Die Regionen um dich herum finden {#list}

Es gibt keine einzelne Liste. Niemand vergibt Regionen: Jede lokale Gruppe wählt ihre eigenen Codes. An diesen 3 Stellen findest du die, die für dich zählen:

- Die [Empfohlenen Einstellungen](/guides/settings/) nennen die Regionen je Gebiet, für die Gebiete, die wir kennen.
- Deine [lokale Gruppe](/community/) kennt die Regionen um dich herum.
- `region` auf deinem eigenen Repeater zeigt die Regionen, die er hat.

## Eine eigene Region anlegen {#own}

Eine Region ist nur ein Name. Ein Repeater leitet den Schlüssel aus dem Namen ab, wie bei einem Hashtag-Kanal, du registrierst also nichts:

```text
region put my-village
region save
```

Eine Region wirkt nur auf den Repeatern, die sie haben. Trägst du sie auf 1 Repeater ein, endet eine Nachricht mit dieser Region an diesem Repeater. Sprich neue Regionen also mit deiner [lokalen Gruppe](/community/) ab, und trage sie auf jedem Repeater im Gebiet ein.

Ein Repeater hat höchstens 32 Regionen, und ein Name hat höchstens 30 Zeichen.

Ein Kanal hat in Firmware 1.19.0 keine eigene Region auf dem Companion. Was du dort sendest, trägt deine Standardregion.

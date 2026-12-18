---
title: Paketfilter
lead: 'Dein Repeater muss keinen Müll weitergeben: Floods von weit her, einen Bot ohne Pause, einen lauten Kanal. Probier eine Einstellung zuerst aus, dann schalte sie scharf.'
description: 'Der Paketfilter der DMC-Repeater-Firmware: was er verwirft, fertige Einstellungen für einen normalen und einen stark belasteten Repeater, jeder Filterbefehl mit seinem Standardwert und wie du siehst, was er verworfen hat.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b27c1f6b'
  seeded: '2026-12-18'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '1a2eb65d', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', 'b49260bb', '9662f282', 'c8c1deba', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Ein Repeater (ein Knoten, der Nachrichten weitergibt) wiederholt alles, was er hört.
In einem viel genutzten Mesh ist da auch Müll dabei. Ein Bot postet jede Minute. Ein Knoten
sendet sein Advert (das Hallo, mit dem andere ihn finden) alle paar Minuten neu.
Es kommen Nachrichten an, die quer durchs halbe Land gelaufen sind. Jede Wiederholung
nimmt allen um dich herum Sendezeit weg. Mit dem Paketfilter verwirft dein Repeater
diesen Verkehr, statt ihn weiterzugeben. Wie du zuerst herausfindest, was dein Mesh flutet,
und was außer dem Filter hilft, steht unter
[Mach das Mesh widerstandsfähig](/guides/resilient/).

{{< callout type="warning" >}}
Der Paketfilter ist Teil der **DMC-Repeater-Firmware**, des Repeater-Builds
von [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). Das Standard-MeshCore
hat keinen Paketfilter. Dort gibt es `region denyf *` und
`set flood.max.unscoped`, beschrieben auf der Seite [CLI-Befehle](/guides/cli/).
Diese Anleitung bezieht sich auf den Dev-Build 1.19.0.1 vom 5. Dezember 2026 (`99e4f96`).
Der stabile Build 1.19.0 kennt kein `filter snr`, kein `filter allow` und keine
privaten Kanäle auf der Beobachtungsliste.
{{< /callout >}}

## Was der Filter macht {#what}

Der Filter prüft nur Pakete, die dein Repeater per Flood weitergibt (also an jeden
Knoten in Reichweite sendet). Was dein Repeater selbst sendet, lässt er in Ruhe,
ebenso Pakete, die einem bekannten Pfad zu einem Knoten folgen. Auch
Direktnachrichten und Anfragen von und an deine eigenen Kontakte kommen durch.
Er kann Folgendes verwerfen:

- Pakete, die schon so viele Repeater (Hops) passiert haben, wie du erlaubst, je
  Pakettyp;
- mehr Pakete eines Typs pro Minute, als du erlaubst;
- ein Advert von einem Knoten, der in den letzten Stunden schon eines gesendet hat;
- Floods, die er so schwach empfangen hat, dass sie keine Rolle spielen;
- Nachrichten auf einem Kanal, den du sperrst;
- alles, was über einen Repeater kam, den du sperrst;
- Gruppennachrichten von einem Absender oder mit einem Wort oder Muster, oder nur
  einen Teil davon;
- Gruppennachrichten, die beschädigt sind oder deren Datum weiter zurück oder
  voraus liegt, als du erlaubst.

Der Filter ist **aus**, bis du ihn einschaltest. Du stellst ihn mit Befehlen ein.
Die tippst du über USB in die [serielle Konsole](/firmware/console/) auf dieser Seite.
Oder du schickst sie aus der MeshCore-App, wie im
[Repeater-Leitfaden](/repeater-guide/#config) beschrieben.

## Firmware besorgen {#firmware}

Flashe **DutchMeshCore Repeater** mit dem Flasher in der
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Die Observer-Firmware
aus [MQTT auf deinem Observer](/guides/mqtt/) hat denselben Filter.

## Zuerst ausprobieren {#dryrun}

Im Dry-Run zählt der Filter jedes Paket, das er verwerfen würde, gibt es aber trotzdem weiter.
So testest du eine Einstellung, bevor sie etwas verwirft:

```text
filter on
filter dryrun on
```

Solange der Dry-Run läuft, endet die Statuszeile von `filter` mit `(dry-run)`. Die
Zähler zeigen, was er verworfen hätte. Lass ihn einen Tag laufen und sieh dir dann
die Zahlen an (siehe [Was er verworfen hat](#stats)). Wenn sie stimmen, schaltest
du den Filter scharf:

```text
filter dryrun off
```

## Empfohlene Konfigurationen {#configs}

### Ein normaler Repeater {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Gruppennachrichten kommen mit bis zu 20 pro Minute durch, Direktnachrichten mit bis
zu 5 pro Minute. Defekte Gruppennachrichten verwirft der Filter. Die eigene
Normalkonfiguration der Firmware erlaubt 20 Direktnachrichten pro Minute. Diese
Seite übernimmt die 5, die die Firmware seit einer Flut von Direktnachrichten im
Juli 2026 empfiehlt.

### Ein stark belasteter Repeater {#busy}

Für einen Repeater an einem hohen Standort, der eine ganze Region hört, oder einen,
der geflutet wird:

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Das halbiert die Gruppennachrichten und die Adverts und lässt das Advert jedes
Knotens einmal am Tag durch. Nachrichten, die schon 16 Repeater durchlaufen haben,
verwirft der Filter. Nach einem Neustart kommt von jedem Knoten ein Advert durch. Die
Dokumentation der Firmware setzt hier auch `filter hash 2`. Diese Seite lässt das
weg (warum, steht unter [Alle Einstellungen](#settings)).

### Einen lauten Kanal sperren {#channel}

```text
filter channel add #bot
```

Dein Repeater hört den Kanal weiterhin. Er gibt ihn nicht mehr an andere
Repeater und Companions (die Knoten, von denen aus Leute Nachrichten schreiben) weiter. Bis zu 16 Kanäle.
Ein Kanalname beginnt mit `#` oder lautet `Public`.

Ein Kanal-Hash ist nur 1 Byte lang, daher hat etwa 1 von 256 Kanälen denselben
Hash wie `#bot`. Der Filter prüft auch den Kanalschlüssel, daher kommen diese anderen
Kanäle weiterhin durch. `filter channel add hash #bot` sperrt allein anhand des Hashes
und verwirft so auch die anderen Kanäle.

### Einen Absender bremsen {#sender}

Ein Bot postet zu oft auf einem Kanal, den du behalten willst:

```text
filter watch add #test
filter sender add Bob 60
```

Bobs Nachrichten im Kanal Public und in `#test` kommen jetzt einmal pro Minute durch. Den Rest verwirft der Filter. Er prüft den Namen in der Nachricht. Ein Absender, der seinen Namen ändert, kommt also an ihm vorbei.

Eine Regel, die zu viel erfasst, etwa `filter sender add *` für alle,
kann einen einzelnen Absender ausnehmen:

```text
filter allow add PA1XYZ Public
```

PA1XYZ ist jetzt auf Public von jeder Absender- und Textregel ausgenommen. Bis zu 8 Ausnahmen.
Lässt du den Kanal weg, gilt die Ausnahme für jeden Kanal, den die Regeln prüfen.

### Ein Absender, der seinen Namen wechselt {#changing-name}

Mancher Spam kommt mit jeder Nachricht unter einem neuen Namen. Schau, was
gleich bleibt, und schreib die Regel dafür.

Der Name behält seinen Anfang und nur die Zahl ändert sich, etwa `Spammer278`
und danach `Spammer540`. Filtere auf den Anfang:

```text
filter sender add Spammer*
```

Der Name sieht jedes Mal gleich aus, ist aber mit ähnlich aussehenden
Buchstaben aus anderen Alphabeten geschrieben. Deine App zeigt einen Namen; der
Filter sieht Dutzende. Bleibt der Text gleich, filtere auf ein Wort aus dem Text:

```text
filter text add #SpamSlogan
```

Nimm ein Wort, das normale Nachrichten nicht verwenden, und probiere die Regel
zuerst mit `filter dryrun on` aus. Eine Regel auf ein häufiges Wort verwirft auch echte Nachrichten.

### Einen vorgelagerten Repeater sperren {#path}

Kommt der Müll über einen bestimmten Repeater herein, sperrst du dessen Präfix: den ersten
Teil seiner ID, in Hexadezimalschreibweise (Hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` zeigt die Präfixe, die du sperrst, `filter stats path`, wie viel
jedes davon verworfen hat. Mit `filter path remove a1b2` lässt du den Repeater wieder durch.
Ein kurzes Präfix wie `a1` sperrt auch jeden anderen Repeater, dessen ID mit `a1`
beginnt. Nimm ein möglichst langes Präfix. Bis zu 8 Präfixe.

## Alle Einstellungen {#settings}

Pakettypen haben Nummern. Auf dem Repeater zeigt `filter types` dieselben Nummern
mit den Namen aus der Firmware, etwa `TXT_MSG` und `GRP_TXT`:

| Nummer | Typ | Nummer | Typ |
| --- | --- | --- | --- |
| `00` | Anfrage | `06` | Gruppendaten |
| `01` | Antwort | `07` | anonyme Anfrage |
| `02` | Direktnachricht | `08` | Pfad |
| `03` | Bestätigung | `09` | Trace |
| `04` | Advert | `10` | mehrteilig |
| `05` | Gruppennachricht | `11` | Steuerung |

| Befehl | Was er macht | Startwert |
| --- | --- | --- |
| `filter on` / `filter off` | Schaltet den Filter ein oder aus. | aus |
| `filter dryrun on` / `off` | Zählt, was verworfen würde, gibt aber trotzdem alles weiter. | aus |
| `filter hops <type> <max>` | Verwirft einen Typ, der schon so viele Repeater passiert hat, 0 bis 64. | 32 für Gruppennachrichten, 8 für den Rest |
| `filter rate <type> <limit> <secs> [soft]` | Gibt höchstens `limit` Pakete eines Typs pro `secs` weiter. Mit `soft` lässt das Weitergeben ab `soft` bis `limit` allmählich nach. `0` schaltet das Limit aus. | 20 pro 60 s für Direkt- und Gruppennachrichten, 10 für Adverts, 5 für den Rest |
| `filter advert <hours>` | Gibt das Advert jedes Knotens einmal innerhalb so vieler Stunden weiter, bis 720. `filter advert clear` vergisst, welche Knoten schon durchgekommen sind. | 0 (aus) |
| `filter snr <dB>` / `off` | Gibt keinen Flood weiter, der unter diesem Signal-Rausch-Abstand empfangen wurde, -30 bis 20. | aus |
| `filter channel add <#name>` | Gibt einen Kanal nicht mehr weiter. `filter channel add hash <#name>` sperrt jeden Kanal mit demselben Hash. | keine |
| `filter path add <hex>` | Verwirft alles, was über einen Repeater mit diesem Präfix kam, 2 bis 8 Hex-Ziffern. | keine |
| `filter sender add <name> [secs] [prob]` | Verwirft Gruppennachrichten eines Absenders, auf Public und beobachteten Kanälen. `Bot*` erfasst jeden Namen, der mit Bot beginnt. | keine |
| `filter text add <word> [secs] [prob]` | Verwirft Gruppennachrichten, die ein bestimmtes Wort enthalten, auf Public und beobachteten Kanälen. `^word` trifft nur am Anfang zu, `word$` nur am Ende. | keine |
| `filter allow add <sender> [channel]` | Nimmt einen Absender von jeder Absender- und Textregel aus, bis zu 8. | keine |
| `filter watch add <#name>` | Lässt die Absender- und Textregeln auch diesen Kanal lesen, bis zu 4. Public lesen sie immer. `filter watch add <name> <key>` fügt einen privaten Kanal über seinen Schlüssel in Hex hinzu. | Public |
| `filter malformed on` / `off` | Verwirft Public-Nachrichten, die leer oder defekt sind oder deren Datum mehr als eine Woche abweicht (die Datumsprüfung wartet, bis die Uhr gestellt ist). | aus |
| `filter age <minutes>` / `off` | Verwirft Gruppennachrichten, deren Datum weiter als dieser Wert zurück- oder vorausliegt, auf Public und beobachteten Kanälen, 1 bis 10080. | aus |
| `filter hash <bytes>` | Verwirft Pakete, deren Pfad-ID kürzer als dieser Wert ist, 1 bis 3. | 1 |
| `filter reset` | Setzt jede Einstellung auf ihren Standardwert zurück. | |

Zu jedem `add` gibt es ein `remove` und ein `list`, etwa `filter channel remove #bot`.
In Absender- und Textregeln lässt `secs` eine Nachricht pro so vielen Sekunden durch.
`prob` wendet die Regel nur auf diesen Anteil der Treffer an, 1 bis 100. Möglich sind
bis zu 8 Absender- und 8 Textregeln. Namen und Wörter unterscheiden Groß- und
Kleinschreibung. Ein Name hat bis zu 15 Zeichen, ein Wort bis zu 23.

Ein Name oder Wort kann ein Muster sein. `[0-9]` steht für eine Ziffer, `{2,4}` wiederholt
das Zeichen davor 2- bis 4-mal, und `a|b` steht für a oder b. `.{0,6}` steht für
bis zu 6 beliebige Zeichen. So erfasst `Bot[0-9]{2,4}` Bot12, Bot123 und Bot1234.
Ein Muster kann kein Leerzeichen enthalten: Der Repeater teilt einen Befehl an jedem Leerzeichen auf.
Nimm `.{1}` für ein Leerzeichen, wie in `buy.{1}now`.

Diese Einstellungen verwerfen mehr, als du vielleicht erwartest:

- `filter hash 2` verwirft fast den gesamten Verkehr. Knoten senden standardmäßig Pfad-IDs mit 1 Byte.
- `filter age` verlässt sich auf die Uhr deines Repeaters. Stell sie mit `clock sync` aus der
  App, prüf sie mit `clock` und fang großzügig an: `filter age 60`. Ein Repeater, den du nicht
  erreichen kannst, kann mit `clock mesh on` seine Zeit aus den Adverts übernehmen, die er hört.

Jede Einstellung bleibt nach einem Neustart erhalten.

## Was er verworfen hat {#stats}

`filter` zeigt die Summen je Grund:

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` zeigt die Details zu einer Einstellung. Mögliche Themen sind
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` und `age`. `filter stats top` zeigt das erste Byte der Knoten-IDs,
von denen die meisten verworfenen Pakete stammen. Viele Knoten teilen sich dieses Byte.
`filter stats air` zeigt die Sendezeit, die dein Repeater gespart hat, weil er diese
Pakete nicht weitergegeben hat.

Die Zähler beginnen nach einem Neustart und nach `clear stats` wieder bei 0.

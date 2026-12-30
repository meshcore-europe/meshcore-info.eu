---
title: Einen Repeater betreiben
lead: 'Häufige Fragen zum Betrieb eines MeshCore-Repeaters: Befehle, Passwörter, die Karte, prüfen, ob er funktioniert, Updates, Observer, Bridges, Sensoren, Filter, Room Server und lange Stromausfälle. Unter jeder Frage steht die Antwort, und die Seite, die mehr erklärt.'
description: 'Häufige Fragen zum Verwalten eines MeshCore-Repeaters: wo du Befehle tippst, Passwörter, auf die Karte kommen, prüfen, ob er funktioniert, Updates aus der Ferne, Observer und MQTT, Bridges, Sensoren, der Paketfilter, Room Server und Stromausfälle. Geprüft mit Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '4de5381b'
  seeded: '2026-12-30'
  fields: {title: '5216b235', lead: 'eef8c7b2', description: 'f9105f38'}
  sections: ['83a99ea7', '67fe798c', '9da2f338', 'ef320088', '519c0724', '55bb3ce2', '410a5f30', '0f6f74c2', 'cb7f1b16', '14580ba1', 'de32afc3', '4643e1ae', '1c524240', 'e470cd74', '8a26bb4f', '863880f5', '424e184c', 'fe039e95', '0a38993b', 'ef9344da', 'fbccf79b', 'fe5d9e2f', 'a8a4507c']
  blocks: ['83a99ea7', '7f2072a0', '4a65a203', '2e642116', 'db403dbc', '0fb2bbe4', 'b4e63464', '3f84c479', 'e0e2474f', '78476392', 'c31ee839', 'ef8c2734', 'c7db4cff', '3b566e4c', '4f3adb5c', 'd9d1dc15', 'c7db4cff', 'ea985432', 'd3687919', '4d644b4a', '5fba193d', 'b503d522', 'fe5cb69e', '9f36c132', 'd74f8535', 'c936e4a3', 'f5f65d8d', '675f3e35', 'ed3750cc', '0b1e6ebc', '2166dde1', 'f881cbd9', '24739393', '1739d512', '9c4977eb', '44d70ef2', '90d2c720', '35b46cab', '74e3b542', '937d8b8f', '72fb2aea', '3024fb40', '67a5d4c9', 'e040b625', 'c297dd57', '0ca53b28', 'a617d504', '3990595f', '626945f2', 'c13668db', 'e341f347', '46efb152', '8f77ceb8', 'b3c3d9a5', '1ec6d775', '038bd3b0', 'bc640d54', '4c7618f4', 'e2f860c7', 'a1b93db2', 'c91edf97', 'f1d78a2e', '49abb343', '3e83f3c4', '5c634807', 'fb88c338', 'e48adc02', 'a493155e', '35c57261', '00223886', '725d0504', '1a586c41', '53d9e6ef', 'd0d2f9e6', 'aec8a29a', '19ab54e6', 'e4f9efd6', '05464910', 'cf57b279', '1071049a', '5c7245b1', 'c24d2b7c', '9f8c8a16', '1e9c4b92', '8639411d', '46c0f81a', '557cf53d', '01a793b5', 'd0f5c302', '80c49cab', '1d993f5a', '66c628bd', '9877077b', '2ff98506', 'a637b141', '8566eda4', 'c91edf97']
---

Diese Seite folgt der MeshCore-Firmware 1.19.0.

## Wo tippe ich Befehle ein, und gibt es eine Liste? {#where-to-type-commands}

Über USB, in der [seriellen Konsole](/firmware/console/) auf meshcore-info.eu: Schließe den Repeater an deinen Computer an und öffne die Seite in Chrome, Edge oder Opera. Über Funk, in der MeshCore-App: Melde dich als Admin am Repeater an und öffne seine Kommandozeile.

[CLI-Befehle](/guides/cli/) listet jeden Befehl, mit dem, was er tut, und dem Wert, mit dem er startet. Ein paar funktionieren nur über USB, wie `set freq` und das Zurücksetzen auf Werkseinstellungen mit `erase`.

Mehr dazu: [CLI-Befehle](/guides/cli/).

## Wie lautet das Standard-Admin-Passwort, und wie melde ich mich an? {#default-admin-password}

Das Standard-Admin-Passwort ist `password`. Wer sich damit anmeldet, ist Admin, ändere es also mit `password <new password>`, bevor der Repeater auf Sendung geht.

Zum Anmelden suchst du den Repeater in deinen Kontakten in der App, öffnest ihn und gibst das Admin-Passwort ein. Danach änderst du seine Einstellungen über Funk. Auf Android und iPhone lässt dich die App zwischen Anfragen warten, außer du hast die Freischaltung gekauft. Gar keine Antwort? Prüfe zuerst das Passwort. Auf ein falsches antwortet ein Repeater nicht, es sieht also aus, als wäre er außer Reichweite.

Mehr dazu: [als Admin anmelden](/support/manage-repeater/#login).

## Setze ich ein Gastpasswort oder nicht? {#guest-password}

Setze eines. Das Gastpasswort ist anfangs leer, und dann kann sich jeder als Gast anmelden und den Status und die Nachbarn deines Repeaters lesen. Jede dieser Anfragen ist Verkehr im Mesh.

`set guest.password <password>` setzt es. Gib es den Leuten, die es brauchen. Seit 1.19 gibt es auch ein Nur-Lesen-Passwort, mit dem jemand auch die Sensoren ausliest und nichts ändert. Die 3 Passwörter müssen verschieden sein.

Mehr dazu: [einrichten](/repeater-guide/#config).

## Wie nenne ich meinen Repeater? {#name-my-repeater}

Nenne ihn so, wie deine lokale Gruppe ihre Repeater nennt. Ohne Gruppe nimmst du das Land, den Ort und einen kurzen Namen hinein, wie `DE-63477-MUF1`. Andere Betreiber sehen dann, wo er steht.

`set name <name>` setzt ihn. Ein Name fasst bis zu 31 Bytes, und 23 passen in ein Advert, das auch eine Position trägt.

Mehr dazu: [einrichten](/repeater-guide/#config).

## Wie ändere ich meinen Schlüssel, oder wähle das Präfix meines Repeaters? {#change-my-key}

Ein Pfad nennt jeden Repeater mit den ersten Bytes seines Schlüssels, dem Präfix. Zwei Repeater nah beieinander mit demselben Präfix lassen sich in einem Pfad nicht unterscheiden. Erzeuge auf meshcore-info.eu [einen Schlüssel](/guides/keygen/), mit einem Präfix, das kein Repeater in deiner Nähe nutzt.

Über USB zeigt `get prv.key` den aktuellen Schlüssel: Bewahre ihn an einem sicheren Ort auf. `set prv.key <key>` und ein `reboot` setzen den neuen. Ein neuer Schlüssel ist für alle ein neuer Knoten, sende danach also ein Advert. Gib den privaten Schlüssel nie weiter: Wer ihn hat, kann als dein Repeater senden.

Mehr dazu: [Schlüssel ändern](/support/change-key/).

## Wie kommt mein Repeater auf die Karte, und wie entferne ich ihn? {#repeater-on-the-map}

Das hängt von der Karte ab. Die MeshCore-Karte zeigt nur Knoten, die der Besitzer hinzugefügt hat: Öffne in der App das Menü des Repeaters, wähle Share und dann Upload to Internet Map. Du entfernst ihn mit demselben Companion.

Eine Live-Karte wie [Nodes und Verbindungen](https://meshcore-analyzer.eu/#links) im MeshCore Analyzer zeigt einen Repeater, sobald ein Observer sein Advert gehört hat. Sende einmal `advert`, oder warte bis zu 47 Stunden auf das nächste. Die Karte zeigt den Repeater so lange, wie Observer ihn hören. Erscheint er nach ein paar Tagen nicht? Dann gibt es in deiner Nähe wahrscheinlich keinen Observer, der ihn hört.

Jede Karte braucht eine Position: `set lat` und `set lon`.

Mehr dazu: [dein Knoten fehlt auf der Karte](/support/map/#live).

## Wie beanspruche ich meinen Repeater im Analyzer? {#claim-on-analyzer}

Suche deinen Repeater unter [Nodes](https://meshcore-analyzer.eu/#nodes) auf meshcore-analyzer.eu und öffne seine Seite. Bei einem Repeater, den niemand beansprucht hat, steht das dabei, mit einem Link zum Beanspruchen. Die Seite führt dich durch die Schritte, und du brauchst dort ein Konto.

Gehört er einmal dir, zeigt die Seite, dass der Repeater einen Besitzer hat. Wer die Person dahinter sucht, findet dann eine.

Mehr dazu: [der MeshCore Analyzer und andere Live-Karten](/support/map/#live).

## Wie prüfe ich, ob mein Repeater funktioniert, gehört wird und Nachrichten weitergibt? {#does-my-repeater-work}

Melde dich aus der Entfernung von deinem Companion aus an ihm an. Eine Antwort heißt, er hat dich gehört und du ihn. Frag dann seinen Status ab: den Akku, wie lange er schon läuft, und wie viele Pakete er gesendet und gehört hat.

`neighbors` listet die Repeater, die er direkt gehört hat. Um zu sehen, dass er Nachrichten weitergibt, sende eine Nachricht in einem Kanal und suche sie unter [Kanäle](https://meshcore-analyzer.eu/#channels) auf meshcore-analyzer.eu. Der Pfad zeigt, welche Repeater sie weitergegeben haben.

Mehr dazu: [bevor du gehst](/guides/repeater-checklist/#leave).

## Wie pinge oder trace ich einen Repeater? {#ping-or-trace}

Ein Login ist der Ping: Eine Antwort heißt, der Repeater hat dich gehört, und du hast ihn zurück gehört. Keine Antwort heißt, 1 der 2 Richtungen kam nicht durch, oder dein Passwort ist falsch: Auf ein falsches Passwort antwortet ein Repeater nicht. Versuch es noch einmal von einer höheren Stelle, oder setze in der App den Pfad zum Repeater zurück, damit dein Knoten eine neue Route sucht.

Ein Trace zeigt, wo. Die App schickt ihn entlang der Route zu einem Kontakt, und jeder Repeater auf dem Weg ergänzt, wie gut er den davor gehört hat. Du siehst dann, welcher Hop schwach ist. Jeder davon ist Verkehr im Mesh, mach es also, wenn es nötig ist, und nicht per Timer.

Mehr dazu: [prüfen, ob er antwortet](/support/reach-repeater/#ping).

## Warum ist meine Nachbarliste leer, und was zeigt sie? {#neighbour-list-empty}

`neighbors` listet die Repeater, die dein Repeater direkt gehört hat, aus deren letzten Adverts. Die Liste enthält nur Repeater, ein Companion taucht dort also nie auf.

Eine leere Liste heißt, er hat noch kein Advert eines Repeaters gehört. Ein Repeater sendet standardmäßig alle 47 Stunden ein Flood-Advert, die Liste eines neuen Repeaters kann also 2 Tage leer bleiben. Danach immer noch leer? Prüfe das Preset, die Empfangsverstärkung und die Antenne.

Mehr dazu: [prüfen, was er hört](/support/repeater-hears-nothing/#check).

## Mein Repeater meldet viele Paketfehler: Ist das schlimm? {#packet-errors}

Ein Empfangsfehler ist ein Paket, das das Funkgerät zu empfangen begann und nicht lesen konnte. Die Prüfung am Ende schlug fehl, oder der Header war beschädigt. Das passiert, wenn 2 Knoten gleichzeitig senden, und bei Signalen am Rand dessen, was das Funkgerät hört.

Lies die Zahl neben den empfangenen Paketen. `stats-packets`, über USB, zeigt beide als `recv` und `recv_errors`. In einem vollen Mesh kollidieren Pakete, dort steigt der Zähler also. Ein Anteil, der weiter wächst, deutet auf Kollisionen oder auf Störungen hin: Lies als Nächstes das Grundrauschen ab.

Mehr dazu: [die Empfangsfehler lesen](/support/repeater-hears-nothing/#errors).

## Mein Repeater hängt oder startet neu: Was nun? {#repeater-restarts}

Finde zuerst heraus, was von beidem es ist. Melde dich an und frag seinen Status ab: Eine kurze Laufzeit heißt, er hat neu gestartet. `get pwrmgt.bootreason` zeigt, warum er zuletzt zurückgesetzt wurde, zum Beispiel der Watchdog, der Reset-Pin oder ein Neustart, den du selbst ausgelöst hast.

Startet ein Repeater mit Solar nachts oder im Winter neu? Dann schau zuerst auf die Stromversorgung. Lies die Akkuspannung in seinem Status, und prüfe die Größe von Modul und Akku.

Antwortet er, und hört nichts? Dann ist er taub und hängt nicht: Prüfe das Preset, die Empfangsverstärkung und das Grundrauschen.

Mehr dazu: [er hängt oder startet neu](/support/repeater-hears-nothing/#restarts).

## Kann ich meinen Repeater aus der Ferne verwalten und aktualisieren, auch über andere Repeater? {#manage-remotely}

Ja. Du meldest dich über das Mesh an, es geht also von überall, wo das Mesh hinreicht, auch über andere Repeater. Du nutzt dieselben Befehle wie über USB.

Ein Update beginnt aus der Ferne und endet in der Nähe. `start ota` versetzt den Repeater in den Update-Modus. Ein nRF52-Board erscheint dann über Bluetooth, und ein ESP32-Board öffnet sein eigenes WLAN, du musst also in dessen Reichweite sein.

Ändere das Preset am besten über USB. Über Funk hört der Repeater deinen Companion nach dem Neustart nicht mehr, bis du auch den umstellst. Mit einem Tippfehler in den Werten kommst du nur noch mit einem Kabel hinein.

Mehr dazu: [einen Repeater verwalten](/support/manage-repeater/).

## Wie behalte ich meinen Repeater im Blick, mit Home Assistant oder Telemetrie? {#watch-my-repeater}

Der Status, den du nach einem Login bekommst, ist die Telemetrie: der Akku, die Laufzeit und die gesendeten und gehörten Pakete. Mit dem Nur-Lesen-Passwort liest jemand auch die Sensoren aus und ändert nichts.

Die Home-Assistant-Integration verbindet einen Companion mit Home Assistant, über USB, Bluetooth oder TCP. Auf der Seite der Integration stehen die Schritte. Frag Messwerte nicht mit einem kurzen Timer ab: Jede Anfrage ist Verkehr im Mesh.

Ist dein Repeater auch ein Observer? Dann zeigt seine Seite unter [Observer](https://meshcore-analyzer.eu/#observers) im MeshCore Analyzer sein Grundrauschen pro Stunde als Diagramm.

Mehr dazu: [Apps für eine Aufgabe](/apps/#tasks).

## Wie schließe ich einen Sensor an, zum Beispiel einen BME280 oder einen INA3221? {#connect-a-sensor}

Über I2C: 4 Adern zum Board, für 3.3 V, Masse, SDA und SCL. Welche Pins das sind, ist je nach Board verschieden, schau also in die Pinbelegung deines Boards.

Die Firmware sucht beim Start nach den Sensoren, mit denen sie gebaut wurde, an deren üblicher Adresse: 0x76 für einen BME280 und 0x42 für einen INA3221. Nicht der Build jedes Boards enthält jeden Sensor. Ein Sensor, den sie gefunden hat, erscheint in den Messwerten des Repeaters. `sensor list` zeigt die Einstellungen, die das Board anbietet.

Mehr dazu: [Hardware für einen Repeater](/repeater-guide/#hardware).

## Wie richte ich einen Observer ein: welche Firmware, und wie verbinde ich MQTT? {#set-up-an-observer}

Ein Observer ist ein Repeater, der außerdem über MQTT meldet, was er hört. Standard-MeshCore hat kein MQTT. Die Anleitung nutzt die Observer-Firmware von DMC auf einem ESP32-Board mit WLAN.

Flashe sie, und stelle dann über USB 3 Dinge ein: dein WLAN, dessen Passwort und den Flughafencode, der dir am nächsten liegt. Nach einem Neustart zeigt `get mqtt.status`, ob jeder Broker verbunden ist. Dein Repeater erscheint innerhalb von 5 Minuten unter [Observer](https://meshcore-analyzer.eu/#observers) auf dem Analyzer.

Kein WLAN am Repeater, aber ein Computer daneben? Dann übernimmt ein kleines Programm auf diesem Computer das Melden.

Mehr dazu: [MQTT auf deinem Observer](/guides/mqtt/).

## Wie funktionieren Bridges, und darf eine Bridge über das Internet laufen? {#bridges}

Eine Bridge verbindet 2 Boards, sodass das, was 1 Repeater sendet, auch über den anderen hinausgeht. Standard-MeshCore hat 2 Arten: über ein serielles Kabel, und über ESP-NOW zwischen ESP32-Boards. `get bridge.type` zeigt, welche ein Build hat.

Die Standard-Firmware hat keine Bridge über das Internet. Andere Projekte verbinden Meshes auf diese Weise. So eine Verbindung holt Nachrichten von weit her herein, und jeder Repeater um dich herum verbraucht Sendezeit dafür. Sprich das zuerst mit deiner lokalen Gruppe ab. Regionen halten diesen Verkehr dort, wo er hingehört.

Ein Observer ist keine Bridge. Er meldet in 1 Richtung, und nichts kommt ins Mesh zurück.

Mehr dazu: [warum MeshCore heute kein Backbone kann](/guides/hub-and-spoke/#why-not).

## Wie funktioniert der Kanal- oder Spamfilter auf einem Repeater? {#repeater-filter}

Mit dem Paketfilter verwirft ein Repeater Verkehr und gibt ihn nicht weiter: einen lauten Kanal, einen Absender, der flutet, Nachrichten, die zu weit gereist sind. Er schaut nur auf Floods, nie auf Direktnachrichten auf einer bekannten Route.

Er gehört zur Repeater-Firmware von DMC. Standard-MeshCore hat keinen Paketfilter. Dort hast du `region denyf *` und `set flood.max.unscoped`.

Probiere ihn zuerst im Dry-Run: Dann zählt er nur, was er verwerfen würde.

Mehr dazu: [der Paketfilter](/guides/filter/).

## Was hält das Mesh am Laufen, wenn es überflutet wird? {#resilient-mesh}

Ein Flood ist mehr Verkehr, als das Mesh tragen kann, aus Versehen oder mit Absicht gesendet. 3 Einstellungen auf deinem Repeater helfen gegen jede Art. Setze den Duty Cycle auf 10%. Trage den Repeater nur in die Regionen ein, die er versorgt. Und begrenze Hops mit den `flood.max`-Einstellungen.

Finde dann heraus, was du siehst. Die Anleitung hat eine Tabelle je Art von Flood, mit der Einstellung, die ihn stoppt. Sag es deiner lokalen Gruppe, damit die Repeater um dich herum dasselbe tun.

Mehr dazu: [mach das Mesh widerstandsfähig](/guides/resilient/).

## Wie richte ich einen Room Server ein? {#set-up-a-room-server}

Ein Room Server ist ein Schwarzes Brett: Er bewahrt die Beiträge auf, und schickt dir beim Anmelden die letzten 32, die du verpasst hast. Flashe die Room-Server-Firmware auf ein eigenes Board, und stelle Preset, Name und Passwörter über USB ein. Ändere beide Passwörter: Das Admin-Passwort ist am Anfang `password`, und das Passwort zum Mitmachen ist in den meisten Builds `hello`. Wer das kennt, kann lesen und schreiben.

Stell ihn dorthin, wo ein Repeater des Mesh ihn hört, und tippe einmal `advert`. Er hält Beiträge nur im Arbeitsspeicher, ein Neustart löscht sie also: Gib ihm eine stabile Stromversorgung. Ein Room Server gibt standardmäßig keine Nachrichten weiter, er ersetzt also keinen Repeater.

Mehr dazu: [einen Room Server einrichten](/guides/room-server/).

## Was mache ich mit meinem Repeater, wenn der Strom tagelang ausfällt? {#power-out-for-days}

Bereite dich vor, bevor es passiert. Ein Repeater am Stromnetz stoppt, wenn der Strom stoppt. Gib ihm einen Akku für mindestens 5 bis 7 Tage ohne Sonne, und schalte `powersaving on` ein.

Ein Repeater ohne Uhrenmodul verliert bei jedem Stromausfall die Zeit. Stelle sie mit `clock sync` von deinem Telefon aus neu ein. Sende weniger, solange der Strom weg ist: Jeder Repeater, der deine Nachricht hört, sendet sie noch einmal.

Bereite auch dich selbst vor. Lade eine Powerbank für dein Telefon und deinen Companion, und füge die Leute, die du erreichen willst, jetzt schon als Kontakt hinzu. Mach mit ihnen einen Kanal und eine Uhrzeit aus. Die Karten und der Analyzer brauchen das Internet, dort kannst du dann nichts nachschlagen. MeshCore ist kein Notrufdienst: Ruf bei Gefahr die 112.

Mehr dazu: [wenn der Strom tagelang ausfällt](/guides/power-cut/).

## Wie funktioniert Wardriving oder Mapping, und welche App brauche ich? {#wardriving}

Du gehst oder fährst mit einem Companion und einer App, die je Ort festhält, was sie hört. Aus diesen Punkten wird eine Abdeckungskarte.

KiekR kartiert die Abdeckung, während du schreibst. MeshCore Wardrive macht das auf Android. Mesh-Hunter protokolliert jedes Paket mit deiner Position, um zu finden, woher Verkehr kommt.

Mehr dazu: [Apps für eine Aufgabe](/apps/#tasks).

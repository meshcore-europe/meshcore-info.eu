---
title: Ein Repeater auf deinem Gebäude
lead: Jemand hat dich gefragt, ob er einen MeshCore-Repeater auf dein Dach oder deinen Mast setzen darf. Die Entscheidung liegt bei dir. Hier liest du, was dort oben hinkommt, was es von dir verlangt und wie es wieder abgebaut wird.
description: 'Ein MeshCore-Repeater auf deinem Dach oder Mast: was er von deinem Gebäude verlangt, was schiefgehen kann, und eine Beispielvereinbarung zum Unterschreiben.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd74effb6'
  seeded: '2026-12-25'
  fields: {title: 'c48c0c90', lead: '5c09c7aa', description: 'c5fccc6f'}
  sections: ['f29b106e', 'ab54b994', 'c8ea6547', 'fd10a18e', '71f20e96', '4302b7b8', '875239dd']
  blocks: ['94e92b22', 'ab70f4aa', '773e2256', 'b81b10f7', 'a0d3d0cf', '306c4aaa', '84690fad', 'afed1ca8', 'c8aa3e48', '06cdcd6e', '000205e5', '06bdf598', '9b44838e', '87d25959', 'a2fbe844', '4a15c7c8', 'b6de4f0b', 'd28a50ca', '7328e552', 'bce9b588', '6a884e42', '64c312eb', '3502393c', '17338e4b', '3882dce9', '2aa5dba6', '65b34a95', '95d40c13', 'e26d6478', '8b9879b6']
---

Ein Repeater ist ein kleines Funkgerät. Es gibt über [MeshCore](/about/) kurze Textnachrichten
für Menschen in der Nähe weiter. Das klappt ohne Internet,
und von einem hohen Ort aus reicht der Funk weiter. Deshalb hat dich jemand nach
deinem Dach oder Mast gefragt.

Freiwillige bauen die Repeater auf und kümmern sich um sie. Die Person, die dich
gefragt hat, nennen wir hier **Erbauer**. Unten steht, was du dir vorstellen
solltest, was du abwägen solltest und was du den Erbauer vor deiner Antwort
fragen kannst. Fragen kannst du auch bei der [lokalen Gruppe](/community/) in
deiner Gegend.

## Was montiert wird {#what}

Der Repeater ist ein wetterfestes Gehäuse mit einem Funkmodul und einem Akku
darin. Eine Antenne steht senkrecht auf dem Gehäuse oder daneben. Ein Repeater
mit Solarstrom hat dazu ein kleines Panel. Zur Größe: Ein fertiges Modell, der
SenseCAP Solar Node, misst etwa 19 mal 20 cm und ist 4 cm tief. Andere Geräte
sind selbst gebaut, also lass dir vom Erbauer sein Gerät zeigen.

Frag auch, wie das Gehäuse befestigt wird. Schellen oder Bänder an einem
vorhandenen Mast oder Geländer brauchen keine Bohrlöcher. Muss der Erbauer
bohren oder das Gebäude anders verändern, braucht er dafür zuerst deine
schriftliche Zustimmung.

## Was es von dir verlangt {#building}

Der Erbauer bittet dich um den Platz, und zwar kostenlos. Der Repeater bleibt
sein Eigentum: Er bezahlt ihn, baut ihn auf und wartet ihn. Um die Wartung
musst du dich nicht kümmern.

Ob er deinen Strom braucht, hängt davon ab, wie er gebaut ist. Draußen kann ein Repeater mit eigenem Akku und einem kleinen Solarpanel laufen, und dann führt kein Kabel ins Gebäude. Er kann auch Strom über ein Kabel bekommen, also frag, ob dieser eine Steckdose braucht. Das Weitergeben von Nachrichten braucht kein Wi-Fi oder Internet, und der Kasten filmt nicht und nimmt nichts auf.

Ab und zu bekommst du allerdings Besuch. Der Erbauer kommt zur Wartung vorbei,
etwa für einen neuen Akku. Vereinbare mit ihm, wie viele Tage vorher er um Zugang bittet
und an wen er sich wendet.

## Das Funksignal {#radio}

Ein Repeater sendet per Funk. Deshalb legt das Gesetz fest, wo, wie stark und
wie lange er senden darf.

{{< callout type="legal" verified="2026-10-02" >}}
Ein Repeater sendet zwischen 869.40 und 869.65 MHz. In der EU, im Vereinigten
Königreich, in der Schweiz und in Norwegen braucht das keine Lizenz, solange
er diese Grenzen einhält:

- höchstens 500 mW e.r.p., also die Leistung, die die Antenne abstrahlt;
- höchstens 10% der Zeit: 6 Minuten pro Stunde.
{{< /callout >}}

Der Erbauer muss den Repeater innerhalb dieser Grenzen halten. Im
Repeater-Leitfaden findest du [die Regeln und ihre Quellen](/repeater-guide/#legal).

WLAN, Fernsehen und Mobiltelefone nutzen andere Frequenzen als der Repeater.
Manche Funkalarmanlagen, Zähler und Wetterstationen senden allerdings nahe
868 MHz. Funktioniert eines deiner Geräte nicht mehr, seit der Repeater hängt,
sag dem Erbauer Bescheid. Dann kann er ihn abschalten und nachsehen.

Für Menschen in der Nähe einer Antenne gibt es einen internationalen Grenzwert.
Die ICNIRP, die Internationale Kommission zum Schutz vor nichtionisierender
Strahlung, legt ihn für die Allgemeinheit fest. Bei dieser Frequenz liegt er bei
[4,3 Watt pro Quadratmeter](https://www.icnirp.org/cms/upload/publications/ICNIRPrfgdl2020.pdf).
Wir haben berechnet, welchen Wert ein Repeater 1 m vor seiner Antenne erzeugt, bei
voller erlaubter Leistung und Dauerbetrieb. Der Wert bleibt unter 0.07 Watt pro
Quadratmeter, also unter 2% des Grenzwerts. Diese Berechnung stammt von uns. Wir
haben sie aus den gesetzlichen Grenzen oben abgeleitet.

## Was schiefgehen kann {#risks}

Im Gehäuse kann ein Lithium-Akku stecken. Ein beschädigter Lithium-Akku kann
Feuer fangen. Frag, welcher Akku verbaut ist, wie er geschützt ist und was unter
dem Gehäuse liegt.

In eine Antenne auf dem Dach kann der Blitz einschlagen. Jedes Land hat eigene
Regeln für die Erdung. Frag also den Erbauer, wie er die Regeln in deinem Land
einhält.

Der Repeater oder die Arbeit daran kann dein Gebäude beschädigen. In der
Vereinbarung unten zahlt der Erbauer für solche Schäden. Frag, ob seine
Haftpflichtversicherung sie abdeckt. Schäden am Repeater selbst zahlst nicht du,
egal ob Wetter, Diebstahl oder jemand anderes sie verursacht hat.

Wird der Repeater zur Gefahr, musst du nicht auf den Erbauer warten. Du darfst
ihn sofort abschalten oder abbauen lassen und sagst ihm dann Bescheid.

## Zusagen und beenden {#yes}

Prüf zuerst, ob du allein zusagen kannst. An manchen Orten braucht eine Antenne
eine Genehmigung, etwa an einem denkmalgeschützten Gebäude: Frag bei deiner
Gemeinde nach. Mietest du das Gebäude oder teilst du es mit anderen, müssen auch
der Eigentümer oder die anderen Eigentümer zustimmen.

Eine Zusage bindet dich nicht für immer. Du kannst die Vereinbarung jederzeit
schriftlich beenden, und der Erbauer kann das auch. Der Erbauer baut den
Repeater dann innerhalb der vereinbarten Wochen ab. Schäden, die der Repeater
hinterlässt, bessert er aus. Bekommt das Gebäude einen neuen Eigentümer oder
übernimmt jemand anderes den Repeater, sagen du und der Erbauer einander Bescheid.

## Die Vereinbarung {#agreement}

Das Beispiel unten hält all das schriftlich fest. Kopier den Text in ein
Dokument, füll die offenen Zeilen aus und ändere, was du ändern willst. Druck 2
Exemplare aus, unterschreib beide zusammen mit dem Erbauer, und jeder behält 1.

Es ist ein Beispiel und keine Rechtsberatung, und kein Anwalt hat es gelesen.
Das Recht in deinem Land kann mehr verlangen. Bei einem großen Gebäude oder
einem Mast lass es vor der Unterschrift von einem Anwalt oder deiner
Versicherung prüfen.

**Vereinbarung für einen MeshCore-Repeater**

- Eigentümer des Gebäudes: Name, Adresse, Telefon, E-Mail
- Erbauer des Repeaters: Name, Adresse, Telefon, E-Mail
- Standort des Repeaters: Adresse und Stelle am Gebäude
- Was angebracht wird: Gehäuse, Antenne, Panel, Akkutyp, Art der Befestigung

1. Der Eigentümer erlaubt dem Erbauer, den Repeater kostenlos an dieser Stelle
   anzubringen.
2. Der Repeater bleibt Eigentum des Erbauers. Er bezahlt ihn, baut ihn auf und
   wartet ihn.
3. Der Erbauer hält den Repeater innerhalb der gesetzlichen Grenzen für
   Funkanlagen.
4. Der Erbauer bittet mindestens ___ Tage vorher um Zugang. Ansprechperson für
   den Zugang ist ___.
5. Der Erbauer bohrt nicht und verändert das Gebäude nicht ohne schriftliche
   Zustimmung des Eigentümers.
6. Der Erbauer zahlt für Schäden, die der Repeater oder die Arbeit daran am
   Gebäude, an Personen oder an deren Eigentum verursacht.
7. Der Eigentümer muss sich nicht um den Repeater kümmern. Er zahlt nicht für
   Schäden daran durch Wetter, Diebstahl oder Dritte.
8. Der Eigentümer oder der Erbauer kann diese Vereinbarung jederzeit schriftlich
   beenden. Der Erbauer baut den Repeater dann innerhalb von ___ Wochen ab und
   bessert die Schäden aus, die der Repeater hinterlassen hat.
9. Ist der Repeater eine Gefahr, darf der Eigentümer ihn sofort abschalten oder
   abbauen lassen. Er sagt dem Erbauer Bescheid.
10. Bekommt das Gebäude einen neuen Eigentümer oder übernimmt jemand anderes den
    Repeater, informieren sich die 2 Parteien innerhalb von ___ Wochen.

Datum, Ort und beide Unterschriften.

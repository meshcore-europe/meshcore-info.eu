---
title: Berichten komen niet aan
lead: Je verstuurt een bericht en de ander krijgt het nooit. Kijk eerst of het een direct bericht of een kanaalbericht is. Controleer daarna de oorzaken voor dat soort bericht.
description: Komen je MeshCore-berichten niet aan? Controleer de contacten aan beide kanten, de regio's op de repeaters, de naam en sleutel van het kanaal en het bereik van je node. Gecontroleerd met firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8cc07d2d'
  seeded: '2026-12-28'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '536e3f78']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'd8bc4251', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Kijk eerst of je node überhaupt
andere nodes ziet. Is dat niet zo, begin dan bij
[geen nodes of contacten](/support/no-nodes/).

## Een direct bericht komt niet aan {#direct}

**Jij en de ander moeten elkaar allebei als contact hebben.** Een node gooit een bericht
van een onbekende weg, en de afzender hoort daar niets van. Stuur een flood
advert en vraag de ander om dat ook te doen. Daarna staan jij en de ander in elkaars
lijst.

**Oude contacten werken, nieuwe nooit.** Een eerste bericht gaat als flood de
mesh in. Heeft het een regio, dan geeft een repeater het alleen door als hij
die regio heeft. Een bericht zonder regio gaat door, tenzij de repeater die
blokkeert. Latere berichten volgen een geleerde route, en daar houdt geen
regiocontrole ze tegen. Vraag je [lokale groep](/community/) welke regio's de
repeaters bij jou in de buurt hebben. Controleer ook
[de instellingen voor jouw gebied](/guides/settings/#traffic).

**Het bericht komt aan, de bevestiging niet.** De ander heeft je bericht
gelezen, maar je app blijft wachten. De weg terug kan zwakker zijn dan de weg
heen. Bij een eerste bericht stuurt de app van de ontvanger de bevestiging als
flood in zijn eigen regio. Verschilt jouw regio van die van de ander en heeft geen repeater ze
allebei, dan bereikt de bevestiging jou nooit. Spreek met je contact één regio
af, of vraag je [lokale groep](/community/) welke je moet gebruiken.

**Het werkte eerst, en nu niet meer.** Een bericht aan een bekend contact volgt
de geleerde route. Valt een repeater op die route weg, dan raakt het bericht
onderweg kwijt. Reset in de app het pad naar dat contact. Je volgende
bericht gaat dan als flood de mesh in en vindt een nieuwe route.

## Een kanaalbericht komt niet aan {#channel}

**Controleer of jij en de ander hetzelfde kanaal gebruiken.** Een kanaal is een naam en een sleutel. Bij een hashtagkanaal zoals `#nl` volgt de sleutel uit de naam, dus dezelfde naam geeft hetzelfde kanaal. Controleer de spelling, met de `#`. Voor een privékanaal hebben jij en de ander dezelfde sleutel nodig. [Kanalen vinden](/guides/channels/) toont de kanalen die in jouw land gehoord worden, met hun sleutels.

**Controleer de regio van het kanaal.** Een kanaalbericht gaat altijd als flood. Heeft het een regio, dan geeft een repeater die deze regio niet heeft het niet door, net als bij een eerste direct bericht hierboven. Zonder regio komt het erdoor, tenzij de repeater zulke berichten blokkeert.

## Je bericht komt niet weg {#reach}

Je leest wat anderen schrijven, maar niemand antwoordt jou. Je preset klopt dus: met de verkeerde zou je helemaal niets horen. De RX-log in de app laat hetzelfde zien: die loopt vol met de pakketten die je node ontvangt.

**Kijk of een repeater je gehoord heeft.** De app kan tellen hoe vaak je node
een repeater je bericht hoorde doorgeven. Is dat gebeurd, dan heeft een
repeater bij jou in de buurt je bericht. Over de ontvanger zegt dat niets. Op
een direct bericht krijg je een bevestiging van de ontvanger, op een
kanaalbericht nooit.

**Een repeater bereikt jou, maar jij hem niet.** Een hoge repeater met een goede
antenne bereikt een kleine node. Het signaal van die node is daar dan te zwak
om boven de ruis uit te komen. Een repeater in je contactenlijst is niet altijd
binnen bereik: repeaters geven adverts door, standaard tot 8 hops. Op de
[kaarten](/map/) zie je waar repeaters staan. Neem de node mee naar buiten of
naar een hoog raam, en controleer of de antenne vastgeschroefd is. Bouwers
melden antennes die voor 868 MHz verkocht worden, maar voor 915 MHz gemaakt zijn.
Zie de [antennegids](/guides/antenna/).
[Volg de route](/support/reach-repeater/#ping) om te zien welke hop zwak is.

**Controleer of je berichten een regio hebben.** Op een nieuwe companion staat geen regio ingesteld. In veel gebieden laten repeaters een bericht zonder regio vallen, meteen of na een aantal hops. Je node filtert niet op regio wat hij ontvangt, dus je blijft de anderen lezen. Vraag je [lokale groep](/community/) welke regio je moet instellen.

**Controleer de grootte van de path hash.** Repeaters met firmware 1.13 of ouder laten berichten met een path hash van 2 of 3 bytes vallen. Zet hem terug op 1 byte bij de experimentele instellingen van de app en stuur opnieuw.

**De app toont 10 dBm op een Heltec V4.** Dat klopt, dus zet het niet hoger: de
versterker op het board maakt er ongeveer 22 dBm van.

**Kom je er nog niet uit?** Vraag het je [lokale groep](/community/), of bekijk
de andere [problemen](/support/).

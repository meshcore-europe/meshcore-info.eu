---
title: Berichten en kanalen
lead: Veelgestelde vragen over berichten sturen en kanalen gebruiken. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.
description: 'Antwoorden op veelgestelde MeshCore-vragen over berichten en kanalen: wie je hoort, aflevering, routes en hops, kanalen, room servers, bots en spam. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '29043c33'
  seeded: '2026-12-29'
  fields: {title: '17713bc3', lead: '58a83197', description: 'b1bbc9ac'}
  sections: ['587fe5be', 'e87e7b71', '659cabf4', 'af4bccae', 'b3e8ddd7', '50ad708b', '5aae6bf5', '0796c16a', '2c469796', 'fcb67317', 'e959d495', 'feecbff2', '7c08c43f', '6d9f5abc']
  blocks: ['587fe5be', 'fba1f83f', 'cd337fe3', '467f6920', '310d8183', '63dd34b8', 'e39ab147', '601aac16', 'fa76a2a0', 'cf9a6afa', '9788c4dc', 'c1c7ecd5', '39b0fdf7', '4c36ee67', '0e5f7645', 'c2b149d5', 'e1ff5ba3', '82876ad2', '855e94d9', 'fac1a2a1', '33be28d8', 'c43b4235', '3f686b3c', '5343a199', '0624e7e2', 'ef73c569', '4eec21c4', '13a8b300', 'eda96577', '86071ce1', 'b5e1711b', '7d034003', 'f770a3dc', '325ea10a', 'cee7a6d9', '1229fe18', '13a8b300', '91a170f1', 'a18c6714', '80f80b1b', 'cf53ad67', '4d53e596', 'b8349437', '6b6cc73d', '288da01e', '4ccf2f6b', '94f72654', 'ec49d154', 'fd324e3c', '6f928c78', '58ddf0f5', 'b5b6be63', 'd0bf7273', '10a7fa78', '13a8b300', 'f014d774', '5cdf8d09', '3a8f8452', '579bb764', 'd293ab6b']
---

Deze pagina volgt MeshCore-firmware 1.19.0. Menunamen kunnen per versie van de app een beetje verschillen.

## Hoort iemand mij, en waarom hoor ik niets? {#hear-me}

Kijk eerst in de RX-log van de app. Daarin zie je elk pakket dat je node ontvangt zolang de app verbonden is. Blijft de log leeg, dan hoort je node de mesh niet. Komen er wel pakketten binnen maar krijg je nergens antwoord op, dan hoort de mesh jou niet. Dat zijn 2 verschillende problemen.

Hoor je niets, kijk dan eerst naar je preset: de frequentie, de bandbreedte, de spreading factor en de coding rate. Staat een van de eerste 3 anders dan bij de nodes om je heen, dan hoor je niets, ook al staan ze vlak naast je. Klopt de preset, stuur dan een flood-advert en heb wat geduld. Een repeater stuurt zijn eigen advert standaard maar eens in de 47 uur, dus het is normaal dat je lijst de eerste dag leeg blijft. Zit je binnen, probeer het dan buiten of bij een hoog raam.

Hoort niemand jou, dan zit je preset goed, want anders zou je de anderen ook niet kunnen lezen. Kijk dan eerst naar je regio. Een nieuwe companion heeft er nog geen, en in een gebied waar repeaters berichten zonder regio niet doorgeven, komt jouw bericht daar niet verder. Stel de regio van je gebied in. Helpt dat niet, dan hoor jij de repeater wel, maar hij jou niet. Zoek een hogere plek of ga naar buiten, en kijk of je antenne goed vastgedraaid zit.

Testen doe je met een bericht in het kanaal `#test`. Staat dat nog niet in je app, tik dan rechtsboven op de 3 puntjes, kies *Kanaal toevoegen* en daarna *Deelnemen aan een hashtag-kanaal*, en typ `#test`. Zoek je bericht daarna op bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Daar zie je hoeveel observers je bericht hebben gehoord en welke repeaters het hebben doorgegeven. Een observer is een node die via MQTT doorstuurt wat hij hoort. Staat je bericht er na 2 minuten nog niet, dan heeft geen enkele observer het gehoord.

Lees meer: [je bericht komt niet weg](/support/messages/#reach) en [er verschijnen geen nodes of contacten](/support/no-nodes/).

## Mijn privébericht komt niet aan: wat betekent het teken in de app? {#delivery-mark}

De app zet een teken bij een privébericht zodra de ontvanger bevestigt dat het is aangekomen. Staat dat teken er niet, dan is het bericht niet aangekomen, of de bevestiging is op de terugweg kwijtgeraakt. Bij een kanaalbericht komt er nooit een bevestiging. Daar kan de app alleen tellen hoe vaak je node hoorde dat een repeater je bericht doorgaf.

Komt een privébericht niet aan, kijk dan naar 3 dingen. Jij en de ander moeten elkaar als contact hebben, want een node negeert een bericht van iemand die hij niet kent. Stuur dus allebei een flood-advert. Werkt het met oude contacten wel en met een nieuw contact niet, kijk dan naar de regio. Een eerste bericht gaat als flood, en een repeater geeft het alleen door als hij de regio heeft die het bericht meekrijgt. Werkte het eerst wel en nu niet meer, dan is er een repeater op de route uitgevallen. Reset dan het pad naar dat contact.

Lees meer: [een direct bericht komt niet aan](/support/messages/#direct).

## Een kanaalbericht komt niet aan: wat nu? {#channel-fails}

Kijk eerst of jij en de ander hetzelfde kanaal gebruiken. Een kanaal bestaat uit een naam en een sleutel. Bij een hashtagkanaal zoals `#nl` volgt de sleutel uit de naam, dus let op de spelling, ook op de `#`. Bij een privékanaal moeten beide kanten dezelfde sleutel hebben.

Kijk daarna naar de regio. Een kanaalbericht gaat altijd als flood. Heeft het een regio meegekregen, dan geeft een repeater die die regio niet heeft het niet door. Zonder regio gaat het wel door, tenzij de repeater zulke berichten blokkeert. Je lokale groep weet welke regio's de repeaters bij jou in de buurt hebben.

Lees meer: [een kanaalbericht komt niet aan](/support/messages/#channel).

## Hoe zie ik het pad van een bericht, en hoe reset ik het? {#message-path}

Een privébericht zoekt zelf zijn route. Je eerste bericht aan een contact gaat als flood, dus elke repeater die het hoort geeft het door. Met de bevestiging komt de route terug, en je volgende berichten gaan over die route. Je node bewaart hem bij het contact, 1 route per contact, en de app leest hem daar uit.

De route reset je in de app, bij het contact. Het volgende bericht gaat dan weer als flood en vindt een nieuwe route. Dat hoeft niet na elke keer dat het misgaat. Valt de route weg, dan stuurt de app het bericht opnieuw, en standaard gaat de laatste poging als flood.

Voor een kanaalbericht kijk je bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Open het bericht, dan zie je welke repeaters het hebben doorgegeven en welke observers het hebben gehoord.

Lees meer: [hoe een privébericht de weg vindt](/support/private-message/#route).

## Hoeveel hops legt een bericht af, en wat is een verstandig maximum? {#hops}

Een hop is 1 stap van de ene repeater naar de volgende. Een bericht kan langs hoogstens 64 repeaters, of langs 32 als de preset path hashes van 2 bytes gebruikt. Op een companion stel je hier niets voor in. De repeaters bepalen hoe ver ze een bericht doorgeven.

Een repeater heeft daar 3 instellingen voor. `flood.max` geldt voor alles wat als flood gaat en staat standaard op 64. `flood.max.advert` geldt voor adverts en staat standaard op 8. `flood.max.unscoped` geldt voor berichten zonder regio en staat standaard ook op 64. meshcore-info.eu raadt voor elk gebied `set flood.max.advert 3` en `set flood.max.unscoped 1` aan. Adverts blijven dan binnen 3 hops, en een bericht zonder regio komt niet verder dan 1 repeater. Een bericht met een regio heeft geen last van deze 2 instellingen, want dat stopt aan de rand van zijn regio.

Lees meer: [houd het verkeer laag](/guides/settings/#traffic).

## Welke kanalen bestaan er, en welke volg ik? {#which-channels}

Public staat al in de app, en iedereen met MeshCore heeft het. Daarnaast heb je de hashtagkanalen, zoals `#nl` of `#utrecht`. Die maakt niemand aan. Je typt de naam met de `#` in de app, en iedereen die dezelfde naam typt, zit in hetzelfde kanaal.

Bij [Kanalen vinden](/guides/channels/) op meshcore-info.eu staan de kanalen die in jouw land zijn gehoord. Bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu zie je waar op dit moment geschreven wordt. Begin met Public en het kanaal van je land of je gebied, en vraag in je lokale groep welke kanalen ze daar gebruiken. Testen doe je in `#test`. Elk bericht kost zendtijd van iedereen om je heen, en zo blijft Public vrij voor gesprekken.

Lees meer: [kanalen vinden](/guides/channels/).

## Hoe maak ik een kanaal of een privékanaal, en hoe doe ik mee? {#make-channel}

Een kanaal bestaat uit een naam en een sleutel. Bij een hashtagkanaal volgt de sleutel uit de naam. Zo'n kanaal maken en eraan meedoen gaat dus op dezelfde manier: tik rechtsboven in de app op de 3 puntjes, kies *Kanaal toevoegen* en daarna *Deelnemen aan een hashtag-kanaal*, en typ de naam. Iedereen die de naam kent of raadt, kan meelezen.

Een privékanaal krijgt een willekeurige sleutel. Open de kanalen in de app, voeg er een toe en kies voor een privékanaal. De app maakt de sleutel en laat een QR-code zien met de naam en de sleutel erin. Laat die code zien aan de mensen die je erbij wilt hebben, of stuur de sleutel als privébericht via de mesh. Zet hem nooit in een kanaal of een groepschat. Wie de sleutel heeft, kan lezen, schrijven en de sleutel weer doorgeven, en terughalen kun je hem niet.

Wil je meedoen met een kanaal dat iemand met je heeft gedeeld, scan dan de QR-code of typ de naam en de sleutel over. Je krijgt de berichten vanaf dat moment. Wat er eerder is geschreven, krijg je niet.

Lees meer: [een privékanaal maken](/support/private-channel/).

## Kan ik zien hoeveel mensen er in een kanaal zitten? {#channel-members}

Nee, want een kanaal heeft geen ledenlijst. Een kanaal is alleen een sleutel, en niemand meldt zich ergens aan. Wie alleen meeleest en zelf niets schrijft, zie je niet.

Wie er schrijft, zie je wel. Bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu staat per kanaal hoeveel berichten de observers hebben gehoord. Bij de cijfers van een kanaal staat ook hoeveel verschillende afzenders erin hebben geschreven.

Lees meer: [kanalen vinden](/guides/channels/).

## Is het versleuteld, en wie kan er meelezen? {#encrypted}

Een privébericht is end-to-end versleuteld. Alleen het contact aan wie je schrijft kan het lezen. De repeaters onderweg geven het door zonder het te lezen.

Een kanaalbericht kan iedereen lezen die de sleutel van het kanaal heeft. Bij Public en de hashtagkanalen is dat iedereen, want die sleutel kan iedereen kennen. Observers vangen die berichten op, en sites zoals meshcore-analyzer.eu laten ze zien, bij [Kanalen](https://meshcore-analyzer.eu/#channels). Schrijf daar dus niets wat niet iedereen mag lezen. Een privékanaal kunnen alleen de mensen met de sleutel lezen. Een naam bewijst daar niets, want wie de sleutel heeft, kan onder elke naam schrijven.

Anderen kunnen altijd zien dat er een bericht is verstuurd, wanneer dat was en via welke repeaters het ging. Je advert is niet versleuteld. Daar staan je naam en je publieke sleutel in, en ook je positie als je die deelt.

Lees meer: [versleuteling en privacy](/about/#encryption).

## Wat is een room server, en hoe kom ik erin? {#room-server-join}

Een room server is een prikbord voor je omgeving. Een kanaalbericht komt alleen aan bij de mensen die op dat moment binnen bereik zijn. Een room server bewaart de berichten. Log je in, dan stuurt hij je wat je hebt gemist, tot hoogstens de laatste 32 berichten.

Je komt erin via de app. De room server staat in je contactenlijst zodra zijn advert bij je is aangekomen. Open hem en log in met het wachtwoord, dan doe je mee. Dat wachtwoord krijg je van de eigenaar of van je lokale groep.

Een room server bewaart zijn berichten alleen in het geheugen. Na een herstart of een stroomstoring zijn ze weg.

Lees meer: [inloggen op een room server](/guides/room-server/#login).

## Hoe sturen we als groep berichten zonder repeater? {#group-without-repeater}

Companions horen elkaar ook zonder repeater, zolang ze binnen direct bereik van elkaar zijn. Zet iedereen op dezelfde preset. Gebruik voor de hele groep een privékanaal met een gedeelde sleutel, of een hashtagkanaal. Voor privéberichten moeten beide kanten elkaar als contact hebben.

Wil je verder komen, neem dan een eigen repeater mee. Zet hem zo hoog mogelijk, op een tentstok, een mast of een heuvel, en geef hem stroom met een powerbank. Stel alles thuis al in, loop dan uit elkaar en kijk tot waar de berichten nog aankomen.

Lees meer: [als groep berichten sturen zonder repeater](/guides/without-a-repeater/).

## Wat doen de bots, en welke testkanalen zijn er? {#bots}

Een bot is een node van iemand uit de community die vanzelf antwoord geeft. Stuur een bericht in een testkanaal waar een bot meeluistert. Krijg je antwoord, dan weet je dat je bericht is aangekomen.

Testen doe je in `#test`. Op 28 december 2026 was dat het drukste kanaal bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu, gemeten over 24 uur, nog vóór Public. Ook `#bot` hoorde daar bij de drukste kanalen. Je lokale groep weet welke bots er bij jou in de buurt draaien en wat ze antwoorden. Test niet in Public, want elk bericht kost zendtijd van iedereen om je heen.

Lees meer: [kanalen vinden](/guides/channels/).

## Wat is de spam, en kan ik die blokkeren? {#spam}

Spam is rommel die iemand expres verstuurt om de mesh te verstoppen. Je herkent het aan onleesbare tekst van verzonnen afzenders, met een datum van meer dan een jaar geleden. Of het zijn berichten uit Public die onder een andere naam opnieuw langskomen. De afzender wisselt steeds van naam en sleutel.

Reageer er niet op, want elk antwoord kost zendtijd van iedereen om je heen. Bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu wordt spam gemarkeerd, en er zit een knop om het te verbergen.

Spam tegenhouden gebeurt op de repeaters. Beheer je er zelf een, dan lees je in de handleiding voor een weerbare mesh welke instelling tegen welke soort helpt.

Lees meer: [floods met opzet](/guides/resilient/#purpose).

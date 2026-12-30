---
title: Berichten en kanalen
lead: Veelgestelde vragen over berichten sturen en kanalen gebruiken. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.
description: 'Antwoorden op veelgestelde MeshCore-vragen over berichten en kanalen: wie je hoort, aflevering, routes en hops, kanalen, room servers, bots en spam. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8855f39f'
  seeded: '2026-12-30'
  fields: {title: '17713bc3', lead: '58a83197', description: 'b1bbc9ac'}
  sections: ['587fe5be', 'c706bf95', '572987f4', 'af4bccae', 'b3e8ddd7', '50ad708b', '5aae6bf5', '0796c16a', '2c469796', 'fcb67317', 'e959d495', 'feecbff2', '7c08c43f', '6d9f5abc']
  blocks: ['587fe5be', 'fba1f83f', '6383dc70', '467f6920', 'ba19b1e4', '63dd34b8', 'e39ab147', '601aac16', 'fa76a2a0', '5196ff0e', '9788c4dc', 'c1c7ecd5', '39b0fdf7', '4c36ee67', '0e5f7645', 'c2b149d5', 'e1ff5ba3', '82876ad2', '855e94d9', 'fac1a2a1', '33be28d8', 'c43b4235', '3f686b3c', '5343a199', '0624e7e2', 'ef73c569', '4eec21c4', '13a8b300', 'eda96577', '86071ce1', 'b5e1711b', '7d034003', 'f770a3dc', '325ea10a', 'cee7a6d9', '1229fe18', '13a8b300', '91a170f1', 'a18c6714', '80f80b1b', 'cf53ad67', '4d53e596', 'b8349437', '6b6cc73d', '288da01e', '4ccf2f6b', '94f72654', 'ec49d154', 'fd324e3c', '6f928c78', '58ddf0f5', 'b5b6be63', 'd0bf7273', '10a7fa78', '13a8b300', 'f014d774', '5cdf8d09', '3a8f8452', '579bb764', 'd293ab6b']
---

Deze pagina volgt MeshCore-firmware 1.19.0. Menunamen kunnen per versie van de app een beetje verschillen.

## Hoort iemand mij, en waarom hoor ik niets? {#hear-me}

Kijk eerst in de RX-log van de app. Daar zie je alles wat je node ontvangt zolang de app verbonden is. Blijft de log leeg, dan hoor jij de anderen niet. Zie je er wel van alles langskomen maar krijg je nooit antwoord, dan horen de anderen jou waarschijnlijk niet. Het zijn 2 verschillende problemen, dus zoek eerst uit welk van de twee je hebt.

Hoor je niets, dan ligt het vaak aan je preset. Daar zitten de frequentie, de bandbreedte, de spreading factor en de coding rate in. De eerste 3 moeten hetzelfde zijn als bij de nodes om je heen, anders hoor je zelfs een node naast je niet. Klopt alles, stuur dan een flood-advert en geef het wat tijd. Een repeater stuurt zelf maar eens in de 47 uur een advert, dus de eerste dag kan je lijst leeg blijven. Zit je binnen, probeer het dan eens buiten of bij een hoog raam.

Hoor je de anderen wel maar horen zij jou niet, dan klopt je preset al. Kijk dan naar je regio. Op een nieuwe companion staat er nog geen, en in sommige gebieden geven repeaters een bericht zonder regio niet door. Vul dus de regio van je gebied in. Helpt dat niet, dan komt je signaal waarschijnlijk niet tot aan de repeater. Zoek een hogere plek, ga naar buiten en kijk of je antenne goed vastgedraaid zit en echt voor 868 MHz is. Er worden er verkocht als 868 MHz die voor 915 MHz zijn gemaakt. Er is nog een instelling die je kan tegenhouden: met een path hash van 2 of 3 bytes gooien repeaters met firmware 1.13 of ouder je bericht weg. Zet hem bij de experimentele instellingen van de app op 1 byte, dan weet je zeker dat het daar niet aan ligt.

Of het werkt, test je met een bericht in het kanaal `#test`. Heb je dat nog niet, tik dan rechtsboven op de 3 puntjes, kies *Kanaal toevoegen* en daarna *Deelnemen aan een hashtag-kanaal*, en typ `#test`. Stuur een bericht en zoek het op bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Je ziet daar welke repeaters het hebben doorgegeven en hoeveel observers het hebben gehoord. Een observer is een node die via MQTT alles wat hij hoort doorstuurt naar internet. Staat je bericht er na 2 minuten nog niet, dan heeft geen observer het gehoord.

Lees meer: [je bericht komt niet weg](/support/messages/#reach) en [er verschijnen geen nodes of contacten](/support/no-nodes/).

## Mijn privébericht komt niet aan: wat betekent het teken in de app? {#delivery-mark}

Zodra je bericht aankomt, stuurt de node van de ander een bevestiging terug. Dan zet de app er een teken bij. Zie je dat niet, dan is je bericht niet aangekomen, of de bevestiging is onderweg kwijtgeraakt. Bij een kanaalbericht krijg je nooit zo'n bevestiging. Daar zie je alleen hoe vaak jouw node een repeater je bericht hoorde doorgeven.

Er zijn 3 dingen die je kunt nakijken. Gaat het om een nieuw contact, dan moet de ander jou ook als contact hebben, want van een onbekende neemt een node niets aan. Stuur een flood-advert en vraag de ander dat ook te doen. Lukt het daarna nog niet, terwijl het met je oude contacten wel werkt, kijk dan naar je regio. Je eerste bericht gaat als flood, en dat geeft een repeater alleen door als hij de regio van dat bericht heeft. Ging het eerst goed en nu niet meer, dan is er onderweg een repeater uitgevallen. Reset het pad naar dat contact, dan zoekt je node een nieuwe route. Kan de ander je bericht gewoon lezen, maar krijg jij geen teken? Dan raakt alleen de bevestiging kwijt. Bij een eerste bericht komt die terug in de regio van de ander, dus stel allebei dezelfde regio in.

Lees meer: [een direct bericht komt niet aan](/support/messages/#direct).

## Een kanaalbericht komt niet aan: wat nu? {#channel-fails}

Meestal zit de ander net in een ander kanaal. Let bij een hashtagkanaal zoals `#nl` op de spelling, ook op de `#`. De sleutel komt uit de naam, dus bij een kleine typefout zit je al ergens anders. Bij een privékanaal moet je precies dezelfde sleutel hebben.

Klopt het kanaal, kijk dan naar je regio. Een kanaalbericht gaat van repeater naar repeater, en een repeater die jouw regio niet heeft, geeft het niet door. Zonder regio komt het er wel langs, tenzij de repeater zulke berichten tegenhoudt. Vraag in je lokale groep welke regio de repeaters bij jou in de buurt gebruiken.

Lees meer: [een kanaalbericht komt niet aan](/support/messages/#channel).

## Hoe zie ik het pad van een bericht, en hoe reset ik het? {#message-path}

Je node zoekt zelf de weg naar een contact. Je eerste bericht gaat als flood, dus alle repeaters die het horen geven het door. Met de bevestiging krijgt je node de route terug. Hij bewaart er 1 per contact en gebruikt die voor je volgende berichten. In de app zie je die route bij het contact staan.

Komt er niets meer aan, dan kun je de route bij het contact resetten. Je volgende bericht gaat dan weer als flood en vindt een nieuwe weg. Doe dat niet na elk bericht dat mislukt, want de app probeert het zelf al een paar keer. De laatste poging gaat standaard ook als flood.

Wil je weten hoe een kanaalbericht is gegaan, zoek het dan op bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Als je het opent, zie je welke repeaters het hebben doorgegeven en welke observers het hebben gehoord.

Lees meer: [hoe een privébericht de weg vindt](/support/private-message/#route).

## Hoeveel hops legt een bericht af, en wat is een verstandig maximum? {#hops}

Elke keer dat een repeater je bericht doorgeeft, is dat 1 hop. Meer dan 64 kunnen het er niet zijn, en 32 als je preset path hashes van 2 bytes gebruikt. Op je companion hoef je hier niets voor in te stellen, want de repeaters bepalen hoe ver je bericht gaat.

Heb je zelf een repeater, dan zijn er 3 instellingen. Met `flood.max` stel je de grens in voor alles wat als flood gaat, en die staat standaard op 64. Voor adverts is er `flood.max.advert`, standaard 8. Voor berichten zonder regio is er `flood.max.unscoped`, en die staat ook op 64. Dat is ruim. Op meshcore-info.eu raden we daarom overal `set flood.max.advert 3` en `set flood.max.unscoped 1` aan. Adverts komen dan niet verder dan 3 hops, en een bericht zonder regio komt langs 1 repeater. Wie een regio gebruikt, merkt van deze 2 instellingen niets, want dat bericht stopt vanzelf aan de rand van de regio.

Lees meer: [houd het verkeer laag](/guides/settings/#traffic).

## Welke kanalen bestaan er, en welke volg ik? {#which-channels}

Begin met Public, want dat staat al in je app en iedereen heeft het. Daarnaast zijn er hashtagkanalen, zoals `#nl` voor je land of `#utrecht` voor je stad. Die hoeft niemand aan te maken. Je typt de naam met de `#` ervoor, en iedereen die hetzelfde typt zit bij je in het kanaal.

Wil je weten waar mensen zitten, dan heb je [Kanalen vinden](/guides/channels/) op meshcore-info.eu. Daar zoek je op welke kanalen er in jouw land zijn gehoord. Bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu zie je waar nu geschreven wordt. Of vraag het in je lokale groep. Wil je alleen iets uitproberen, doe dat dan in `#test`. Elk bericht houdt de repeaters om je heen even bezig, en zo blijft Public voor gesprekken.

Lees meer: [kanalen vinden](/guides/channels/).

## Hoe maak ik een kanaal of een privékanaal, en hoe doe ik mee? {#make-channel}

Een hashtagkanaal hoef je niet te maken, je doet gewoon mee. Tik in de app rechtsboven op de 3 puntjes, kies *Kanaal toevoegen* en daarna *Deelnemen aan een hashtag-kanaal*, en typ de naam. Iedereen die dezelfde naam typt, zit in hetzelfde kanaal. Bedenk wel dat iedereen die de naam kent of raadt, kan meelezen.

Wil je dat niet, maak dan een privékanaal. Voeg in de app een kanaal toe en kies voor privé. De app maakt een willekeurige sleutel en laat een QR-code zien waar alles in staat. Laat die scannen door de mensen die erbij mogen, of stuur ze de sleutel in een privébericht. Zet hem nooit in een kanaal of een groepschat. Wie hem heeft, kan alles lezen, meeschrijven en hem weer doorgeven, en dat draai je niet meer terug.

Heb je zelf een QR-code gekregen, dan scan je die in de app. Je kunt de naam en de sleutel ook overtypen. Je ziet daarna alleen nieuwe berichten, en niet wat er eerder is geschreven.

Lees meer: [een privékanaal maken](/support/private-channel/).

## Kan ik zien hoeveel mensen er in een kanaal zitten? {#channel-members}

Nee, want niemand hoeft zich aan te melden. Wie de sleutel heeft, kan meelezen, en dat houdt niemand bij. Iemand die alleen leest, zie je dus nooit.

Wie er schrijft, zie je wel. Zoek het kanaal op bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Daar staat hoeveel berichten de observers hebben gehoord, en bij de cijfers van het kanaal hoeveel mensen er iets in hebben geschreven.

Lees meer: [kanalen vinden](/guides/channels/).

## Is het versleuteld, en wie kan er meelezen? {#encrypted}

Een privébericht kan alleen de ander lezen. Het is end-to-end versleuteld, dus ook de repeaters die het doorgeven zien niet wat erin staat.

Een kanaal is anders, want daar leest iedereen mee die de sleutel heeft. Bij Public en de hashtagkanalen kan iedereen die sleutel hebben. Observers horen die berichten ook, en dan staan ze bijvoorbeeld bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Schrijf daar dus alleen wat iedereen mag weten. In een privékanaal lezen alleen de mensen mee die de sleutel hebben. Let daar wel op met namen, want wie de sleutel heeft, kan onder elke naam schrijven.

Dat je een bericht stuurt, is altijd te zien, net als wanneer en via welke repeaters. Ook je advert kan iedereen lezen. Daarin staan je naam en je publieke sleutel, en je positie als je die deelt.

Lees meer: [versleuteling en privacy](/about/#encryption).

## Wat is een room server, en hoe kom ik erin? {#room-server-join}

Een kanaalbericht mis je als je net geen bereik hebt, en daar is een room server handig voor. Het is een prikbord voor de buurt: hij bewaart wat mensen schrijven, en als je inlogt krijg je alsnog wat je hebt gemist. Dat zijn hoogstens de laatste 32 berichten.

Heeft je node zijn advert gehoord, dan staat hij in je contacten. Open hem en log in met het wachtwoord. Dat krijg je van de eigenaar of van je lokale groep.

Reken er niet op als archief. De berichten staan alleen in het geheugen, dus na een herstart of een stroomstoring zijn ze weg.

Lees meer: [inloggen op een room server](/guides/room-server/#login).

## Hoe sturen we als groep berichten zonder repeater? {#group-without-repeater}

Zolang iedereen dicht genoeg bij elkaar is, horen de radio's elkaar ook zonder repeater. Zet iedereen op dezelfde preset en spreek een kanaal af. Dat kan een hashtagkanaal zijn, of een privékanaal waarvan je de sleutel deelt. Wil je elkaar ook privé kunnen schrijven, voeg elkaar dan toe als contact.

Ga je verder uit elkaar, neem dan zelf een repeater mee. Zet hem zo hoog als je kunt, op een heuvel, een mast of een tentstok, met een powerbank eraan. Stel alles thuis in en probeer het uit. Loop van elkaar weg en kijk tot waar je berichten nog aankomen, dan sta je daar niet voor verrassingen.

Lees meer: [als groep berichten sturen zonder repeater](/guides/without-a-repeater/).

## Wat doen de bots, en welke testkanalen zijn er? {#bots}

Een bot antwoordt vanzelf als je iets in een testkanaal schrijft. Zo weet je meteen dat je bericht is aangekomen, ook als er niemand wakker is. Het zijn nodes van mensen uit de community.

Testen doe je in `#test`. Dat was op 28 december 2026 het drukste kanaal bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu, gemeten over 24 uur en drukker dan Public. Ook in `#bot` werd toen veel geschreven. Welke bots er bij jou in de buurt meeluisteren, weten ze in je lokale groep. Test liever niet in Public, want elk bericht houdt de repeaters om je heen even bezig.

Lees meer: [kanalen vinden](/guides/channels/).

## Wat is de spam, en kan ik die blokkeren? {#spam}

Iemand stuurt expres rommel om de mesh te verstoppen. Je ziet onleesbare tekst van afzenders die niet bestaan, met een datum van meer dan een jaar geleden. Of je ziet berichten uit Public nog een keer langskomen, onder een andere naam. Een afzender blokkeren helpt niet, want naam en sleutel zijn steeds anders.

Reageer er niet op, want je antwoord maakt het alleen maar drukker. Bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu staat erbij wat spam is, en met een knop verberg je het.

Tegenhouden kan alleen op de repeaters. Heb je er zelf een, kijk dan in de handleiding voor een weerbare mesh. Daar staat per soort spam welke instelling helpt.

Lees meer: [floods met opzet](/guides/resilient/#purpose).

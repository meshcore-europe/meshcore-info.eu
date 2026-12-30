---
title: Een repeater beheren
lead: 'Veelgestelde vragen over het draaien van een MeshCore-repeater: commando''s, wachtwoorden, de kaart, controleren of hij werkt, updates, observers, bridges, sensoren, filters, room servers en lange stroomuitval. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over het beheren van een MeshCore-repeater: waar je commando''s typt, wachtwoorden, op de kaart komen, controleren of hij werkt, updates op afstand, observers en MQTT, bridges, sensoren, het pakketfilter, room servers en stroomuitval. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '4de5381b'
  seeded: '2026-12-30'
  fields: {title: '5216b235', lead: 'eef8c7b2', description: 'f9105f38'}
  sections: ['83a99ea7', '67fe798c', '9da2f338', 'ef320088', '519c0724', '55bb3ce2', '410a5f30', '0f6f74c2', 'cb7f1b16', '14580ba1', 'de32afc3', '4643e1ae', '1c524240', 'e470cd74', '8a26bb4f', '863880f5', '424e184c', 'fe039e95', '0a38993b', 'ef9344da', 'fbccf79b', 'fe5d9e2f', 'a8a4507c']
  blocks: ['83a99ea7', '7f2072a0', '4a65a203', '2e642116', 'db403dbc', '0fb2bbe4', 'b4e63464', '3f84c479', 'e0e2474f', '78476392', 'c31ee839', 'ef8c2734', 'c7db4cff', '3b566e4c', '4f3adb5c', 'd9d1dc15', 'c7db4cff', 'ea985432', 'd3687919', '4d644b4a', '5fba193d', 'b503d522', 'fe5cb69e', '9f36c132', 'd74f8535', 'c936e4a3', 'f5f65d8d', '675f3e35', 'ed3750cc', '0b1e6ebc', '2166dde1', 'f881cbd9', '24739393', '1739d512', '9c4977eb', '44d70ef2', '90d2c720', '35b46cab', '74e3b542', '937d8b8f', '72fb2aea', '3024fb40', '67a5d4c9', 'e040b625', 'c297dd57', '0ca53b28', 'a617d504', '3990595f', '626945f2', 'c13668db', 'e341f347', '46efb152', '8f77ceb8', 'b3c3d9a5', '1ec6d775', '038bd3b0', 'bc640d54', '4c7618f4', 'e2f860c7', 'a1b93db2', 'c91edf97', 'f1d78a2e', '49abb343', '3e83f3c4', '5c634807', 'fb88c338', 'e48adc02', 'a493155e', '35c57261', '00223886', '725d0504', '1a586c41', '53d9e6ef', 'd0d2f9e6', 'aec8a29a', '19ab54e6', 'e4f9efd6', '05464910', 'cf57b279', '1071049a', '5c7245b1', 'c24d2b7c', '9f8c8a16', '1e9c4b92', '8639411d', '46c0f81a', '557cf53d', '01a793b5', 'd0f5c302', '80c49cab', '1d993f5a', '66c628bd', '9877077b', '2ff98506', 'a637b141', '8566eda4', 'c91edf97']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Waar typ ik commando's, en is er een lijst? {#where-to-type-commands}

Kun je bij de repeater, sluit hem dan met een USB-kabel aan op je computer. Open de [seriële console](/firmware/console/) op meshcore-info.eu in Chrome, Edge of Opera, en typ ze daar. Hangt hij al op het dak, dan doe je het in de MeshCore-app. Log als admin in op de repeater en open de command line.

Alle commando's staan bij [CLI-commando's](/guides/cli/), met wat ze doen en wat de standaardwaarde is. Een paar werken alleen met de kabel, zoals `set freq` en `erase`, waarmee je alles wist.

Lees meer: [CLI-commando's](/guides/cli/).

## Wat is het standaard admin-wachtwoord, en hoe log ik in? {#default-admin-password}

Het wachtwoord is `password`, en dat weet dus iedereen. Verander het met `password <new password>` voordat je repeater de lucht in gaat, anders kan een ander hem instellen.

Inloggen doe je in de app. Zoek je repeater op in je contacten, open hem en vul het admin-wachtwoord in. Daarna kun je alles via de radio instellen. Op Android en iPhone moet je tussendoor steeds even wachten. Dat haal je weg met een aankoop in de app. Krijg je helemaal geen antwoord, kijk dan eerst of het wachtwoord klopt. Op een verkeerd wachtwoord zegt een repeater niets terug, dus het lijkt alsof hij buiten bereik is.

Lees meer: [log in als admin](/support/manage-repeater/#login).

## Stel ik een gastwachtwoord in of niet? {#guest-password}

Ja, stel er een in. Een nieuwe repeater heeft er geen, en dan kan iedereen als gast inloggen om de status en de buren op te vragen. Elke keer is dat weer verkeer op de mesh.

Typ `set guest.password <password>` en geef het aan wie het nodig heeft. Wil je iemand ook de sensoren laten uitlezen, dan is er sinds 1.19 een alleen-lezen-wachtwoord. Daarmee kan die persoon nog steeds niets veranderen. Zorg dat de 3 wachtwoorden verschillend zijn.

Lees meer: [stel hem in](/repeater-guide/#config).

## Hoe noem ik mijn repeater? {#name-my-repeater}

Kies een naam waaraan anderen zien waar hij staat. Misschien heeft je lokale groep daar een afspraak over, dus vraag het daar eerst. Is er geen afspraak, zet dan het land, de plaats en een korte naam achter elkaar, zoals `DE-63477-MUF1`.

Je stelt hem in met `set name <name>`. Houd het kort: er passen 31 bytes in, en maar 23 als je positie in de advert meegaat.

Lees meer: [stel hem in](/repeater-guide/#config).

## Hoe wijzig ik mijn sleutel, of kies ik de prefix van mijn repeater? {#change-my-key}

In het pad van een bericht staat elke repeater met het begin van zijn sleutel, de prefix. Hebben twee repeaters bij jou in de buurt dezelfde, dan zie je niet welke van de twee het was. Daarom wil je een prefix die nog niemand om je heen heeft. Je maakt [een sleutel](/guides/keygen/) met zo'n prefix op meshcore-info.eu.

Sluit de repeater aan met een USB-kabel. Vraag eerst je oude sleutel op met `get prv.key` en bewaar hem op een veilige plek. Zet dan de nieuwe erop met `set prv.key <key>` en typ `reboot`. Voor anderen is het nu een nieuwe node, dus stuur meteen een advert. Deel de privésleutel met niemand, want wie hem heeft, kan zich voordoen als jouw repeater.

Lees meer: [je sleutel wijzigen](/support/change-key/).

## Hoe komt mijn repeater op de kaart, en hoe haal ik hem eraf? {#repeater-on-the-map}

Elke kaart werkt anders. Op de MeshCore-kaart zet je hem er zelf op. Open in de app het menu van je repeater, kies Share en daarna Upload to Internet Map. Je haalt hem er ook zo weer af, met dezelfde companion.

Op andere kaarten gaat het vanzelf, zoals bij [Nodes en verbindingen](https://meshcore-analyzer.eu/#links) op de MeshCore Analyzer. Daar verschijnt hij zodra een observer zijn advert hoort. Wil je daar niet op wachten, typ dan `advert`. Anders kan het 47 uur duren. Zolang observers hem horen, blijft hij staan. Staat hij er na een paar dagen nog niet op, dan is er bij jou in de buurt waarschijnlijk geen observer die hem hoort.

Zie je hem nergens, kijk dan of je de positie hebt ingevuld. Dat doe je met `set lat` en `set lon`, en zonder positie kan geen kaart er iets mee.

Lees meer: [je node staat niet op de kaart](/support/map/#live).

## Hoe claim ik mijn repeater op de Analyzer? {#claim-on-analyzer}

Zoek hem op bij [Nodes](https://meshcore-analyzer.eu/#nodes) op meshcore-analyzer.eu en open zijn pagina. Is hij nog niet geclaimd, dan staat daar een link om hem te claimen. Daarna neemt de pagina je stap voor stap mee. Je hebt er een account voor nodig.

Als het gelukt is, ziet iedereen dat er iemand achter de repeater zit. Dat is handig als er iets mee is en mensen de eigenaar zoeken.

Lees meer: [de MeshCore Analyzer en andere live kaarten](/support/map/#live).

## Hoe controleer ik of mijn repeater werkt, gehoord wordt en berichten doorgeeft? {#does-my-repeater-work}

Loop er een eind vandaan en log met je companion in. Krijg je antwoord, dan hoort hij jou en hoor jij hem. Vraag dan de status op. Daar staat hoe vol de batterij is, hoelang hij al aanstaat en hoeveel pakketten hij heeft gehoord en verzonden.

Met `neighbors` zie je welke repeaters hij zelf hoort. Of hij ook berichten doorgeeft, zie je pas als je er een stuurt. Schrijf iets in een kanaal en zoek het op bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. Staat jouw repeater in het pad, dan doet hij zijn werk.

Lees meer: [voordat je weggaat](/guides/repeater-checklist/#leave).

## Hoe ping of trace ik een repeater? {#ping-or-trace}

Log in op de repeater, dan weet je het al. Krijg je antwoord, dan hoorde hij jou en jij hem. Krijg je niets, dan is 1 van de 2 kanten niet gelukt, of je wachtwoord klopt niet. Op een verkeerd wachtwoord antwoordt een repeater namelijk niet. Probeer het nog eens vanaf een hogere plek. Je kunt in de app ook het pad naar de repeater resetten, dan zoekt je node een nieuwe route.

Wil je weten waar het misgaat, stuur dan een trace vanuit de app. Die gaat langs de hele route naar een contact, en elke repeater schrijft erbij hoe goed hij de vorige hoorde. Zo vind je de zwakke plek. Laat het niet de hele dag vanzelf lopen, want een login en een trace zijn allebei verkeer op de mesh.

Lees meer: [controleer of hij antwoordt](/support/reach-repeater/#ping).

## Waarom is mijn burenlijst leeg, en wat laat die zien? {#neighbour-list-empty}

Waarschijnlijk is het gewoon nog te vroeg. Met `neighbors` zie je welke repeaters je repeater zelf heeft gehoord, en dat weet hij pas als er een advert van ze binnenkomt. Companions staan er nooit in.

Een repeater stuurt maar elke 47 uur een flood-advert, dus geef het bij een nieuwe repeater 2 dagen. Is de lijst dan nog leeg, dan hoort hij te weinig. Kijk de preset na, en daarna de ontvangstversterking en de antenne.

Lees meer: [controleer wat hij hoort](/support/repeater-hears-nothing/#check).

## Mijn repeater meldt veel pakketfouten: is dat erg? {#packet-errors}

Een paar fouten horen erbij. Je radio begon dan een pakket te ontvangen, maar er kwam te weinig van over om het te lezen. Dat gebeurt als 2 nodes tegelijk zenden, of als een node zo ver weg is dat je hem nog maar net hoort.

Of het te veel is, zie je pas naast het aantal pakketten dat wel goed ging. Sluit de repeater aan met een USB-kabel en typ `stats-packets`. Bij `recv` staat wat er goed binnenkwam en bij `recv_errors` wat er fout ging. Op een drukke mesh loopt dat tweede getal vanzelf op. Wordt het aandeel fouten steeds groter, dan is er veel tegelijk in de lucht of zit er een stoorzender in de buurt. Kijk dan naar je noise floor.

Lees meer: [lees de ontvangstfouten](/support/repeater-hears-nothing/#errors).

## Mijn repeater hangt of herstart: wat nu? {#repeater-restarts}

Log in en vraag de status op, dan weet je welke van de twee het is. Staat hij nog maar kort aan, dan is hij opnieuw gestart. Typ `get pwrmgt.bootreason` om te zien waarom. Misschien deed je het zelf, kwam het door de resetpin of greep de watchdog in. Dat is een beveiliging die een vastgelopen board herstart.

Gebeurt het 's nachts of in de winter, en hangt hij aan een zonnepaneel? Kijk dan eerst naar de batterij. In de status zie je de spanning. Kijk ook of je paneel en je batterij wel groot genoeg zijn.

Geeft hij wel antwoord maar komt er verder niets binnen, dan hangt hij niet maar hoort hij niets. Kijk dan naar de preset, de ontvangstversterking en de noise floor.

Lees meer: [hij hangt of herstart](/support/repeater-hears-nothing/#restarts).

## Kan ik mijn repeater op afstand beheren en updaten, ook via andere repeaters? {#manage-remotely}

Ja, je logt in via de mesh, dus je kunt erbij zolang er een route is. Of er andere repeaters tussen zitten maakt niet uit. Je typt dezelfde commando's als met een USB-kabel.

Voor een update moet je er wel naartoe. Met `start ota` zet je hem klaar, en daarna heb je Bluetooth nodig bij een nRF52-board, of het wifi-netwerk dat een ESP32-board zelf maakt. Allebei komen ze niet ver.

Verander de preset liever met een USB-kabel. Doe je het via de radio, dan hoort de repeater je companion na zijn herstart niet meer, tot je die ook hebt omgezet. Maak je een typefout in de waarden, dan kom je er alleen nog met een kabel in.

Lees meer: [een repeater beheren](/support/manage-repeater/).

## Hoe houd ik mijn repeater in de gaten, met Home Assistant of telemetrie? {#watch-my-repeater}

Log af en toe in en vraag de status op. Je ziet dan de batterij, hoelang hij al aanstaat en wat hij heeft gehoord en verzonden. Wil je dat iemand anders ook kan kijken, geef die dan het alleen-lezen-wachtwoord. Daarmee zijn ook de sensoren te lezen, maar er is niets te veranderen.

Heb je Home Assistant, dan is daar een integratie voor. Die maakt verbinding met een companion, via USB, Bluetooth of TCP. Op de pagina van de integratie lees je hoe. Laat hem niet elke paar minuten meten, want elke keer is er weer verkeer op de mesh.

Is je repeater ook een observer, dan staat hij bij [Observers](https://meshcore-analyzer.eu/#observers) op de MeshCore Analyzer. Op zijn pagina zie je een grafiek van zijn noise floor per uur.

Lees meer: [apps voor één taak](/apps/#tasks).

## Hoe sluit ik een sensor aan, zoals een BME280 of een INA3221? {#connect-a-sensor}

Je hebt 4 draadjes nodig: voor 3.3 V, massa, SDA en SCL. Dat heet I2C. Waar ze op je board moeten, zoek je op in de pinout, want dat is per board anders.

Zet het board daarna weer aan, dan zoekt de firmware zelf naar de sensor. Dat doet hij op het gewone adres: 0x76 voor een BME280 en 0x42 voor een INA3221. Gelukt? Dan staan de waarden bij de metingen van je repeater. Zie je niets, dan kan het zijn dat jouw board die sensor niet kent, want niet elke versie van de firmware heeft ze allemaal. Met `sensor list` zie je welke instellingen je board heeft.

Lees meer: [hardware voor een repeater](/repeater-guide/#hardware).

## Hoe zet ik een observer op: welke firmware, en hoe verbind ik MQTT? {#set-up-an-observer}

Een observer is een repeater die alles wat hij hoort ook doorstuurt naar internet, via MQTT. Dat kan standaard-MeshCore niet, dus in de handleiding gebruiken we de observer-firmware van DMC. Je hebt er een ESP32-board met wifi voor nodig.

Zet die firmware erop en sluit het board aan met een USB-kabel. Je vult 3 dingen in: de naam van je wifi, het wachtwoord en de code van de luchthaven bij jou in de buurt. Herstart hem en typ `get mqtt.status`, dan zie je of hij verbonden is. Binnen 5 minuten staat hij bij [Observers](https://meshcore-analyzer.eu/#observers) op de Analyzer.

Heb je geen wifi op die plek, maar staat er wel een computer naast? Dan kan een klein programma daarop het doorsturen overnemen.

Lees meer: [MQTT op je observer](/guides/mqtt/).

## Hoe werken bridges, en mag een bridge via internet lopen? {#bridges}

Met een bridge knoop je 2 boards aan elkaar. Wat er bij 1 uitgaat, zendt de ander ook uit. In standaard-MeshCore zitten 2 manieren: met een seriële kabel, of draadloos met ESP-NOW tussen ESP32-boards. Welke er in jouw firmware zit, zie je met `get bridge.type`.

Via internet kan het ook, maar dan heb je een ander project nodig. Overleg dat eerst met je lokale groep. Er komen dan berichten van ver weg binnen, en elke repeater bij jou in de buurt is daar tijd aan kwijt. Gebruik in elk geval regio's, dan blijft dat verkeer waar het hoort.

Een observer is iets anders. Die stuurt maar in 1 richting, naar internet toe, en er komt niets van terug op de mesh.

Lees meer: [waarom MeshCore vandaag geen backbone kan](/guides/hub-and-spoke/#why-not).

## Hoe werkt het kanaal- of spamfilter op een repeater? {#repeater-filter}

Met een pakketfilter kies je wat je repeater niet meer doorgeeft. Dat kan een druk kanaal zijn, een afzender die de boel volstuurt, of berichten die al te ver hebben gereisd. Het filter kijkt alleen naar floods. Een bericht over een bekende route laat het altijd door.

Je hebt er de repeater-firmware van DMC voor nodig, want in standaard-MeshCore zit geen filter. Daar kun je wel berichten zonder regio tegenhouden, met `region denyf *` en `set flood.max.unscoped`.

Zet het filter eerst op dry-run. Het telt dan alleen wat het zou tegenhouden, en zo zie je of je niet te veel weggooit.

Lees meer: [het pakketfilter](/guides/filter/).

## Wat houdt de mesh werkend als die overspoeld wordt? {#resilient-mesh}

Soms komt er meer verkeer langs dan de mesh aankan, per ongeluk of omdat iemand dat expres doet. Met 3 instellingen op je repeater kom je al een heel eind. Zet de duty cycle op 10%, geef hem alleen de regio's waar hij voor is, en beperk het aantal hops met de `flood.max`-instellingen.

Is het dan nog te druk, kijk dan wat er precies langskomt. In de handleiding staat een tabel met per soort de instelling die helpt. Vertel het ook in je lokale groep, zodat de repeaters om je heen hetzelfde doen.

Lees meer: [maak de mesh weerbaar](/guides/resilient/).

## Hoe zet ik een room server op? {#set-up-a-room-server}

Een room server is een prikbord voor je buurt. Hij bewaart wat mensen schrijven, en wie inlogt krijgt wat hij heeft gemist, tot de laatste 32 berichten. Je hebt er een eigen board voor nodig. Zet de room server-firmware erop, en stel met een USB-kabel de preset, de naam en de wachtwoorden in. Verander allebei de wachtwoorden. Dat van de admin is `password`, en het wachtwoord om mee te doen is meestal `hello`. Iedereen die dat weet, kan lezen en schrijven.

Hang hem op een plek waar een repeater hem hoort en typ één keer `advert`, dan kunnen anderen hem vinden. Zorg dat hij altijd stroom heeft. De berichten staan alleen in het geheugen, dus na een herstart is het prikbord leeg. Een room server geeft standaard geen berichten door, dus een repeater vervang je er niet mee.

Lees meer: [een room server opzetten](/guides/room-server/).

## Wat doe ik met mijn repeater als de stroom dagenlang uitvalt? {#power-out-for-days}

Dan moet je het van tevoren geregeld hebben, want een repeater aan het stopcontact is meteen weg. Geef hem een batterij waar hij minstens 5 tot 7 dagen op draait zonder zon, en zet `powersaving on` aan.

Is hij toch uit geweest, dan staat zijn klok verkeerd, tenzij er een klokmodule in zit. Log in met je telefoon en typ `clock sync`. Stuur zolang de stroom weg is alleen wat nodig is. Elke repeater die je bericht hoort, zendt het opnieuw uit, en dat gaat van zijn batterij af.

Bereid jezelf ook voor. Laad een powerbank op voor je telefoon en je companion, en voeg de mensen die je wilt bereiken nu al toe als contact. Spreek met ze af in welk kanaal je zit en hoe laat. De kaarten en de Analyzer werken niet zonder internet, dus daar kun je dan niets opzoeken. MeshCore is geen hulpdienst: bel bij gevaar 112.

Lees meer: [als de stroom dagenlang uitvalt](/guides/power-cut/).

## Hoe werkt wardriving of mapping, en welke app heb ik nodig? {#wardriving}

Je gaat lopen, fietsen of rijden met een companion op zak, en een app houdt bij wat je waar hoort. Van al die punten maak je een dekkingskaart.

Met KiekR gaat dat vanzelf terwijl je berichten stuurt. Op Android kun je ook MeshCore Wardrive gebruiken. Wil je uitzoeken waar bepaald verkeer vandaan komt, neem dan Mesh-Hunter, want die bewaart elk pakket met de plek waar je het hoorde.

Lees meer: [apps voor één taak](/apps/#tasks).

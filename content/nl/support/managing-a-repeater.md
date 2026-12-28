---
title: Een repeater beheren
lead: 'Veelgestelde vragen over het draaien van een MeshCore-repeater: commando''s, wachtwoorden, de kaart, controleren of hij werkt, updates, observers, bridges, sensoren, filters, room servers en lange stroomuitval. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over het beheren van een MeshCore-repeater: waar je commando''s typt, wachtwoorden, op de kaart komen, controleren of hij werkt, updates op afstand, observers en MQTT, bridges, sensoren, het pakketfilter, room servers en stroomuitval. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'af305cc0'
  seeded: '2026-12-28'
  fields: {title: '5216b235', lead: 'eef8c7b2', description: 'f9105f38'}
  sections: ['83a99ea7', 'a78ecac9', '1e55157a', 'ef320088', '519c0724', '35c5ff2c', '092d420b', 'a2355713', '3ca3266b', 'e3f793d2', 'de32afc3', '4643e1ae', '1c524240', '62da0aaf', '3989ee71', '863880f5', '62eb0947', 'fe039e95', '0a38993b', 'ef9344da', 'a88bbf7f', '2e43b964', 'a8a4507c']
  blocks: ['83a99ea7', '7f2072a0', 'e55c8b4d', 'd2498c62', 'db403dbc', '0fb2bbe4', 'b4e63464', 'afc61a93', 'e0e2474f', '78476392', 'c31ee839', 'ef8c2734', 'c7db4cff', '3b566e4c', '4f3adb5c', 'd9d1dc15', 'c7db4cff', 'ea985432', '70570a93', 'f09d9613', '5fba193d', 'b503d522', 'fe5cb69e', '7b2bb81c', 'd74f8535', 'c936e4a3', 'f5f65d8d', 'be34f87f', 'ed3750cc', '0b1e6ebc', '2166dde1', 'f881cbd9', '4096ca8f', '1739d512', '9c4977eb', '0124e10c', '90d2c720', '35b46cab', '74e3b542', '937d8b8f', '72fb2aea', '3024fb40', '67a5d4c9', 'e040b625', 'c297dd57', '0ca53b28', 'a617d504', '3990595f', '626945f2', 'c13668db', 'e341f347', '46efb152', '8f77ceb8', 'b3c3d9a5', 'ffbfe52c', '038bd3b0', 'bc640d54', '4c7618f4', 'e2f860c7', '3acaf55d', 'c91edf97', 'f1d78a2e', '49abb343', '3e83f3c4', '5c634807', 'fb88c338', 'e48adc02', '64579c68', '35c57261', '00223886', '725d0504', '1a586c41', '53d9e6ef', 'd0d2f9e6', 'aec8a29a', '19ab54e6', 'e4f9efd6', '05464910', 'cf57b279', '1071049a', '5c7245b1', 'c24d2b7c', '9f8c8a16', '1e9c4b92', '8639411d', 'f6974445', 'b79f16c6', '01a793b5', 'd0f5c302', '80c49cab', '1d993f5a', '9877077b', '2ff98506', 'a637b141', '8566eda4', 'c91edf97']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Waar typ ik commando's, en is er een lijst? {#where-to-type-commands}

Via USB, in de seriële console op deze site: sluit de repeater aan op je computer en open de pagina in Chrome, Edge of Opera. Via de radio, in de MeshCore-app: log als admin in op de repeater en open de command line.

Bij CLI-commando's staat elk commando, met wat het doet en de waarde waarmee het begint. Een paar werken alleen via USB, zoals `set freq` en de fabrieksreset `erase`.

Lees meer: [CLI-commando's](/guides/cli/).

## Wat is het standaard admin-wachtwoord, en hoe log ik in? {#default-admin-password}

Het standaard admin-wachtwoord is `password`. Wie daarmee inlogt is admin, dus verander het met `password <new password>` voordat de repeater de lucht in gaat.

Om in te loggen zoek je de repeater op in je contacten in de app, open je hem en vul je het admin-wachtwoord in. Daarna verander je de instellingen via de radio. Op Android en iPhone laat de app je wachten tussen aanvragen, tenzij je de ontgrendeling hebt gekocht.

Lees meer: [log in als admin](/support/manage-repeater/#login).

## Stel ik een gastwachtwoord in of niet? {#guest-password}

Stel er een in. Het gastwachtwoord is in het begin leeg, en dan kan iedereen als gast inloggen en de status en de buren van je repeater lezen. Elk van die aanvragen is verkeer op de mesh.

Je stelt het in met `set guest.password <password>`. Geef het aan de mensen die het nodig hebben. Sinds 1.19 is er ook een alleen-lezen-wachtwoord, waarmee iemand ook de sensoren uitleest en niets verandert. De 3 wachtwoorden moeten verschillen.

Lees meer: [stel hem in](/repeater-guide/#config).

## Hoe noem ik mijn repeater? {#name-my-repeater}

Noem hem zoals je lokale groep zijn repeaters noemt. Zonder groep zet je het land, de plaats en een korte naam erin, zoals `DE-63477-MUF1`. Andere beheerders zien dan waar hij staat.

Je stelt de naam in met `set name <name>`. Een naam is hoogstens 31 bytes lang, en er passen er 23 in een advert dat ook een positie meedraagt.

Lees meer: [stel hem in](/repeater-guide/#config).

## Hoe wijzig ik mijn sleutel, of kies ik de prefix van mijn repeater? {#change-my-key}

Een pad noemt elke repeater bij de eerste bytes van zijn sleutel, de prefix. Twee repeaters dicht bij elkaar met dezelfde prefix zijn in een pad niet uit elkaar te houden. Maak op deze site een sleutel met een prefix die geen repeater bij jou in de buurt gebruikt.

Via USB toont `get prv.key` de huidige sleutel: bewaar hem op een veilige plek. Met `set prv.key <key>` en een `reboot` stel je de nieuwe in. Een nieuwe sleutel is voor iedereen een nieuwe node, dus stuur daarna een advert.

Lees meer: [je sleutel wijzigen](/support/change-key/).

## Hoe komt mijn repeater op de kaart, en hoe haal ik hem eraf? {#repeater-on-the-map}

Dat hangt af van de kaart. De MeshCore-kaart toont alleen nodes die de eigenaar heeft toegevoegd: open in de app het menu van de repeater, kies Share en daarna Upload to Internet Map. Je haalt hem er met dezelfde companion weer af.

Een live kaart zoals de MeshCore Analyzer toont een repeater zodra een observer zijn advert heeft gehoord. Stuur één keer `advert`, of wacht hoogstens 47 uur op het volgende. De kaart blijft de repeater tonen zolang observers hem horen.

Elke kaart heeft een positie nodig: `set lat` en `set lon`.

Lees meer: [je node staat niet op de kaart](/support/map/#live).

## Hoe claim ik mijn repeater op de Analyzer? {#claim-on-analyzer}

Open de pagina van je repeater op meshcore-analyzer.eu. Bij een repeater die niet geclaimd is staat dat erbij, met een link om hem te claimen. De pagina neemt je mee door de stappen, en je hebt daar een account nodig.

Is hij eenmaal van jou, dan toont de pagina dat de repeater een eigenaar heeft. Wie de persoon erachter zoekt, vindt er dan een.

Lees meer: [de MeshCore Analyzer en andere live kaarten](/support/map/#live).

## Hoe controleer ik of mijn repeater werkt, gehoord wordt en berichten doorgeeft? {#does-my-repeater-work}

Log van een afstand op hem in vanaf je companion. Een antwoord betekent dat hij jou hoorde en jij hem. Vraag daarna de status op: de batterij, hoe lang hij al draait, en hoeveel pakketten hij heeft verzonden en gehoord.

`neighbors` toont de repeaters die hij rechtstreeks heeft gehoord. Wil je zien dat hij berichten doorgeeft, stuur dan een bericht in een kanaal en zoek het op in een analyzer. Het pad laat zien welke repeaters het hebben doorgegeven.

Lees meer: [voordat je weggaat](/guides/repeater-checklist/#leave).

## Hoe ping of trace ik een repeater? {#ping-or-trace}

Een login is de ping: een antwoord betekent dat de repeater jou hoorde, en dat jij hem terug hoorde. Geen antwoord betekent dat 1 van de 2 niet is aangekomen.

Een trace laat zien waar. De app stuurt hem langs de route naar een contact, en elke repeater onderweg voegt toe hoe goed hij de vorige hoorde. Je ziet dan welke hop zwak is. Elk van deze is verkeer op de mesh, dus doe het als het nodig is en niet met een timer.

Lees meer: [controleer of hij antwoordt](/support/reach-repeater/#ping).

## Waarom is mijn burenlijst leeg, en wat laat die zien? {#neighbour-list-empty}

`neighbors` toont de repeaters die je repeater rechtstreeks heeft gehoord, uit hun laatste adverts. De lijst bevat alleen repeaters, dus een companion staat er nooit in.

Een lege lijst betekent dat hij nog geen advert van een repeater heeft gehoord. Een repeater stuurt standaard elke 47 uur een flood-advert, dus de lijst van een nieuwe repeater kan 2 dagen leeg blijven. Daarna nog steeds leeg? Controleer de preset, de ontvangstversterking en de antenne.

Lees meer: [controleer wat hij hoort](/support/repeater-hears-nothing/#check).

## Mijn repeater meldt veel pakketfouten: is dat erg? {#packet-errors}

Een ontvangstfout is een pakket dat de radio begon te ontvangen en niet kon lezen. De controle aan het eind klopte niet, of de header was beschadigd. Dat gebeurt als 2 nodes tegelijk zenden, en bij signalen op de rand van wat de radio hoort.

Lees het getal naast de ontvangen pakketten. `stats-packets`, via USB, toont beide als `recv` en `recv_errors`. Op een drukke mesh botsen pakketten, dus daar loopt de teller op. Een aandeel dat blijft groeien wijst op botsingen of op storing: lees daarna de noise floor uit.

Lees meer: [lees de ontvangstfouten](/support/repeater-hears-nothing/#errors).

## Mijn repeater hangt of herstart: wat nu? {#repeater-restarts}

Zoek eerst uit welke van de twee het is. Log in en vraag de status op: een korte uptime betekent dat hij is herstart. `get pwrmgt.bootreason` toont waarom hij het laatst is gereset, zoals de watchdog, de resetpin of een herstart waar je zelf om vroeg.

Herstart een repeater op zonne-energie 's nachts of in de winter? Kijk dan eerst naar de voeding. Lees de batterijspanning in de status, en controleer hoe groot het paneel en de batterij zijn.

Antwoordt hij wel, en hoort hij niets? Dan is hij doof en hangt hij niet: controleer de preset, de ontvangstversterking en de noise floor.

Lees meer: [hij hangt of herstart](/support/repeater-hears-nothing/#restarts).

## Kan ik mijn repeater op afstand beheren en updaten, ook via andere repeaters? {#manage-remotely}

Ja. Je logt in via de mesh, dus het werkt overal waar de mesh komt, ook via andere repeaters. Je gebruikt dezelfde commando's als via USB.

Updaten begint op afstand en eindigt dichtbij. `start ota` zet de repeater in updatemodus. Een nRF52-board verschijnt dan via Bluetooth, en een ESP32-board opent een eigen wifi-netwerk, dus je moet binnen bereik daarvan zijn.

Verander de preset niet via de radio. De repeater hoort je companion dan niet meer.

Lees meer: [een repeater beheren](/support/manage-repeater/).

## Hoe houd ik mijn repeater in de gaten, met Home Assistant of telemetrie? {#watch-my-repeater}

De status die je na een login krijgt is de telemetrie: de batterij, de uptime en de verzonden en gehoorde pakketten. Met het alleen-lezen-wachtwoord leest iemand ook de sensoren uit en verandert niets.

De Home Assistant-integratie verbindt een companion met Home Assistant, via USB, Bluetooth of TCP. Op de pagina van de integratie staan de stappen. Vraag metingen niet op met een korte timer: elke aanvraag is verkeer op de mesh.

Is je repeater ook een observer? Dan toont zijn pagina op de MeshCore Analyzer een grafiek van zijn noise floor per uur.

Lees meer: [apps voor één taak](/apps/#tasks).

## Hoe sluit ik een sensor aan, zoals een BME280 of een INA3221? {#connect-a-sensor}

Via I2C: 4 draden naar het board, voor 3.3 V, massa, SDA en SCL. Welke pinnen dat zijn verschilt per board, dus kijk naar de pinout van het jouwe.

De firmware zoekt bij het opstarten naar de sensoren waarmee hij is gebouwd, op hun gebruikelijke adres: 0x76 voor een BME280 en 0x42 voor een INA3221. Niet in de build van elk board zit elke sensor. Een sensor die hij heeft gevonden, verschijnt in de metingen van de repeater. `sensor list` toont de instellingen die het board biedt.

Lees meer: [hardware voor een repeater](/repeater-guide/#hardware).

## Hoe zet ik een observer op: welke firmware, en hoe verbind ik MQTT? {#set-up-an-observer}

Een observer is een repeater die ook via MQTT meldt wat hij hoort. Standaard-MeshCore heeft geen MQTT. De handleiding gebruikt de observer-firmware van DMC op een ESP32-board met wifi.

Flash die, en stel daarna via USB 3 dingen in: je wifi-netwerk, het wachtwoord daarvan en de luchthavencode die het dichtst bij je ligt. Na een herstart toont `get mqtt.status` of elke broker verbonden is. Je repeater verschijnt binnen 5 minuten op de observerpagina van de Analyzer.

Geen wifi bij de repeater, maar wel een computer ernaast? Dan doet een klein programma op die computer het melden.

Lees meer: [MQTT op je observer](/guides/mqtt/).

## Hoe werken bridges, en mag een bridge via internet lopen? {#bridges}

Een bridge verbindt 2 boards, zodat wat 1 repeater zendt ook via de andere de lucht in gaat. Standaard-MeshCore heeft 2 soorten: via een seriële kabel, en via ESP-NOW tussen ESP32-boards. `get bridge.type` toont welke een build heeft.

De standaardfirmware heeft geen bridge via internet. Andere projecten koppelen meshes op die manier. Zo'n koppeling haalt berichten van ver weg binnen, en elke repeater om je heen besteedt er zendtijd aan. Spreek het eerst af met je lokale groep. Regio's houden dat verkeer waar het hoort.

Een observer is geen bridge. Hij meldt in 1 richting, en er komt niets terug op de mesh.

Lees meer: [waarom MeshCore vandaag geen backbone kan](/guides/hub-and-spoke/#why-not).

## Hoe werkt het kanaal- of spamfilter op een repeater? {#repeater-filter}

Met het pakketfilter laat een repeater verkeer vallen en geeft hij het niet door: een druk kanaal, een afzender die floodt, berichten die te ver hebben gereisd. Het kijkt alleen naar floods, nooit naar directe berichten op een bekende route.

Het hoort bij de repeater-firmware van DMC. Standaard-MeshCore heeft geen pakketfilter. Daar heb je `region denyf *` en `set flood.max.unscoped`.

Probeer het eerst in dry-run: dan telt het alleen wat het zou laten vallen.

Lees meer: [het pakketfilter](/guides/filter/).

## Wat houdt de mesh werkend als die overspoeld wordt? {#resilient-mesh}

Een flood is meer verkeer dan de mesh aankan, per ongeluk of met opzet verstuurd. 3 instellingen op je repeater helpen tegen elke soort. Zet de duty cycle op 10%. Zet de repeater alleen in de regio's die hij bedient. En beperk hops met de `flood.max`-instellingen.

Zoek daarna uit wat je ziet. In de handleiding staat een tabel per soort flood, met de instelling die hem stopt. Vertel het je lokale groep, zodat de repeaters om je heen hetzelfde doen.

Lees meer: [maak de mesh weerbaar](/guides/resilient/).

## Hoe zet ik een room server op? {#set-up-a-room-server}

Een room server is een prikbord: hij bewaart de berichten, en stuurt je bij het inloggen de laatste 32 die je hebt gemist. Flash de room server-firmware op een eigen board, en stel de preset, de naam en de wachtwoorden in via USB.

Zet hem waar een repeater van de mesh hem hoort, en typ één keer `advert`. Hij bewaart berichten alleen in het geheugen, dus een herstart wist ze: geef hem een stabiele voeding.

Lees meer: [een room server opzetten](/guides/room-server/).

## Wat doe ik met mijn repeater als de stroom dagenlang uitvalt? {#power-out-for-days}

Bereid je voor voordat het gebeurt. Een repeater op netstroom stopt als de stroom stopt. Geef hem een batterij voor minstens 5 tot 7 dagen zonder zon, en zet `powersaving on` aan.

Een repeater zonder klokmodule verliest de tijd bij elke stroomuitval. Stel hem opnieuw in met `clock sync` vanaf je telefoon. Stuur minder zolang de stroom uit is: elke repeater die je bericht hoort, zendt het opnieuw.

Lees meer: [als de stroom dagenlang uitvalt](/guides/power-cut/).

## Hoe werkt wardriving of mapping, en welke app heb ik nodig? {#wardriving}

Je loopt of rijdt met een companion en een app die per plek vastlegt wat hij hoort. Die punten worden een dekkingskaart.

KiekR brengt dekking in kaart terwijl je berichten stuurt. MeshCore Wardrive doet het op Android. Mesh-Hunter logt elk pakket met je positie, om te vinden waar verkeer vandaan komt.

Lees meer: [apps voor één taak](/apps/#tasks).

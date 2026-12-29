---
title: Een repeater beheren
lead: 'Veelgestelde vragen over het draaien van een MeshCore-repeater: commando''s, wachtwoorden, de kaart, controleren of hij werkt, updates, observers, bridges, sensoren, filters, room servers en lange stroomuitval. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over het beheren van een MeshCore-repeater: waar je commando''s typt, wachtwoorden, op de kaart komen, controleren of hij werkt, updates op afstand, observers en MQTT, bridges, sensoren, het pakketfilter, room servers en stroomuitval. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '243bfa53'
  seeded: '2026-12-29'
  fields: {title: '5216b235', lead: 'eef8c7b2', description: 'f9105f38'}
  sections: ['83a99ea7', '67fe798c', '1e55157a', 'ef320088', '519c0724', 'c26badde', 'b937040f', '0f6f74c2', 'cb7f1b16', 'e3f793d2', 'de32afc3', '4643e1ae', '1c524240', '62da0aaf', '8a26bb4f', '863880f5', '424e184c', 'fe039e95', '0a38993b', 'ef9344da', 'a88bbf7f', '2e43b964', 'a8a4507c']
  blocks: ['83a99ea7', '7f2072a0', '4a65a203', '2e642116', 'db403dbc', '0fb2bbe4', 'b4e63464', 'afc61a93', 'e0e2474f', '78476392', 'c31ee839', 'ef8c2734', 'c7db4cff', '3b566e4c', '4f3adb5c', 'd9d1dc15', 'c7db4cff', 'ea985432', 'd3687919', 'f09d9613', '5fba193d', 'b503d522', 'fe5cb69e', 'f39ac176', 'd74f8535', 'c936e4a3', 'f5f65d8d', '675f3e35', 'ed3750cc', '0b1e6ebc', '2166dde1', 'f881cbd9', '24739393', '1739d512', '9c4977eb', '0124e10c', '90d2c720', '35b46cab', '74e3b542', '937d8b8f', '72fb2aea', '3024fb40', '67a5d4c9', 'e040b625', 'c297dd57', '0ca53b28', 'a617d504', '3990595f', '626945f2', 'c13668db', 'e341f347', '46efb152', '8f77ceb8', 'b3c3d9a5', 'ffbfe52c', '038bd3b0', 'bc640d54', '4c7618f4', 'e2f860c7', 'a1b93db2', 'c91edf97', 'f1d78a2e', '49abb343', '3e83f3c4', '5c634807', 'fb88c338', 'e48adc02', 'a493155e', '35c57261', '00223886', '725d0504', '1a586c41', '53d9e6ef', 'd0d2f9e6', 'aec8a29a', '19ab54e6', 'e4f9efd6', '05464910', 'cf57b279', '1071049a', '5c7245b1', 'c24d2b7c', '9f8c8a16', '1e9c4b92', '8639411d', 'f6974445', 'b79f16c6', '01a793b5', 'd0f5c302', '80c49cab', '1d993f5a', '9877077b', '2ff98506', 'a637b141', '8566eda4', 'c91edf97']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Waar typ ik commando's, en is er een lijst? {#where-to-type-commands}

Via USB typ je ze in de [seriële console](/firmware/console/) op meshcore-info.eu. Sluit de repeater aan op je computer en open de pagina in Chrome, Edge of Opera. Via de radio doe je het in de MeshCore-app: log als admin in op de repeater en open de command line.

De lijst staat bij [CLI-commando's](/guides/cli/). Bij elk commando staat wat het doet en met welke waarde het begint. Een paar commando's werken alleen via USB, zoals `set freq` en de fabrieksreset `erase`.

Lees meer: [CLI-commando's](/guides/cli/).

## Wat is het standaard admin-wachtwoord, en hoe log ik in? {#default-admin-password}

Het standaard admin-wachtwoord is `password`. Iedereen die daarmee inlogt, is admin. Verander het dus met `password <new password>` voordat je repeater de lucht in gaat.

Inloggen doe je in de app. Zoek de repeater op in je contacten, open hem en vul het admin-wachtwoord in. Daarna kun je de instellingen via de radio veranderen. Op Android en iPhone moet je in de app tussen aanvragen even wachten, tenzij je de ontgrendeling hebt gekocht.

Lees meer: [log in als admin](/support/manage-repeater/#login).

## Stel ik een gastwachtwoord in of niet? {#guest-password}

Stel er een in. In het begin is het gastwachtwoord leeg, en dan kan iedereen als gast inloggen en de status en de buren van je repeater opvragen. Elke aanvraag is weer verkeer op de mesh.

Je stelt het in met `set guest.password <password>`, en je geeft het aan de mensen die het nodig hebben. Sinds 1.19 is er ook een alleen-lezen-wachtwoord. Daarmee kan iemand ook de sensoren uitlezen, maar niets veranderen. De 3 wachtwoorden moeten van elkaar verschillen.

Lees meer: [stel hem in](/repeater-guide/#config).

## Hoe noem ik mijn repeater? {#name-my-repeater}

Geef hem een naam zoals je lokale groep dat bij zijn repeaters doet. Is er geen groep, zet dan het land, de plaats en een korte naam erin, zoals `DE-63477-MUF1`. Andere beheerders zien dan meteen waar hij staat.

Je stelt de naam in met `set name <name>`. Een naam mag hoogstens 31 bytes lang zijn. In een advert dat ook een positie meedraagt, passen er 23.

Lees meer: [stel hem in](/repeater-guide/#config).

## Hoe wijzig ik mijn sleutel, of kies ik de prefix van mijn repeater? {#change-my-key}

In een pad staat elke repeater met de eerste bytes van zijn sleutel, de prefix. Staan er twee repeaters met dezelfde prefix dicht bij elkaar, dan kun je ze in een pad niet uit elkaar houden. Maak daarom [een sleutel](/guides/keygen/) op meshcore-info.eu, met een prefix die geen repeater bij jou in de buurt gebruikt.

Via USB laat `get prv.key` je huidige sleutel zien. Bewaar die op een veilige plek. De nieuwe stel je in met `set prv.key <key>` en een `reboot`. Met een nieuwe sleutel ben je voor iedereen een nieuwe node, dus stuur daarna een advert.

Lees meer: [je sleutel wijzigen](/support/change-key/).

## Hoe komt mijn repeater op de kaart, en hoe haal ik hem eraf? {#repeater-on-the-map}

Dat hangt van de kaart af. Op de MeshCore-kaart staan alleen nodes die de eigenaar er zelf op heeft gezet. Open in de app het menu van de repeater, kies Share en daarna Upload to Internet Map. Met dezelfde companion haal je hem er ook weer af.

Op een live kaart zoals [Nodes en verbindingen](https://meshcore-analyzer.eu/#links) op de MeshCore Analyzer verschijnt een repeater zodra een observer zijn advert heeft gehoord. Stuur één keer `advert`, of wacht hoogstens 47 uur op het volgende. Zolang observers hem horen, blijft hij op de kaart staan.

Voor elke kaart heeft je repeater een positie nodig. Die stel je in met `set lat` en `set lon`.

Lees meer: [je node staat niet op de kaart](/support/map/#live).

## Hoe claim ik mijn repeater op de Analyzer? {#claim-on-analyzer}

Zoek je repeater op bij [Nodes](https://meshcore-analyzer.eu/#nodes) op meshcore-analyzer.eu en open zijn pagina. Is hij nog niet geclaimd, dan staat dat erbij, met een link om hem te claimen. De pagina neemt je stap voor stap mee. Je hebt er wel een account voor nodig.

Is hij eenmaal van jou, dan staat op de pagina dat de repeater een eigenaar heeft. Wie de persoon achter de repeater zoekt, vindt er dan ook een.

Lees meer: [de MeshCore Analyzer en andere live kaarten](/support/map/#live).

## Hoe controleer ik of mijn repeater werkt, gehoord wordt en berichten doorgeeft? {#does-my-repeater-work}

Log vanaf een afstand met je companion op hem in. Krijg je antwoord, dan hoorde hij jou en jij hem. Vraag daarna de status op. Daar zie je de batterij, hoe lang hij al draait en hoeveel pakketten hij heeft verzonden en gehoord.

Met `neighbors` zie je welke repeaters hij rechtstreeks heeft gehoord. Wil je zien dat hij berichten doorgeeft, stuur dan een bericht in een kanaal en zoek het op bij [Kanalen](https://meshcore-analyzer.eu/#channels) op meshcore-analyzer.eu. In het pad zie je welke repeaters het hebben doorgegeven.

Lees meer: [voordat je weggaat](/guides/repeater-checklist/#leave).

## Hoe ping of trace ik een repeater? {#ping-or-trace}

Een login is je ping. Krijg je antwoord, dan hoorde de repeater jou en hoorde jij hem terug. Krijg je geen antwoord, dan is 1 van de 2 niet aangekomen.

Met een trace zie je waar het misgaat. De app stuurt hem langs de route naar een contact, en elke repeater onderweg zet erbij hoe goed hij de vorige hoorde. Zo zie je welke hop zwak is. Een login en een trace zijn allebei verkeer op de mesh, dus doe ze als het nodig is en niet met een timer.

Lees meer: [controleer of hij antwoordt](/support/reach-repeater/#ping).

## Waarom is mijn burenlijst leeg, en wat laat die zien? {#neighbour-list-empty}

`neighbors` laat zien welke repeaters je repeater rechtstreeks heeft gehoord. Dat haalt hij uit hun laatste adverts. In de lijst staan alleen repeaters, dus een companion vind je er nooit in.

Is de lijst leeg, dan heeft hij nog geen advert van een repeater gehoord. Een repeater stuurt standaard elke 47 uur een flood-advert, dus bij een nieuwe repeater kan de lijst 2 dagen leeg blijven. Is hij daarna nog steeds leeg, controleer dan de preset, de ontvangstversterking en de antenne.

Lees meer: [controleer wat hij hoort](/support/repeater-hears-nothing/#check).

## Mijn repeater meldt veel pakketfouten: is dat erg? {#packet-errors}

Een ontvangstfout is een pakket dat de radio wel begon te ontvangen, maar niet kon lezen. De controle aan het eind klopte niet, of de header was beschadigd. Dat gebeurt als 2 nodes tegelijk zenden, en ook bij signalen die de radio nog maar net hoort.

Bekijk het getal naast het aantal ontvangen pakketten. Via USB laat `stats-packets` ze allebei zien, als `recv` en `recv_errors`. Op een drukke mesh botsen pakketten, dus daar loopt de teller op. Blijft het aandeel fouten groeien, dan wijst dat op botsingen of op storing. Lees dan de noise floor uit.

Lees meer: [lees de ontvangstfouten](/support/repeater-hears-nothing/#errors).

## Mijn repeater hangt of herstart: wat nu? {#repeater-restarts}

Zoek eerst uit welke van de twee het is. Log in en vraag de status op. Is de uptime kort, dan is hij herstart. Met `get pwrmgt.bootreason` zie je waarom hij de laatste keer is gereset, bijvoorbeeld door de watchdog, door de resetpin of door een herstart waar je zelf om vroeg.

Herstart een repeater op zonne-energie 's nachts of in de winter, kijk dan eerst naar de voeding. De batterijspanning staat in de status. Controleer ook hoe groot het paneel en de batterij zijn.

Antwoordt hij wel, maar hoort hij niets? Dan is hij doof, en dat is iets anders dan hangen. Controleer de preset, de ontvangstversterking en de noise floor.

Lees meer: [hij hangt of herstart](/support/repeater-hears-nothing/#restarts).

## Kan ik mijn repeater op afstand beheren en updaten, ook via andere repeaters? {#manage-remotely}

Ja. Je logt in via de mesh, dus het werkt overal waar de mesh komt, ook als er andere repeaters tussen zitten. De commando's zijn dezelfde als via USB.

Een update begin je op afstand, maar afmaken doe je dichtbij. Met `start ota` zet je de repeater in de updatemodus. Een nRF52-board is dan via Bluetooth te vinden, en een ESP32-board opent een eigen wifi-netwerk. Je moet dus binnen bereik daarvan zijn.

Verander de preset niet via de radio, want daarna hoort de repeater je companion niet meer.

Lees meer: [een repeater beheren](/support/manage-repeater/).

## Hoe houd ik mijn repeater in de gaten, met Home Assistant of telemetrie? {#watch-my-repeater}

De telemetrie is de status die je na een login krijgt: de batterij, de uptime en de verzonden en gehoorde pakketten. Met het alleen-lezen-wachtwoord kan iemand ook de sensoren uitlezen, maar niets veranderen.

De Home Assistant-integratie verbindt een companion met Home Assistant, via USB, Bluetooth of TCP. De stappen staan op de pagina van de integratie. Vraag metingen niet op met een korte timer, want elke aanvraag is verkeer op de mesh.

Is je repeater ook een observer, dan staat op zijn pagina bij [Observers](https://meshcore-analyzer.eu/#observers) op de MeshCore Analyzer een grafiek van zijn noise floor per uur.

Lees meer: [apps voor één taak](/apps/#tasks).

## Hoe sluit ik een sensor aan, zoals een BME280 of een INA3221? {#connect-a-sensor}

Dat gaat via I2C. Er lopen 4 draden naar het board, voor 3.3 V, massa, SDA en SCL. Welke pinnen dat zijn, verschilt per board. Kijk dus in de pinout van jouw board.

Bij het opstarten zoekt de firmware naar de sensoren waarmee hij is gebouwd, op hun gebruikelijke adres. Dat is 0x76 voor een BME280 en 0x42 voor een INA3221. Niet elke sensor zit in de build van elk board. Vindt hij een sensor, dan zie je die terug in de metingen van de repeater. Met `sensor list` zie je welke instellingen het board heeft.

Lees meer: [hardware voor een repeater](/repeater-guide/#hardware).

## Hoe zet ik een observer op: welke firmware, en hoe verbind ik MQTT? {#set-up-an-observer}

Een observer is een repeater die via MQTT ook doorstuurt wat hij hoort. Standaard-MeshCore heeft geen MQTT. De handleiding gebruikt daarom de observer-firmware van DMC, op een ESP32-board met wifi.

Flash die firmware en stel daarna via USB 3 dingen in: je wifi-netwerk, het wachtwoord daarvan en de code van de luchthaven die het dichtst bij je ligt. Na een herstart zie je met `get mqtt.status` of elke broker verbonden is. Binnen 5 minuten staat je repeater bij [Observers](https://meshcore-analyzer.eu/#observers) op de Analyzer.

Heb je bij de repeater geen wifi, maar staat er wel een computer naast? Dan kan een klein programma op die computer het doorsturen doen.

Lees meer: [MQTT op je observer](/guides/mqtt/).

## Hoe werken bridges, en mag een bridge via internet lopen? {#bridges}

Een bridge verbindt 2 boards met elkaar. Wat 1 repeater zendt, gaat dan ook via de andere de lucht in. Standaard-MeshCore heeft 2 soorten: via een seriële kabel, en via ESP-NOW tussen ESP32-boards. Met `get bridge.type` zie je welke soort in een build zit.

Een bridge via internet zit niet in de standaardfirmware. Er zijn andere projecten die meshes op die manier koppelen. Met zo'n koppeling komen er berichten van ver weg binnen, en elke repeater om je heen is er zendtijd aan kwijt. Spreek het dus eerst af met je lokale groep. Met regio's blijft dat verkeer waar het hoort.

Een observer is geen bridge. Hij stuurt maar in 1 richting door, en er komt niets terug op de mesh.

Lees meer: [waarom MeshCore vandaag geen backbone kan](/guides/hub-and-spoke/#why-not).

## Hoe werkt het kanaal- of spamfilter op een repeater? {#repeater-filter}

Met het pakketfilter geeft een repeater bepaald verkeer niet meer door. Denk aan een druk kanaal, een afzender die floodt of berichten die al te ver hebben gereisd. Het filter kijkt alleen naar floods, en nooit naar directe berichten op een bekende route.

Het filter hoort bij de repeater-firmware van DMC. Standaard-MeshCore heeft geen pakketfilter, maar daar heb je wel `region denyf *` en `set flood.max.unscoped`.

Probeer het eerst in dry-run. Dan telt het filter alleen wat het zou tegenhouden.

Lees meer: [het pakketfilter](/guides/filter/).

## Wat houdt de mesh werkend als die overspoeld wordt? {#resilient-mesh}

Bij een flood is er meer verkeer dan de mesh aankan, per ongeluk of met opzet verstuurd. Tegen elke soort helpen 3 instellingen op je repeater. Zet de duty cycle op 10%. Geef de repeater alleen de regio's die hij bedient. En beperk het aantal hops met de `flood.max`-instellingen.

Zoek daarna uit wat voor flood je ziet. In de handleiding staat een tabel met per soort flood de instelling die hem stopt. Vertel het aan je lokale groep, zodat de repeaters om je heen hetzelfde doen.

Lees meer: [maak de mesh weerbaar](/guides/resilient/).

## Hoe zet ik een room server op? {#set-up-a-room-server}

Een room server is een prikbord. Hij bewaart de berichten, en als je inlogt stuurt hij je de laatste 32 die je hebt gemist. Flash de room server-firmware op een eigen board en stel via USB de preset, de naam en de wachtwoorden in.

Zet hem op een plek waar een repeater van de mesh hem hoort, en typ één keer `advert`. De berichten staan alleen in het geheugen, dus na een herstart zijn ze weg. Geef hem daarom een stabiele voeding.

Lees meer: [een room server opzetten](/guides/room-server/).

## Wat doe ik met mijn repeater als de stroom dagenlang uitvalt? {#power-out-for-days}

Bereid je voor voordat het zover is. Een repeater op netstroom valt uit zodra de stroom uitvalt. Geef hem een batterij waarmee hij minstens 5 tot 7 dagen zonder zon doorkomt, en zet `powersaving on` aan.

Een repeater zonder klokmodule is bij elke stroomuitval de tijd kwijt. Zet de klok weer goed met `clock sync` vanaf je telefoon. Stuur minder berichten zolang de stroom uit is, want elke repeater die je bericht hoort, zendt het opnieuw uit.

Lees meer: [als de stroom dagenlang uitvalt](/guides/power-cut/).

## Hoe werkt wardriving of mapping, en welke app heb ik nodig? {#wardriving}

Je loopt of rijdt rond met een companion en een app die op elke plek vastlegt wat hij hoort. Van al die punten wordt een dekkingskaart gemaakt.

KiekR brengt de dekking in kaart terwijl je berichten stuurt, en MeshCore Wardrive doet dat op Android. Mesh-Hunter logt elk pakket met je positie erbij, zodat je kunt uitzoeken waar verkeer vandaan komt.

Lees meer: [apps voor één taak](/apps/#tasks).

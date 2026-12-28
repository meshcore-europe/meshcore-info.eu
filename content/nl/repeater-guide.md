---
title: Repeatergids
lead: Een hoog geplaatste repeater geeft berichten door voor iedereen in de omgeving, over een hele stad of vallei. Kies een locatie, laat de zon de repeater voeden, stel hem in en blijf binnen de wet.
description: 'Plan, voed, configureer en gebruik een MeshCore-repeater legaal in Europa: locatiekeuze, zonnepaneel en accu berekenen, CLI-instellingen, 868 MHz-grenzen voor vermogen en duty cycle.'
eyebrow: 868 MHz · tot 500 mW · licentievrij
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00c4be8b'
  seeded: '2026-12-28'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', '31696fe2', '29faa3e7', '12436b2b', 'b9991666', '6011f584', 'b6f31ccc', '107fb99a', 'b174bbb7', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', '900b7129', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '841c9a95', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '1cf814f7', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '19f7f037', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeaters dragen de mesh. Companions, de radio's waarmee je berichten stuurt, geven berichten niet door. Zonder repeaters bereik je dus alleen de mensen binnen direct bereik. Een repeater op de juiste plek breidt de mesh uit voor iedereen in de buurt. Deze gids gaat uit van MeshCore-firmware 1.19.0.

Overleg eerst met je [lokale groep](/community/). Die weet waar dekking ontbreekt, [welke preset jouw gebied gebruikt](/guides/settings/) en hoe je repeaters een naam geeft. Zoek op de [dekkingskaarten](/map/) naar repeaters bij jou in de buurt, en zeg hallo op de openbare of lokale [kanalen](/guides/channels/).

## Heb je er een nodig? {#need}

Een repeater geeft elk flood-bericht door dat hij hoort. Alle repeaters binnen bereik delen dezelfde zendtijd. Bereikt de mesh je al, dan voegt nog een repeater verkeer toe, geen dekking. Een companion op een hoge plek, bij een zolderraam of op een balkon, kan al genoeg zijn.

Meer repeaters op één plek verdelen het werk niet. Elke repeater die een
bericht hoort, zendt het opnieuw uit, na een korte willekeurige wachttijd. Met
5 repeaters binnen bereik van elkaar gaat één bericht 6 keer de lucht in, en
elke repeater besteedt er zijn eigen [duty cycle](#duty-cycle) aan. Een zesde
repeater daar laat geen extra bericht door; hij voegt alleen een zevende
uitzending toe. Repeaters geven alleen meer ruimte waar ze verschillende
berichten dragen: waar ze elkaar niet horen, of in verschillende
[regio's](/guides/settings/#traffic). Waarom een aparte backbone met cellen
eromheen dit nog niet oplost, staat bij
[hub and spoke](/guides/hub-and-spoke/).

Plaats een repeater waar dekking ontbreekt:

- je ziet op de [dekkingskaarten](/map/) geen repeater bij jou in de buurt, of alleen repeaters die je companion niet hoort;
- je lokale groep zegt dat het gebied er een nodig heeft.

Een kaart laat zien waar repeaters staan, niet of je companion ze bereikt.
Controleer dat voordat je beslist:

- **Ontdek nodes in de buurt.** Met deze tool in de MeshCore-app vraag je de repeaters binnen direct bereik om te antwoorden. Je ziet dan hoe goed elke repeater je hoort. Je companion heeft firmware 1.10.0 of nieuwer nodig.
- **Loop een rondje.** Neem je companion mee door het gebied, ping de repeaters en stuur testberichten. Waar ze niet meer aankomen, ontbreekt de dekking.
- **Volg een testbericht.** Stuur een bericht op een kanaal en zoek het op in een [analyser](/map/). Die laat zien welke repeaters het hebben doorgegeven.

In een druk gebied hoort je repeater veel andere repeaters. Een lager
[zendvermogen](#erp) kan dan genoeg zijn. Zo veroorzaakt je repeater ver weg
geen extra verkeer.

## Kies een locatie {#site}

Hoogte weegt zwaarder dan vermogen. LoRa op 868 MHz komt het verst langs een vrije zichtlijn. Heuvels, gebouwen en dichte bomen kosten veel meer bereik dan een paar extra milliwatt kunnen goedmaken.

- **Ga hoog.** Een dak, een mast, een hoog gebouw of een heuvel dekt veel meer dan een vensterbank. Zelfs een paar meter boven de daken eromheen helpt. Voorbeelden vind je bij de [locaties die DTIS gebruikt](https://www.dtis.io/locaties) in Nederland: 30 repeaters, 10 tot 208 m hoog. In Drenthe staat een repeater op de [tv-toren van Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Houd de antenne vrij.** Monteer hem boven dakranden, weg van metaal, goten en andere antennes.
- **Binnen kost bereik.** Een repeater op zolder of op een balkon werkt, met minder bereik. Muren en het dak nemen signaal weg, en metaal houdt het tegen: folie in de isolatie, zonnepanelen, een metalen dak. Test eerst met een companion op die plek. Bereikt die alleen repeaters die je al bereikt? Dan voegt een repeater daar verkeer toe en geen dekking.
- **Controleer het zicht.** Tools zoals [HeyWhatsThat](https://www.heywhatsthat.com/) laten zien wat je vanaf een locatie kunt zien. De MeshCore-app [rekent uit wat een repeater daar kan bereiken](#check-site).
- **Laat ruimte vrij.** Een radiopad heeft vrije ruimte nodig rond de rechte lijn, niet alleen de lijn zelf. Bij 868 MHz is die ruimte ongeveer 20 m rond het midden van een pad van 5 km. Over 20 km is het ongeveer 40 m.
- **Vraag toestemming.** Vraag de eigenaar toestemming voor het dak of de mast, en spreek af hoe je bij de repeater komt voor onderhoud. Stuur hem [Een repeater op je gebouw](/guides/host-a-repeater/). Daar staan de antwoorden op zijn vragen en een korte afspraak om te tekenen.

### Een locatie controleren in de app {#check-site}

In versie 1.33 of later van de MeshCore-app staan deze tools in het menu onder
**Tools**. Ze werken zonder verbonden radio.

- **Line of Sight** tekent het terrein tussen 2 punten en de ruimte die het
  signaal daarboven nodig heeft. Druk lang op 2 punten op de kaart, of tik op repeaters.
- **Antenna Coverage** laat op de kaart zien wat een antenne op 1 punt kan bereiken.
  Druk lang op een punt of tik op een repeater. Voeg meer punten toe om locaties te vergelijken.

Op een computer kies je **Add Point** in het menu van de tool en typ je de coördinaten in.

Beide tools gaan uit van een antenne op jouw locatie op 5 m. Stel daarom in
de instellingen van de tool de hoogte in die je wilt gebruiken. Antenna
Coverage gaat uit van een ontvangende antenne op 1 m. Zonder aangesloten radio
gaat Line of Sight uit van 915 MHz: stel in de instellingen de frequentie van
je [preset](/guides/settings/) in.

De tools rekenen met hoogtegegevens en testen je radio niet. Controleer zelf bomen en
nieuwe gebouwen. Neem daarna een companion mee naar de plek en kijk welke
repeaters hij hoort.

Een [meting in Bonn](https://github.com/mclab-hbrs/lora-bonn) laat zien waarom.
Sensoren op vuilniswagens stuurden 230 dagen lang LoRa-berichten naar 9
ontvangers op daken. Op dezelfde afstand verschilde het signaal van straat tot
straat vaak een factor tien. Een berekening met gedetailleerde hoogtedata
voorspelde het niet beter dan een eenvoudige formule. De meeste berichten
kwamen aan vanaf ongeveer 3 km, de verste vanaf 13 km, met LoRaWAN-instellingen
in plaats van die van MeshCore.

![Line of Sight in de MeshCore-app: het terrein tussen 2 punten en de ruimte die het signaal daarboven nodig heeft](/media/guides/line-of-sight.webp)

![Antenna Coverage in de MeshCore-app: het gebied dat een antenne op een heuvel kan bereiken, op een kaart](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Kies een zuinig nRF52-board zoals de [Heltec T114](/devices/), RAK WisBlock of de SenseCAP Solar Node. ESP32-boards verbruiken meer stroom (de apparatenpagina markeert ze als Hoog), en dat maakt draaien op zonne-energie lastig.
- **Antenne.** Gebruik een antenne voor 868 MHz, verticaal gemonteerd. De [antennegids](/guides/antenna/) behandelt types, connectoren, kabel en montage. De antennewinst telt mee voor de wettelijke vermogensgrens, zie [Wettelijke grenzen](#legal).
- **Kabel.** Houd coaxkabel kort, of gebruik kabel met weinig verlies. Bij 868 MHz kan een paar meter dunne kabel de helft van je vermogen kosten.
- **Behuizing.** Een weerbestendig kastje (IP65 of beter) met een kabelwartel, een ontluchting of afvoergaatje tegen condens, en een lichte kleur of zonnekap. Batterijen lijden onder hitte en kunnen onder het vriespunt niet worden geladen. Voor een geprinte behuizing vraag je je [lokale groep](/community/) om een printbestand dat bij je board past.
- **Bliksem.** Een antenne op een dak is een doelwit. Volg de lokale regels voor aarding, of monteer hem waar een inslag de bedrading van het gebouw niet bereikt.
- **Sensoren.** Een sensor zoals een BME280 (temperatuur, luchtvochtigheid, luchtdruk) of een INA3221 (spanning en stroom) sluit je aan via I2C: 4 draden voor 3.3 V, massa, SDA en SCL. De pinnen verschillen per board. De firmware zoekt bij het opstarten naar de sensoren waarmee hij is gebouwd, op hun gebruikelijke adres: 0x76 voor een BME280, 0x42 voor een INA3221. Niet in de build van elk board zit elke sensor.

**Bekijk complete builds.** De Tsjechische community zet
[repeater-builds](https://meshcore.cz/en:hardware:stavby) op een rij, met de onderdelen,
de prijzen en een inschatting van het brandrisico. Het zijn voorbeelden en de wiki heeft ze niet
gecontroleerd. Accu's kunnen vlam vatten: bouw er alleen zelf een als je verstand hebt van
elektronica.

## Stroom en zonnepaneel berekenen {#power}

Een repeater op zonne-energie moet de donkerste weken van de winter doorstaan. Zet eerst
energiebesparing aan: na `powersaving on` slaapt de repeater tussen pakketten. Dit
werkt op nRF52-boards en op ESP32-boards waarvan de firmware geen bridge heeft.
Bepaal daarna hoe groot de accu en het zonnepaneel moeten zijn:

1. **Meet het verbruik.** Sluit de geconfigureerde repeater een dag lang aan op een USB-stroommeter. Lees het energieverbruik af in wattuur (Wh). Het verkeer in je gebied beïnvloedt dit getal, dus meet zo mogelijk ter plekke.
2. **Neem reserve.** Reken op accucapaciteit voor minstens 5 tot 7 dagen zonder bruikbare zon.
3. **Zoek je winterzon op.** De gratis [PVGIS-tool](https://re.jrc.ec.europa.eu/pvg_tools/en/) van de EU toont voor elke locatie hoeveel energie een paneel per maand opwekt. Gebruik de maand met de minste zon.
4. **Bepaal de grootte van het paneel.** Het paneel moet in die slechtste maand het verbruik van elke dag opwekken, met ruimte voor laadverliezen.

Een uitgewerkt voorbeeld, met aangenomen getallen: een repeater die 1 Wh per dag verbruikt, heeft voor een week reserve een accu van minstens 7 Wh nodig. Dat is ongeveer 2 Ah bruikbare capaciteit bij 3,7 V. Als PVGIS aangeeft dat een paneel van 1 W op jouw locatie in december 0,5 Wh per dag oplevert, heb je minstens een paneel van 2 W nodig. Met 3 tot 5 W houd je marge voor wolken, sneeuw en veroudering.

### Kantel het paneel {#panel}

De winterzon staat laag, dus een paneel dat plat ligt, vangt weinig licht. Zet het op het zuiden en kantel het 60 tot 70°. Sneeuw glijdt er dan ook sneller af.

Zoveel levert elke watt paneel op een gemiddelde dag in december:

| Plaats | Plat | 60° gekanteld |
| --- | --- | --- |
| Rome | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Berekend met PVGIS 5.2 voor een paneel op het zuiden, met 14% verlies. Bomen,
gebouwen en sneeuw verlagen deze getallen. Laatst gecontroleerd: 3 december 2026.

**In het hoge noorden** houdt de zon een repeater in de winter niet draaiende. Bij
Tromsø levert ze in december en januari niets op, onder welke hoek dan ook. Kies een plek
met netstroom, of reken erop dat de repeater stilvalt tot de zon terug is.

### Stem het paneel af op het board {#panel-voltage}

Een te hoge spanning kan de zonne-ingang van een board kapotmaken. Kijk wat de limiet van je board is
voordat je een paneel koopt:

- Het RAK19007-basisboard verdraagt
  [maximaal 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Voor de Heltec T114 raadt Heltec
  [een paneel van ongeveer 5 V](https://heltec.org/project/mesh-node-t114/) aan.
- De Heltec MeshSolar heeft een paneel van
  [18 tot 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) nodig.

Een paneel van 12 V heeft een laadregelaar nodig die daarvoor gemaakt is, tussen het paneel en de accu.

## Stel hem in {#config}

**Flashen.** Gebruik de [flasher](/firmware/flasher/) en kies **Repeater** als rol van je board. Bij [Aan de slag](/get-started/#flash) staan de stappen voor het flashen.

**Instellen via USB.** Laat de repeater aan je computer hangen en open de [seriële console](/firmware/console/) op deze site, of [config.meshcore.io](https://config.meshcore.io). Je kunt ook elke seriële terminal gebruiken, op 115200 baud. De belangrijkste commando's:

| Wat | Commando |
|---|---|
| Het beheerderswachtwoord wijzigen | `password <new password>` |
| Wachtwoord voor gasten, die de status mogen lezen | `set guest.password <password>` |
| Wachtwoord om ook de sensoren te lezen, sinds 1.19 | `set ro.password <password>` |
| Een naam geven | `set name <name>` |
| Radiopreset: frequentie, bandbreedte, SF, CR (werkt pas na een herstart) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limiet voor de duty cycle, in procenten | `set dutycycle 10` |
| Zendvermogen van de radiochip, in dBm | `set tx <dBm>` |
| Positie, zodat hij op kaarten staat | `set lat <degrees>` en `set lon <degrees>` |
| Contactgegevens voor andere beheerders | `set owner.info <text>` |
| Aantal uur tussen flood-adverts, de adverts die de hele mesh hoort | `set flood.advert.interval <hours>` |
| Nu aankondigen | `advert` |
| Herstarten | `reboot` |

Het standaard beheerderswachtwoord is `password`, en iedereen die daarmee inlogt, wordt beheerder. Wijzig het voordat de repeater de lucht in gaat.

Het gastwachtwoord is standaard leeg. Iedereen kan dan zonder wachtwoord als gast
inloggen en de status en buren van de repeater bekijken. Elk verzoek geeft
verkeer op de mesh. Stel een gastwachtwoord in en geef het aan de mensen die het
nodig hebben.

Sinds 1.19 kan een repeater ook een alleen-lezenwachtwoord hebben. Wie daarmee
inlogt, leest ook de sensoren van de repeater en wijzigt niets. Het is standaard
leeg, en dan kan niemand het gebruiken. De 3 wachtwoorden moeten van elkaar
verschillen.

**Houd adverts beperkt.** Een repeater routeert zonder adverts. Zijn adverts zetten
hem alleen in de contactenlijsten van anderen. Een flood-advert verspreidt zich als een
eerste bericht: elke repeater die hem hoort, zendt hem opnieuw uit. Dat gaat standaard
tot 8 hops ver. Een repeater stuurt er standaard elke 47 uur een. Zet dit uit met
`set flood.advert.interval 0`, tenzij je [lokale groep](/community/) erom vraagt.
Laat je hem aanstaan, dan is 168 uur het langste interval. Een zero-hop-advert bereikt
alleen nodes binnen direct bereik en kost één uitzending. Een nieuwe repeater stuurt
er elke 2 minuten een, totdat je een instelling opslaat. Wil je ze houden, stel
`advert.interval` dan in op een waarde tussen 60 en 240 minuten.

**Laat de vertragingen met rust.** `txdelay` (0.5) en `direct.txdelay` (0.3) bepalen hoe lang je repeater willekeurig wacht voordat hij een pakket doorstuurt, zodat 2 repeaters die hetzelfde pakket hoorden niet op hetzelfde moment zenden. `rxdelay` (0, uit) is experimenteel. Verander ze alleen als de [instellingen van jouw gebied](/guides/settings/) een andere waarde noemen.

**Kies een naam.** Noem hem zoals je lokale groep haar repeaters noemt.
Zonder groep zet je het land, de plaats en een korte naam erin, zoals
`DE-63477-MUF1`. Andere beheerders zien dan waar de repeater staat. Een naam
mag tot 31 bytes lang zijn, en in een advert die ook een positie meestuurt passen er 23.

**Gebruik de preset van je omgeving.** Bij [Aanbevolen instellingen](/guides/settings/) staan de waarden voor `set radio` per land. Met andere waarden hoort je repeater de mesh niet. Voor EU/UK (Narrow) is het commando `set radio 869.618,62.5,8,8`.

**Stel de klok in.** Zonder klokmodule (RTC) verliest een repeater de tijd bij
elke stroomstoring en begint hij weer bij mei 2024. Terwijl hij draait, loopt
zijn klok ook weg: hij loopt steeds verder voor of achter. Stel de klok dus af
en toe in. Log op afstand in vanuit de app en gebruik `clock sync`, of stel de
tijd in via USB. Met een RTC-module hoeft dat zelden. Die blijft de tijd
bijhouden tijdens stroomstoringen en loopt veel minder weg. De firmware herkent
zelf een DS3231-, RV3028-, PCF8563- of RX8130-module.

**Een board met GPS** stelt beide voor je in. Na `gps on` haalt de repeater
elke 30 minuten de tijd uit de GPS, en `gps setloc` kopieert zijn positie naar
`lat` en `lon`. De GPS verbruikt stroom zolang hij aanstaat. Werkt de repeater
op zonne-energie, voer `gps setloc` dan eenmaal uit op de locatie en zet de GPS
uit met `gps off`. De klok heeft daarna weer `clock sync` nodig. Sinds 1.19 maakt
`gps period 1h` de GPS elk uur wakker, in plaats van hem aan te laten.

**Op afstand beheren.** Zodra de repeater op de mesh zit, log je vanuit de MeshCore-app in met het beheerderswachtwoord. Daar lees je zijn status af en gebruik je dezelfde commando's via de radio. Sommige commando's werken alleen via USB, zoals `set freq` en de fabrieksreset `erase`.

**De identiteit bewaren.** Typ vóór een erase `get prv.key` via USB en bewaar de getoonde privésleutel op een veilige plek. Na de erase geef je de repeater zijn oude identiteit terug met `set prv.key <key>` en een `reboot`. Nodes die hem kennen, vinden hem dan onder dezelfde prefix.

De volledige lijst met commando's staat in de [MeshCore CLI-referentie](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Update hem draadloos {#update}

Hangt de repeater eenmaal hoog, dan werk je hem bij vanaf de grond. Log vanuit de
MeshCore-app in met het beheerderswachtwoord, open zijn opdrachtregel en typ
`start ota`. Hieronder staan de stappen voor nRF52- en ESP32-boards. Elk ander board antwoordt `Error`:
werk dat bij via USB.

**nRF52-boards**, zoals RAK, Heltec T114, Seeed XIAO en SenseCAP Solar:

1. Download via de [webflasher](https://flasher.meshcore.io) de **ZIP** van de nieuwe firmware voor je board.
2. Typ `start ota`. De repeater antwoordt `OK` en verschijnt via Bluetooth als `<board>_OTA`, bijvoorbeeld `RAK4631_OTA`.
3. Open de app nRF Device Firmware Update op je telefoon, kies de ZIP en de repeater, en start het uploaden. Dat duurt een paar minuten.

Installeer de [OTAFIX-bootloader](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
op een nRF52-board voordat het de mast op gaat. Met de standaardbootloader kun je
een mislukte update alleen via USB herstellen. Met OTAFIX valt het board terug in
de updatemodus, en probeer je het opnieuw via Bluetooth. `get bootloader.ver` laat zien
welke bootloader een board heeft: met OTAFIX staat `OTAFIX` in het antwoord.

Na een update laat `ver` zien welke firmwareversie er nu draait.

**ESP32-boards**, zoals de Heltec V3 en V4:

1. Download in de webflasher de **non-merged** `.bin` voor je board:
   het bestand zonder "merged" in de naam.
2. Typ `start ota`. De repeater opent een wifinetwerk met de naam `MeshCore-OTA`
   en antwoordt met het adres van zijn uploadpagina.
3. Verbind je telefoon of laptop binnen wifibereik met dat netwerk, open het
   adres en upload het bestand.

Dat netwerk is alleen voor de upload. Een repeater met standaard-MeshCore meldt zich niet aan op je eigen wifi-netwerk.

## Wettelijke grenzen {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
De Europese presets van MeshCore liggen in de subband **869.40-869.65 MHz**. In de EU, het Verenigd Koninkrijk, Zwitserland en Noorwegen mogen apparaten met een kort bereik deze subband zonder vergunning gebruiken, binnen deze grenzen:

- maximaal **500 mW e.r.p.** uitgestraald vermogen;
- maximaal **10% duty cycle**: per apparaat niet meer dan 360 seconden zenden in elk uur. Een apparaat mag in plaats daarvan listen-before-talk met adaptive frequency agility gebruiken, zoals gedefinieerd in ETSI EN 300 220-2;
- het hele signaal, maximaal 250 kHz breed, moet binnen de subband blijven.

Je deelt de band met anderen: je mag vergunde diensten niet storen, en anderen mogen jou storen.
De radio moet een CE-markering hebben (in Groot-Brittannië CE of UKCA).
{{< /callout >}}

Bronnen: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), bijlage 1, band h1.7; [Beschikking 2006/771/EG van de Commissie](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) en de wijzigingen daarvan; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), band O.

### Vermogen: e.r.p. en je antenne {#erp}

De grens geldt voor het *uitgestraalde* vermogen, gemeten ten opzichte van een eenvoudige dipoolantenne (e.r.p.). Antenneversterking telt mee, kabelverlies trek je ervan af. Fabrikanten geven versterking op in dBi, en dat is 2.15 dB meer dan dezelfde versterking in dBd (ten opzichte van een dipool). Houd de uitkomst van deze som op maximaal 27 dBm (500 mW):

> zendvermogen (dBm) + antenneversterking (dBi) − kabelverlies (dB) − 2.15 ≤ 27

- Een board zendt 22 dBm via 1 dB kabelverlies naar een antenne van 5 dBi: 22 + 5 − 1 − 2.15 = 23.85 dBm, ongeveer 240 mW e.r.p. Dat blijft binnen de grens.
- Een board met een versterker van 30 dBm (1 W) zendt naar een antenne van 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, ongeveer 1.2 W e.r.p. Dat gaat over de grens, dus verlaag het zendvermogen.

Met `set tx` stel je het uitgangsvermogen van de LoRa-chip in, in dBm. De SX1262-chip zelf haalt maximaal 22 dBm, en de firmware controleert het ingevoerde getal niet. Boards met een extra versterker, zoals de Heltec V4 of de Station G2, zenden veel meer dan het getal dat je instelt. Bekijk de tabel van de fabrikant voordat je het instelt, en begin laag.

### Duty cycle {#duty-cycle}

Een repeater zendt voor iedereen in de omgeving, dus hij verbruikt zijn zendtijd sneller dan een companion. De duty-cycle-limiter van MeshCore staat standaard op 50%, en dat is meer dan deze band toestaat. Stel hem op elke repeater in op 10%:

```text
set dutycycle 10
```

### Frequentienauwkeurigheid {#frequency}

Het kanaal EU/UK (Narrow), 869.618 MHz met 62.5 kHz bandbreedte, loopt door tot 869.649 MHz: minder dan 1 kHz onder de bovenkant van de subband. Het signaal moet bij elke temperatuur binnen de band blijven. Daarvoor is een temperatuurgecompenseerd kristal (TCXO) nodig. Bijna elk huidig board heeft er een. Oudere boards zonder TCXO, zoals de Heltec V2, lopen in frequentie te ver weg om betrouwbaar op 62.5 kHz te werken.

### Opmerkingen per land {#countries}

- **EU-lidstaten** moeten deze subband onder deze voorwaarden beschikbaar stellen (Beschikking 2006/771/EG, artikel 3).
- **Verenigd Koninkrijk:** dezelfde grenzen, in Ofcom [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Zwitserland en Liechtenstein:** dezelfde grenzen, in OFCOM [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Noorwegen:** dezelfde grenzen, in de [regeling voor algemene machtigingen](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Deze opmerkingen zijn geen juridisch advies. Regels veranderen. Vraag bij twijfel je nationale toezichthouder om uitsluitsel.

## Checklist voor de plaatsing {#checklist}

Ga de [checklist voor je repeater](/guides/repeater-checklist/) door voordat de
repeater de lucht in gaat. Daarin staat elk punt dat je moet controleren, met
het commando waarmee je het ziet.

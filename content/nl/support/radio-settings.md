---
title: Radio-instellingen
lead: 'Veelgestelde vragen over de radio-instellingen van een MeshCore-node: de preset van je gebied, SF7, coding rate, grootte van de path hash, zendvermogen, duty cycle, ruis en adverts. Onder elke vraag staat het antwoord, en de pagina die meer uitlegt.'
description: 'Veelgestelde vragen over de radio-instellingen van MeshCore: welke preset waar geldt, overstappen naar SF7, coding rate, grootte van de path hash, zendvermogen, duty cycle, noise floor, signaalwaarden, adverts en vertragingen. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63cf06d1'
  seeded: '2026-12-28'
  fields: {title: 'a8c7904c', lead: '212114a9', description: '5ba1cf95'}
  sections: ['83a99ea7', 'ce96bc7c', 'edfaf17a', 'a23f8a3e', 'dec70fa1', 'c2079ac2', '1c391449', 'ec7581ed', '5652fd71', 'fafdda53', 'de9ad7b3', 'f535baef', 'b13bfdc4', '4590fbab']
  blocks: ['83a99ea7', '4b024d86', '32b08b2c', '9a073628', '4400de51', '1d195d55', 'a5f2f1f5', '9720052e', 'ad89f583', 'b2b79153', 'ac49f718', 'e9b86680', '0177170c', '63a1bd9b', '42ca2b7c', '60188d58', '0177170c', '05ec54cc', 'a468d204', '296c2916', '54a50d4a', '0177170c', 'b97235ab', 'a9c7bb30', '03f3806c', '673da7f9', '6f292151', '678c1fee', '80a52534', '9928c657', '59120be7', 'aa1db617', '86a9e13c', '276afd18', 'd1853a2a', '5475b40c', '60463856', '663fe124', '045ef9c4', '68922a48', '46016ae9', '9cd26bd2', 'e89ae7d1', '82ac9fbc', 'c4f35fc1', 'e79a956f', '89c3b650', 'aea4caa1', '6a11ea46', 'cecbdbf2', '35b46cab', '89c7ad55', '6c9c6138', '085c136e', '5d6d88e8', 'd08eb87b', 'ed67eb96', '54e54282', '11299755', 'd08eb87b']
---

Deze pagina volgt MeshCore-firmware 1.19.0.

## Welke radio-instellingen gelden hier, of waar ik naartoe reis? {#which-settings}

Elk gebied kiest zijn eigen radiopreset: een frequentie, een bandbreedte, een spreading factor en een coding rate. Bij [Aanbevolen instellingen](/guides/settings/) vind je de preset per land en per gebied, met de regio erbij als het gebied er een gebruikt. Bij [Radio-instellingen en regio's](https://meshcore-analyzer.eu/#radio-settings) op meshcore-analyzer.eu zie je op een kaart wat de repeaters rond een plek gebruiken. Staat je land er niet tussen, gebruik dan EU/UK (Narrow).

Ben je op reis, stel dan de preset in van het gebied waar je bent. Je node hoort alleen nodes met dezelfde frequentie, bandbreedte en spreading factor. Zet thuis je eigen preset weer terug.

Lees meer: [aanbevolen instellingen](/guides/settings/).

## Wat stel ik in na het flashen, en is er een checklist? {#after-flashing}

Op een companion stel je 2 dingen in: de preset van je gebied, en de regio als het gebied er een gebruikt. Waar je dat doet, zie je in stap 5 van [Aan de slag](/get-started/).

Bij een repeater komt er meer kijken: een nieuw admin-wachtwoord, een naam, de preset, de duty cycle op 10% en zijn positie. In de checklist voor je repeater staat elke controle, met het commando waarmee je hem nakijkt. Loop hem door terwijl de repeater nog op je bureau ligt, want op een dak kom je er lastig bij.

Lees meer: [de checklist voor je repeater](/guides/repeater-checklist/).

## Waarom stappen gebieden over op SF7, en wat kost dat aan bereik? {#why-a-faster-preset}

Op een drukke mesh botsen pakketten op elkaar en raken berichten kwijt. Met een lagere spreading factor (SF) is elk pakket sneller verstuurd. Een kort kanaalbericht duurt ongeveer 0.5 seconden op EU/UK (Narrow), dat SF8 gebruikt. Op de Nederlandse preset, die SF7 gebruikt, is dat 0.23 seconden. In dezelfde zendtijd passen dus meer berichten.

Daar lever je bereik voor in. De Nederlandse SF-test van maart 2026 schat dat SF7 3 dB minder hoort dan SF8. Toch kwamen in die test op SF7 meer traces aan: 59.6% tegen 33.5% op SF8, tussen dezelfde paren nodes.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Moet ik overstappen op SF7, ook met mijn companion? {#must-i-switch-preset}

Je doet wat je gebied doet. Een node hoort alleen nodes met dezelfde spreading factor, dus een companion op SF8 hoort niets in een gebied dat op SF7 zit. Dat geldt voor elke node, of het nu een companion, een repeater of een room server is.

Een gebied stapt over op een datum die de lokale groep afspreekt, met alle nodes tegelijk. Tot die datum blijf je op de oude preset. Nederland gebruikt SF7, en Hamburg sinds 6 december 2026 ook. Stapt jouw gebied niet over, dan hoef je niets te veranderen.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Hoe zet ik mijn repeater en mijn companion op een andere preset? {#how-to-switch-preset}

Op je companion kies je de nieuwe preset in de radio-instellingen van de app. Staat hij niet in de lijst, typ de 4 waarden dan zelf in.

Op een repeater typ je `set radio <freq>,<bw>,<sf>,<cr>` met de waarden van de nieuwe preset, en daarna `reboot`. De waarden vind je bij [Aanbevolen instellingen](/guides/settings/). Beide commando's kun je als admin ook via de mesh sturen.

Zet eerst de repeater om en daarna pas je companion. Zit de repeater eenmaal op de nieuwe preset, dan kun je hem met een companion op de oude preset niet meer bereiken.

Lees meer: [snellere preset of minder verkeer?](/guides/settings/#faster)

## Moet de coding rate gelijk zijn, en is het CR5 of CR8? {#coding-rate}

Stel de coding rate in die bij de preset van je gebied hoort. EU/UK (Narrow) gebruikt 8 en de Nederlandse preset 5.

De coding rate is de enige waarde van de preset die mag verschillen. In de header van elk pakket staat met welke coding rate het is verstuurd, dus een node op CR5 ontvangt ook een pakket met CR8. De frequentie, de bandbreedte en de spreading factor moeten wel gelijk zijn.

Met een hogere coding rate krijgt elk pakket meer foutcorrectie mee, en daardoor duurt het versturen langer. CR8 kost dus meer zendtijd dan CR5.

Lees meer: [de preset komt overeen met je gebied](/support/repeater-hears-nothing/#preset).

## Path hash van 1, 2 of 3 bytes: welke stel ik in, en werken ze samen? {#path-hash-size}

De grootte van de path hash bepaalt hoeveel bytes van de prefix van elke repeater in het pad van je bericht komen. Met 1 byte zijn er 256 prefixen, en die moeten repeaters met elkaar delen. Met 2 bytes zijn er 65,536.

Ze werken door elkaar: een repeater met firmware 1.14 of nieuwer geeft elke grootte door. Firmware 1.13 en ouder gooit een bericht met 2 of 3 bytes weg.

Stel in wat je gebied gebruikt. Bij [Aanbevolen instellingen](/guides/settings/) staat het per gebied, en sommige presets in de app zetten het voor je op 2 bytes. Een bericht kan langs hoogstens 64 repeaters met 1 byte, 32 met 2 en 21 met 3.

Lees meer: [grootte van de path hash](/guides/settings/#path-hash).

## Hoeveel zendvermogen mag ik instellen, en hoeveel is verstandig? {#transmit-power}

De grens is 500 mW uitgestraald vermogen (e.r.p.), oftewel 27 dBm, in de band van de Europese presets. Dat staat in ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026. Het gaat om wat er uit de antenne komt: het zendvermogen plus de antennewinst, min het verlies in de kabel.

Met `set tx` stel je het uitgangsvermogen van de radiochip in, in dBm. De SX1262-chip gaat tot 22 dBm. Een board met een extra versterker zendt veel harder dan het getal dat je instelt. Kijk dan eerst in de tabel van de maker en begin laag.

Van meer vermogen gaat je node niet beter horen. Een hogere plek en een goede antenne helpen in beide richtingen.

Lees meer: [vermogen en je antenne](/repeater-guide/#erp).

## Duty cycle en zendtijd: wat betekenen ze, en waar zie ik ze? {#duty-cycle}

Zendtijd is de tijd dat je node aan het zenden is. De duty cycle is het deel van de tijd dat hij mag zenden. In de band van de Europese presets is dat 10%, dus hoogstens 360 seconden per uur, per apparaat. Dat staat in ERC Recommendation 70-03, gecontroleerd op 2 oktober 2026.

De begrenzer van MeshCore staat standaard op 50%, dus stel op elke repeater `set dutycycle 10` in. Met `stats-radio`, via USB, zie je hoeveel tijd de node aan zenden en ontvangen heeft besteed.

Lees meer: [duty cycle](/repeater-guide/#duty-cycle).

## Noise floor, rxgain en AGC: wat is normaal, en wat stel ik in? {#noise-floor}

De noise floor is de radioruis die je node hoort als niemand zendt. `stats-radio` geeft hem in dBm, en hoe lager, hoe stiller. Bij -110 of lager heb je een stille plek. Boven -100 mist je repeater de zwakke nodes die een repeater op een stille plek wel hoort.

`get radio.rxgain` hoort `on` te geven. Bij een repeater die zonder wissen naar 1.14.1 of nieuwer is geüpdatet, kan het uit staan. Zet het dan aan met `set radio.rxgain on`.

Staat je repeater naast een sterke zender, dan laat `set agc.reset.interval 4` de versterkingsregeling elke 4 seconden opnieuw beginnen. Standaard staat dit op 0, en dat is uit. Een filter tussen de radio en de antenne is de stap daarna.

Lees meer: [lees de noise floor uit](/support/repeater-hears-nothing/#noise).

## Welke signaalwaarden, RSSI en SNR, zijn goed? {#signal-values}

Kijk eerst naar de SNR. Die zegt hoe ver het signaal boven of onder de ruis zit, in dB. LoRa kan een signaal dat onder de ruis zit nog lezen. De firmware rekent met -10 dB als laagste SNR op SF8, en met -7.5 dB op SF7.

Een verbinding precies op die grens telt voor de firmware als 0, en een verbinding die er 10 dB boven zit als zeker. Op SF8 is een SNR van 0 dB of hoger dus goed, en op SF7 een van 2.5 dB of hoger. Zit je tussen de grens en die waarde in, dan komt een bericht een deel van de tijd aan.

RSSI is de sterkte van het signaal in dBm. Leg hem naast je noise floor. Een signaal van -105 dBm zit 10 dB boven een noise floor van -115, en 5 dB onder een noise floor van -100.

Lees meer: [controleer of hij antwoordt](/support/reach-repeater/#ping).

## Adverts: wat zijn het, hoe vaak, en waarom stuurt mijn repeater er geen? {#adverts}

Een advert is het korte pakket waarmee een node zijn naam en sleutel bekendmaakt. Een flood-advert gaat via de repeaters verder. Een zero-hop-advert komt alleen bij de nodes binnen direct bereik.

Een repeater stuurt standaard elke 47 uur een flood-advert. Een nieuwe repeater stuurt daarnaast elke 2 minuten een zero-hop-advert, totdat je een instelling opslaat. Stuurt die van jou er geen, dan staat `flood.advert.interval` op 0, of er zijn nog geen 47 uur om. Met `advert` stuur je er meteen een.

Een repeater geeft ook zonder adverts berichten door. Adverts zorgen er alleen voor dat hij in de contactenlijsten van anderen komt, dus stuur er niet meer dan nodig.

Lees meer: [een repeater instellen](/repeater-guide/#config).

## Wat stel ik in voor rxdelay en txdelay? {#delays}

Laat ze op de standaardwaarde staan, tenzij de instellingen van je gebied iets anders noemen. `txdelay` is de willekeurige wachttijd voordat een repeater een floodpakket doorgeeft, en die staat standaard op 0.5. Met een hogere waarde botsen repeaters minder vaak, maar wordt de mesh trager. `direct.txdelay` doet hetzelfde voor directe berichten en staat op 0.3.

`rxdelay` houdt pakketten die zwak binnenkwamen even vast, zodat een repeater die het pakket goed hoorde voorgaat. Het staat standaard op 0, en dat is uit. De firmware noemt het experimenteel.

Lees meer: [een repeater instellen](/repeater-guide/#config).

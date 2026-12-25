---
title: Repeaterguide
lead: En repeater som står høyt, sender meldinger videre for alle rundt seg, over en hel by eller dal. Velg et sted, gi den strøm fra sola, sett den opp og hold deg innenfor loven.
description: 'Planlegg, driv, konfigurer og bruk en MeshCore-repeater lovlig i Europa: valg av sted, dimensjonering av solcelleanlegg, CLI-innstillinger, effekt- og duty cycle-grenser på 868 MHz.'
eyebrow: 868 MHz · opptil 500 mW · lisensfritt
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeatere bærer meshen. Companions, radioene du sender meldinger fra, videresender ikke meldinger, så uten repeatere når du bare folk innenfor direkte rekkevidde. En repeater på riktig sted utvider meshen for alle rundt seg. Denne guiden følger MeshCore-firmware 1.19.0.

Før du begynner, bør du snakke med den [lokale gruppen din](/community/). De vet hvor
dekningen mangler, hvilket [preset området ditt bruker](/guides/settings/) og hvordan repeatere skal navngis. Sjekk
[dekningskartene](/map/) for repeatere nær deg, og si hei i de offentlige
eller lokale [kanalene](/guides/channels/).

## Trenger du en? {#need}

En repeater videresender hver flood-melding den hører, og alle repeatere innenfor
rekkevidde deler på den samme sendetiden. Der meshen allerede når deg, gir én repeater
til mer trafikk, ikke mer dekning. En companion plassert høyt, i et loftsvindu eller på
en balkong, kan være alt du trenger.

Flere repeatere på ett sted deler ikke på arbeidet. Hver repeater som hører en
melding, sender den på nytt etter en kort, tilfeldig ventetid. Med 5 repeatere innenfor
rekkevidde av hverandre går én melding ut 6 ganger. Hver repeater bruker sin egen
[driftssyklus](#duty-cycle) på den. En sjette repeater der slipper ikke gjennom noen
ekstra melding. Den legger bare til en sjuende sending. Repeatere gir bare mer plass der de
videresender ulike meldinger: der de ikke hører hverandre, eller i ulike
[regioner](/guides/settings/#traffic). Hvorfor et eget stamnett med celler rundt seg ikke
løser dette ennå, står forklart på [hub and spoke](/guides/hub-and-spoke/).

Sett opp en repeater der dekningen mangler:

- [dekningskartene](/map/) viser ingen repeater nær deg, eller bare repeatere som
  companionen din ikke hører;
- den lokale gruppen din sier at området trenger en.

Et kart viser hvor repeaterne står, ikke om companionen din når dem.
Sjekk det før du bestemmer deg:

- **Finn noder i nærheten.** Dette verktøyet i MeshCore-appen ber
  repeaterne innenfor direkte rekkevidde om å svare, og viser hvor godt hver av dem hører
  deg. Companionen din trenger firmware 1.10.0 eller nyere.
- **Gå en runde.** Ta med deg companionen din rundt i området, ping
  repeaterne og send testmeldinger. Der meldingene ikke lenger kommer fram,
  mangler det dekning.
- **Følg en testmelding.** Send en melding i en kanal og slå den opp i
  en [analysator](/map/). Den viser hvilke repeatere som sendte den videre.

I et travelt område hører repeateren din mange andre. Da kan en lavere
[sendeeffekt](#erp) være nok, og den hindrer repeateren din i
å øke trafikken langt unna.

## Velg et sted {#site}

Høyde slår effekt. LoRa på 868 MHz går best med fri sikt.
Åser, bygninger og tett skog koster langt mer rekkevidde enn noen få ekstra
milliwatt vinner tilbake.

- **Plasser den høyt.** Et tak, en mast, en høy bygning eller en ås dekker langt mer
  enn en vinduskarm. Selv noen få meter over takene rundt hjelper.
  Se [stedene DTIS bruker](https://www.dtis.io/locaties) i Nederland for
  eksempler: 30 repeatere, 10 til 208 m over bakken. I Drenthe står en repeater
  på [TV-tårnet i Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Hold antennen fri.** Monter den over takkantene, unna metall, takrenner og
  andre antenner.
- **Sjekk utsikten.** Verktøy som [HeyWhatsThat](https://www.heywhatsthat.com/)
  viser hva du kan se fra et sted. MeshCore-appen
  [beregner hva en repeater der kan nå](#check-site).
- **Sørg for klaring.** En radiosti trenger fri plass rundt den rette linjen,
  ikke bare selve linjen. På 868 MHz er denne plassen omtrent 20 m rundt
  midten av en sti på 5 km. På en sti på 20 km er den omtrent 40 m.
- **Spør om lov.** Få samtykke fra eieren av taket eller masten, og avtal
  hvordan du kommer til repeateren for vedlikehold. Send eieren
  [En repeater på bygningen din](/guides/host-a-repeater/). Den svarer på
  spørsmålene eieren har, og har en kort avtale å signere.

### Sjekk et sted i appen {#check-site}

Versjon 1.33 eller nyere av MeshCore-appen har disse verktøyene under **Tools** i
menyen. De virker uten at du har koblet til en radio.

- **Line of Sight** tegner terrenget mellom 2 punkter, og plassen signalet trenger
  over det. Trykk lenge på 2 punkter på kartet, eller trykk på repeatere.
- **Antenna Coverage** viser på kartet hva en antenne på 1 punkt kan nå.
  Trykk lenge på et punkt eller trykk på en repeater. Legg til flere punkter for å
  sammenligne steder.

På en datamaskin velger du **Add Point** i verktøyets meny og skriver inn koordinatene.

Begge verktøyene starter med antennen på stedet ditt i 5 m høyde, så sett høyden du
planlegger i innstillingene til verktøyet. Antenna Coverage starter med en mottakerantenne
i 1 m høyde. Uten tilkoblet radio starter Line of Sight på 915 MHz: legg inn
frekvensen for [forhåndsinnstillingen](/guides/settings/) din i innstillingene.

Verktøyene beregner ut fra høydedata og tester ikke radioen din. Sjekk trær og
nye bygninger selv, ta så med en companion til stedet og se hvilke
repeatere den hører.

En [måling i Bonn](https://github.com/mclab-hbrs/lora-bonn) viser hvorfor.
Sensorer på søppelbiler sendte LoRa-meldinger til 9 mottakere på tak i
230 dager. Ved samme avstand var signalet ofte ti ganger sterkere eller svakere fra én
gate til den neste. En beregning med detaljerte høydedata traff ikke
bedre enn en enkel formel. De fleste meldingene kom fram fra rundt 3 km, den
lengste fra 13 km, med LoRaWAN-innstillinger og ikke med MeshCores.

![Line of Sight i MeshCore-appen: terrenget mellom 2 punkter og rommet signalet trenger over det](/media/guides/line-of-sight.webp)

![Antenna Coverage i MeshCore-appen: et kart over området en antenne på en ås kan nå](/media/guides/antenna-coverage.webp)

## Maskinvare {#hardware}

- **Kort.** Velg et nRF52-kort med lavt strømforbruk, for eksempel
  [Heltec T114](/devices/), RAK WisBlock eller SenseCAP Solar Node. ESP32-kort
  bruker mer strøm (enhetssiden merker dem High), og det gjør solcelledrift
  vanskelig.
- **Antenne.** Bruk en antenne laget for 868 MHz, montert loddrett.
  [Antenneguiden](/guides/antenna/) tar for seg typer, kontakter, kabel og
  montering. Antenneforsterkningen teller med i den lovlige effektgrensen. Se
  [Lovlige grenser](#legal).
- **Kabel.** Hold koaksialkabelen kort, eller bruk kabel med lavt tap. På 868 MHz
  kan noen få meter tynn kabel koste deg halvparten av effekten.
- **Kabinett.** En værbestandig boks (IP65 eller bedre) med kabelgjennomføring,
  et lufte- eller dreneringshull mot kondens, og lys farge eller solskjerm.
  Batterier tåler varme dårlig og kan ikke lades under frysepunktet.
- **Lyn.** En antenne på et tak er et mål. Følg lokale regler for
  jording, eller monter den der et nedslag ikke når bygningens
  elektriske anlegg.

**Se ferdige bygg.** Det tsjekkiske miljøet lister opp
[repeaterbygg](https://meshcore.cz/en:hardware:stavby) med deler,
priser og en vurdering av brannrisikoen. Byggene er eksempler, og wikien har ikke kontrollert
dem. Batterier kan ta fyr: bygg en selv bare hvis du kan
elektronikk.

## Strøm og dimensjonering av solcelleanlegg {#power}

En repeater på solcelledrift må overleve de mørkeste ukene om vinteren. Slå på
strømsparing først: etter `powersaving on` sover repeateren mellom pakkene. Det
fungerer på nRF52-kort, og på ESP32-kort der firmwaren ikke har bro. Dimensjoner
deretter batteriet og panelet:

1. **Mål forbruket.** Kjør den ferdig konfigurerte repeateren gjennom en USB-strømmåler
   i et døgn. Les av energiforbruket i wattimer (Wh). Trafikken i
   området ditt endrer tallet, så mål på stedet hvis du kan.
2. **Legg inn reserve.** Planlegg batterikapasitet for minst 5 til 7 dager
   uten nyttig sol.
3. **Finn vintersola di.** Med EUs gratis
   [PVGIS-verktøy](https://re.jrc.ec.europa.eu/pvg_tools/en/) ser du hvor mye energi
   et panel produserer per måned, for et hvilket som helst sted. Bruk måneden med
   minst sol.
4. **Dimensjoner panelet.** Panelet må erstatte forbruket hver dag i den verste
   måneden, med margin for ladetap.

Et regneeksempel med antatte tall: En repeater som bruker 1 Wh per dag,
trenger et batteri på minst 7 Wh for en ukes reserve. Det er omtrent 2 Ah
brukbar kapasitet ved 3,7 V. Hvis PVGIS sier at et 1 W-panel på stedet ditt gir
0,5 Wh per dag i desember, trenger du minst et 2 W-panel. Med 3 til 5 W
har du margin for skyer, snø og aldring.

### Vinkle panelet {#panel}

Vintersola står lavt, så et panel som ligger flatt fanger lite. Vend det mot
sør og vinkle det 60 til 70°. Snø glir også raskere av.

Dette gir hver watt solpanel på en gjennomsnittlig dag i desember:

| Sted | Flatt | Vinklet 60° |
| --- | --- | --- |
| Roma | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Beregnet med PVGIS 5.2 for et panel som vender mot sør, med 14 % tap. Trær,
bygninger og snø gir lavere tall. Sist sjekket: 3. desember 2026.

**Langt nord** klarer ikke sola å drive en repeater gjennom vinteren. Nær
Tromsø gir den ingenting i desember og januar, uansett vinkel. Velg et sted
med tilgang til strømnettet, eller regn med at repeateren stopper til sola er tilbake.

### Velg et panel som passer til kortet {#panel-voltage}

For høy spenning kan ødelegge solcelleinngangen på et kort. Sjekk hvilken grense kortet ditt har før du kjøper et panel:

- Basiskortet RAK19007 tåler
  [høyst 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- For Heltec T114 anbefaler Heltec
  [et panel på omtrent 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar trenger et panel på
  [18 til 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Et 12 V-panel trenger en egen lader for solcellepaneler, plassert mellom panelet og batteriet.

## Sett den opp {#config}

**Flash den.** Bruk [flasheren](/firmware/flasher/), og velg **Repeater** som rolle for kortet ditt. Se [Kom i gang](/get-started/#flash) for flashstegene.

**Konfigurer over USB.** Mens repeateren fortsatt er koblet til datamaskinen, åpner du [seriekonsollen](/firmware/console/) på dette nettstedet, eller [config.meshcore.io](https://config.meshcore.io). Du kan også bruke en hvilken som helst serieterminal på 115200 baud. De viktigste kommandoene:

| Hva | Kommando |
|---|---|
| Endre administratorpassordet | `password <new password>` |
| Passord for gjester, som kan lese statusen | `set guest.password <password>` |
| Passord som også gir tilgang til sensorene, fra 1.19 | `set ro.password <password>` |
| Gi den et navn | `set name <name>` |
| Forhåndsinnstilling for radioen: frekvens, båndbredde, SF, CR (start på nytt for å bruke den) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Grense for driftssyklus, i prosent | `set dutycycle 10` |
| Sendeeffekten til radiobrikken, i dBm | `set tx <dBm>` |
| Posisjon, slik at den vises på kart | `set lat <degrees>` og `set lon <degrees>` |
| Kontaktinformasjon for andre operatører | `set owner.info <text>` |
| Timer mellom flood-adverts, de som hele meshen hører | `set flood.advert.interval <hours>` |
| Send en advert nå | `advert` |
| Start på nytt | `reboot` |

Standard admin-passord er `password`, og alle som logger inn med det,
blir admin. Endre det før repeateren går på lufta.

Gjestepassordet er tomt fra start. Da kan alle logge inn som gjest uten
passord og lese statusen til repeateren og naboene dens. Hver forespørsel blir
trafikk på meshet. Sett et gjestepassord og gi det til dem som trenger
det.

Fra og med 1.19 kan en repeater også ha et passord med bare lesetilgang. Den som logger inn
med det, leser i tillegg sensorene til repeateren og endrer ingenting. Det er tomt
fra start, og da kan ingen bruke det. De 3 passordene må være forskjellige fra
hverandre.

**Send få adverts.** En repeater ruter uten adverts. Advertene dens gjør bare at den havner i andres kontaktlister. En flood-advert sprer seg som en første melding: hver repeater som hører den, sender den videre, opptil 8 hopp som standard. En repeater sender en hver 47. time som standard. Slå den av med `set flood.advert.interval 0`, med mindre den [lokale gruppen din](/community/) ber om den. Hvis du beholder den, er 168 timer det lengste intervallet. En zero-hop-advert når bare noder innenfor direkte rekkevidde og koster én sending. En ny repeater sender en hvert 2. minutt til du lagrer en innstilling. Vil du beholde dem, setter du `advert.interval` til mellom 60 og 240 minutter.

**Velg et navn.** Gi den navn slik den lokale gruppen din navngir repeaterne sine.
Har du ingen gruppe, setter du inn land, sted og et kort navn, for eksempel
`DE-63477-MUF1`. Da ser andre operatører hvor repeateren står. Et navn
kan være på opptil 31 byte, og i en advert som også har med en posisjon, er det plass til 23.

**Bruk forhåndsinnstillingen for området ditt.** [Anbefalte innstillinger](/guides/settings/) viser verdiene til `set radio` for hvert land. Med andre verdier hører ikke repeateren din meshen. For EU/UK (Narrow) er kommandoen `set radio 869.618,62.5,8,8`.

**Still klokka.** Uten klokkemodul (RTC) mister en repeater tiden ved
hvert strømbrudd og starter igjen fra mai 2024. Mens den går, driver også
klokka: den går stadig mer foran eller bak. Still derfor klokka av og til: logg
inn eksternt fra appen og bruk `clock sync`, eller still tiden over USB. Med
en RTC-modul trenger du sjelden å gjøre det: den holder tiden gjennom strømbrudd og
driver langt mindre. Firmwaren finner selv en DS3231-, RV3028-, PCF8563- eller
RX8130-modul.

**Et kort med GPS** stiller inn begge deler for deg. Etter `gps on` henter repeateren tiden fra GPS hvert 30. minutt, og `gps setloc` kopierer posisjonen dens til `lat` og `lon`. GPS-en bruker strøm så lenge den er på. Med solcelledrift kjører du `gps setloc` én gang på stedet og slår GPS-en av med `gps off`. Da trenger klokka `clock sync` igjen. Fra og med 1.19 vekker `gps period 1h` GPS-en én gang i timen i stedet for å la den stå på.

**Administrer den eksternt.** Når den er på meshet, logger du inn fra MeshCore-appen
med admin-passordet. Der leser du statusen og bruker de samme kommandoene
over radio. Noen kommandoer fungerer bare over USB, som `set freq` og
fabrikktilbakestillingen `erase`.

**Behold identiteten.** Før du kjører erase, skriver du `get prv.key` over USB og lagrer
den private nøkkelen som vises, på et trygt sted. Etter erase gir `set prv.key <key>`
og en `reboot` repeateren den gamle identiteten tilbake. Noder som kjenner
den, finner den da under samme prefiks.

Den fullstendige kommandolisten finner du i
[MeshCore CLI-referansen](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Oppdater den trådløst {#update}

Når repeateren står høyt oppe, oppdaterer du den fra bakken. Logg inn på den fra
MeshCore-appen med admin-passordet, åpne kommandolinjen og skriv
`start ota`. Stegene for nRF52- og ESP32-kort kommer nedenfor. Alle andre kort svarer `Error`:
oppdater dem via USB.

**nRF52-kort**, som RAK, Heltec T114, Seeed XIAO og SenseCAP Solar:

1. Last ned **ZIP**-filen med den nye firmwaren for kortet ditt fra
   [nettflasheren](https://flasher.meshcore.io).
2. Skriv `start ota`. Repeateren svarer `OK` og dukker opp over Bluetooth
   som `<board>_OTA`, for eksempel `RAK4631_OTA`.
3. Åpne appen nRF Device Firmware Update på telefonen, velg ZIP-filen og
   repeateren, og last opp. Det tar noen minutter.

Installer [OTAFIX-bootloaderen](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
på et nRF52-kort før det skal opp. Med standard-bootloaderen kan du bare reparere
en mislykket oppdatering over USB. Med OTAFIX går kortet tilbake til
oppdateringsmodus, og du prøver igjen over Bluetooth. `get bootloader.ver` viser
hvilken bootloader et kort har: med OTAFIX inneholder svaret `OTAFIX`.

Etter en oppdatering viser `ver` hvilken firmwareversjon som kjører nå.

**ESP32-kort**, som Heltec V3 og V4:

1. Last ned `.bin`-filen **uten merged** for kortet ditt fra nettflasheren:
   filen som ikke har «merged» i navnet.
2. Skriv `start ota`. Repeateren åpner et Wi-Fi-nettverk som heter `MeshCore-OTA`,
   og svarer med adressen til opplastingssiden sin.
3. Innenfor Wi-Fi-rekkevidde kobler du telefonen eller den bærbare PC-en til nettverket, åpner
   adressen og laster opp filen.

## Lovlige grenser {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
De europeiske presetene i MeshCore ligger i delbåndet **869.40-869.65 MHz**. I
EU, Storbritannia, Sveits og Norge er det åpent for kortholdsutstyr uten
lisens, innenfor disse grensene:

- høyst **500 mW e.r.p.** utstrålt effekt;
- høyst **10% duty cycle**: ikke mer enn 360 sekunder sending i
  løpet av en time, per enhet. En enhet kan i stedet bruke listen-before-talk
  med adaptive frequency agility slik det er definert i ETSI EN 300 220-2;
- hele signalet, høyst 250 kHz bredt, må holde seg innenfor delbåndet.

Båndet er delt: Du må ikke forstyrre lisensierte tjenester, og andre kan
forstyrre deg.
Radioen må være CE-merket (i Storbritannia CE eller UKCA).
{{< /callout >}}

Kilder: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
Annex 1, bånd h1.7;
[Kommisjonsbeslutning 2006/771/EF](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
med endringer;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
bånd O.

### Effekt: e.r.p. og antennen din {#erp}

Grensen gjelder den *utstrålte* effekten, målt mot en enkel dipolantenne
(e.r.p.). Antenneforsterkningen legges til, kabeltapet trekkes fra. Produsentene oppgir
antenneforsterkning i dBi, som er 2.15 dB mer enn samme forsterkning i dBd
(i forhold til en dipol). Hold denne summen på eller under 27 dBm (500 mW):

> sendeeffekt (dBm) + antenneforsterkning (dBi) − kabeltap (dB) − 2.15 ≤ 27

- Et kort som sender 22 dBm inn i en 5 dBi-antenne gjennom 1 dB kabeltap:
  22 + 5 − 1 − 2.15 = 23.85 dBm, omtrent 240 mW e.r.p. Innenfor grensen.
- Et kort med en 30 dBm (1 W) forsterker inn i en 3 dBi-antenne:
  30 + 3 − 2.15 = 30.85 dBm, omtrent 1.2 W e.r.p. Over grensen. Senk
  sendeeffekten.

`set tx` stiller utgangseffekten til LoRa-brikken, i dBm. Selve SX1262-brikken
går ikke høyere enn 22 dBm. Firmwaren sjekker ikke tallet du skriver inn. Kort med en ekstra
forsterker, som Heltec V4 eller Station G2, sender med langt mer enn
tallet du stiller inn. Sjekk tabellen fra produsenten før du stiller det inn, og
start lavt.

### Duty cycle {#duty-cycle}

En repeater sender for alle rundt seg. Den bruker derfor opp sendetiden sin raskere
enn en companion. Duty cycle-begrenseren i MeshCore står som standard på 50%, og det er
mer enn dette båndet tillater. Still den til 10% på hver repeater:

```text
set dutycycle 10
```

### Frekvensnøyaktighet {#frequency}

EU/UK (Narrow)-kanalen, 869.618 MHz med 62.5 kHz båndbredde, når opp
til 869.649 MHz: mindre enn 1 kHz under toppen av delbåndet. Signalet
må holde seg innenfor båndet ved enhver temperatur. Det krever en
temperaturkompensert krystall (TCXO). Nesten alle dagens kort har en.
Eldre kort uten, som Heltec V2, driver for langt til å fungere pålitelig
på 62.5 kHz.

### Merknader per land {#countries}

- **EUs medlemsland** må gjøre dette delbåndet tilgjengelig på disse vilkårene
  (beslutning 2006/771/EF, artikkel 3).
- **Storbritannia:** de samme grensene, i Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Sveits og Liechtenstein:** de samme grensene, i OFCOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norge:** de samme grensene, i
  [forskrift om generelle tillatelser](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Disse merknadene er ikke juridisk rådgivning. Reglene endrer seg. Er du i tvil, sjekk med
den nasjonale myndigheten i landet ditt.

## Sjekkliste for utplassering {#checklist}

Før du setter opp repeateren, går du gjennom
[sjekklisten for repeatere](/guides/repeater-checklist/). Den viser hvert punkt du skal
sjekke, med kommandoen som viser det.

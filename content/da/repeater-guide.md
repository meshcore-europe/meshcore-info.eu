---
title: Repeater-guide
lead: En repeater højt oppe sender beskeder videre for alle omkring den, over en hel by eller dal. Find et sted, forsyn den med solenergi, sæt den op, og hold dig inden for loven.
description: 'Planlæg, forsyn, konfigurer og drift en MeshCore-repeater lovligt i Europa: valg af sted, dimensionering af solceller, CLI-indstillinger, effekt på 868 MHz og grænser for duty cycle.'
eyebrow: 868 MHz · op til 500 mW · uden licens
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeatere bærer meshet. Companions, de radioer du skriver beskeder fra, sender ikke beskeder videre. Uden repeatere når du derfor kun folk inden for direkte rækkevidde. En repeater på det rigtige sted udvider meshet for alle i nærheden. Denne guide tager udgangspunkt i MeshCore firmware 1.19.0.

Tal med din [lokale gruppe](/community/), før du går i gang. De ved, hvor dækningen mangler, [hvilket preset der bruges i dit område](/guides/settings/), og hvordan repeatere skal navngives. Se på [dækningskortene](/map/), om der er repeatere nær dig, og sig hej på de offentlige eller lokale [kanaler](/guides/channels/).

## Har du brug for en? {#need}

En repeater sender hver flood-besked, den hører, videre. Alle repeatere inden for rækkevidde deler den samme sendetid. Hvor meshet allerede når ud til dig, giver en ekstra repeater mere trafik, ikke mere dækning. En companion, der står højt, ved et loftsvindue eller på en altan, kan være alt, du behøver.

Flere repeatere samme sted deler ikke arbejdet. Hver repeater, der hører en besked, sender den igen efter en kort tilfældig ventetid. Med 5 repeatere inden for hinandens rækkevidde går én besked ud 6 gange. Hver repeater bruger sin egen [duty cycle](#duty-cycle) på den. En sjette repeater dér lukker ingen ekstra besked igennem. Den tilføjer kun en syvende udsendelse. Repeatere giver kun mere kapacitet, hvor de sender forskellige beskeder videre: hvor de ikke kan høre hinanden, eller i forskellige [regioner](/guides/settings/#traffic). Hvorfor et separat backbone med celler omkring endnu ikke løser det, kan du læse om på [hub and spoke](/guides/hub-and-spoke/).

Sæt en repeater op, hvor dækningen mangler:

- [dækningskortene](/map/) viser ingen repeater nær dig, eller kun nogle, din companion ikke hører;
- din lokale gruppe siger, at området har brug for en.

Et kort viser, hvor repeaterne står, ikke om din companion når dem.
Tjek det, før du beslutter dig:

- **Find noder i nærheden.** Dette værktøj i MeshCore-appen beder
  repeaterne inden for direkte rækkevidde om at svare og viser, hvor godt
  hver af dem hører dig. Din companion skal have firmware 1.10.0 eller nyere.
- **Gå en tur.** Tag din companion med rundt i området, ping
  repeaterne og send testbeskeder. Der, hvor de ikke længere når frem,
  mangler der dækning.
- **Følg en testbesked.** Send en besked på en kanal, og slå den op i
  en [analysator](/map/). Den viser, hvilke repeatere der sendte den videre.

I et travlt område hører din repeater mange andre. Så kan en lavere
[sendeeffekt](#erp) være nok, og den sørger for, at din repeater ikke skaber
trafik langt væk.

## Vælg et sted {#site}

Højde slår effekt. LoRa på 868 MHz når længst med frit udsyn. Bakker, bygninger og tætte træer koster langt mere rækkevidde, end nogle få ekstra milliwatt henter ind igen.

- **Gå højt.** Et tag, en mast, en høj bygning eller en bakke dækker langt mere
  end en vindueskarm. Selv nogle få meter over de omkringliggende tage hjælper.
  Se for eksempel [de steder, DTIS bruger](https://www.dtis.io/locaties) i
  Holland: 30 repeatere i 10 til 208 m højde. I Drenthe står en repeater
  på [tv-tårnet i Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Hold antennen fri.** Monter den over tagkanten, væk fra metal,
  tagrender og andre antenner.
- **Tjek udsigten.** Værktøjer som [HeyWhatsThat](https://www.heywhatsthat.com/)
  viser, hvad man kan se fra et sted. MeshCore-appen
  [beregner, hvad en repeater dér kan nå](#check-site).
- **Hold plads fri.** En radiosti kræver fri plads omkring den direkte linje,
  ikke kun selve linjen. På 868 MHz er pladsen ca. 20 m omkring
  midten af en 5 km lang sti. Over 20 km er den ca. 40 m.
- **Spørg om lov.** Få ejerens samtykke til taget eller masten, og aftal,
  hvordan du kommer til repeateren, når den skal vedligeholdes. Send ejeren
  [En repeater på din bygning](/guides/host-a-repeater/). Den besvarer ejerens
  spørgsmål og indeholder en kort aftale til underskrift.

### Tjek et sted i appen {#check-site}

Version 1.33 eller nyere af MeshCore-appen har disse værktøjer under **Tools** i
menuen. De virker uden tilsluttet radio.

- **Line of Sight** tegner terrænet mellem 2 punkter og den plads over det, som
  signalet har brug for. Tryk længe på 2 punkter på kortet, eller tryk på repeatere.
- **Antenna Coverage** viser på kortet, hvad en antenne i 1 punkt kan nå.
  Tryk længe på et punkt, eller tryk på en repeater. Tilføj flere punkter for at
  sammenligne steder.

På en computer vælger du **Add Point** i værktøjets menu og skriver koordinaterne.

Begge værktøjer starter med antennen på dit sted i 5 m højde, så indstil den højde, du
planlægger, i værktøjets indstillinger. Antenna Coverage starter med en modtageantenne
i 1 m højde. Uden en tilsluttet radio starter Line of Sight på 915 MHz: indstil
frekvensen for din [forudindstilling](/guides/settings/) i værktøjets indstillinger.

Værktøjerne regner ud fra højdedata og tester ikke din radio. Tjek selv træer og
nye bygninger. Tag derefter en companion med ud på stedet, og se, hvilke
repeatere den hører.

En [måling i Bonn](https://github.com/mclab-hbrs/lora-bonn) viser hvorfor.
Sensorer på skraldebiler sendte LoRa-beskeder til 9 modtagere på hustage i
230 dage. Ved samme afstand afveg signalet ofte med en faktor ti fra én
gade til den næste. En beregning med detaljerede højdedata ramte ikke
bedre end en simpel formel. De fleste beskeder nåede frem fra ca. 3 km, den
fjerneste fra 13 km, med LoRaWAN-indstillinger og ikke MeshCores.

![Line of Sight i MeshCore-appen: terrænet mellem 2 punkter og den plads over det, som signalet har brug for](/media/guides/line-of-sight.webp)

![Antenna Coverage i MeshCore-appen: det område, en antenne på en bakke kan nå, vist på et kort](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Board.** Vælg et strømbesparende nRF52-board som
  [Heltec T114](/devices/), RAK WisBlock eller SenseCAP Solar Node. ESP32-boards
  bruger mere strøm (enhedssiden markerer dem som High). Det gør drift på
  solenergi svær.
- **Antenne.** Brug en antenne beregnet til 868 MHz, og monter den lodret.
  [Antenneguiden](/guides/antenna/) gennemgår typer, stik, kabel og
  montering. Antennens forstærkning tæller med i den lovlige effektgrænse. Se
  [Lovlige grænser](#legal).
- **Kabel.** Hold koaksialkablet kort, eller brug kabel med lavt tab. På 868 MHz
  kan nogle få meter tyndt kabel koste halvdelen af din effekt.
- **Kabinet.** En vejrfast boks (IP65 eller bedre) med kabelforskruning, et
  ventilations- eller drænhul mod kondens og en lys farve eller solskærm.
  Batterier tager skade af varme og kan ikke lades under frysepunktet.
- **Lynnedslag.** En antenne på et tag er et mål. Følg de lokale regler for
  jording, eller monter den, hvor et nedslag ikke kan nå bygningens
  elinstallation.

**Se komplette opbygninger.** Det tjekkiske fællesskab viser
[repeater-opbygninger](https://meshcore.cz/en:hardware:stavby) med dele,
priser og en vurdering af brandrisikoen. De er eksempler, og wikien har ikke tjekket
dem. Batterier kan bryde i brand: byg kun en selv, hvis du har styr på
elektronik.

## Strøm og dimensionering af solceller {#power}

En repeater på solenergi skal klare de mørkeste uger om vinteren. Slå først
strømsparing til: efter `powersaving on` sover repeateren mellem pakkerne. Det
virker på nRF52-boards og på ESP32-boards, hvor firmwaren ikke har en bridge.
Dimensionér derefter batteriet og solpanelet:

1. **Mål forbruget.** Kør den konfigurerede repeater gennem en USB-strømmåler i et døgn. Aflæs energiforbruget i watttimer (Wh). Trafikken i dit område påvirker tallet, så mål på stedet, hvis du kan.
2. **Læg en reserve oveni.** Planlæg batterikapacitet til mindst 5 til 7 dage uden brugbar sol.
3. **Find din vintersol.** EU's gratis [PVGIS-værktøj](https://re.jrc.ec.europa.eu/pvg_tools/en/) viser for ethvert sted, hvor meget energi et panel producerer pr. måned. Brug måneden med mindst sol.
4. **Dimensionér panelet.** Panelet skal dække hver dags forbrug i den værste måned, med plads til ladetab.

Et regneeksempel med antagede tal: en repeater, der bruger 1 Wh pr. dag, kræver et batteri på mindst 7 Wh til en uges reserve. Det svarer til omkring 2 Ah brugbar kapacitet ved 3.7 V. Hvis PVGIS siger, at et panel på 1 W på dit sted giver 0.5 Wh pr. dag i december, skal du bruge et panel på mindst 2 W. Med 3 til 5 W har du margin til skyer, sne og ældning.

### Vip panelet {#panel}

Vintersolen står lavt, så et panel, der ligger fladt, fanger lidt. Vend det mod
syd, og vip det 60 til 70°. Sneen glider også hurtigere af.

Så meget giver hver watt panel på en gennemsnitlig dag i december:

| Sted | Fladt | Vippet 60° |
| --- | --- | --- |
| Rom | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Beregnet med PVGIS 5.2 for et sydvendt panel med 14 % tab. Træer,
bygninger og sne giver lavere tal. Sidst tjekket: 3. december 2026.

**Langt mod nord** kan solen ikke holde en repeater i gang vinteren igennem. Ved Tromsø giver den intet i december og januar, uanset vinkel. Vælg et sted med netstrøm, eller regn med, at repeateren står stille, indtil solen vender tilbage.

### Tilpas panelet til boardet {#panel-voltage}

For mange volt kan ødelægge et boards solcelleindgang. Tjek grænsen for dit board, før du køber et panel:

- RAK19007-basiskortet tåler
  [højst 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Til Heltec T114 anbefaler Heltec
  [et panel på omkring 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar kræver et panel på
  [18 til 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Et 12 V-panel kræver en lader, der er beregnet til det, mellem panelet og batteriet.

## Sæt den op {#config}

**Flash den.** Brug [flasheren](/firmware/flasher/), og vælg **Repeater** som rolle for dit board. Se [Kom i gang](/get-started/#flash) for flashtrinene.

**Konfigurer over USB.** Mens repeateren stadig er tilsluttet computeren, åbner du [seriekonsollen](/firmware/console/) på dette site, eller [config.meshcore.io](https://config.meshcore.io). Du kan også bruge en hvilken som helst seriel terminal på 115200 baud. De vigtigste kommandoer:

| Hvad | Kommando |
|---|---|
| Skift admin-adgangskoden | `password <new password>` |
| Adgangskode til gæster, som kan læse dens status | `set guest.password <password>` |
| Adgangskode, som også giver adgang til dens sensorer, fra 1.19 | `set ro.password <password>` |
| Giv den et navn | `set name <name>` |
| Radioforudindstilling: frekvens, båndbredde, SF, CR (træder i kraft efter genstart) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Grænse for duty cycle, i procent | `set dutycycle 10` |
| Radiochippens sendeeffekt, i dBm | `set tx <dBm>` |
| Position, så den vises på kort | `set lat <degrees>` og `set lon <degrees>` |
| Kontaktoplysninger til andre operatører | `set owner.info <text>` |
| Timer mellem flood-adverts, som hele meshet hører | `set flood.advert.interval <hours>` |
| Annoncér den nu | `advert` |
| Genstart | `reboot` |

Standardadgangskoden til admin er `password`, og alle, der logger ind med den, bliver admin. Skift den, før repeateren går i luften.

Gæsteadgangskoden er tom fra starten. Så kan alle logge ind som gæst uden
adgangskode og læse repeaterens status og dens naboer. Hver forespørgsel giver
trafik på meshet. Vælg en gæsteadgangskode, og giv den til dem, der har brug
for den.

Siden 1.19 kan en repeater også have en adgangskode, der kun giver læseadgang. Den, der logger ind
med den, kan også læse repeaterens sensorer, men ikke ændre noget. Den starter
tom, og så kan ingen bruge den. De 3 adgangskoder skal være forskellige fra
hinanden.

**Hold antallet af adverts nede.** En repeater router uden adverts. Dens adverts sætter den kun på andres kontaktlister. En flood-advert breder sig som en første besked: hver repeater, der hører den, sender den videre, som standard op til 8 hop. En repeater sender som standard en hver 47. time. Slå den fra med `set flood.advert.interval 0`, medmindre din [lokale gruppe](/community/) beder om den. Hvis du beholder den, er 168 timer det længste interval. En zero-hop-advert når kun noder inden for direkte rækkevidde og koster én udsendelse. En ny repeater sender en hvert 2. minut, indtil du gemmer en indstilling. Vil du beholde dem, så sæt `advert.interval` til mellem 60 og 240 minutter.

**Vælg et navn.** Giv den et navn på samme måde, som din lokale gruppe navngiver sine repeatere.
Har du ingen gruppe, så skriv land, sted og et kort navn i navnet, for eksempel
`DE-63477-MUF1`. Så kan andre operatører se, hvor repeateren står. Et navn
kan fylde op til 31 bytes, og i et advert, der også har en position, er der plads til 23.

**Brug forudindstillingen for dit område.** [Anbefalede indstillinger](/guides/settings/) viser værdierne til `set radio` for hvert land. Med andre værdier hører din repeater ikke meshen. For EU/UK (Narrow) er kommandoen `set radio 869.618,62.5,8,8`.

**Indstil uret.** Uden et urmodul (RTC) mister en repeater tiden ved hvert strømsvigt og starter igen fra maj 2024. Mens den kører, driver dens ur også: det går mere og mere for hurtigt eller for langsomt. Indstil derfor uret en gang imellem: log ind eksternt fra appen, og brug `clock sync`, eller indstil tiden via USB. Med et RTC-modul behøver du sjældent at gøre det: det holder tiden gennem strømsvigt og driver langt mindre. Firmwaren finder selv et DS3231-, RV3028-, PCF8563- eller RX8130-modul.

**Et board med GPS** indstiller begge dele for dig. Efter `gps on` henter repeateren tiden fra GPS hvert 30. minut, og `gps setloc` kopierer positionen over i `lat` og `lon`. GPS'en bruger strøm, så længe den er tændt. Ved solcelledrift kører du `gps setloc` én gang på stedet og slukker GPS'en med `gps off`. Uret skal derefter have `clock sync` igen. Fra 1.19 vækker `gps period 1h` GPS'en én gang i timen i stedet for at holde den tændt.

**Administrér den på afstand.** Når den er på meshet, logger du ind fra MeshCore-appen med admin-adgangskoden. Der aflæser du dens status og bruger de samme kommandoer over radioen. Nogle kommandoer virker kun via USB, for eksempel `set freq` og fabriksnulstillingen `erase`.

**Behold dens identitet.** Før en sletning skriver du `get prv.key` via USB og gemmer den viste private nøgle et sikkert sted. Efter sletningen giver `set prv.key <key>` og et `reboot` repeateren dens gamle identitet tilbage, så noder, der kender den, finder den under det samme præfiks.

Den fulde kommandoliste står i
[MeshCore CLI-referencen](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Opdater den trådløst {#update}

Når repeateren sidder højt oppe, opdaterer du den fra jorden. Log ind fra
MeshCore-appen med admin-adgangskoden, åbn dens kommandolinje, og skriv
`start ota`. Trinene for nRF52- og ESP32-boards følger nedenfor. Alle andre boards svarer `Error`:
opdater dem via USB.

**nRF52-boards**, for eksempel RAK, Heltec T114, Seeed XIAO og SenseCAP Solar:

1. Hent **ZIP**-filen med den nye firmware til dit board fra [web-flasheren](https://flasher.meshcore.io).
2. Skriv `start ota`. Repeateren svarer `OK` og dukker op via Bluetooth som `<board>_OTA`, for eksempel `RAK4631_OTA`.
3. Åbn appen nRF Device Firmware Update på din telefon, vælg ZIP-filen og repeateren, og upload. Det tager nogle få minutter.

Installér [OTAFIX-bootloaderen](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
på et nRF52-board, før du sætter det op. Med den originale bootloader kan du kun
reparere en mislykket opdatering via USB. Med OTAFIX går boardet tilbage i
opdateringstilstand, og du prøver igen via Bluetooth. `get bootloader.ver` viser,
hvilken bootloader et board har: med OTAFIX indeholder svaret `OTAFIX`.

Efter en opdatering viser `ver` den firmwareversion, der kører nu.

**ESP32-boards**, for eksempel Heltec V3 og V4:

1. Hent den **ikke-sammenflettede** `.bin`-fil til dit board fra web-flasheren:
   filen uden "merged" i navnet.
2. Skriv `start ota`. Repeateren åbner et Wi-Fi-netværk med navnet `MeshCore-OTA`
   og svarer med adressen på sin uploadside.
3. Forbind din telefon eller bærbare til netværket inden for Wi-Fi-rækkevidde,
   åbn adressen, og upload filen.

## Lovlige grænser {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCores europæiske presets ligger i delbåndet **869.40-869.65 MHz**. I EU, Storbritannien, Schweiz og Norge må kortrækkende enheder bruge det uden licens, inden for disse grænser:

- højst **500 mW e.r.p.** udstrålet effekt;
- højst **10% duty cycle**: højst 360 sekunders sendetid i en given time, pr. enhed. Alternativt må en enhed bruge listen-before-talk med adaptive frequency agility som defineret i ETSI EN 300 220-2;
- hele signalet, højst 250 kHz bredt, skal holde sig inden for delbåndet.

Båndet er delt: du må ikke forstyrre licenserede tjenester, og andre kan forstyrre dig.
Radioen skal være CE-mærket (i Storbritannien CE- eller UKCA-mærket).
{{< /callout >}}

Kilder: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), bilag 1, bånd h1.7;
[Kommissionens beslutning 2006/771/EF](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) og dens ændringer;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), bånd O.

### Effekt: e.r.p. og din antenne {#erp}

Grænsen gælder den *udstrålede* effekt, målt i forhold til en simpel dipolantenne (e.r.p.). Antenneforstærkning tæller med, og kabeltab trækkes fra. Producenter angiver antenneforstærkning i dBi, hvor tallet er 2.15 dB højere end den samme forstærkning i dBd (i forhold til en dipol). Hold denne sum på højst 27 dBm (500 mW):

> sendeeffekt (dBm) + antenneforstærkning (dBi) − kabeltab (dB) − 2.15 ≤ 27

- Et board sender med 22 dBm ind i en antenne på 5 dBi gennem 1 dB kabeltab: 22 + 5 − 1 − 2.15 = 23.85 dBm, omkring 240 mW e.r.p. Det er inden for grænsen.
- Et board med en forstærker på 30 dBm (1 W) sender ind i en antenne på 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, omkring 1.2 W e.r.p. Det er over grænsen, så skru ned for sendeeffekten.

Med `set tx` indstiller du LoRa-chippens udgangseffekt, i dBm. Selve SX1262-chippen når højst 22 dBm, og firmwaren tjekker ikke det tal, du indtaster. Boards med en ekstra forstærker, for eksempel Heltec V4 eller Station G2, sender med langt mere end det tal, du indstiller. Tjek producentens tabel, før du indstiller det, og start lavt.

### Duty cycle {#duty-cycle}

En repeater sender for alle omkring den, så den bruger sin sendetid hurtigere end en companion. MeshCores begrænser for duty cycle står som standard på 50%, og det er mere, end dette bånd tillader. Sæt den til 10% på alle repeatere:

```text
set dutycycle 10
```

### Frekvensnøjagtighed {#frequency}

EU/UK (Narrow)-kanalen, 869.618 MHz med 62.5 kHz båndbredde, når op til 869.649 MHz: mindre end 1 kHz under toppen af delbåndet. Signalet skal holde sig inden for båndet ved enhver temperatur. Det kræver en temperaturkompenseret krystal (TCXO). Næsten alle nuværende boards har en. Ældre boards uden TCXO, for eksempel Heltec V2, driver for meget til at virke pålideligt ved 62.5 kHz.

### Noter om de enkelte lande {#countries}

- **EU-medlemslande** skal stille dette delbånd til rådighed på disse vilkår (beslutning 2006/771/EF, artikel 3).
- **Storbritannien:** samme grænser, i Ofcom [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Schweiz og Liechtenstein:** samme grænser, i OFCOM [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norge:** samme grænser, i [forskriften om generelle tilladelser](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Disse noter er ikke juridisk rådgivning. Reglerne ændrer sig. Er du i tvivl, så tjek hos din nationale myndighed på området.

## Tjekliste til opsætning {#checklist}

Før du sætter repeateren op, så gå
[tjeklisten til repeatere](/guides/repeater-checklist/) igennem. Den nævner hvert punkt, du skal
tjekke, sammen med den kommando, der viser det.

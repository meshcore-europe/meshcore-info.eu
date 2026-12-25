---
title: Guide för repeatrar
lead: En högt placerad repeater skickar vidare meddelanden åt alla runt omkring, över en hel stad eller dal. Välj en plats, driv den med solenergi, ställ in den och håll dig inom lagen.
description: 'Planera, driv, konfigurera och använd en MeshCore-repeater lagligt i Europa: val av plats, dimensionering av solpanel, CLI-inställningar, effekt och sändningstid på 868 MHz.'
eyebrow: 868 MHz · upp till 500 mW · licensfritt
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Repeaters bär upp meshen. Companions, radiorna du skickar meddelanden från, för inte meddelanden vidare. Utan repeaters når du därför bara dem som är inom direkt räckvidd. En repeater på rätt plats utvidgar meshen för alla i närheten. Den här guiden utgår från MeshCore firmware 1.19.0.

Prata med din [lokala grupp](/community/) innan du börjar. De vet var
täckning saknas, vilken [preset ditt område använder](/guides/settings/) och hur repeatrar ska namnges. Leta efter repeatrar nära dig på
[täckningskartorna](/map/), och säg hej i de publika
eller lokala [kanalerna](/guides/channels/).

## Behöver du en? {#need}

En repeater skickar vidare varje flood-meddelande den hör, och alla repeatrar inom räckvidd delar samma sändtid. Där meshen redan når dig ger ytterligare en repeater mer trafik, inte mer täckning. En companion som du placerar högt, i ett vindsfönster eller på en balkong, kan räcka.

Fler repeatrar på samma plats delar inte på arbetet. Varje repeater som hör ett
meddelande skickar det igen, efter en kort slumpmässig väntetid. Med 5 repeatrar
inom räckhåll för varandra sänds ett meddelande 6 gånger. Varje repeater förbrukar
sin egen [duty cycle](#duty-cycle) på det. En sjätte repeater där släpper inte
igenom något extra meddelande. Den lägger bara till en sjunde sändning. Repeatrar
ger mer utrymme bara där de för vidare olika meddelanden: där de inte hör varandra,
eller i olika [regioner](/guides/settings/#traffic). Varför ett separat
stamnät med celler runt omkring ännu inte löser det här läser du om på
[hub and spoke](/guides/hub-and-spoke/).

Sätt upp en repeater där täckning saknas:

- [täckningskartorna](/map/) visar ingen repeater nära dig, eller bara sådana som din
  companion inte hör;
- din lokala grupp säger att området behöver en.

En karta visar var repeatrar finns, inte om din companion når dem.
Kontrollera det innan du bestämmer dig:

- **Hitta noder i närheten.** Det här verktyget i MeshCore-appen ber
  repeatrarna inom direkt räckvidd att svara, och visar hur väl var och en hör
  dig. Din companion behöver firmware 1.10.0 eller senare.
- **Gå runt.** Ta med din companion runt i området, pinga
  repeatrarna och skicka testmeddelanden. Där de slutar komma fram
  saknas täckning.
- **Följ ett testmeddelande.** Skicka ett meddelande i en kanal och leta upp det i
  en [analysator](/map/). Den visar vilka repeatrar som skickade det vidare.

I ett område med mycket trafik hör din repeater många andra. Då kan en lägre
[sändeffekt](#erp) räcka. Den gör också att din repeater inte
skapar extra trafik långt bort.

## Välj plats {#site}

Höjd slår effekt. LoRa på 868 MHz når längst med fri sikt.
Kullar, byggnader och tät skog tar mycket mer räckvidd än några extra
milliwatt ger tillbaka.

- **Sätt den högt.** Ett tak, en mast, en hög byggnad eller en kulle täcker mycket
  mer än en fönsterbräda. Redan några meter över de omgivande taken hjälper.
  Se exempel på [platserna som DTIS använder](https://www.dtis.io/locaties) i
  Nederländerna: 30 repeatrar på 10 till 208 m höjd. I Drenthe sitter en repeater
  i [TV-tornet i Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Håll antennen fri.** Montera den ovanför takkanterna, på avstånd från
  metall, takrännor och andra antenner.
- **Kolla sikten.** Verktyg som [HeyWhatsThat](https://www.heywhatsthat.com/)
  visar vad som syns från en plats. MeshCore-appen
  [beräknar vad en repeater där kan nå](#check-site).
- **Lämna fritt utrymme.** En radioväg behöver fritt utrymme runt den raka linjen,
  inte bara själva linjen. På 868 MHz är det utrymmet cirka 20 m runt
  mitten av en väg på 5 km. På 20 km är det cirka 40 m.
- **Be om lov.** Skaffa ägarens tillstånd till taket eller masten, och kom överens om
  hur du når repeatern för underhåll. Skicka dem
  [En repeater på din byggnad](/guides/host-a-repeater/). Den svarar på deras
  frågor och har ett kort avtal att skriva under.

### Kontrollera en plats i appen {#check-site}

I MeshCore-appen från version 1.33 hittar du de här verktygen under **Tools** i
menyn. De fungerar utan att en radio är ansluten.

- **Line of Sight** ritar upp marken mellan 2 punkter och utrymmet som
  signalen behöver ovanför den. Tryck länge på 2 punkter på kartan, eller tryck på repeatrar.
- **Antenna Coverage** visar på kartan vad en antenn på 1 punkt kan nå.
  Tryck länge på en punkt eller tryck på en repeater. Lägg till fler punkter för att jämföra platser.

På en dator väljer du **Add Point** i verktygets meny och skriver in koordinaterna.

Båda verktygen utgår från att antennen på din plats sitter på 5 m höjd, så ställ in den höjd du planerar i verktygets inställningar. Antenna Coverage utgår från en mottagarantenn på 1 m höjd. Utan ansluten radio utgår Line of Sight från 915 MHz: ställ in frekvensen för din [förinställning](/guides/settings/) i verktygets inställningar.

Verktygen räknar utifrån höjddata och testar inte din radio. Kontrollera träd och
nya byggnader själv, ta sedan med en companion till platsen och se vilka
repeatrar den hör.

En [mätning i Bonn](https://github.com/mclab-hbrs/lora-bonn) visar varför.
Sensorer på sopbilar skickade LoRa-meddelanden till 9 mottagare på hustak i
230 dagar. På samma avstånd skilde sig signalen ofta tiofalt från en
gata till nästa. En beräkning med detaljerade höjddata förutsåg det inte
bättre än en enkel formel. De flesta meddelanden kom fram från cirka 3 km, det
längsta från 13 km, med LoRaWAN-inställningar i stället för MeshCores.

![Line of Sight i MeshCore-appen: marken mellan 2 punkter och utrymmet som signalen behöver ovanför den](/media/guides/line-of-sight.webp)

![Antenna Coverage i MeshCore-appen: området som en antenn på en kulle når, på en karta](/media/guides/antenna-coverage.webp)

## Hårdvara {#hardware}

- **Kort.** Välj ett strömsnålt nRF52-kort, till exempel
  [Heltec T114](/devices/), RAK WisBlock eller SenseCAP Solar Node. ESP32-kort
  drar mer ström (enhetssidan markerar dem med High). Det gör det svårt att
  driva dem med solceller.
- **Antenn.** Använd en antenn för 868 MHz och montera den lodrätt.
  [Antennguiden](/guides/antenna/) tar upp typer, kontakter, kabel och
  montering. Antennens förstärkning räknas in i den lagliga effektgränsen. Se
  [Lagliga gränser](#legal).
- **Kabel.** Håll koaxialkabeln kort, eller använd lågförlustkabel. På 868 MHz
  kan några meter tunn kabel äta upp hälften av effekten.
- **Kapsling.** Använd en väderskyddad låda (IP65 eller bättre) med kabelgenomföring,
  ett ventilations- eller dräneringshål mot kondens och en ljus färg eller ett solskydd.
  Batterier tar skada av värme och går inte att ladda under fryspunkten.
- **Åska.** En antenn på ett tak är ett mål för blixten. Följ lokala regler för
  jordning, eller montera den där ett nedslag inte når byggnadens
  elinstallation.

**Se färdiga byggen.** Den tjeckiska communityn listar
[repeaterbyggen](https://meshcore.cz/en:hardware:stavby) med delar,
priser och en bedömning av brandrisken. De är exempel, och wikin har inte kontrollerat
dem. Batterier kan börja brinna: bygg en själv bara om du kan
elektronik.

## Ström och dimensionering av solpanel {#power}

En soldriven repeater måste klara vinterns mörkaste veckor. Slå först på
strömsparläget: efter `powersaving on` sover repeatern mellan paketen. Det
fungerar på nRF52-kort och på ESP32-kort vars firmware saknar brygga. Dimensionera
sedan batteriet och panelen:

1. **Mät förbrukningen.** Kör den konfigurerade repeatern genom en USB-effektmätare
   i ett dygn. Läs av energin i wattimmar (Wh). Trafiken i
   ditt område påverkar värdet, så mät på plats om du kan.
2. **Lägg till reserv.** Planera batterikapacitet för minst 5 till 7 dagar
   utan användbar sol.
3. **Ta reda på vintersolen.** EU:s kostnadsfria
   [PVGIS-verktyg](https://re.jrc.ec.europa.eu/pvg_tools/en/) visar för valfri
   plats hur mycket energi en panel ger per månad. Utgå från månaden med
   minst sol.
4. **Dimensionera panelen.** Panelen måste ersätta varje dags förbrukning under den sämsta
   månaden, med marginal för laddningsförluster.

Ett räkneexempel med antagna värden: en repeater som förbrukar 1 Wh per dygn
behöver ett batteri på minst 7 Wh för en veckas reserv, ungefär 2 Ah
användbar kapacitet vid 3.7 V. Om PVGIS visar att en 1 W-panel på din plats ger
0.5 Wh per dygn i december, behöver du minst en 2 W-panel. Med 3 till 5 W
får du marginal för moln, snö och åldrande.

### Vinkla panelen {#panel}

Vintersolen står lågt, så en panel som ligger plant fångar inte mycket. Rikta den
mot söder och luta den 60 till 70°. Snön glider också av snabbare.

Så här mycket ger varje watt panel en genomsnittlig dag i december:

| Plats | Plant | Lutad 60° |
| --- | --- | --- |
| Rom | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Beräknat med PVGIS 5.2 för en panel riktad mot söder, med 14 % förluster. Träd,
byggnader och snö sänker de här värdena. Senast kontrollerat: 3 december 2026.

**Långt norrut** räcker solen inte för att hålla en repeater igång genom vintern. Nära
Tromsø ger den ingenting i december och januari, oavsett vinkel. Välj en plats
med nätström, eller räkna med att repeatern stannar tills solen är tillbaka.

### Anpassa panelen till kortet {#panel-voltage}

För hög spänning kan förstöra kortets solcellsingång. Kontrollera gränsen för ditt kort innan du köper en panel:

- Basplattan RAK19007 tål
  [högst 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- För Heltec T114 rekommenderar Heltec
  [en panel på cirka 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar behöver en panel på
  [18 till 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

En 12 V-panel behöver en laddare som är gjord för den, mellan panelen och batteriet.

## Ställ in den {#config}

**Flasha.** Använd [flashern](/firmware/flasher/) och välj **Repeater** som roll för ditt kort. Se [Kom igång](/get-started/#flash) för flashstegen.

**Konfigurera över USB.** Med repeatern fortfarande ansluten till datorn öppnar du [seriekonsolen](/firmware/console/) på den här sajten, eller [config.meshcore.io](https://config.meshcore.io). Du kan också använda vilken serieterminal som helst på 115200 baud. De viktigaste kommandona:

| Vad | Kommando |
|---|---|
| Byt administratörslösenord | `password <new password>` |
| Lösenord för gäster, som kan läsa dess status | `set guest.password <password>` |
| Lösenord som även ger åtkomst till dess sensorer, sedan 1.19 | `set ro.password <password>` |
| Ge den ett namn | `set name <name>` |
| Radioförinställning: frekvens, bandbredd, SF, CR (gäller efter omstart) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Gräns för sändningstid (duty cycle), i procent | `set dutycycle 10` |
| Radiochipets sändeffekt, i dBm | `set tx <dBm>` |
| Position, så att den syns på kartor | `set lat <degrees>` och `set lon <degrees>` |
| Kontaktuppgifter för andra operatörer | `set owner.info <text>` |
| Timmar mellan flood-adverts, de som hela meshen hör | `set flood.advert.interval <hours>` |
| Annonsera den nu | `advert` |
| Starta om | `reboot` |

Standardlösenordet för admin är `password`, och den som loggar in med det
blir admin. Byt det innan repeatern börjar sända.

Gästlösenordet är tomt från början. Då kan vem som helst logga in som gäst utan
lösenord och läsa repeaterns status och dess grannar. Varje förfrågan skapar trafik i
meshen. Välj ett gästlösenord och ge det till dem som behöver det.

Sedan 1.19 kan en repeater även ha ett lösenord med enbart läsrätt. Den som loggar in
med det läser även repeaterns sensorer, men ändrar ingenting. Det är tomt från början,
och då kan ingen använda det. De 3 lösenorden måste skilja sig från
varandra.

**Håll nere antalet adverts.** En repeater routar utan adverts. Dess adverts gör bara att den hamnar i andras kontaktlistor. En flood-advert sprids som ett första meddelande: varje repeater som hör den skickar den vidare, upp till 8 hopp som standard. En repeater skickar en var 47:e timme som standard. Stäng av den med `set flood.advert.interval 0`, om inte din [lokala grupp](/community/) ber om den. Behåller du den är 168 timmar det längsta intervallet. En zero-hop-advert når bara noder inom direkt räckvidd och kostar en sändning. En ny repeater skickar en var 2:a minut tills du sparar en inställning. Vill du behålla dem ställer du in `advert.interval` på mellan 60 och 240 minuter.

**Välj ett namn.** Namnge den på samma sätt som din lokala grupp namnger sina repeatrar.
Har du ingen grupp skriver du in land, ort och ett kort namn, till exempel
`DE-63477-MUF1`. Då ser andra operatörer var repeatern finns. Ett namn
rymmer upp till 31 byte, och 23 får plats i en advert som också innehåller en position.

**Använd förinställningen för ditt område.** [Rekommenderade inställningar](/guides/settings/) listar värdena för `set radio` för varje land. Med andra värden hör din repeater inte meshen. För EU/UK (Narrow) är kommandot `set radio 869.618,62.5,8,8`.

**Ställ klockan.** Utan klockmodul (RTC) tappar en repeater tiden vid
varje strömavbrott och börjar om från maj 2024. Medan den är igång driver
dessutom klockan: den går allt mer före eller efter. Ställ därför klockan
då och då. Logga in på distans från appen och använd `clock sync`, eller
ställ tiden via USB. Med en RTC-modul behöver du sällan göra det. Den håller
tiden genom strömavbrott och driver mycket mindre. Firmwaren hittar själv en
modul av typen DS3231, RV3028, PCF8563 eller RX8130.

**Ett kort med GPS** ställer in båda åt dig. Efter `gps on` hämtar repeatern tiden från GPS var 30:e minut, och `gps setloc` kopierar dess position till `lat` och `lon`. GPS:en drar ström så länge den är på. Med solpanel kör du `gps setloc` en gång på platsen och stänger av GPS:en med `gps off`. Sedan behöver klockan `clock sync` igen. Sedan 1.19 väcker `gps period 1h` GPS:en en gång i timmen i stället för att hålla den på.

**Hantera den på distans.** När den finns på meshen loggar du in från MeshCore-appen
med adminlösenordet. Där läser du av dess status och använder samma kommandon
via radio. Vissa kommandon fungerar bara via USB, till exempel `set freq` och
fabriksåterställningen `erase`.

**Behåll identiteten.** Skriv `get prv.key` via USB före en erase, och spara
den privata nyckel som visas på ett säkert ställe. Efter erase ger `set prv.key <key>`
och en `reboot` repeatern tillbaka dess gamla identitet. Noder som känner till
den hittar den då under samma prefix.

Hela kommandolistan finns i
[MeshCore CLI-referensen](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Uppdatera den trådlöst {#update}

När repeatern sitter högt uppe uppdaterar du den från marken. Logga in från
MeshCore-appen med adminlösenordet, öppna kommandoraden och skriv
`start ota`. Stegen för nRF52- och ESP32-kort kommer nedan. Andra kort svarar `Error`:
uppdatera dem via USB.

**nRF52-kort**, till exempel RAK, Heltec T114, Seeed XIAO och SenseCAP Solar:

1. Ladda ner **ZIP**-filen med den nya firmwaren för ditt kort från
   [webbflashern](https://flasher.meshcore.io).
2. Skriv `start ota`. Repeatern svarar `OK` och syns via Bluetooth
   som `<board>_OTA`, till exempel `RAK4631_OTA`.
3. Öppna appen nRF Device Firmware Update i telefonen, välj ZIP-filen och
   repeatern, och ladda upp. Det tar några minuter.

Installera [OTAFIX-bootloadern](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
på ett nRF52-kort innan du sätter upp det. Med den vanliga bootloadern kan du bara
reparera en misslyckad uppdatering via USB. Med OTAFIX går kortet tillbaka till
uppdateringsläget, och du försöker igen via Bluetooth. `get bootloader.ver` visar
vilken bootloader ett kort har: med OTAFIX innehåller svaret `OTAFIX`.

Efter en uppdatering visar `ver` vilken firmwareversion som körs nu.

**ESP32-kort**, till exempel Heltec V3 och V4:

1. Ladda ner den **icke-sammanslagna** `.bin`-filen för ditt kort från webbflashern:
   filen utan "merged" i namnet.
2. Skriv `start ota`. Repeatern öppnar ett Wi-Fi-nätverk som heter `MeshCore-OTA`
   och svarar med adressen till sin uppladdningssida.
3. Inom Wi-Fi-räckvidd ansluter du telefonen eller datorn till det nätverket, öppnar
   adressen och laddar upp filen.

## Lagliga gränser {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCores europeiska presets ligger i delbandet **869.40-869.65 MHz**. I
EU, Storbritannien, Schweiz och Norge får kortdistansenheter använda det utan
licens, inom dessa gränser:

- högst **500 mW e.r.p.** utstrålad effekt;
- högst **10% duty cycle**: högst 360 sekunders sändning per
  timme och enhet. Alternativt får en enhet använda listen-before-talk
  med adaptive frequency agility enligt ETSI EN 300 220-2;
- hela signalen, högst 250 kHz bred, måste hålla sig inom delbandet.

Bandet är delat: du får inte störa licensierade tjänster, och andra får
störa dig.
Radion måste vara CE-märkt (i Storbritannien CE eller UKCA).
{{< /callout >}}

Källor: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
bilaga 1, band h1.7;
[kommissionens beslut 2006/771/EG](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
och dess ändringar;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
band O.

### Effekt: e.r.p. och din antenn {#erp}

Gränsen gäller den *utstrålade* effekten, mätt mot en enkel dipolantenn
(e.r.p.). Antennförstärkning räknas med, kabelförlust dras av. Tillverkare anger
antennförstärkning i dBi, vilket är 2.15 dB mer än samma förstärkning i dBd
(relativt en dipol). Håll den här summan på högst 27 dBm (500 mW):

> sändeffekt (dBm) + antennförstärkning (dBi) − kabelförlust (dB) − 2.15 ≤ 27

- Ett kort som sänder 22 dBm till en 5 dBi-antenn genom 1 dB kabel:
  22 + 5 − 1 − 2.15 = 23.85 dBm, ungefär 240 mW e.r.p. Inom gränsen.
- Ett kort med en förstärkare på 30 dBm (1 W) till en 3 dBi-antenn:
  30 + 3 − 2.15 = 30.85 dBm, ungefär 1.2 W e.r.p. Över gränsen. Sänk
  sändeffekten.

`set tx` ställer in LoRa-chipets uteffekt, i dBm. SX1262-chipet ger själv
högst 22 dBm, och firmwaren kontrollerar inte värdet du anger. Kort med en extra
förstärkare, till exempel Heltec V4 eller Station G2, sänder mycket mer än
värdet du ställer in. Kontrollera tillverkarens tabell innan du ställer in det, och
börja lågt.

### Duty cycle {#duty-cycle}

En repeater sänder åt alla runt omkring, så den förbrukar sin sändningstid snabbare
än en companion. MeshCores begränsare för duty cycle står som standard på 50%, vilket är
mer än bandet tillåter. Ställ in 10% på varje repeater:

```text
set dutycycle 10
```

### Frekvensnoggrannhet {#frequency}

Kanalen EU/UK (Narrow), 869.618 MHz med 62.5 kHz bandbredd, når upp
till 869.649 MHz: mindre än 1 kHz under delbandets övre gräns. Signalen
måste hålla sig inom bandet vid alla temperaturer. Det kräver en
temperaturkompenserad kristall (TCXO). Nästan alla aktuella kort har en.
Äldre kort utan, som Heltec V2, driver för mycket för att fungera pålitligt
på 62.5 kHz.

### Om enskilda länder {#countries}

- **EU:s medlemsstater** måste göra delbandet tillgängligt på dessa villkor
  (beslut 2006/771/EG, artikel 3).
- **Storbritannien:** samma gränser, i Ofcoms
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Schweiz och Liechtenstein:** samma gränser, i OFCOM:s
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norge:** samma gränser, i
  [föreskriften om allmänna tillstånd](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

De här noteringarna är ingen juridisk rådgivning. Regler ändras. Fråga din
nationella tillsynsmyndighet om du är osäker.

## Checklista för uppsättning {#checklist}

Gå igenom [checklistan för repeatrar](/guides/repeater-checklist/) innan du
sätter upp repeatern. Den tar upp varje sak du ska kontrollera, med kommandot
som visar den.

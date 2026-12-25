---
title: Vodnik za repetitorje
lead: Visoko postavljen repetitor posreduje sporočila vsem okoli sebe, po celem mestu ali dolini. Izberi lokacijo, zagotovi sončno napajanje, nastavi repetitor in upoštevaj zakonske omejitve.
description: 'Načrtuj, napajaj, nastavi in zakonito upravljaj repetitor MeshCore v Evropi: izbira lokacije, dimenzioniranje sončnega napajanja, nastavitve CLI ter omejitve moči in delovnega cikla pri 868 MHz.'
eyebrow: 868 MHz · do 500 mW · brez licence
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Mrežo nosijo repetitorji. Companioni, radii, s katerimi pošiljaš sporočila, sporočil ne posredujejo naprej. Brez repetitorjev zato dosežeš le ljudi v neposrednem dosegu. Repetitor na pravem mestu razširi mrežo za vse v svoji okolici. Vodnik velja za vdelano programsko opremo MeshCore 1.19.0.

Preden začneš, se pogovori s svojo [lokalno skupino](/community/). Člani vedo, kje manjka pokritost, [katero prednastavitev uporabljajo na tvojem območju](/guides/settings/) in kako poimenovati repetitorje. Na [zemljevidih pokritosti](/map/) preveri, kateri repetitorji so blizu tebe, in se oglasi na javnih ali lokalnih [kanalih](/guides/channels/).

## Ali ga potrebuješ? {#need}

Repetitor posreduje vsako sporočilo s poplavljanjem, ki ga sliši, in vsi repetitorji v dosegu si delijo isti čas oddajanja. Kjer te mreža že doseže, en repetitor več doda promet, ne pa pokritosti. Companion, ki ga postaviš visoko, ob podstrešno okno ali na balkon, je lahko vse, kar potrebuješ.

Več repetitorjev na enem mestu si ne razdeli dela. Vsak, ki sliši sporočilo, ga po kratkem naključnem čakanju pošlje znova. Če je 5 repetitorjev v dosegu drug drugega, gre eno sporočilo v eter 6-krat. Vsak repetitor za to porabi svoj [delovni cikel](#duty-cycle). Šesti repetitor tam ne prepusti nobenega dodatnega sporočila. Doda le sedmo oddajo. Repetitorji dodajo prostor le tam, kjer prenašajo različna sporočila: kjer se ne slišijo med sabo ali v različnih [regijah](/guides/settings/#traffic). Zakaj ločena hrbtenica s celicami okoli nje tega še ne reši, preberi na strani [zvezda](/guides/hub-and-spoke/).

Repetitor postavi tam, kjer manjka pokritost:

- na [zemljevidih pokritosti](/map/) blizu tebe ni nobenega repetitorja ali pa so tam samo takšni, ki jih tvoja spremljevalna naprava ne sliši;
- tvoja lokalna skupina pravi, da območje repetitor potrebuje.

Zemljevid pokaže, kje so repetitorji, ne pa, ali jih tvoj companion doseže.
To preveri, preden se odločiš:

- **Poišči bližnja vozlišča.** To orodje v aplikaciji MeshCore prosi
  repetitorje v neposrednem dosegu za odgovor. Pokaže, kako dobro te
  sliši vsak od njih. Tvoj companion potrebuje vdelano programsko opremo
  1.10.0 ali novejšo.
- **Sprehodi se naokoli.** S svojim companionom obhodi območje, pinguj
  repetitorje in pošiljaj testna sporočila. Kjer sporočila ne pridejo več
  skozi, manjka pokritost.
- **Sledi testnemu sporočilu.** Pošlji sporočilo v kanal in ga poišči v
  [analizatorju](/map/). Ta pokaže, kateri repetitorji so ga posredovali.

Na prometnem območju tvoj repetitor sliši veliko drugih. Takrat je lahko dovolj nižja
[oddajna moč](#erp), tvoj repetitor pa tako ne ustvarja dodatnega prometa daleč stran.

## Izberi lokacijo {#site}

Višina šteje več kot moč. LoRa pri 868 MHz najbolje potuje po neovirani vidni črti. Hribi, stavbe in gosto drevje vzamejo veliko več dosega, kot ga povrne nekaj dodatnih milivatov.

- **Postavi ga visoko.** Streha, drog, visoka stavba ali hrib pokrijejo veliko več
  kot okenska polica. Pomaga že nekaj metrov nad okoliškimi strehami.
  Za primere poglej [lokacije, ki jih uporablja DTIS](https://www.dtis.io/locaties)
  na Nizozemskem: 30 repetitorjev, od 10 do 208 m visoko. V Drenthu je repetitor
  na [TV-stolpu v Hoogersmildu](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Anteno postavi na prosto.** Namesti jo nad robove streh, stran od
  kovine, žlebov in drugih anten.
- **Preveri vidljivost.** Orodja, kot je [HeyWhatsThat](https://www.heywhatsthat.com/),
  pokažejo, kaj se vidi z neke lokacije. Aplikacija MeshCore
  [izračuna, kaj tam doseže repetitor](#check-site).
- **Pusti prostor okoli poti.** Radijska pot potrebuje prost prostor okoli
  neposredne črte, ne le prosto črto. Pri 868 MHz je ta prostor približno 20 m
  v okolici sredine 5 km dolge poti. Na 20 km dolgi poti je približno 40 m.
- **Prosi za dovoljenje.** Pridobi soglasje lastnika strehe ali droga. Z njim se
  dogovori, kako boš dostopal do repetitorja za vzdrževanje. Lastniku pošlji
  [Repetitor na tvoji stavbi](/guides/host-a-repeater/). Vodnik odgovori na njegova
  vprašanja in vsebuje kratek dogovor za podpis.

### Preveri lokacijo v aplikaciji {#check-site}

Aplikacija MeshCore ima od različice 1.33 naprej ta orodja v meniju pod
**Tools**. Delujejo tudi brez povezanega radia.

- **Line of Sight** nariše teren med 2 točkama in prostor, ki ga signal
  potrebuje nad njim. Dolgo pritisni na 2 točki na zemljevidu ali tapni repetitorje.
- **Antenna Coverage** na zemljevidu pokaže, kaj doseže antena na 1 točki.
  Dolgo pritisni na točko ali tapni repetitor. Dodaj več točk in primerjaj lokacije.

Na računalniku v meniju orodja izberi **Add Point** in vpiši koordinate.

Obe orodji privzeto postavita anteno na tvoji lokaciji na višino 5 m, zato v nastavitvah orodja vnesi višino, ki jo načrtuješ. Antenna Coverage privzeto računa s sprejemno anteno na višini 1 m. Če radio ni priključen, Line of Sight privzeto uporablja 915 MHz: v njegovih nastavitvah nastavi frekvenco svoje [prednastavitve](/guides/settings/).

Orodja računajo na podlagi podatkov o višini in ne preizkušajo tvojega radia. Drevesa in
nove stavbe preveri sam, nato odnesi companion na to mesto in poglej, katere
repetitorje sliši.

[Meritev v Bonnu](https://github.com/mclab-hbrs/lora-bonn) pokaže, zakaj.
Senzorji na smetarskih vozilih so 230 dni pošiljali sporočila LoRa 9 sprejemnikom
na strehah. Na isti razdalji se je signal od ene ulice do druge pogosto razlikoval
za desetkrat. Izračun s podrobnimi višinskimi podatki ga ni napovedal nič bolje kot
preprosta formula. Večina sporočil je prišla z razdalje okoli 3 km, najbolj oddaljeno
s 13 km, z nastavitvami LoRaWAN in ne z nastavitvami MeshCore.

![Line of Sight v aplikaciji MeshCore: teren med 2 točkama in prostor, ki ga signal potrebuje nad njim](/media/guides/line-of-sight.webp)

![Antenna Coverage v aplikaciji MeshCore: na zemljevidu prikazano območje, ki ga doseže antena na hribu](/media/guides/antenna-coverage.webp)

## Strojna oprema {#hardware}

- **Plošča.** Izberi varčno ploščo nRF52, na primer
  [Heltec T114](/devices/), RAK WisBlock ali SenseCAP Solar Node. Plošče ESP32
  porabijo več energije (stran z napravami jih označuje s High). Zato jih
  s sončno energijo težko poganjaš.
- **Antena.** Uporabi anteno za 868 MHz in jo namesti navpično.
  [Vodnik o antenah](/guides/antenna/) opisuje vrste, priključke, kable in
  montažo. Dobitek antene se všteje v zakonsko omejitev moči. Glej
  [Zakonske omejitve](#legal).
- **Kabel.** Uporabi kratek koaksialni kabel ali kabel z nizkimi izgubami.
  Pri 868 MHz lahko v nekaj metrih tankega kabla izgubiš polovico moči.
- **Ohišje.** Uporabi vodotesno škatlo (IP65 ali boljšo) s kabelsko uvodnico.
  Škatla naj ima zračnik ali odtočno luknjo proti kondenzaciji ter svetlo barvo ali senčilo.
  Baterijam vročina škodi, pod lediščem pa jih ne moreš polniti.
- **Strela.** Antena na strehi je tarča. Upoštevaj lokalna pravila za
  ozemljitev. Ali pa jo namesti tja, kjer udar ne bi dosegel
  električne napeljave stavbe.

**Oglej si celotne sestave.** Češka skupnost objavlja
[sestave repetitorjev](https://meshcore.cz/en:hardware:stavby) z deli,
cenami in oceno požarne nevarnosti. To so primeri in wiki jih ni preveril.
Baterije se lahko vžgejo: repetitor sestavi sam le, če se spoznaš na
elektroniko.

## Napajanje in izračun sončne napeljave {#power}

Repetitor na sončno energijo mora zdržati najtemnejše zimske tedne. Najprej vklopi varčevanje z energijo: po ukazu `powersaving on` repetitor med paketi spi. Deluje na ploščah nRF52 in na ploščah ESP32, katerih vdelana programska oprema nima mostu. Nato določi velikost baterije in panela:

1. **Izmeri porabo.** Nastavljeni repetitor za en dan priključi prek merilnika moči USB. Odčitaj porabljeno energijo v vatnih urah (Wh). Promet na tvojem območju to številko spreminja, zato po možnosti meri na lokaciji.
2. **Dodaj rezervo.** Kapaciteto baterije načrtuj za vsaj 5 do 7 dni brez uporabnega sonca.
3. **Ugotovi, koliko sonca imaš pozimi.** Brezplačno orodje EU [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) za vsako lokacijo pokaže, koliko energije panel proizvede na mesec. Upoštevaj mesec z najmanj sonca.
4. **Določi velikost panela.** Panel mora v tem najslabšem mesecu nadomestiti dnevno porabo in pokriti še izgube pri polnjenju.

Računski primer s predpostavljenimi številkami: repetitor, ki porabi 1 Wh na dan, potrebuje za teden dni rezerve baterijo z vsaj 7 Wh. To je približno 2 Ah uporabne kapacitete pri 3.7 V. Če PVGIS pokaže, da panel z močjo 1 W na tvoji lokaciji decembra da 0.5 Wh na dan, potrebuješ panel z vsaj 2 W. S 3 do 5 W imaš rezervo za oblake, sneg in staranje.

### Nagni panel {#panel}

Zimsko sonce je nizko, zato panel, ki leži ravno, ujame malo svetlobe. Obrni ga
proti jugu in ga nagni za 60 do 70°. Tudi sneg prej zdrsne z njega.

To je energija, ki jo vsak vat panela v povprečnem decembrskem dnevu proizvede:

| Kraj | Vodoravno | Nagnjeno za 60° |
| --- | --- | --- |
| Rim | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Izračunano z orodjem PVGIS 5.2 za panel, obrnjen proti jugu, s 14 % izgub. Drevesa,
stavbe in sneg te številke znižajo. Nazadnje preverjeno: 3. decembra 2026.

**Na skrajnem severu** sonce repetitorja čez zimo ne more napajati. Blizu
Tromsøja decembra in januarja ne da ničesar, ne glede na kot. Izberi mesto
z omrežnim napajanjem ali računaj, da repetitor ne bo deloval, dokler se sonce ne vrne.

### Uskladi panel s ploščo {#panel-voltage}

Previsoka napetost lahko uniči sončni vhod plošče. Preden kupiš panel, preveri omejitev svoje plošče:

- Osnovna plošča RAK19007 prenese
  [največ 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Za Heltec T114 Heltec svetuje
  [panel z napetostjo približno 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar potrebuje panel z napetostjo
  [od 18 do 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Panel z 12 V potrebuje polnilnik, narejen zanj, ki je med panelom in baterijo.

## Nastavitev {#config}

**Naloži vdelano programsko opremo.** Uporabi [orodje za nalaganje](/firmware/flasher/) in izberi **Repetitor** kot vlogo svoje plošče. Korake nalaganja najdeš v [Prvi koraki](/get-started/#flash).

**Nastavi prek USB.** Dokler je repetitor še povezan z računalnikom, odpri [serijsko konzolo](/firmware/console/) te strani ali [config.meshcore.io](https://config.meshcore.io). Uporabiš lahko tudi kateri koli serijski terminal pri 115200 baudih. Najpomembnejši ukazi:

| Kaj | Ukaz |
|---|---|
| Spremeni skrbniško geslo | `password <new password>` |
| Geslo za goste, ki lahko berejo njegovo stanje | `set guest.password <password>` |
| Geslo, s katerim bereš tudi njegove senzorje, od različice 1.19 | `set ro.password <password>` |
| Poimenuj ga | `set name <name>` |
| Radijska prednastavitev: frekvenca, pasovna širina, SF, CR (velja po ponovnem zagonu) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Omejitev obratovalnega cikla v odstotkih | `set dutycycle 10` |
| Oddajna moč radijskega čipa v dBm | `set tx <dBm>` |
| Položaj, da se prikaže na zemljevidih | `set lat <degrees>` in `set lon <degrees>` |
| Kontaktni podatki za druge upravljavce | `set owner.info <text>` |
| Število ur med najavami s poplavljanjem, ki jih sliši vsa mreža | `set flood.advert.interval <hours>` |
| Najavi ga zdaj | `advert` |
| Ponovni zagon | `reboot` |

Privzeto skrbniško geslo je `password` in kdor se prijavi z njim, postane skrbnik. Spremeni ga, preden repetitor začne oddajati.

Geslo za goste je na začetku prazno. Tako se lahko kdor koli prijavi kot gost brez
gesla in prebere stanje repetitorja ter njegove sosede. Vsaka zahteva ustvari promet v
mreži. Nastavi geslo za goste in ga daj ljudem, ki ga potrebujejo.

Od različice 1.19 ima lahko repetitor tudi geslo samo za branje. Kdor se prijavi z njim, bere tudi senzorje repetitorja in ne spremeni ničesar. Sprva je prazno in takrat ga nihče ne more uporabiti. Vsa 3 gesla se morajo med seboj razlikovati.

**Omeji najave.** Repetitor usmerja sporočila tudi brez najav. Njegove najave ga le dodajo na sezname stikov drugih ljudi. Najava s poplavljanjem se širi kot prvo sporočilo: vsak repetitor, ki jo sliši, jo pošlje naprej, privzeto do 8 skokov. Repetitor jo privzeto pošlje vsakih 47 ur. Izklopi jo z ukazom `set flood.advert.interval 0`, razen če tvoja [lokalna skupina](/community/) prosi zanjo. Če jo obdržiš, je najdaljši interval 168 ur. Najava brez skokov doseže le vozlišča v neposrednem dosegu in porabi eno oddajo. Nov repetitor jo pošlje vsaki 2 minuti, dokler ne shraniš kakšne nastavitve. Če jih želiš obdržati, nastavi `advert.interval` na vrednost med 60 in 240 minutami.

**Izberi ime.** Poimenuj ga tako, kot tvoja lokalna skupina poimenuje svoje repetitorje.
Če nisi v skupini, vanj vpiši državo, kraj in kratko ime, na primer
`DE-63477-MUF1`. Tako drugi upravljavci vidijo, kje je repetitor. Ime
lahko obsega največ 31 bajtov, v najavo, ki vsebuje tudi položaj, pa jih gre 23.

**Uporabi prednastavitev svojega območja.** [Priporočene nastavitve](/guides/settings/) navaja vrednosti za `set radio` po državah. Z drugimi vrednostmi tvoj repetitor mreže ne sliši. Za EU/UK (Narrow) je ukaz `set radio 869.618,62.5,8,8`.

**Nastavi uro.** Brez modula ure (RTC) repetitor ob vsakem izpadu napajanja izgubi čas
in začne znova pri maju 2024. Med delovanjem njegova ura tudi odstopa: vse bolj prehiteva
ali zaostaja. Zato uro občasno nastavi: v aplikaciji se oddaljeno prijavi in uporabi
`clock sync` ali pa čas nastavi prek USB. Z modulom RTC moraš to storiti le redko: ohrani
čas tudi ob izpadih napajanja in odstopa veliko manj. Vdelana programska oprema sama
zazna modul DS3231, RV3028, PCF8563 ali RX8130.

**Plošča z GPS** nastavi oboje namesto tebe. Po ukazu `gps on` repetitor vsakih 30 minut prevzame čas iz GPS, ukaz `gps setloc` pa položaj iz GPS kopira v
`lat` in `lon`. GPS ves čas, ko je vklopljen, porablja energijo. Pri sončnem napajanju na lokaciji enkrat zaženi
`gps setloc` in GPS izklopi z `gps off`. Uro moraš nato znova nastaviti z `clock sync`. Od različice 1.19 ukaz `gps period 1h` zbudi GPS enkrat
na uro, namesto da bi bil ves čas vklopljen.

**Upravljaj na daljavo.** Ko je repetitor v mreži, se nanj prijavi iz aplikacije MeshCore s skrbniškim geslom. Tam odčitaš njegovo stanje in iste ukaze uporabljaš prek radia. Nekateri ukazi delujejo samo prek USB, na primer `set freq` in ponastavitev na tovarniške nastavitve `erase`.

**Ohrani identiteto.** Pred brisanjem prek USB vpiši `get prv.key` in prikazani zasebni ključ shrani na varno. Po brisanju vpiši `set prv.key <key>` in `reboot`, pa repetitor dobi staro identiteto nazaj. Vozlišča, ki ga poznajo, ga tako najdejo pod isto predpono.

Celoten seznam ukazov je v [referenci MeshCore CLI](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Posodobitev po zraku {#update}

Ko je repetitor visoko, ga posodobiš s tal. Prijavi se iz aplikacije
MeshCore s skrbniškim geslom, odpri njegovo ukazno vrstico in vnesi
`start ota`. Sledijo koraki za plošče nRF52 in ESP32. Vsaka druga plošča odgovori z `Error`:
posodobi jo prek USB.

**Plošče nRF52**, na primer RAK, Heltec T114, Seeed XIAO in SenseCAP Solar:

1. S [spletnega flasherja](https://flasher.meshcore.io) prenesi datoteko **ZIP** z novo vdelano programsko opremo za svojo ploščo.
2. Vpiši `start ota`. Repetitor odgovori `OK` in se prek povezave Bluetooth prikaže kot `<board>_OTA`, na primer `RAK4631_OTA`.
3. Na telefonu odpri aplikacijo nRF Device Firmware Update, izberi ZIP in repetitor ter začni nalaganje. Traja nekaj minut.

Na ploščo nRF52 namesti [zagonski nalagalnik OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX),
preden jo postaviš visoko. S tovarniškim zagonskim nalagalnikom neuspešno
posodobitev popraviš samo prek USB. Z OTAFIX se plošča vrne v način
posodabljanja in poskusiš znova prek povezave Bluetooth. Ukaz `get bootloader.ver`
pokaže, katerega ima plošča: pri OTAFIX je v odgovoru `OTAFIX`.

Po posodobitvi ukaz `ver` pokaže različico vdelane programske opreme, ki zdaj teče.

**Plošče ESP32**, na primer Heltec V3 in V4:

1. S spletnega flasherja prenesi **nezdruženo** datoteko `.bin` za svojo ploščico:
   tisto, ki v imenu nima besede "merged".
2. Vpiši `start ota`. Repetitor odpre omrežje Wi-Fi z imenom `MeshCore-OTA`
   in ti odgovori z naslovom svoje strani za nalaganje.
3. Ko si v dosegu omrežja Wi-Fi, s tem omrežjem poveži telefon ali prenosnik,
   odpri naslov in naloži datoteko.

## Zakonske omejitve {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Evropske prednastavitve MeshCore so v podpasu **869.40-869.65 MHz**. V EU, Združenem kraljestvu, Švici in na Norveškem ga lahko naprave kratkega dosega uporabljajo brez licence, v teh mejah:

- sevana moč največ **500 mW e.r.p.**;
- **delovni cikel največ 10%**: posamezna naprava lahko v eni uri oddaja največ 360 sekund. Namesto tega lahko naprava uporablja poslušanje pred oddajo (listen-before-talk) s prilagodljivo frekvenčno agilnostjo, kot ju določa ETSI EN 300 220-2;
- celoten signal, širok največ 250 kHz, mora ostati znotraj podpasa.

Pas je v skupni rabi: licenciranih storitev ne smeš motiti, drugi pa lahko motijo tebe.
Radio mora imeti oznako CE (v Veliki Britaniji CE ali UKCA).
{{< /callout >}}

Viri: [Priporočilo CEPT ERC 70-03](https://docdb.cept.org/document/845), Priloga 1, pas h1.7; [Sklep Komisije 2006/771/ES](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) in njegove spremembe; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), pas O.

### Moč: e.r.p. in tvoja antena {#erp}

Omejitev velja za *sevano* moč, merjeno glede na preprosto dipolno anteno (e.r.p.). Dobitek antene se prišteje, izguba v kablu se odšteje. Proizvajalci navajajo dobitek antene v dBi, kar je 2.15 dB več od istega dobitka v dBd (glede na dipol). Ta vsota naj ne preseže 27 dBm (500 mW):

> oddajna moč (dBm) + dobitek antene (dBi) − izguba v kablu (dB) − 2.15 ≤ 27

- Plošča oddaja 22 dBm v anteno s 5 dBi prek kabla z izgubo 1 dB: 22 + 5 − 1 − 2.15 = 23.85 dBm, približno 240 mW e.r.p. To je znotraj omejitve.
- Plošča z ojačevalnikom 30 dBm (1 W) oddaja v anteno s 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, približno 1.2 W e.r.p. To presega omejitev, zato znižaj oddajno moč.

`set tx` nastavi izhodno moč čipa LoRa v dBm. Sam čip SX1262 doseže največ 22 dBm, vdelana programska oprema pa vpisane številke ne preverja. Plošče z dodatnim ojačevalnikom, na primer Heltec V4 ali Station G2, oddajajo veliko več od nastavljene številke. Preden jo nastaviš, preveri proizvajalčevo tabelo in začni z nizko vrednostjo.

### Delovni cikel {#duty-cycle}

Repetitor oddaja za vse okoli sebe, zato svoj oddajni čas porabi hitreje kot spremljevalna naprava. Omejevalnik delovnega cikla v MeshCore je privzeto nastavljen na 50%, kar je več, kot ta pas dovoljuje. Na vsakem repetitorju ga nastavi na 10%:

```text
set dutycycle 10
```

### Natančnost frekvence {#frequency}

Kanal EU/UK (Narrow), 869.618 MHz s pasovno širino 62.5 kHz, sega do 869.649 MHz: manj kot 1 kHz pod zgornjo mejo podpasa. Signal mora ostati znotraj pasu pri vsaki temperaturi. Za to je potreben temperaturno kompenziran kristal (TCXO). Ima ga skoraj vsaka današnja plošča. Starejše plošče brez njega, na primer Heltec V2, preveč odstopajo za zanesljivo delovanje pri 62.5 kHz.

### Opombe po državah {#countries}

- **Države članice EU** morajo ta podpas omogočiti pod temi pogoji (Sklep 2006/771/ES, člen 3).
- **Združeno kraljestvo:** enake omejitve, v dokumentu Ofcom [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Švica in Lihtenštajn:** enake omejitve, v dokumentu OFCOM [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norveška:** enake omejitve, v [predpisu o splošnih dovoljenjih](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Te opombe niso pravni nasvet. Pravila se spreminjajo: če nisi prepričan, se posvetuj s svojim nacionalnim regulatorjem.

## Kontrolni seznam za postavitev {#checklist}

Preden repetitor postaviš, preglej
[kontrolni seznam za repetitor](/guides/repeater-checklist/). Za vsako stvar,
ki jo moraš preveriti, navaja ukaz, ki jo pokaže.

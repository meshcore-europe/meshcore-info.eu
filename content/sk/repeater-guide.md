---
title: Sprievodca opakovačom
lead: Opakovač umiestnený vysoko odovzdáva správy všetkým okolo seba, v celom meste alebo údolí. Vyber miesto, napájaj ho zo slnka, nastav ho a dodržuj zákon.
description: 'Naplánuj, napájaj, nastav a legálne prevádzkuj opakovač MeshCore v Európe: výber miesta, dimenzovanie solárneho napájania, nastavenia cez CLI, limity výkonu a pracovného cyklu v pásme 868 MHz.'
eyebrow: 868 MHz · do 500 mW · bez licencie
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Mesh stojí na repeateroch. Companiony, teda rádiá, z ktorých píšeš, správy ďalej nepreposielajú. Bez repeaterov sa preto dostaneš len k ľuďom v priamom dosahu. Repeater na správnom mieste rozšíri mesh pre všetkých okolo seba. Tento návod vychádza z firmvéru MeshCore 1.19.0.

Skôr než začneš, porozprávaj sa so svojou [miestnou skupinou](/community/). Ľudia v nej vedia, kde
chýba pokrytie, [aká predvoľba sa v tvojej oblasti používa](/guides/settings/) a ako opakovače pomenúvať. Na
[mapách pokrytia](/map/) si pozri opakovače vo svojom okolí a pozdrav ostatných na verejných
alebo miestnych [kanáloch](/guides/channels/).

## Potrebuješ ho? {#need}

Repeater posiela ďalej každú flood správu, ktorú počuje. Všetky repeatery v dosahu zdieľajú ten istý vysielací čas. Kde ťa mesh už dosahuje, ďalší repeater pridá prevádzku, nie pokrytie. Môže ti stačiť companion umiestnený vysoko, pri podkrovnom okne alebo na balkóne.

Viac repeaterov na jednom mieste si prácu nerozdelí. Každý, ktorý správu
začuje, ju po krátkom náhodnom čakaní vyšle znova. Keď je 5 repeaterov
navzájom v dosahu, jedna správa odíde 6-krát. Každý repeater na ňu minie
vlastný [duty cycle](#duty-cycle). Šiesty repeater tam neprepustí žiadnu
správu navyše, iba pridá siedme vysielanie. Repeatery zvýšia kapacitu len
tam, kde prenášajú rôzne správy: kde sa navzájom nepočujú alebo v rôznych
[regiónoch](/guides/settings/#traffic). Prečo to zatiaľ nevyrieši ani
samostatná chrbtica s bunkami okolo nej, nájdeš v časti
[hub and spoke](/guides/hub-and-spoke/).

Opakovač postav tam, kde chýba pokrytie:

- na [mapách pokrytia](/map/) nevidíš pri sebe žiadny opakovač alebo len také, ktoré tvoj
  companion nepočuje;
- podľa tvojej miestnej skupiny oblasť opakovač potrebuje.

Mapa ukazuje, kde sú repeatery, nie to, či sa k nim tvoj companion dostane.
Over si to skôr, než sa rozhodneš:

- **Nájdi uzly v okolí.** Tento nástroj v aplikácii MeshCore požiada
  repeatery v priamom dosahu o odpoveď. Ukáže, ako dobre ťa každý z nich počuje.
  Tvoj companion potrebuje firmvér 1.10.0 alebo novší.
- **Prejdi sa po okolí.** Vezmi svoj companion so sebou do oblasti, pinguj
  repeatery a posielaj testovacie správy. Tam, kde prestanú prechádzať,
  chýba pokrytie.
- **Sleduj testovaciu správu.** Pošli správu do kanála a vyhľadaj ju
  v [analyzátore](/map/). Ten ukáže, ktoré repeatery ju poslali ďalej.

V rušnej oblasti tvoj repeater počuje veľa iných. Vtedy môže stačiť nižší
[vysielací výkon](#erp) a tvoj repeater tak nezvyšuje prevádzku
v ďalekých oblastiach.

## Vyber miesto {#site}

Výška je dôležitejšia než výkon. LoRa na 868 MHz sa najlepšie šíri pri priamej
viditeľnosti bez prekážok. Kopce, budovy a husté stromy uberú oveľa viac dosahu, než koľko vrátí
pár miliwattov navyše.

- **Vyber vysoké miesto.** Strecha, stožiar, vysoká budova alebo kopec pokryjú oveľa viac
  než parapet okna. Pomôže aj pár metrov nad okolitými strechami.
  Príklady nájdeš na [miestach, ktoré používa DTIS](https://www.dtis.io/locaties)
  v Holandsku: 30 repeaterov vo výške 10 až 208 m. V Drenthe je repeater
  na [televíznej veži v Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Daj anténe voľný priestor.** Namontuj ju nad okraje striech, mimo
  kovu, odkvapov a iných antén.
- **Over si výhľad.** Nástroje ako [HeyWhatsThat](https://www.heywhatsthat.com/)
  ukážu, čo vidno z daného miesta. Aplikácia MeshCore
  [vypočíta, kam odtiaľ repeater dosiahne](#check-site).
- **Nechaj voľný koridor.** Rádiová cesta potrebuje voľný priestor okolo priamej
  čiary, nielen samotnú čiaru. Na 868 MHz je to približne 20 m v okolí stredu 5 km cesty. Na 20 km je to približne 40 m.
- **Požiadaj o povolenie.** Získaj súhlas majiteľa strechy alebo stožiara. Dohodni sa,
  ako sa k repeateru dostaneš kvôli údržbe. Pošli mu
  [Repeater na tvojej budove](/guides/host-a-repeater/). Návod odpovie na jeho
  otázky a obsahuje krátku dohodu na podpis.

### Over si miesto v aplikácii {#check-site}

Aplikácia MeshCore od verzie 1.33 má tieto nástroje v ponuke pod položkou **Tools**.
Fungujú aj bez pripojeného rádia.

- **Line of Sight** nakreslí terén medzi 2 bodmi a priestor, ktorý signál nad ním potrebuje. Dlho podrž 2 body na mape alebo ťukni na repeatery.
- **Antenna Coverage** ukáže na mape, kam dosiahne anténa v 1 bode. Dlho podrž bod alebo ťukni na repeater. Pridaj ďalšie body a porovnaj miesta.

Na počítači vyber v ponuke nástroja **Add Point** a zadaj súradnice.

Oba nástroje predvolene počítajú s anténou na tvojom mieste vo výške 5 m, preto
v nastaveniach nástroja nastav výšku, ktorú plánuješ. Antenna Coverage predvolene
počíta s prijímacou anténou vo výške 1 m. Ak nemáš pripojené rádio, Line of Sight
predvolene používa 915 MHz: v jeho nastaveniach nastav frekvenciu svojej
[predvoľby](/guides/settings/).

Nástroje počítajú z výškových údajov a tvoje rádio netestujú. Stromy a
nové budovy si over sám, potom zober companion na to miesto a pozri sa, ktoré
repeatery počuje.

[Meranie v Bonne](https://github.com/mclab-hbrs/lora-bonn) ukazuje prečo.
Senzory na smetiarskych autách posielali 230 dní správy LoRa do 9 prijímačov
na strechách. Pri rovnakej vzdialenosti sa signál z jednej ulice na druhú
často líšil desaťnásobne. Výpočet s podrobnými výškovými údajmi ho nepredpovedal
lepšie než jednoduchý vzorec. Väčšina správ prišla zo vzdialenosti približne 3 km,
najvzdialenejšia z 13 km, a to s nastaveniami LoRaWAN, nie s tými z MeshCore.

![Line of Sight v aplikácii MeshCore: terén medzi 2 bodmi a priestor, ktorý signál nad ním potrebuje](/media/guides/line-of-sight.webp)

![Antenna Coverage v aplikácii MeshCore: oblasť na mape, kam dosiahne anténa na kopci](/media/guides/antenna-coverage.webp)

## Hardvér {#hardware}

- **Doska.** Vyber si úspornú dosku nRF52, napríklad
  [Heltec T114](/devices/), RAK WisBlock alebo SenseCAP Solar Node. Dosky ESP32
  majú vyššiu spotrebu (stránka zariadení ich označuje ako High), preto ich
  zo solárneho panelu napájaš ťažko.
- **Anténa.** Použi anténu určenú pre 868 MHz a namontuj ju zvisle.
  [Návod na antény](/guides/antenna/) opisuje typy, konektory, kábel a
  montáž. Zisk antény sa započítava do zákonného limitu výkonu, pozri
  [Zákonné limity](#legal).
- **Kábel.** Použi krátky koaxiálny kábel alebo kábel s nízkym útlmom. Pri 868 MHz
  môže pár metrov tenkého kábla pohltiť polovicu tvojho výkonu.
- **Krabica.** Vodotesná krabica (IP65 alebo lepšia) s káblovou priechodkou, s vetracím
  alebo odtokovým otvorom proti kondenzácii a so svetlou farbou alebo tienením pred slnkom.
  Batériám škodí teplo a pod bodom mrazu sa nedajú nabíjať.
- **Blesk.** Anténa na streche je terč. Pri uzemňovaní dodrž miestne predpisy alebo ju
  namontuj tam, kde by úder blesku nezasiahol elektroinštaláciu budovy.

**Pozri si hotové zostavy.** Česká komunita zverejňuje
[zostavy repeaterov](https://meshcore.cz/en:hardware:stavby) so súčiastkami,
cenami a hodnotením rizika požiaru. Sú to príklady a wiki ich nepreverila.
Batérie môžu začať horieť: vlastný si zostav, len ak sa vyznáš
v elektronike.

## Napájanie a dimenzovanie solárneho systému {#power}

Solárny repeater musí prežiť najtmavšie týždne zimy. Najprv zapni úsporu energie: po príkaze
`powersaving on` repeater medzi paketmi spí. Funguje to na doskách nRF52 a na doskách ESP32,
ktorých firmvér nemá bridge. Potom nadimenzuj batériu a panel:

1. **Zmeraj spotrebu.** Nechaj nastavený opakovač bežať deň cez USB merač
   výkonu. Odčítaj spotrebovanú energiu vo watthodinách (Wh). Prevádzka v
   tvojej oblasti toto číslo mení, preto meraj podľa možnosti na mieste.
2. **Pridaj rezervu.** Kapacitu batérie plánuj aspoň na 5 až 7 dní
   bez využiteľného slnka.
3. **Zisti, koľko slnka máš v zime.** Bezplatný
   [nástroj PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) od EÚ ukáže pre každé
   miesto, koľko energie panel vyrobí za mesiac. Počítaj s mesiacom, keď je
   slnka najmenej.
4. **Zvoľ veľkosť panelu.** Panel musí v tomto najhoršom mesiaci nahradiť dennú spotrebu
   a mať rezervu na straty pri nabíjaní.

Vzorový výpočet s predpokladanými číslami: opakovač so spotrebou 1 Wh za deň
potrebuje na týždeň rezervy batériu s kapacitou aspoň 7 Wh, približne 2 Ah
využiteľnej kapacity pri 3.7 V. Ak podľa PVGIS panel s výkonom 1 W na tvojom mieste vyrobí
v decembri 0.5 Wh za deň, potrebuješ panel aspoň 2 W. Panel s 3 až 5 W
ti nechá rezervu na oblaky, sneh a starnutie.

### Nakloň panel {#panel}

Zimné slnko je nízko, takže panel položený naplocho zachytí málo svetla. Otoč ho
na juh a nakloň o 60 až 70°. Sneh sa z neho tiež skôr zošmykne.

Takto veľa ti dá každý watt panelu za priemerný deň v decembri:

| Miesto | Naplocho | Naklonený o 60° |
| --- | --- | --- |
| Rím | 1,34 Wh | 3,13 Wh |
| Mníchov | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Štokholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Vypočítané pomocou PVGIS 5.2 pre panel orientovaný na juh so stratami 14 %. Stromy,
budovy a sneh tieto čísla znižujú. Naposledy overené: 3. decembra 2026.

**Na ďalekom severe** slnko repeater cez zimu neutiahne. Pri Tromsø v decembri a januári nedá nič, nech je uhol akýkoľvek. Vyber miesto s napájaním zo siete alebo počítaj s tým, že sa repeater zastaví, kým sa slnko nevráti.

### Vyber panel podľa dosky {#panel-voltage}

Príliš vysoké napätie môže poškodiť solárny vstup dosky. Skôr než kúpiš panel, over si limit svojej dosky:

- Základná doska RAK19007 znesie
  [najviac 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- K Heltec T114 odporúča Heltec
  [panel s napätím približne 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar potrebuje panel s napätím
  [18 až 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Na 12 V panel potrebuješ vlastnú nabíjačku, zapojenú medzi panel a batériu.

## Nastavenie {#config}

**Flashni ho.** Použi [flasher](/firmware/flasher/) a ako rolu svojej dosky vyber **Repeater**. Kroky flashovania nájdeš v [Začíname](/get-started/#flash).

**Nastav cez USB.** Kým je repeater ešte pripojený k počítaču, otvor [sériovú konzolu](/firmware/console/) tejto stránky alebo [config.meshcore.io](https://config.meshcore.io). Môžeš použiť aj ľubovoľný sériový terminál s rýchlosťou 115200 baudov. Najdôležitejšie príkazy:

| Čo | Príkaz |
|---|---|
| Zmeň heslo správcu | `password <new password>` |
| Heslo pre hostí, ktorí môžu čítať jeho stav | `set guest.password <password>` |
| Heslo, s ktorým sa dajú čítať aj jeho senzory, od verzie 1.19 | `set ro.password <password>` |
| Pomenuj ho | `set name <name>` |
| Rádiová predvoľba: frekvencia, šírka pásma, SF, CR (platí po reštarte) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limit pracovného cyklu v percentách | `set dutycycle 10` |
| Vysielací výkon rádiového čipu v dBm | `set tx <dBm>` |
| Poloha, aby sa zobrazil na mapách | `set lat <degrees>` a `set lon <degrees>` |
| Kontaktné údaje pre ostatných prevádzkovateľov | `set owner.info <text>` |
| Počet hodín medzi flood advertmi, ktoré počuje celý mesh | `set flood.advert.interval <hours>` |
| Ohlás ho hneď | `advert` |
| Reštart | `reboot` |

Predvolené heslo správcu je `password` a každý, kto sa ním prihlási,
sa stane správcom. Zmeň ho skôr, než opakovač začne vysielať.

Heslo pre hostí je na začiatku prázdne. Ktokoľvek sa potom môže prihlásiť ako hosť
bez hesla a čítať stav repeatera aj jeho susedov. Každá požiadavka znamená
prevádzku v mesh sieti. Nastav heslo pre hostí a daj ho ľuďom, ktorí ho
potrebujú.

Od verzie 1.19 môže mať repeater aj heslo len na čítanie. Kto sa s ním prihlási, číta aj senzory repeatera a nič nezmení. Na začiatku je prázdne a vtedy ho nikto nemôže použiť. Všetky 3 heslá sa musia navzájom líšiť.

**Posielaj málo advertov.** Repeater smeruje správy aj bez advertov. Jeho adverty ho len
pridajú do zoznamov kontaktov iných ľudí. Flood advert sa šíri ako prvá
správa: každý repeater, ktorý ho zachytí, ho vyšle znova, predvolene až do 8 hopov.
Repeater predvolene posiela jeden každých 47 hodín. Vypni ho príkazom
`set flood.advert.interval 0`, ak si ho tvoja [miestna skupina](/community/) nevyžaduje.
Ak ho necháš zapnutý, najdlhší interval je 168 hodín. Zero-hop advert
dosiahne len uzly v priamom dosahu a stojí jedno vysielanie. Nový repeater
ho posiela každé 2 minúty, kým neuložíš nejaké nastavenie. Ak ich chceš ponechať,
nastav `advert.interval` na 60 až 240 minút.

**Vyber názov.** Pomenuj ho tak, ako tvoja miestna skupina pomenúva svoje repeatery.
Ak skupinu nemáš, daj do názvu krajinu, miesto a krátke označenie, napríklad
`DE-63477-MUF1`. Ostatní prevádzkovatelia potom vidia, kde repeater stojí. Názov
môže mať najviac 31 bajtov a do advertu, ktorý nesie aj polohu, sa zmestí 23.

**Použi predvoľbu svojho okolia.** [Odporúčané nastavenia](/guides/settings/) uvádza hodnoty pre `set radio` podľa krajín. S inými hodnotami tvoj repeater sieť nepočuje. Pre EU/UK (Narrow) je príkaz `set radio 869.618,62.5,8,8`.

**Nastav hodiny.** Bez hodinového modulu (RTC) repeater pri každom výpadku prúdu stratí čas
a začne znova od mája 2024. Kým beží, jeho hodiny sa navyše rozchádzajú: čoraz viac sa
predbiehajú alebo meškajú. Preto hodiny občas nastav: prihlás sa naň na diaľku z aplikácie
a použi `clock sync`, alebo nastav čas cez USB. S modulom RTC to potrebuješ zriedka: drží čas
aj počas výpadkov prúdu a rozchádza sa oveľa menej. Firmvér sám nájde modul DS3231,
RV3028, PCF8563 alebo RX8130.

**Doska s GPS** nastaví oboje za teba. Po príkaze `gps on` repeater preberá čas z GPS každých 30 minút. Príkaz `gps setloc` skopíruje jeho polohu do `lat` a `lon`. GPS odoberá energiu po celý čas, kým je zapnutá. Pri solárnom napájaní spusti `gps setloc` raz priamo na mieste a vypni GPS príkazom `gps off`. Hodiny potom treba znova nastaviť príkazom `clock sync`. Od verzie 1.19 príkaz `gps period 1h` zobudí GPS raz za hodinu a nenechá ju zapnutú stále.

**Spravuj ho na diaľku.** Keď je opakovač v sieti, prihlás sa k nemu z aplikácie MeshCore
heslom správcu. V aplikácii si prečítaš jeho stav a tie isté príkazy zadáš
cez rádio. Niektoré príkazy fungujú len cez USB, napríklad `set freq` a obnovenie
továrenských nastavení `erase`.

**Zachovaj jeho identitu.** Pred vymazaním zadaj cez USB `get prv.key` a súkromný kľúč,
ktorý sa zobrazí, si bezpečne ulož. Po vymazaní vrátiš opakovaču pôvodnú identitu príkazmi
`set prv.key <key>` a `reboot`. Uzly, ktoré ho poznajú,
ho tak nájdu pod tým istým prefixom.

Úplný zoznam príkazov nájdeš v
[referenčnej príručke MeshCore CLI](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Aktualizácia cez rádio {#update}

Keď je repeater vysoko, aktualizuješ ho zo zeme. Prihlás sa z aplikácie
MeshCore heslom správcu, otvor jeho príkazový riadok a zadaj
`start ota`. Nasledujú kroky pre dosky nRF52 a ESP32. Každá iná doska odpovie `Error`:
aktualizuj ju cez USB.

**Dosky nRF52**, napríklad RAK, Heltec T114, Seeed XIAO a SenseCAP Solar:

1. Z [webového flashera](https://flasher.meshcore.io) si stiahni **ZIP** s novým firmvérom
   pre svoju dosku.
2. Zadaj `start ota`. Opakovač odpovie `OK` a cez Bluetooth sa zobrazí
   ako `<board>_OTA`, napríklad `RAK4631_OTA`.
3. V telefóne otvor aplikáciu nRF Device Firmware Update, vyber ZIP a
   opakovač a spusti nahrávanie. Trvá to pár minút.

Na dosku nRF52 nainštaluj [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
skôr, než ju vynesieš hore. S pôvodným bootloaderom opravíš neúspešnú
aktualizáciu len cez USB. S OTAFIX sa doska vráti do
režimu aktualizácie a aktualizáciu skúsiš znova cez Bluetooth. Príkaz `get bootloader.ver` ukáže,
ktorý bootloader doska má: pri OTAFIX odpoveď obsahuje `OTAFIX`.

Po aktualizácii ti `ver` ukáže verziu firmvéru, ktorá práve beží.

**Dosky ESP32**, napríklad Heltec V3 a V4:

1. Z webového flashera si stiahni súbor `.bin` pre svoju dosku vo verzii **non-merged**:
   je to súbor, ktorý nemá v názve „merged“.
2. Zadaj `start ota`. Repeater otvorí Wi-Fi sieť s názvom `MeshCore-OTA`
   a odpovie adresou svojej stránky na nahrávanie.
3. V dosahu Wi-Fi pripoj telefón alebo notebook k tejto sieti, otvor
   adresu a nahraj súbor.

## Zákonné limity {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Európske predvoľby MeshCore sú v podpásme **869.40-869.65 MHz**. V
EÚ, Spojenom kráľovstve, Švajčiarsku a Nórsku ho môžu zariadenia krátkeho dosahu používať bez
licencie v rámci týchto limitov:

- najviac **500 mW e.r.p.** vyžiareného výkonu;
- najviac **10% pracovný cyklus**: nanajvýš 360 sekúnd vysielania
  za hodinu na jedno zariadenie. Zariadenie môže namiesto toho použiť listen-before-talk
  s adaptive frequency agility podľa ETSI EN 300 220-2;
- celý signál so šírkou najviac 250 kHz musí zostať vnútri podpásma.

Pásmo je zdieľané: nesmieš rušiť licencované služby a iní môžu rušiť teba.
Rádio musí mať označenie CE (vo Veľkej Británii CE alebo UKCA).
{{< /callout >}}

Zdroje: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
príloha 1, pásmo h1.7;
[rozhodnutie Komisie 2006/771/ES](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
a jeho zmeny;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
pásmo O.

### Výkon: e.r.p. a tvoja anténa {#erp}

Limit platí pre *vyžiarený* výkon, meraný voči jednoduchej dipólovej
anténe (e.r.p.). Zisk antény sa pripočítava, útlm kábla sa odpočítava. Výrobcovia
uvádzajú zisk antény v dBi, čo je o 2.15 dB viac než ten istý zisk v dBd
(vzhľadom na dipól). Tento súčet udrž na 27 dBm (500 mW) alebo nižšie:

> vysielací výkon (dBm) + zisk antény (dBi) − útlm kábla (dB) − 2.15 ≤ 27

- Doska vysiela 22 dBm do antény s 5 dBi cez kábel s útlmom 1 dB:
  22 + 5 − 1 − 2.15 = 23.85 dBm, približne 240 mW e.r.p. V rámci limitu.
- Doska so zosilňovačom 30 dBm (1 W) vysiela do antény s 3 dBi:
  30 + 3 − 2.15 = 30.85 dBm, približne 1.2 W e.r.p. Nad limitom: zníž
  vysielací výkon.

Príkazom `set tx` nastavíš výstup čipu LoRa v dBm. Samotný čip SX1262
dosahuje najviac 22 dBm. Firmvér zadané číslo nekontroluje. Dosky s prídavným
zosilňovačom, napríklad Heltec V4 alebo Station G2, vysielajú oveľa viac,
než koľko nastavíš. Pred nastavením si pozri tabuľku výrobcu a
začni s nízkou hodnotou.

### Pracovný cyklus {#duty-cycle}

Opakovač vysiela pre všetkých okolo seba, preto minie svoj vysielací čas rýchlejšie
než companion. Obmedzovač pracovného cyklu v MeshCore má predvolených 50%, čo je
viac, než toto pásmo dovoľuje. Na každom opakovači nastav 10%:

```text
set dutycycle 10
```

### Presnosť frekvencie {#frequency}

Kanál EU/UK (Narrow), 869.618 MHz so šírkou pásma 62.5 kHz, siaha až
po 869.649 MHz: necelý 1 kHz pod hornou hranicou podpásma. Signál
musí zostať v pásme pri každej teplote. Na to je potrebný
teplotne kompenzovaný kryštál (TCXO). Má ho takmer každá súčasná doska.
Staršie dosky bez neho, napríklad Heltec V2, sa rozladia príliš na to, aby spoľahlivo fungovali
pri 62.5 kHz.

### Poznámky ku krajinám {#countries}

- **Členské štáty EÚ** musia toto podpásmo sprístupniť za týchto podmienok
  (rozhodnutie 2006/771/ES, článok 3).
- **Spojené kráľovstvo:** rovnaké limity v dokumente Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Švajčiarsko a Lichtenštajnsko:** rovnaké limity v dokumente OFCOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Nórsko:** rovnaké limity v
  [nariadení o všeobecných povoleniach](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Tieto poznámky nie sú právne poradenstvo. Pravidlá sa menia. V prípade pochybností sa obráť na
svojho národného regulátora.

## Kontrolný zoznam pred nasadením {#checklist}

Skôr než repeater namontuješ, prejdi si
[kontrolný zoznam pre repeater](/guides/repeater-checklist/). Uvádza každú vec, ktorú
treba skontrolovať, aj s príkazom, ktorý ju zobrazí.

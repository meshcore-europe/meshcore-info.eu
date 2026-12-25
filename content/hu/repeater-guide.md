---
title: Átjátszó-útmutató
lead: A magasra telepített átjátszó mindenkinek továbbítja az üzeneteket a környéken, akár egy egész városban vagy völgyben. Válassz helyet, tápláld napelemmel, állítsd be, és maradj a törvényes kereteken belül.
description: 'MeshCore átjátszó tervezése, táplálása, beállítása és szabályos üzemeltetése Európában: helyválasztás, napelem méretezése, CLI-beállítások, 868 MHz-es teljesítmény- és kitöltési tényező-korlátok.'
eyebrow: 868 MHz · legfeljebb 500 mW · engedély nélkül
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

A mesh-t az átjátszók tartják össze. A companionök, vagyis a rádiók, amelyekről üzenetet küldesz, nem adják tovább az üzeneteket. Ezért átjátszók nélkül csak azokat éred el, akik közvetlen hatótávon belül vannak. Egy jó helyre telepített átjátszó a környéken mindenki számára kibővíti a mesh-t. Ez az útmutató a MeshCore firmware 1.19.0-s verzióján alapul.

Mielőtt belekezdesz, beszélj a [helyi csoportoddal](/community/). Ők tudják, hol
hiányzik a lefedettség, [melyik presetet használja a környéked](/guides/settings/), és hogyan nevezik el az átjátszókat. Nézd meg a
[lefedettségi térképeken](/map/), milyen átjátszók vannak a közeledben, és köszönj a nyilvános
vagy helyi [csatornákon](/guides/channels/).

## Kell egyáltalán? {#need}

Az átjátszó minden hallott flood üzenetet továbbad. A hatótávon belüli összes átjátszó ugyanazon az adásidőn osztozik. Ahol a mesh már elér, egy újabb átjátszó a forgalmat növeli, a lefedettséget nem. Egy magasra, padlásablakba vagy erkélyre tett companion is elég lehet.

Ha több átjátszó van egy helyen, nem osztják meg egymás között a munkát. Mindegyik, amelyik meghall egy üzenetet, rövid véletlen várakozás után újra elküldi. Ha 5 átjátszó hallja egymást, egy üzenet 6-szor megy ki. Mindegyik átjátszó a saját [kitöltési tényezőjéből](#duty-cycle) használ el rá. Egy hatodik átjátszó ott egyetlen további üzenetet sem juttat át, csak egy hetedik adást tesz hozzá. Az átjátszók csak ott bővítik a kapacitást, ahol különböző üzeneteket továbbítanak: ahol nem hallják egymást, vagy különböző [régiókban](/guides/settings/#traffic). Hogy egy külön gerinchálózat a körülötte lévő cellákkal miért nem oldja meg ezt még, azt a [hub and spoke](/guides/hub-and-spoke/) oldalon olvashatod.

Ott állíts fel átjátszót, ahol hiányzik a lefedettség:

- a [lefedettségi térképeken](/map/) nincs átjátszó a közeledben, vagy csak olyan, amelyet a
  companionöd nem hall;
- a helyi csoportod szerint a környéknek szüksége van egyre.

A térkép azt mutatja, hol vannak átjátszók, de azt nem, hogy a companionöd eléri-e őket.
Ezt ellenőrizd, mielőtt döntesz:

- **Közeli csomópontok felderítése.** Ezzel az eszközzel a MeshCore appban
  válaszra kéred a közvetlen hatótávodban lévő átjátszókat. Az app megmutatja,
  mennyire jól hall téged mindegyik. Ehhez a companionödön 1.10.0-s vagy újabb firmware kell.
- **Járd be a környéket.** Vidd végig a companionödet a környéken, pingeld az
  átjátszókat, és küldj tesztüzeneteket. Ahol már nem jutnak át, ott
  hiányzik a lefedettség.
- **Kövess egy tesztüzenetet.** Küldj üzenetet egy csatornán, és keresd meg
  egy [elemzőn](/map/). Az elemző megmutatja, mely átjátszók adták tovább.

Forgalmas környéken az átjátszód sok másikat hall. Ilyenkor kisebb
[adóteljesítmény](#erp) is elég lehet. Így az átjátszód nem növeli a
forgalmat távoli helyeken.

## Válassz helyet {#site}

A magasság többet ér a teljesítménynél. A LoRa 868 MHz-en szabad rálátás mellett
jut a legmesszebbre. A dombok, épületek és sűrű fák sokkal több hatótávot vesznek el,
mint amennyit néhány extra milliwatt visszahoz.

- **Menj magasra.** Egy háztető, egy árboc, egy magas épület vagy egy domb sokkal
  nagyobb területet fed le, mint egy ablakpárkány. Már néhány méterrel a környező tetők fölött is jobb.
  Példának nézd meg a [DTIS által használt helyeket](https://www.dtis.io/locaties)
  Hollandiában: 30 átjátszó, 10 és 208 m közötti magasságban. Drenthében egy átjátszó
  a [hoogersmildei TV-tornyon](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) működik.
- **Tartsd szabadon az antennát.** A tetőperem fölé szereld, távol a fémtől,
  az ereszcsatornáktól és más antennáktól.
- **Nézd meg, mi látszik a helyről.** A [HeyWhatsThat](https://www.heywhatsthat.com/)
  és hasonló eszközök megmutatják, mit lehet látni egy adott pontról. A MeshCore app
  [kiszámolja, mit ér el egy ott álló átjátszó](#check-site).
- **Hagyj szabad teret.** A rádiós útvonalnak a közvetlen vonal körül is szabad tér kell,
  nem csak magának a vonalnak. 868 MHz-en ez a tér egy 5 km-es útvonal közepén
  kb. 20 m. Egy 20 km-es útvonalon kb. 40 m.
- **Kérj engedélyt.** Szerezd meg a tulajdonos hozzájárulását a tetőhöz vagy az árbochoz.
  Egyezzetek meg abban, hogyan férsz hozzá az átjátszóhoz karbantartáskor. Küldd el neki
  az [Átjátszó az épületeden](/guides/host-a-repeater/) útmutatót. Ez megválaszolja
  a kérdéseit, és egy rövid, aláírható megállapodás is van benne.

### Helyszín ellenőrzése az alkalmazásban {#check-site}

A MeshCore alkalmazás 1.33-as vagy újabb verziójában ezek az eszközök a menü **Tools**
pontjában vannak. Akkor is működnek, ha nincs rádió csatlakoztatva.

- A **Line of Sight** megrajzolja a terepet 2 pont között, és fölötte azt a teret, amelyre a
  jelnek szüksége van. Tarts lenyomva 2 pontot a térképen, vagy koppints átjátszókra.
- Az **Antenna Coverage** megmutatja a térképen, mit ér el egy antenna 1 pontból.
  Tarts lenyomva egy pontot, vagy koppints egy átjátszóra. Ha helyszíneket akarsz összehasonlítani, adj hozzá több pontot.

Számítógépen válaszd az eszköz menüjében az **Add Point** pontot, és írd be a koordinátákat.

Mindkét eszköz úgy indul, hogy a helyszíneden 5 m magasan van az antenna, ezért
az eszköz beállításaiban add meg a tervezett magasságot. Az Antenna Coverage 1 m
magasan lévő vevőantennával indul. Ha nincs rádió csatlakoztatva, a Line of Sight
915 MHz-en indul: a beállításaiban add meg az [előbeállításod](/guides/settings/) frekvenciáját.

Az eszközök magassági adatokból számolnak, és nem tesztelik a rádiódat. A fákat és
az új épületeket magad ellenőrizd, aztán vigyél ki egy companiont a helyszínre, és nézd meg,
mely átjátszókat hallja.

Hogy miért, azt egy [bonni mérés](https://github.com/mclab-hbrs/lora-bonn) mutatja meg.
Szemétszállító autókra szerelt szenzorok 230 napon át küldtek LoRa üzeneteket 9, tetőkön
elhelyezett vevőnek. Azonos távolságban a jel utcáról utcára gyakran tízszeresen eltért.
Egy részletes magassági adatokkal dolgozó számítás sem jelezte ezt előre jobban, mint
egy egyszerű képlet. A legtöbb üzenet nagyjából 3 km-ről érkezett, a legtávolabbi 13 km-ről,
LoRaWAN-beállításokkal, nem a MeshCore beállításaival.

![A Line of Sight a MeshCore alkalmazásban: a terep 2 pont között és a fölötte lévő tér, amelyre a jelnek szüksége van](/media/guides/line-of-sight.webp)

![Az Antenna Coverage a MeshCore alkalmazásban: a térképen az a terület, amelyet egy dombon álló antenna elér](/media/guides/antenna-coverage.webp)

## Hardver {#hardware}

- **Panel.** Válassz egy kis fogyasztású nRF52 panelt, például a
  [Heltec T114](/devices/), a RAK WisBlock vagy a SenseCAP Solar Node típust. Az ESP32
  panelek több áramot vesznek fel (az eszközoldalon High jelzést kapnak), ezért
  napelemről nehéz őket üzemeltetni.
- **Antenna.** Használj 868 MHz-re készült antennát, és szereld fel függőlegesen. Az
  [antennaútmutató](/guides/antenna/) leírja a típusokat, a csatlakozókat, a kábelt és
  a szerelést. Az antenna nyeresége beleszámít a megengedett teljesítményhatárba. Lásd a
  [Törvényes korlátok](#legal) részt.
- **Kábel.** A koaxkábel legyen rövid, vagy használj kis veszteségű kábelt. 868 MHz-en
  néhány méter vékony kábel a teljesítményed felét is elviheti.
- **Doboz.** Időjárásálló doboz (IP65 vagy jobb) kábeltömszelencével, a pára ellen
  szellőző- vagy vízelvezető nyílással, és világos színnel vagy napellenzővel.
  Az akkumulátorok rosszul viselik a hőséget, és fagypont alatt nem tölthetők.
- **Villám.** A tetőn lévő antenna célpont. Tartsd be a helyi földelési előírásokat,
  vagy olyan helyre szereld, ahol egy becsapódás nem érné el az épület vezetékeit.

- **Nézz meg teljes összeállításokat.** A cseh közösség összegyűjtötte az
  [átjátszó-összeállításokat](https://meshcore.cz/en:hardware:stavby) az alkatrészekkel,
  az árakkal és tűzveszélyességi besorolással. Ezek példák, a wiki nem ellenőrizte
  őket. Az akkumulátorok kigyulladhatnak: csak akkor építs ilyet magad, ha értesz
  az elektronikához.

## Táplálás és a napelem méretezése {#power}

A napelemes átjátszónak a tél legsötétebb heteit is ki kell bírnia. Először kapcsold be az energiatakarékos módot: a `powersaving on` parancs után az átjátszó alszik a csomagok között. Ez működik az nRF52 lapokon, és azokon az ESP32 lapokon is, amelyek firmware-ében nincs bridge. Ezután méretezd az akkumulátort és a napelemet:

1. **Mérd meg a terhelést.** Járasd a beállított átjátszót egy napig egy USB-s
   fogyasztásmérőn keresztül. Olvasd le a felhasznált energiát wattórában (Wh). A környékbeli
   forgalom befolyásolja az értéket, ezért ha lehet, a helyszínen mérj.
2. **Számolj tartalékkal.** Az akkumulátor kapacitását legalább 5-7, hasznos
   napfény nélküli napra tervezd.
3. **Nézd meg a téli napsütést.** Az EU ingyenes
   [PVGIS eszköze](https://re.jrc.ec.europa.eu/pvg_tools/en/) bármely helyre megmutatja,
   mennyi energiát termel egy napelem havonta. A legkevesebb napsütésű hónappal számolj.
4. **Méretezd a napelemet.** A napelemnek a legrosszabb hónapban is pótolnia kell a napi fogyasztást,
   és maradjon tartalék a töltési veszteségekre is.

Számpélda, feltételezett értékekkel: egy napi 1 Wh-t fogyasztó átjátszónak
egyhetes tartalékhoz legalább 7 Wh-s akkumulátor kell, ez körülbelül 2 Ah
hasznos kapacitás 3.7 V-on. Ha a PVGIS szerint a helyszíneden egy 1 W-os napelem decemberben
napi 0.5 Wh-t ad, legalább 2 W-os napelem kell, 3-5 W-tal pedig
marad tartalék a felhőkre, a hóra és az öregedésre.

### Döntsd meg a panelt {#panel}

A téli nap alacsonyan jár, ezért a vízszintesen fekvő panel kevés fényt fog fel. Fordítsd dél felé, és döntsd meg 60–70°-ban. A hó is hamarabb lecsúszik róla.

Ennyit ad a panel minden wattja egy átlagos decemberi napon:

| Hely | Vízszintes | 60°-os dőléssel |
| --- | --- | --- |
| Róma | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amszterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

A számítás a PVGIS 5.2-vel készült, dél felé néző panelre, 14%-os veszteséggel. A fák,
az épületek és a hó csökkentik ezeket az értékeket. Utoljára ellenőrizve: 2026. december 3.

**Messze északon** a nap nem tartja üzemben az átjátszót egész télen. Tromsø közelében decemberben és januárban semmi energiát nem ad, bármilyen dőlésszögnél. Válassz hálózati áramellátású helyet, vagy számíts arra, hogy az átjátszó leáll, amíg vissza nem tér a nap.

### Illeszd a panelt a kártyához {#panel-voltage}

A túl nagy feszültség tönkreteheti a kártya napelemes bemenetét. Mielőtt napelemet veszel, nézd meg a kártyád határértékét:

- A RAK19007 alaplap
  [legfeljebb 5,5 V-ot](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/) bír el.
- A Heltec T114-hez a Heltec
  [körülbelül 5 V-os panelt](https://heltec.org/project/mesh-node-t114/) ajánl.
- A Heltec MeshSolarhoz
  [18 és 24 V közötti](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) panel kell.

A 12 V-os panelhez egy hozzá való töltő kell, a panel és az akkumulátor közé.

## Beállítás {#config}

**Flasheld.** Használd a [flashert](/firmware/flasher/), és a lapod szerepének válaszd ezt: **Átjátszó**. A flashelés lépéseit lásd itt: [Első lépések](/get-started/#flash).

**Állítsd be USB-n.** Amíg az átjátszó még a számítógéphez csatlakozik, nyisd meg ennek az oldalnak a [soros konzolját](/firmware/console/) vagy a [config.meshcore.io](https://config.meshcore.io) oldalt. Bármilyen soros terminált is használhatsz 115200 baud sebességgel. A legfontosabb parancsok:

| Mit | Parancs |
|---|---|
| Az admin jelszó megváltoztatása | `password <new password>` |
| Jelszó a vendégeknek, akik olvashatják az állapotát | `set guest.password <password>` |
| Jelszó, amellyel a szenzorait is olvashatod (1.19 óta) | `set ro.password <password>` |
| Név megadása | `set name <name>` |
| Rádiós előbeállítás: frekvencia, sávszélesség, SF, CR (újraindítás után lép életbe) | `set radio <freq>,<bw>,<sf>,<cr>` |
| A kitöltési tényező korlátja, százalékban | `set dutycycle 10` |
| A rádiós chip adóteljesítménye, dBm-ben | `set tx <dBm>` |
| Pozíció, hogy megjelenjen a térképeken | `set lat <degrees>` és `set lon <degrees>` |
| Elérhetőség más üzemeltetők számára | `set owner.info <text>` |
| A flood advertek közötti idő órában (ezeket az egész mesh hallja) | `set flood.advert.interval <hours>` |
| Azonnali bejelentés | `advert` |
| Újraindítás | `reboot` |

Az alapértelmezett admin jelszó `password`, és aki ezzel lép be,
admin lesz. Változtasd meg, mielőtt az átjátszó adásba kerül.

A vendégjelszó alapból üres. Így bárki jelszó nélkül beléphet vendégként, és
megnézheti az átjátszó állapotát és a szomszédait. Minden lekérdezés forgalmat
jelent a mesh-en. Állíts be vendégjelszót, és add meg azoknak, akiknek szükségük
van rá.

Az 1.19-es verzió óta az átjátszónak csak olvasási jelszava is lehet. Aki ezzel lép be,
az átjátszó szenzorait is leolvassa, de semmin nem változtat. Alapból üres, és
ilyenkor senki nem használhatja. A 3 jelszónak egymástól eltérőnek kell lennie.

**Küldj kevés advertet.** Az átjátszó advertek nélkül is továbbít. Az advertjei
csak arra jók, hogy bekerüljön mások kapcsolatlistájába. A flood advert úgy terjed, mint egy első
üzenet: minden átjátszó, amely hallja, újra elküldi, alapból legfeljebb 8 ugrásig.
Az átjátszó alapból 47 óránként küld egyet. Kapcsold ki a
`set flood.advert.interval 0` paranccsal, hacsak a [helyi csoportod](/community/) nem kéri.
Ha megtartod, a leghosszabb időköz 168 óra. A nulla ugrásos advert
csak a közvetlen hatótávon belüli csomópontokhoz jut el, és egyetlen adásba kerül. Egy új átjátszó
2 percenként küld egyet, amíg el nem mentesz egy beállítást. Ha meg akarod tartani őket,
állítsd az `advert.interval` értékét 60 és 240 perc közé.

**Válassz nevet.** Úgy nevezd el, ahogy a helyi csoportod is elnevezi az átjátszóit.
Ha nincs csoportod, írd bele az országot, a helyet és egy rövid nevet, például
`DE-63477-MUF1`. Így a többi üzemeltető látja, hol van az átjátszó. A név
legfeljebb 31 bájt lehet, és ebből 23 fér el egy olyan advertben, amely pozíciót is tartalmaz.

**Használd a környéked előbeállítását.** A [Ajánlott beállítások](/guides/settings/) oldal országonként felsorolja a `set radio` értékeit. Más értékekkel az átjátszód nem hallja a mesht. Az EU/UK (Narrow) esetén a parancs: `set radio 869.618,62.5,8,8`.

**Állítsd be az órát.** Óramodul (RTC) nélkül az átjátszó minden áramszünetnél elveszíti az időt, és 2024 májusától indul újra. Működés közben az órája el is csúszik: egyre jobban siet vagy késik. Ezért időnként állítsd be az órát. Lépj be távolról az appból, és használd a `clock sync` parancsot, vagy állítsd be az időt USB-n. RTC modullal ritkán kell ezt megtenned: a modul áramszünet alatt is megtartja az időt, és sokkal kevésbé csúszik el. A firmware magától felismeri a DS3231, RV3028, PCF8563 vagy RX8130 modult.

**A GPS-es kártya** mindkettőt beállítja helyetted. A `gps on` után az átjátszó 30 percenként a GPS-ről veszi az időt. A `gps setloc` a pozícióját a `lat` és `lon` értékekbe másolja. A GPS folyamatosan fogyaszt, amíg be van kapcsolva. Napelemes átjátszón futtasd le egyszer a `gps setloc` parancsot a helyszínen, aztán kapcsold ki a `gps off` paranccsal. Ezután az órát újra szinkronizálnod kell a `clock sync` paranccsal. Az 1.19-es verzió óta a `gps period 1h` óránként egyszer ébreszti fel a GPS-t, ahelyett hogy folyamatosan bekapcsolva tartaná.

**Kezeld távolról.** Amikor már a mesh-en van, lépj be a MeshCore appból
az admin jelszóval. Itt látod az állapotát, és ugyanazokat a parancsokat rádión keresztül is
használhatod. Néhány parancs csak USB-n működik, például a `set freq` és a gyári
visszaállítás, az `erase`.

**Őrizd meg az identitását.** Törlés előtt írd be USB-n a `get prv.key` parancsot, és tedd
biztonságos helyre a megjelenő privát kulcsot. A törlés után a `set prv.key <key>`
és egy `reboot` visszaadja az átjátszó régi identitását, így az azt ismerő csomópontok
ugyanazzal az előtaggal találják meg.

A teljes parancslistát a
[MeshCore CLI-referencia](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md) tartalmazza.

## Frissítés vezeték nélkül {#update}

Ha az átjátszó már fent van a magasban, a földről frissíted. Jelentkezz be a
MeshCore appban az admin jelszóval, nyisd meg a parancssorát, és írd be:
`start ota`. Az nRF52 és ESP32 kártyák lépései alább jönnek. Minden más kártya `Error` üzenettel válaszol:
ezeket USB-n frissítsd.

**nRF52 panelek**, például RAK, Heltec T114, Seeed XIAO és SenseCAP Solar:

1. Töltsd le a paneledhez az új firmware **ZIP** fájlját a
   [webes flasherből](https://flasher.meshcore.io).
2. Írd be: `start ota`. Az átjátszó `OK` választ ad, és Bluetooth-on
   `<board>_OTA` néven jelenik meg, például `RAK4631_OTA`.
3. Nyisd meg a telefonodon az nRF Device Firmware Update appot, válaszd ki a ZIP fájlt és
   az átjátszót, majd töltsd fel. Néhány percig tart.

Telepítsd az [OTAFIX bootloadert](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
az nRF52-es panelre, mielőtt felszereled. A gyári bootloaderrel a sikertelen
frissítést csak USB-n tudod helyrehozni. OTAFIX-szel a panel visszalép
frissítési módba, és Bluetooth-on újra megpróbálhatod. A `get bootloader.ver`
parancs megmutatja, melyik van a panelen: OTAFIX esetén a válaszban szerepel az `OTAFIX`.

Frissítés után a `ver` parancs megmutatja, melyik firmware-verzió fut most.

**ESP32 panelek**, például a Heltec V3 és V4:

1. Töltsd le a webes flasherből a paneledhez tartozó **nem egyesített** `.bin` fájlt:
   azt, amelynek a nevében nem szerepel a „merged” szó.
2. Írd be: `start ota`. Az átjátszó `MeshCore-OTA` nevű Wi-Fi hálózatot hoz létre,
   és válaszként elküldi a feltöltőoldala címét.
3. A Wi-Fi hatótávolságán belül csatlakoztasd a telefonodat vagy a laptopodat ehhez a hálózathoz,
   nyisd meg a címet, és töltsd fel a fájlt.

## Törvényes korlátok {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
A MeshCore európai presetjei a **869.40-869.65 MHz** alsávba esnek. Az
EU-ban, az Egyesült Királyságban, Svájcban és Norvégiában ezt rövid hatótávú eszközök engedély nélkül
használhatják, a következő korlátok között:

- legfeljebb **500 mW e.r.p.** kisugárzott teljesítmény;
- legfeljebb **10% kitöltési tényező**: eszközönként óránként legfeljebb 360 másodperc
  adás. Ehelyett egy eszköz alkalmazhat listen-before-talk eljárást
  adaptív frekvenciaváltással is, az ETSI EN 300 220-2 szerint;
- a teljes, legfeljebb 250 kHz széles jelnek az alsávon belül kell maradnia.

A sáv közös: nem zavarhatod az engedélyhez kötött szolgáltatásokat, mások viszont zavarhatnak téged.
A rádiónak CE jelöléssel kell rendelkeznie (Nagy-Britanniában CE vagy UKCA jelöléssel).
{{< /callout >}}

Források: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
1. melléklet, h1.7 sáv;
[a Bizottság 2006/771/EK határozata](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123)
és módosításai;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf),
O sáv.

### Teljesítmény: az e.r.p. és az antennád {#erp}

A korlát a *kisugárzott* teljesítményre vonatkozik, egy egyszerű dipólantennához mérve
(e.r.p.). Az antenna nyeresége hozzáadódik, a kábelveszteség levonódik. A gyártók az
antennanyereséget dBi-ben adják meg, ez 2.15 dB-lel több, mint ugyanez a nyereség dBd-ben
(dipólhoz viszonyítva). Tartsd ezt az összeget legfeljebb 27 dBm-en (500 mW):

> adóteljesítmény (dBm) + antennanyereség (dBi) − kábelveszteség (dB) − 2.15 ≤ 27

- Egy panel 22 dBm-mel ad egy 5 dBi-s antennára, 1 dB veszteségű kábelen át:
  22 + 5 − 1 − 2.15 = 23.85 dBm, ez körülbelül 240 mW e.r.p. A korláton belül van.
- Egy panel 30 dBm-es (1 W) erősítővel ad egy 3 dBi-s antennára:
  30 + 3 − 2.15 = 30.85 dBm, ez körülbelül 1.2 W e.r.p. Túllépi a korlátot: csökkentsd
  az adóteljesítményt.

A `set tx` a LoRa csip kimenetét állítja be, dBm-ben. Maga az SX1262 csip legfeljebb
22 dBm-re képes; a firmware nem ellenőrzi a beírt számot. A külön
erősítővel szerelt panelek, például a Heltec V4 vagy a Station G2, sokkal többet sugároznak,
mint a beállított érték. Beállítás előtt nézd meg a gyártó táblázatát, és
alacsony értékkel kezdj.

### Kitöltési tényező {#duty-cycle}

Az átjátszó a környéken mindenkinek továbbít, ezért gyorsabban éli fel az adási idejét,
mint egy companion. A MeshCore kitöltésitényező-korlátozójának alapértéke 50%, ami
több, mint amit ez a sáv megenged. Minden átjátszón állítsd 10%-ra:

```text
set dutycycle 10
```

### Frekvenciapontosság {#frequency}

Az EU/UK (Narrow) csatorna, 869.618 MHz 62.5 kHz sávszélességgel, egészen
869.649 MHz-ig ér: kevesebb mint 1 kHz-cel az alsáv felső széle alatt. A jelnek
minden hőmérsékleten a sávon belül kell maradnia. Ehhez
hőmérséklet-kompenzált kristály (TCXO) kell. Szinte minden mai panelen van ilyen;
a régebbi, TCXO nélküli panelek, például a Heltec V2, túlságosan elcsúsznak ahhoz, hogy
62.5 kHz-en megbízhatóan működjenek.

### Országonkénti megjegyzések {#countries}

- Az **EU tagállamainak** ezen feltételekkel elérhetővé kell tenniük ezt az alsávot
  (2006/771/EK határozat, 3. cikk).
- **Egyesült Királyság:** ugyanezek a korlátok, az Ofcom
  [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) dokumentumában.
- **Svájc és Liechtenstein:** ugyanezek a korlátok, az OFCOM
  [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) dokumentumában.
- **Norvégia:** ugyanezek a korlátok, az
  [általános engedélyekről szóló rendeletben](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77)
  (fribruksforskriften).

Ezek a megjegyzések nem jogi tanácsok. A szabályok változnak; kétség esetén érdeklődj
a nemzeti hírközlési hatóságnál.

## Telepítési ellenőrzőlista {#checklist}

Mielőtt felszereled az átjátszót, menj végig az
[átjátszó-ellenőrzőlistán](/guides/repeater-checklist/). Felsorolja, mit kell
ellenőrizned, és mindegyikhez megadja a parancsot, amellyel ezt megnézheted.

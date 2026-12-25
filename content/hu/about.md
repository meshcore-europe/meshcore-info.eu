---
title: Mi a MeshCore?
lead: A MeshCore rádión küld szöveges üzeneteket, csomópontról csomópontra. Nem kell hozzá internet vagy előfizetés.
description: A MeshCore LoRa rádión küld szöveges üzeneteket, csomópontról csomópontra, internet és előfizetés nélkül. Csomóponttípusok, útválasztás, titkosítás és a 868 MHz-es sáv.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

A MeshCore ingyenes szoftver kis LoRa rádiókhoz. A LoRa egy rádiós technika:
kis adatmennyiséget küld nagy távolságra, nagyon kevés energiával. A MeshCore-t futtató rádió neve
*csomópont*. Ha párosítod a telefonodon vagy laptopodon futó appal, vagy a saját
kijelzőjével és billentyűzetével használod, kilométerekre lévő embereknek küldhetsz vele szöveget. Nincs köztetek torony, router vagy szolgáltató.

A szoftver nyílt forráskódú. A fejlesztés a
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) oldalon folyik, MIT
licenc alatt.

## Mi nem a MeshCore {#not}

Új vagy a rádiózásban? Ezeket várják az emberek a leggyakrabban a MeshCore-tól,
pedig nem képes rájuk.

- **Nem internet, és nem telefon.** A MeshCore rövid szöveges üzeneteket küd,
  nagyjából akkorát, mint egy SMS a telefonodon. Nincs hang, fotó, videó vagy weboldal,
  és hagyományos telefonszámot sem érhetsz el vele.
- **Nem segélyhívó szolgáltatás.** Egyetlen segélyhívó szolgálat sem vállalja,
  hogy figyeli a mesh-t. Tudjuk, hogy a mesh működhet. Hogy vészhelyzetben
  működik-e, azt senki sem tudja.
- **Nem azonnali, és nem működik mindenhol.** Egy üzenet rádióról rádióra ugrik.
  Ez eltarthat néhány másodpercig, vagy az üzenet meg sem érkezik. Hogy átjut-e,
  az a környékeden lévő átjátszókon, a magasságon, az épületeken és az antennádon
  múlik. Egy kis rádió beltérben gyakran senkit sem ér el. Egy tetőn lévő átjátszó
  kilométerekre is elér.
- **Nem olyan szolgáltatás, amelyet valaki üzemeltet neked.** Nincs szolgáltató,
  nincs ügyfélszolgálat, és nincs lefedettségi ígéret. A mesh ott létezik, ahol a
  közösség tagjai átjátszókat telepítettek.
- **Nem minden privát a mesh-en.** A közvetlen üzenetek titkosítottak. A Public és a
  hashtages csatornákat viszont bárki olvashatja. A csomópontod nevét és a megosztott
  pozíciódat mindenki látja, aki hatótávon belül van.
  A [megfigyelők](/network/) nyilvános térképekre küldik, amit hallanak. A
  [titkosításról szóló rész](#encryption) elmagyarázza, mi marad privát.
- **Nem korlátlan.** Egy területen mindenki egyetlen rádiós csatornán osztozik. A
  [868 MHz-es sáv](#band) szabályai korlátozzák, mennyi ideig adhat egy-egy rádió.
  Minden üzenet adásidőt vesz el mindenki mástól. A botok, a gyakori advertek és a
  tesztüzenetek ezért mindenkinek lassítják a mesh-t.
- **Nem Meshtastic.** A Meshtastic egy másik rendszer, amely nagyjából ugyanazokon
  a paneleken fut. A kettő nem tud egymással kommunikálni.

## A mesh egy percben {#mesh}

Egy LoRa rádió városban néhány kilométerre ér el, dombról vagy tetőről sokkal
messzebbre. Hogy az üzenet messzebbre jusson, a rádiók továbbadják egymás üzeneteit: ez
a *mesh*. A MeshCore-ban ezt az *átjátszóknak* nevezett rádiók végzik. Ha egy
átjátszó meghall egy üzenetet, újra elküldi, így az egy egész régión átjuthat.

A mesh senkié. Minden csomópont és minden átjátszó a közösség valamelyik tagjáé.
A mesh addig ér, ameddig az ő átjátszóik.

## A csomópontok típusai {#roles}

Azt, hogy milyen típusú lesz a csomópont, akkor választod ki, amikor a MeshCore-t telepíted rá. Az első csomópontod egy companion. Az alábbi 3 mellett létezik még a szenzorcsomópont, amely mér dolgokat: nézd meg, [mire használják az emberek](#uses).

**Companion.** A saját rádiód. Bluetooth-on vagy USB-n párosítod a telefonodon
vagy laptopodon futó MeshCore appal; némelyiknek saját kijelzője és billentyűzete van.
Az appban olvasol és gépelsz. A companion tárolja a kapcsolataidat és a csatornáidat,
valamint azokat az üzeneteket, amelyek akkor érkeztek, amikor az app nem csatlakozott. A companion nem adja tovább mások üzeneteit.

**Átjátszó.** Magasra telepített rádió, amely mindenki üzeneteit továbbadja. A
legtöbb napelemről működik. Sajátra csak ott van szükséged, ahová a mesh még nem
ér el. Nincs saját appja. USB-n állítod be, vagy jelszóval belépsz, és rádión
keresztül kezeled. Az [átjátszó-útmutató](/repeater-guide/) megmutatja, hogyan.

**Room server.** Kis üzenőfal a meshen. Amikor belépsz, megkapod azokat a
bejegyzéseket, amelyekről hatótávon kívül lemaradtál, legfeljebb az utolsó 32-t.
Csak a memóriában tárolja őket, ezért újraindításkor vagy áramszünetkor elvesznek.
Egy helyi csoport bejelentésekre használhat egyet.

## Hogyan találja meg az útját egy üzenet {#routing}

Minden csomópontnak van egy privát kulcsa és egy nyilvános kulcsa. A nyilvános kulcs az identitása.
A csomópont egy *adverttel* jelenti be magát: ez egy aláírt csomag a nevével és,
ha úgy döntesz, a pozíciójával. Valaki akkor jelenik meg a kapcsolataid között,
ha eljutott hozzád valamelyik advertje, vagy ha beolvasod a QR-kódját. Az appban egy gombbal elküldheted a sajátodat.

Egy kapcsolatnak küldött első üzeneted *floodként* megy ki. Minden átjátszó, amely
meghallja, egyszer továbbadja, és közben hozzáfűzi a saját rövid azonosítóját. A válasz
ezt az azonosítólistát hozza vissza. Ettől kezdve az ennek a kapcsolatnak szóló üzeneteid
a rögzített útvonalat követik, és csak az útvonalon lévő átjátszók adnak. Ha az útvonal
megszakad, az app újra floodot küld. Mindkét iránynak saját útvonala van, így az
üzeneteid és a válaszok különböző átjátszókon is áthaladhatnak.

A címzett minden közvetlen üzenetet visszaigazol, és az alkalmazásod ekkor kézbesítettnek jelöli. Néha csak a visszaigazolás vész el visszafelé. A másik ember már elolvasta az üzenetedet, miközben az alkalmazásod még vár.

A csatornára küldött üzeneteknek nincs egyetlen címzettjük, ezért mindig flooddal terjednek. Senki
sem igazolja vissza őket: nem látod, ki kapta meg őket, és a hatótávon kívüli csomópont
végleg lemarad róluk. Csak egy [room server](#roles) tárolja el a bejegyzéseket későbbre.

Az átjátszók megjegyzik, mit továbbítottak nemrég, és eldobják azokat a másolatokat, amelyek
másik úton újra beérkeznek. Egy üzenet legfeljebb 64 átjátszón haladhat át, vagy 32-n, ha az előbeállítás 2 bájtos
azonosítókat használ.

## Milyen messzire jut el egy üzenet {#reach}

A megfigyelők olyan csomópontok, amelyek jelentik a [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) oldalnak, amit hallanak. A jelentéseik megmutatják, milyen messzire jutnak el az üzenetek a gyakorlatban. Ezek a számok 2026. december 25-i adatok.

A megfigyelők körülbelül 590 000 különböző csomagot hallottak 24 óra alatt, 38 országból. Csak a Public csatornán napi 7500–9500 üzenetet írtak az emberek az azt megelőző héten.

A legtöbb összeköttetés rövid. A 2 csomópont közötti összeköttetések több mint fele rövidebb 20 km-nél, és 10-ből 9 rövidebb 100 km-nél. A leghosszabb Hollandiából induló, mindkét irányban működő összeköttetés 149 km-re ér el, Németországba.

A legtöbb csomag néhány ugrás után megérkezik. Egy ugrás egy lépés az egyik átjátszótól a következőig. Az összes advert felét 4 ugráson belül hallják, 10-ből 9-et pedig 8 ugráson belül.

Eléred tehát a városodat és a régiódat, néha a szomszédos országot is. Európa másik végével nem csevegsz, és ez szándékos: a [régiók](/guides/settings/) helyben tartják az üzeneteket, így marad adásidő a közelben lévőknek.

## Titkosítás és adatvédelem {#encryption}

A közvetlen üzeneteid végponttól végpontig titkosítottak: csak te és a másik fél
olvashatjátok őket. Egy átjátszó csak egy 1 bájtos jelzésből látja, kinek szól egy csomag.

A csatornákat közös kulcs titkosítja. Hogy ki olvashatja őket, azon múlik, kinél
van meg ez a kulcs:

- A **Public** minden companionön be van állítva. A kulcsa nyilvános, így bárki
  olvashatja.
- A **hashtages csatornák**, például a `#utrecht`, a nevükből kapják a kulcsukat.
  Aki ismeri a nevet, csatlakozhat, ezért ezeket is kezeld nyilvánosként.
- A **privát csatornák** véletlen kulcsot használnak, amelyet te magad osztasz meg,
  például QR-kódként.

A csatornaüzenetben a küldő neve sima szöveg. Senki sem ellenőrzi, ezért
bárki, akinél megvan a kulcs, bármilyen néven írhat. A közvetlen üzenetet a küldő
a saját kulcsával aláírja, így ott tudod, ki írta.

Az advertek alá vannak írva, de nincsenek titkosítva. A csomópontod nevét, és a
pozícióját, ha megosztod, mindenki látja a hatótávon belül. Olyan nevet válassz,
amely nem árul el többet, mint amennyit szeretnél.

## A 868 MHz-es sáv Európában {#band}

Európában a MeshCore a 868 MHz-es sáv egy kis részét használja, amelyet bárki engedély nélkül használhat. Az *előbeállítás* rádióértékek kész készlete. Az európai, az EU/UK (Narrow), 869.618 MHz-et használ 62.5 kHz-es csatornával. A 869.40-869.65 MHz alsávban van, amely legfeljebb 500 mW e.r.p. teljesítményt enged meg. Egy eszköz ott legfeljebb az idő 10%-ában adhat. [Az átjátszó-útmutató jogi része](/repeater-guide/#legal) tartalmazza a részleteket és az országonkénti határértékeket.

Egy környéken mindenki ugyanazt a presetet használja, különben a rádiók nem hallják
egymást. Néhány ország és régió egy változatot használ: a
[helyi csoportod](/community/) tudja, melyiket.

## Mire használják az emberek {#uses}

- Kapcsolattartás túrán, tengeren és fesztiválokon, ahol a mobilhálózat
  túlterhelt vagy nincs. Ez
  [átjátszó nélkül](/guides/without-a-repeater/) is működik.
- Tartalék csatorna a családnak vagy a szomszédoknak, ha kiesik az áram vagy a
  mobilhálózat. 2025. április 28-án Spanyolországban és Portugáliában elment az
  áram, egyes helyeken akár 20 órára. A
  [Ha napokig nincs áram](/guides/power-cut/) útmutató megmutatja, mit állíts be
  előre.
- Tartalék a helyi hatóságoknak, ha a szokásos hálózataik kiesnek. Amszterdamban
  a [Waag és a város](https://waag.org/en/project/nodenet/) ezt 2025 decemberétől
  2026 májusáig tesztelte, 30 MeshCore csomóponttal, amelyeket lakók tartottak
  otthon.
  Drenthében a [katasztrófavédelmi régió és 2 cég](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  egy átjátszót telepített a hoogersmildei tévétoronyra, hogy kipróbálja.
- Helyi csevegés az emberek saját rádióin.
- Kapcsolattartás egy kutató-mentő csapaton belül, ahol nincs mobilhálózat.
  A MeshCore SAR, egy közösségi app a [Projektek](/projects/) oldalon, térképeket
  és megosztott pozíciókat ad hozzá.
- Egy távoli helyszín ellenőrzése otthonról. Az átjátszók és a szenzorcsomópontok
  kérésre jelentik az akkumulátorfeszültségüket és más mért értékeiket.
- Egy szenzor figyelése. A szenzorcsomópont a MeshCore mérési firmware-jét
  futtatja. Eltárolja az akkumulátorfeszültsége korábbi értékeit. Ha
  adminként belépsz, figyelmeztet, amikor lemerülőben van az akkumulátor. Más
  értékekhez saját kóddal adhatsz hozzá figyelmeztetéseket.
- Egy távoli eszköz, például egy szivattyú kapcsolása. Ezt saját kóddal adod
  hozzá a szenzor-firmware-hez.
- Kísérletezés rádióval, antennákkal, napenergiával és nyílt forráskódú
  szoftverrel.

Néhány hatóság MeshCore-alapú tartalékrendszert épít vagy tesztel. Ezeket a példákat 2026 novemberében ellenőriztük.

- A Gabrielle ciklon minden kommunikációt megszakított Új-Zéland Tairāwhiti régiójában.
  2025 szeptemberében a régió katasztrófavédelme a MeshCore-t
  [a legalább 6 tartalék kommunikációs mód egyikének](https://www.scoop.co.nz/stories/AK2509/S00669.htm)
  nevezte. Napelemes átjátszókat is épített a hálózat gerincéül.
- A németországi Bad Kissingen járás
  [MeshCore-alapú szöveges hálózatot épít](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  a hatóságoknak, a mentőszolgálatoknak és a kritikus létesítményeknek. Elsőként a
  tűzoltóállomások csatlakoznak.
- A hollandiai Hilversum képviselő-testülete
  [34:1 arányban megszavazott egy próbaüzemet](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  a városháza tornyán elhelyezett átjátszóval. Az önkormányzat
  [2027 őszén értékeli ki](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 holland biztonsági régió (ezek szervezik a válsághelyzetek kezelését)
  kísérletezik a MeshCore-ral:
  [Dél-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  és [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe szerint még korai megmondani, hogyan vagy mikor használhatná.
- A szintén hollandiai Dalfsenben önkéntesek
  [kísérleti projektet folytatnak az önkormányzatokkal közösen](https://noodnetoverijssel.nl/).
  Elsősorban hangrádiót használnak, a MeshCore-t pedig második rétegként használják a szöveges üzenetekhez.

Senki sem tudja, hogy a közeledben lévő mesh működik-e vészhelyzetben.

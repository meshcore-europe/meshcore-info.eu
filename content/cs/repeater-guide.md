---
title: Průvodce repeaterem
lead: Repeater umístěný vysoko předává zprávy všem kolem sebe, napříč celým městem nebo údolím. Vyber místo, napájej ho ze slunce, nastav ho a dodržuj zákon.
description: 'Naplánuj, napájej, nastav a legálně provozuj repeater MeshCore v Evropě: výběr místa, dimenzování solárního napájení, nastavení v CLI, limity výkonu a střídy provozu v pásmu 868 MHz.'
eyebrow: 868 MHz · až 500 mW · bez licence
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Na repeaterech stojí mesh. Companiony, tedy rádia, ze kterých píšeš zprávy, zprávy dál nepředávají. Bez repeaterů se proto spojíš jen s lidmi v přímém dosahu. Repeater na správném místě rozšíří mesh pro všechny kolem sebe. Tento návod vychází z firmwaru MeshCore 1.19.0.

Než začneš, promluv si se svou [místní skupinou](/community/). Její členové vědí, kde chybí pokrytí, [jaký preset se ve tvé oblasti používá](/guides/settings/) a jak se repeatery pojmenovávají. Na [mapách pokrytí](/map/) si vyhledej repeatery ve svém okolí a pozdrav ostatní ve veřejných nebo místních [kanálech](/guides/channels/).

## Potřebuješ ho? {#need}

Repeater předává dál každou flood zprávu, kterou zachytí. Všechny repeatery v dosahu
sdílejí stejný vysílací čas. Kde už tě mesh pokrývá, další repeater přidá provoz,
ne pokrytí. Může ti stačit companion umístěný vysoko, třeba v podkrovním okně
nebo na balkoně.

Víc repeaterů na jednom místě si práci nerozdělí. Každý, který zprávu zachytí, ji po krátkém náhodném čekání vyšle znovu. Když je 5 repeaterů navzájem v dosahu, jedna zpráva se odvysílá 6krát. Každý repeater na ni spotřebuje svůj vlastní [duty cycle](#duty-cycle). Šestý repeater tam nepropustí žádnou zprávu navíc. Přidá jen sedmé vysílání. Repeatery přidají kapacitu jen tam, kde nesou různé zprávy: kde se navzájem neslyší, nebo v různých [regionech](/guides/settings/#traffic). Proč to zatím nevyřeší ani samostatná páteř s buňkami kolem, se dočteš v části [hub and spoke](/guides/hub-and-spoke/).

Repeater postav tam, kde chybí pokrytí:

- na [mapách pokrytí](/map/) není poblíž žádný repeater, nebo jsou tam jen takové, které tvůj companion neslyší;
- tvoje místní skupina říká, že oblast repeater potřebuje.

Mapa ukazuje, kde jsou repeatery, ne to, jestli na ně tvůj companion dosáhne.
Než se rozhodneš, ověř si to:

- **Vyhledej uzly v okolí.** Tento nástroj v aplikaci MeshCore požádá
  repeatery v přímém dosahu o odpověď a ukáže, jak dobře tě každý z nich slyší.
  Tvůj companion potřebuje firmware 1.10.0 nebo novější.
- **Projdi se.** Obejdi s companionem okolí, pingni repeatery
  a posílej testovací zprávy. Kde zprávy přestanou procházet, chybí pokrytí.
- **Sleduj testovací zprávu.** Pošli zprávu do kanálu a vyhledej ji
  v [analyzátoru](/map/). Ten ukáže, které repeatery ji předaly dál.

V rušné oblasti slyší tvůj repeater mnoho dalších. Pak může stačit nižší
[vysílací výkon](#erp) a tvůj repeater nepřidává provoz
ve vzdálených místech.

## Vyber místo {#site}

Výška je důležitější než výkon. LoRa na 868 MHz se nejlépe šíří při přímé viditelnosti bez překážek. Kopce, budovy a husté stromy ti vezmou mnohem víc dosahu, než kolik vrátí několik miliwattů navíc.

- **Umísti ho co nejvýš.** Střecha, stožár, vysoká budova nebo kopec pokryjí mnohem víc
  než okenní parapet. Pomůže i pár metrů nad okolními střechami.
  Příklady najdeš mezi [stanovišti, která používá DTIS](https://www.dtis.io/locaties)
  v Nizozemsku: 30 repeaterů ve výšce 10 až 208 m. V Drenthe je repeater
  na [televizní věži v Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Neschovávej anténu.** Namontuj ji nad úroveň okraje střechy, mimo kov,
  okapy a jiné antény.
- **Ověř si výhled.** Nástroje jako [HeyWhatsThat](https://www.heywhatsthat.com/)
  ukážou, co je z daného místa vidět. Aplikace MeshCore
  [spočítá, kam by odtud repeater dosáhl](#check-site).
- **Nech volný prostor.** Rádiová cesta potřebuje volné místo kolem přímé spojnice,
  nejen samotnou spojnici. Na 868 MHz je to asi 20 m kolem středu
  cesty dlouhé 5 km. U cesty dlouhé 20 km je to asi 40 m.
- **Požádej o svolení.** Získej souhlas majitele střechy nebo stožáru a domluv se,
  jak se k repeateru dostaneš kvůli údržbě. Pošli mu
  [Repeater na tvé budově](/guides/host-a-repeater/). Najde tam odpovědi na své
  otázky a krátkou dohodu k podpisu.

### Ověř místo v aplikaci {#check-site}

Aplikace MeshCore má od verze 1.33 tyto nástroje v nabídce pod **Tools**.
Fungují i bez připojené vysílačky.

- **Line of Sight** vykreslí terén mezi 2 body a prostor, který signál nad ním
  potřebuje. Dlouze podrž 2 body na mapě nebo klepni na repeatery.
- **Antenna Coverage** ukáže na mapě, kam dosáhne anténa v 1 bodě.
  Dlouze podrž bod nebo klepni na repeater. Přidej další body a porovnej místa.

Na počítači zvol v nabídce nástroje **Add Point** a zadej souřadnice.

Oba nástroje na začátku počítají s anténou na tvém stanovišti ve výšce 5 m, takže
plánovanou výšku zadej v nastavení nástroje. Antenna Coverage na začátku počítá
s přijímací anténou ve výšce 1 m. Bez připojené vysílačky začíná Line of Sight
na 915 MHz: v jeho nastavení zadej frekvenci své [předvolby](/guides/settings/).

Nástroje počítají z výškových dat a tvoji vysílačku nezkoušejí. Stromy a
nové budovy si ověř sám, pak vezmi companion na místo a podívej se, které
repeatery slyší.

[Měření v Bonnu](https://github.com/mclab-hbrs/lora-bonn) ukazuje proč.
Senzory na popelářských vozech posílaly 230 dní zprávy LoRa na 9 přijímačů
na střechách. Při stejné vzdálenosti se signál často lišil desetkrát z ulice
na ulici. Výpočet s podrobnými výškovými daty ho nepředpověděl o nic lépe
než jednoduchý vzorec. Většina zpráv dorazila ze vzdálenosti asi 3 km,
nejvzdálenější ze 13 km, a to s nastavením LoRaWAN, ne MeshCore.

![Line of Sight v aplikaci MeshCore: terén mezi 2 body a prostor, který nad ním signál potřebuje](/media/guides/line-of-sight.webp)

![Antenna Coverage v aplikaci MeshCore: oblast na mapě, kam dosáhne anténa na kopci](/media/guides/antenna-coverage.webp)

## Hardware {#hardware}

- **Deska.** Vyber úspornou desku nRF52, třeba
  [Heltec T114](/devices/), RAK WisBlock nebo SenseCAP Solar Node. Desky ESP32
  mají vyšší spotřebu (stránka se zařízeními je označuje jako High). Provoz na solární energii je s nimi proto obtížný.
- **Anténa.** Použij anténu určenou pro 868 MHz a namontuj ji svisle.
  [Návod k anténám](/guides/antenna/) popisuje typy, konektory, kabel a
  montáž. Zisk antény se započítává do zákonného limitu výkonu. Viz
  [Zákonné limity](#legal).
- **Kabel.** Koaxiální kabel měj co nejkratší, nebo použij kabel s nízkým útlumem.
  Na 868 MHz můžeš na pár metrech tenkého kabelu ztratit polovinu výkonu.
- **Krabice.** Použij vodotěsnou krabici (IP65 nebo lepší) s kabelovou průchodkou.
  Krabice potřebuje větrací nebo odtokový otvor proti kondenzaci a světlou barvu nebo stínění proti slunci.
  Baterie v horku trpí a pod bodem mrazu se nedají nabíjet.
- **Blesk.** Anténa na střeše je pro blesk terčem. Řiď se místními pravidly pro
  uzemnění, nebo ji namontuj tam, kde by úder blesku nezasáhl
  elektroinstalaci budovy.

**Prohlédni si hotové stavby.** Česká komunita sdílí
[stavby repeaterů](https://meshcore.cz/en:hardware:stavby) se seznamem dílů,
cenami a hodnocením rizika požáru. Jsou to příklady a wiki je neověřila.
Baterie můžou začít hořet: postav si ho sám, jen když se vyznáš
v elektronice.

## Napájení a dimenzování solární sestavy {#power}

Solární repeater musí vydržet nejtemnější týdny zimy. Nejdřív zapni úsporu
energie: po `powersaving on` repeater mezi pakety spí. Funguje to na deskách
nRF52 a na deskách ESP32, jejichž firmware nemá bridge. Pak dimenzuj baterii
a panel:

1. **Změř spotřebu.** Nech nastavený repeater běžet jeden den přes USB měřič spotřeby. Odečti spotřebovanou energii ve watthodinách (Wh). Hodnotu ovlivňuje provoz ve tvé oblasti, takže měř pokud možno přímo na místě.
2. **Přidej rezervu.** Kapacitu baterie plánuj alespoň na 5 až 7 dní bez využitelného slunce.
3. **Zjisti zimní osvit.** Bezplatný [nástroj PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) od EU ukáže pro libovolné místo, kolik energie panel vyrobí za měsíc. Počítej s měsícem, kdy je nejméně slunce.
4. **Urči velikost panelu.** Panel musí i v tomto nejhorším měsíci každý den nahradit denní spotřebu a pokrýt ztráty při nabíjení.

Příklad výpočtu s předpokládanými hodnotami: repeater se spotřebou 1 Wh za den potřebuje na týdenní rezervu baterii s kapacitou alespoň 7 Wh, tedy přibližně 2 Ah využitelné kapacity při 3.7 V. Pokud PVGIS uvádí, že panel 1 W u tebe v prosinci vyrobí 0.5 Wh za den, potřebuješ panel alespoň 2 W. Panel 3 až 5 W ti nechá rezervu na mraky, sníh a stárnutí.

### Nakloň panel {#panel}

Zimní slunce je nízko, takže panel položený naplocho zachytí málo světla. Otoč ho
na jih a nakloň o 60 až 70°. Sníh z něj také dřív sklouzne.

Takhle vypadá, kolik ti každý watt panelu dá za průměrný den v prosinci:

| Místo | Vodorovně | Se sklonem 60° |
| --- | --- | --- |
| Řím | 1,34 Wh | 3,13 Wh |
| Mnichov | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Spočítáno v PVGIS 5.2 pro panel natočený na jih se ztrátami 14 %. Stromy,
budovy a sníh tyto hodnoty snižují. Naposledy ověřeno: 3. prosince 2026.

**Na dalekém severu** slunce repeater přes zimu neutáhne. U Tromsø
v prosinci a lednu nedá nic, pod žádným úhlem. Vyber místo
s napájením ze sítě, nebo počítej s tím, že repeater přestane fungovat, dokud se slunce nevrátí.

### Vyber panel podle desky {#panel-voltage}

Příliš vysoké napětí může poškodit solární vstup desky. Než koupíš panel, ověř si limit své desky:

- Základní deska RAK19007 snese
  [nejvýš 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Pro Heltec T114 doporučuje Heltec
  [panel s napětím asi 5 V](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar potřebuje panel s napětím
  [18 až 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Panel 12 V potřebuje nabíječku určenou právě pro něj, zapojenou mezi panel a baterii.

## Nastavení {#config}

**Flashuj.** Použij [flasher](/firmware/flasher/) a jako roli své desky vyber **Repeater**. Kroky flashování najdeš v [Začínáme](/get-started/#flash).

**Nastav přes USB.** Dokud je repeater připojený k počítači, otevři [sériovou konzoli](/firmware/console/) na tomto webu nebo [config.meshcore.io](https://config.meshcore.io). Můžeš použít i jakýkoli sériový terminál s rychlostí 115200 baudů. Nejdůležitější příkazy:

| Co | Příkaz |
|---|---|
| Změň heslo správce | `password <new password>` |
| Heslo pro hosty, kteří můžou číst jeho stav | `set guest.password <password>` |
| Heslo, se kterým přečteš i jeho senzory (od verze 1.19) | `set ro.password <password>` |
| Pojmenuj ho | `set name <name>` |
| Předvolba rádia: frekvence, šířka pásma, SF, CR (projeví se po restartu) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limit střídy vysílání (duty cycle) v procentech | `set dutycycle 10` |
| Vysílací výkon rádiového čipu v dBm | `set tx <dBm>` |
| Poloha, aby se zobrazil na mapách | `set lat <degrees>` a `set lon <degrees>` |
| Kontaktní údaje pro ostatní provozovatele | `set owner.info <text>` |
| Počet hodin mezi flood adverty, které slyší celý mesh | `set flood.advert.interval <hours>` |
| Ohlas ho hned | `advert` |
| Restart | `reboot` |

Výchozí heslo správce je `password` a kdokoli se s ním přihlásí, stane se správcem. Změň ho dřív, než repeater začne vysílat.

Heslo pro hosty je na začátku prázdné. Kdokoli se pak může přihlásit jako host bez
hesla a číst stav repeateru a jeho sousedy. Každý takový dotaz vytváří
provoz v meshi. Nastav heslo pro hosty a dej ho lidem, kteří ho potřebují.

Od verze 1.19 může mít repeater i heslo jen pro čtení. Kdo se s ním přihlásí,
vidí i data ze senzorů repeateru, ale nic nezmění. Na začátku je prázdné
a v tomto stavu ho nikdo nepoužije. Všechna 3 hesla musí být navzájem různá.

**Omez adverty.** Repeater směruje i bez advertů. Jeho adverty ho jen přidají
do seznamů kontaktů ostatních lidí. Flood advert se šíří jako první
zpráva: každý repeater, který ho zachytí, ho vyšle znovu, ve výchozím nastavení až přes 8 skoků.
Repeater ho ve výchozím nastavení vysílá jednou za 47 hodin. Vypni ho příkazem
`set flood.advert.interval 0`, pokud o něj tvoje [místní skupina](/community/) nežádá.
Pokud ho necháš, nejdelší interval je 168 hodin. Zero-hop advert
se dostane jen k uzlům v přímém dosahu a stojí jedno vysílání. Nový repeater
ho vysílá každé 2 minuty, dokud neuložíš nějaké nastavení. Pokud je chceš ponechat,
nastav `advert.interval` na 60 až 240 minut.

**Vyber jméno.** Pojmenuj ho tak, jak repeatery pojmenovává tvoje místní skupina.
Pokud skupinu nemáš, dej do jména zemi, místo a krátký název, například
`DE-63477-MUF1`. Ostatní provozovatelé pak vidí, kde repeater stojí. Jméno
pojme nejvýš 31 bajtů a do advertu, který nese i polohu, se jich vejde 23.

**Použij předvolbu svého okolí.** [Doporučená nastavení](/guides/settings/) uvádí hodnoty `set radio` pro každou zemi. S jinými hodnotami tvůj repeater mesh neslyší. Pro EU/UK (Narrow) je příkaz `set radio 869.618,62.5,8,8`.

**Nastav hodiny.** Bez modulu hodin (RTC) repeater při každém výpadku proudu ztratí čas
a začne znovu od května 2024. Za běhu se mu hodiny také rozcházejí: jdou čím dál víc
napřed nebo pozadu. Hodiny proto čas od času nastav: přihlas se vzdáleně z aplikace
a použij `clock sync`, nebo nastav čas přes USB. S modulem RTC to potřebuješ
málokdy: modul udrží čas i při výpadcích proudu a rozchází se mnohem méně. Firmware
modul DS3231, RV3028, PCF8563 nebo RX8130 najde sám.

**Deska s GPS** nastaví obojí za tebe. Po `gps on` si repeater každých 30 minut
převezme čas z GPS a `gps setloc` zapíše polohu z GPS do
`lat` a `lon`. GPS odebírá energii po celou dobu, kdy je zapnutá. Při solárním
napájení spusť `gps setloc` jednou na místě a pak GPS vypni příkazem `gps off`. Hodiny
pak musíš znovu seřídit příkazem `clock sync`. Od verze 1.19 `gps period 1h` probudí GPS
jednou za hodinu, místo aby zůstávala zapnutá pořád.

**Spravuj ho na dálku.** Jakmile je repeater v meshi, přihlas se k němu z aplikace MeshCore heslem správce. V aplikaci vidíš jeho stav a stejné příkazy zadáváš přes rádio. Některé příkazy fungují jen přes USB, například `set freq` a tovární reset `erase`.

**Zachovej jeho identitu.** Před smazáním zadej přes USB `get prv.key` a soukromý klíč, který se zobrazí, si bezpečně ulož. Po smazání vrátíš repeateru původní identitu příkazem `set prv.key <key>` a následným `reboot`. Uzly, které ho znají, ho pak najdou pod stejným prefixem.

Úplný seznam příkazů najdeš v [referenční příručce MeshCore CLI](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Bezdrátová aktualizace {#update}

Jakmile repeater visí vysoko, aktualizuješ ho ze země. Přihlas se v aplikaci
MeshCore heslem správce, otevři jeho příkazový řádek a zadej
`start ota`. Postup pro desky nRF52 a ESP32 najdeš níže. Každá jiná deska odpoví `Error`:
tu aktualizuj přes USB.

**Desky nRF52**, například RAK, Heltec T114, Seeed XIAO a SenseCAP Solar:

1. Ve [webovém flasheru](https://flasher.meshcore.io) si stáhni **ZIP** s novým firmwarem pro svou desku.
2. Zadej `start ota`. Repeater odpoví `OK` a přes Bluetooth se zobrazí jako `<board>_OTA`, například `RAK4631_OTA`.
3. V telefonu otevři aplikaci nRF Device Firmware Update, vyber ZIP a repeater a spusť nahrávání. Trvá to několik minut.

Než desku nRF52 vyneseš nahoru, nahraj do ní [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX).
S původním bootloaderem opravíš nepovedenou aktualizaci jen přes USB.
S bootloaderem OTAFIX se deska vrátí do režimu aktualizace a aktualizaci zkusíš znovu přes Bluetooth.
Příkaz `get bootloader.ver` ukáže, který bootloader deska má: u OTAFIX
odpověď obsahuje `OTAFIX`.

Po aktualizaci ukáže `ver`, která verze firmwaru teď běží.

**Desky ESP32**, například Heltec V3 a V4:

1. Z webového flasheru si stáhni **non-merged** `.bin` pro svou desku:
   soubor, který nemá v názvu „merged“.
2. Zadej `start ota`. Repeater vytvoří Wi-Fi síť s názvem `MeshCore-OTA`
   a odpoví adresou své stránky pro nahrání.
3. V dosahu Wi-Fi připoj telefon nebo notebook k této síti, otevři
   tu adresu a nahraj soubor.

## Zákonné limity {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Evropské presety MeshCore leží v dílčím pásmu **869.40-869.65 MHz**. V EU, ve Spojeném království, ve Švýcarsku a v Norsku je toto pásmo otevřené zařízením krátkého dosahu bez licence, a to v těchto mezích:

- vyzářený výkon nejvýše **500 mW e.r.p.**;
- střída provozu nejvýše **10 %**: každé zařízení smí vysílat nejvýše 360 sekund za hodinu. Zařízení může místo toho používat listen-before-talk s adaptivní frekvenční agilitou podle ETSI EN 300 220-2;
- celý signál o šířce nejvýše 250 kHz musí zůstat uvnitř dílčího pásma.

Pásmo je sdílené: nesmíš rušit licencované služby a ostatní mohou rušit tebe.
Rádio musí mít označení CE (ve Velké Británii CE nebo UKCA).
{{< /callout >}}

Zdroje: [Doporučení CEPT ERC 70-03](https://docdb.cept.org/document/845), příloha 1, pásmo h1.7; [rozhodnutí Komise 2006/771/ES](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) a jeho změny; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), pásmo O.

### Výkon: e.r.p. a tvoje anténa {#erp}

Limit se vztahuje na *vyzářený* výkon, měřený vůči jednoduché dipólové anténě (e.r.p.). Zisk antény se přičítá, útlum kabelu se odečítá. Výrobci uvádějí zisk antény v dBi, což je o 2.15 dB více než stejný zisk v dBd (vůči dipólu). Udrž tento součet na 27 dBm (500 mW) nebo níž:

> vysílací výkon (dBm) + zisk antény (dBi) − útlum kabelu (dB) − 2.15 ≤ 27

- Deska vysílá 22 dBm do antény 5 dBi přes kabel s útlumem 1 dB: 22 + 5 − 1 − 2.15 = 23.85 dBm, přibližně 240 mW e.r.p. To je v limitu.
- Deska se zesilovačem 30 dBm (1 W) vysílá do antény 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, přibližně 1.2 W e.r.p. To je nad limitem, sniž vysílací výkon.

`set tx` nastavuje výstupní výkon čipu LoRa v dBm. Samotný čip SX1262 dosáhne nejvýše 22 dBm a firmware zadanou hodnotu nekontroluje. Desky s přídavným zesilovačem, například Heltec V4 nebo Station G2, vysílají mnohem větším výkonem, než jaký nastavíš. Před nastavením si zkontroluj tabulku výrobce a začni na nízké hodnotě.

### Střída provozu {#duty-cycle}

Repeater vysílá pro všechny kolem sebe, takže svůj vysílací čas vyčerpá rychleji než companion. Omezovač střídy provozu má v MeshCore výchozí hodnotu 50 %, což je víc, než toto pásmo dovoluje. Na každém repeateru nastav 10 %:

```text
set dutycycle 10
```

### Přesnost frekvence {#frequency}

Kanál EU/UK (Narrow), 869.618 MHz se šířkou pásma 62.5 kHz, sahá až k 869.649 MHz: necelý 1 kHz pod horní hranicí dílčího pásma. Signál musí zůstat v pásmu při každé teplotě. K tomu je potřeba teplotně kompenzovaný krystal (TCXO). Má ho téměř každá současná deska. Starší desky bez něj, například Heltec V2, se rozlaďují příliš na to, aby na 62.5 kHz spolehlivě fungovaly.

### Poznámky k jednotlivým zemím {#countries}

- **Členské státy EU** musí toto dílčí pásmo za těchto podmínek zpřístupnit (rozhodnutí 2006/771/ES, článek 3).
- **Spojené království:** stejné limity, v dokumentu Ofcom [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Švýcarsko a Lichtenštejnsko:** stejné limity, v dokumentu OFCOM [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norsko:** stejné limity, v [předpisu o všeobecných oprávněních](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Tyto poznámky nejsou právní rada. Pravidla se mění. V případě pochybností se obrať na svůj národní regulační úřad.

## Kontrolní seznam před nasazením {#checklist}

Než repeater vyneseš nahoru, projdi si
[kontrolní seznam pro repeater](/guides/repeater-checklist/). Uvádí každou položku
ke kontrole i s příkazem, který ji zobrazí.

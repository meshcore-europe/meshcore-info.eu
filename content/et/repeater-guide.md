---
title: Repiiteri juhend
lead: Kõrgele paigutatud repiiter edastab sõnumeid kõigile enda ümber, üle terve linna või oru. Vali koht, toida repiitrit päikeseenergiaga, seadista see ja püsi seaduse piires.
description: 'Planeeri, toida, seadista ja käita MeshCore''i repiiterit Euroopas seaduslikult: asukoha valik, päikesepaneeli mõõdistamine, CLI seaded, 868 MHz võimsuse ja töötsükli piirangud.'
eyebrow: 868 MHz · kuni 500 mW · litsentsivaba
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Võrk toetub repiitritele. Companion-seadmed ehk raadiod, millega sa sõnumeid saadad, ei anna neid edasi. Ilma repiitriteta jõuad sa ainult nendeni, kes on otseses levialas. Õiges kohas asuv repiiter laiendab võrku kõigile, kes on tema ümber. See juhend põhineb MeshCore püsivara versioonil 1.19.0.

Enne alustamist räägi oma [kohaliku grupiga](/community/). Grupi liikmed teavad, kus levi puudub, [millist eelseadistust sinu piirkonnas kasutatakse](/guides/settings/) ja kuidas repiitreid nimetada. Vaata [levikaartidelt](/map/), millised repiitrid on sinu lähedal, ja tervita teisi avalikes või kohalikes [kanalites](/guides/channels/).

## Kas sul on repiitrit vaja? {#need}

Repiiter edastab iga üleujutussõnumi, mida see kuuleb. Kõik levialas olevad repiitrid jagavad sama eetriaega. Kui võrk sinuni juba ulatub, lisab veel üks repiiter liiklust, aga mitte levi. Sulle võib piisata companion'ist, mille paigutad kõrgele, pööninguaknale või rõdule.

Mitu repiitrit ühes kohas ei jaga tööd omavahel. Iga repiiter, mis sõnumit kuuleb, saadab selle lühikese juhusliku ootamise järel uuesti välja. Kui 5 repiitrit on üksteise levialas, läheb üks sõnum välja 6 korda. Iga repiiter kulutab sellele oma [töötsüklit](#duty-cycle). Kuues repiiter samas kohas ei lase läbi ühtegi lisasõnumit. See lisab ainult seitsmenda edastuse. Repiitrid lisavad mahtu ainult seal, kus nad edastavad erinevaid sõnumeid: kus nad üksteist ei kuule või asuvad eri [piirkondades](/guides/settings/#traffic). Miks eraldi selgroog koos selle ümber olevate kärgedega seda veel ei lahenda, loe lehelt [hub and spoke](/guides/hub-and-spoke/).

Pane repiiter üles sinna, kus levi puudub:

- [levikaartidel](/map/) pole sinu lähedal ühtegi repiitrit või on ainult sellised, mida sinu kaasseade ei kuule;
- sinu kohalik grupp ütleb, et piirkonnas on repiitrit vaja.

Kaart näitab, kus repiitrid asuvad, aga mitte seda, kas sinu companion nendeni jõuab.
Kontrolli seda enne, kui otsustad:

- **Avasta lähedal olevad sõlmed.** See MeshCore rakenduse tööriist palub otseses levialas olevatel repiitritel vastata. See näitab, kui hästi iga repiiter sind kuuleb. Sinu companion vajab püsivara versiooni 1.10.0 või uuemat.
- **Käi ringi.** Võta companion kaasa ja liigu ümbruskonnas ringi. Pingi repiitreid ja saada testsõnumeid. Kus need enam läbi ei jõua, seal levi puudub.
- **Jälgi testsõnumit.** Saada sõnum kanalisse ja otsi see üles [analüsaatorist](/map/). See näitab, millised repiitrid sõnumi edasi andsid.

Tiheda võrguga kohas kuuleb sinu repiiter paljusid teisi. Siis võib piisata väiksemast
[saatevõimsusest](#erp). Nii ei lisa sinu repiiter liiklust kaugetes kohtades.

## Vali asukoht {#site}

Kõrgus on tähtsam kui võimsus. LoRa levib 868 MHz sagedusel kõige paremini vaba otsenähtavuse korral. Künkad, hooned ja tihe mets võtavad levi palju rohkem, kui mõni lisamillivatt tagasi annab.

- **Mine kõrgele.** Katus, mast, kõrge hoone või küngas katab palju suurema ala
  kui aknalaud. Juba mõni meeter ümbritsevatest katustest kõrgemal aitab.
  Näiteid leiad [DTIS-i kasutatavatest kohtadest](https://www.dtis.io/locaties)
  Hollandis: 30 repiitrit 10 kuni 208 m kõrgusel. Drenthes asub üks repiiter
  [Hoogersmilde teletornis](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Hoia antenn vabas kohas.** Paigalda see katuseservadest kõrgemale.
  Hoia see eemal metallist, vihmaveerennidest ja teistest antennidest.
- **Kontrolli nähtavust.** Sellised tööriistad nagu [HeyWhatsThat](https://www.heywhatsthat.com/)
  näitavad, mis on mingist kohast näha. MeshCore'i rakendus
  [arvutab, kuhu sinna pandud repiiter ulatub](#check-site).
- **Jäta vaba ruumi.** Raadioteekond vajab vaba ruumi otsejoone ümber,
  mitte ainult joont ennast. 868 MHz juures on see ruum 5 km pikkuse
  teekonna keskel umbes 20 m. 20 km puhul on see umbes 40 m.
- **Küsi luba.** Küsi katuse või masti omanikult nõusolekut. Lepi kokku,
  kuidas sa repiitrini hoolduseks pääsed. Saada omanikule juhend
  [Repiiter sinu hoonel](/guides/host-a-repeater/). See vastab tema
  küsimustele ja sisaldab lühikest allkirjastatavat kokkulepet.

### Kontrolli asukohta rakenduses {#check-site}

MeshCore'i rakenduse versioonis 1.33 ja uuemates leiad need tööriistad
menüü jaotisest **Tools**. Need töötavad ka ilma ühendatud raadiota.

- **Line of Sight** joonistab 2 punkti vahelise maapinna ja ruumi, mida signaal
  selle kohal vajab. Vajuta kaardil pikalt 2 punktile või puuduta repiitreid.
- **Antenna Coverage** näitab kaardil, kuhu 1 punktis asuv antenn ulatub.
  Vajuta pikalt punktile või puuduta repiitrit. Asukohtade võrdlemiseks lisa veel punkte.

Arvutis vali tööriista menüüst **Add Point** ja sisesta koordinaadid.

Mõlemas tööriistas on sinu asukoha antenn algul 5 m kõrgusel, seega määra
tööriista seadetes kõrgus, mida plaanid. Antenna Coverage'is on vastuvõttev
antenn algul 1 m kõrgusel. Kui raadio pole ühendatud, kasutab Line of Sight algul
sagedust 915 MHz: määra selle seadetes oma [eelseadistuse](/guides/settings/) sagedus.

Tööriistad arvutavad kõrgusandmete põhjal ega testi sinu raadiot. Kontrolli puid ja
uusi hooneid ise, seejärel vii companion kohapeale ja vaata, milliseid
repiitreid see kuuleb.

[Bonnis tehtud mõõtmine](https://github.com/mclab-hbrs/lora-bonn) näitab, miks.
Prügiautode andurid saatsid 230 päeva jooksul LoRa sõnumeid 9 katustel asuvale
vastuvõtjale. Samal kaugusel erines signaal ühest tänavast teise sageli kümnekordselt.
Detailsete kõrgusandmetega arvutus ei ennustanud seda paremini kui lihtne valem.
Enamik sõnumeid jõudis kohale umbes 3 km kauguselt, kõige kaugem 13 km kauguselt.
Kasutusel olid LoRaWAN-i seaded, mitte MeshCore'i omad.

![Line of Sight MeshCore'i rakenduses: maapind 2 punkti vahel ja ruum, mida signaal selle kohal vajab](/media/guides/line-of-sight.webp)

![Antenna Coverage MeshCore'i rakenduses: ala kaardil, kuhu künkal asuv antenn ulatub](/media/guides/antenna-coverage.webp)

## Riistvara {#hardware}

- **Plaat.** Vali vähese voolutarbega nRF52 plaat, näiteks
  [Heltec T114](/devices/), RAK WisBlock või SenseCAP Solar Node. ESP32
  plaadid tarbivad rohkem voolu (seadmete lehel on neil märge High).
  Seetõttu on neid päikeseenergiaga raske toita.
- **Antenn.** Kasuta 868 MHz jaoks tehtud antenni ja paigalda see vertikaalselt.
  [Antennijuhend](/guides/antenna/) käsitleb tüüpe, liitmikke, kaablit ja
  paigaldust. Antenni võimendus loetakse seadusliku võimsuspiirangu
  hulka. Vaata [seaduslikke piiranguid](#legal).
- **Kaabel.** Hoia koaksiaalkaabel lühike või kasuta väikese kaoga kaablit.
  868 MHz juures võib paari meetri õhukeses kaablis kaduda pool sinu võimsusest.
- **Korpus.** Kasuta ilmastikukindlat karpi (IP65 või parem) kaabliläbiviiguga.
  Sellel peab olema õhuava või äravooluava kondensaadi vastu ning hele värv
  või päikesevari. Akud kannatavad kuumuses ja neid ei saa laadida alla
  külmumispunkti.
- **Välk.** Katusel olev antenn on välgu sihtmärk. Järgi maandamisel kohalikke
  eeskirju või paigalda antenn sinna, kus välgulöök ei jõua hoone
  juhtmestikuni.

**Vaata valmis ehitusi.** Tšehhi kogukond tutvustab
[repiitrite ehitusi](https://meshcore.cz/en:hardware:stavby) koos osade,
hindade ja tuleohu hinnanguga. Need on näited ja viki pole neid kontrollinud.
Akud võivad süttida: ehita ise ainult siis, kui sa elektroonikat tunned.

## Toide ja päikesesüsteemi arvutamine {#power}

Päikeseenergial töötav repiiter peab vastu pidama talve kõige pimedamatele nädalatele. Lülita kõigepealt sisse energiasääst: pärast käsku `powersaving on` magab repiiter pakettide vahel. See töötab nRF52-plaatidel ja neil ESP32-plaatidel, mille püsivaras pole silda. Seejärel arvuta aku ja paneeli suurus:

1. **Mõõda tarbimist.** Lase seadistatud repiitril üks päev USB-võimsusmõõturi kaudu töötada. Loe kulunud energia välja vatt-tundides (Wh). Sinu piirkonna liiklus muudab seda arvu, seega mõõda võimaluse korral kohapeal.
2. **Lisa varu.** Arvuta aku mahutavus nii, et see kestaks vähemalt 5 kuni 7 päeva ilma kasuliku päikeseta.
3. **Leia oma talvine päikesekogus.** ELi tasuta [PVGIS-i tööriist](https://re.jrc.ec.europa.eu/pvg_tools/en/) näitab iga asukoha kohta, kui palju energiat paneel kuus toodab. Võta aluseks kuu, kus päikest on kõige vähem.
4. **Arvuta paneeli suurus.** Paneel peab sel halvimal kuul iga päeva tarbimise tagasi tootma, varuga laadimiskadude jaoks.

Arvutusnäide eeldatud arvudega: kui repiiter kasutab 1 Wh päevas, vajab ta nädalase varu jaoks vähemalt 7 Wh akut. See on 3.7 V juures umbes 2 Ah kasutatavat mahtu. Kui PVGIS näitab, et 1 W paneel annab sinu asukohas detsembris 0.5 Wh päevas, vajad vähemalt 2 W paneeli. 3 kuni 5 W paneel jätab varu pilvede, lume ja vananemise jaoks.

### Kalluta paneeli {#panel}

Talvine päike püsib madalal, seega lapiti asetatud paneel püüab vähe valgust. Suuna see
lõunasse ja kalluta 60 kuni 70°. Ka lumi libiseb siis varem maha.

Nii palju annab paneeli iga vatt detsembri keskmisel päeval:

| Koht | Rõhtsalt | 60° kaldega |
| --- | --- | --- |
| Rooma | 1,34 Wh | 3,13 Wh |
| München | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Arvutatud PVGIS 5.2 abil lõuna poole suunatud paneelile, 14% kadudega. Puud,
hooned ja lumi vähendavad neid väärtusi. Viimati kontrollitud: 3. detsember 2026.

**Kaugel põhjas** ei hoia päike repiitrit talve läbi töös. Tromsø
lähedal ei anna see detsembris ja jaanuaris midagi, ükskõik millise kaldega.
Vali koht, kus on võrgutoide, või arvesta, et repiiter seiskub, kuni päike tagasi tuleb.

### Vali plaadile sobiv paneel {#panel-voltage}

Liiga kõrge pinge võib plaadi päikesesisendi rikkuda. Enne paneeli ostmist
kontrolli oma plaadi pingepiiri:

- RAK19007 alusplaat talub
  [kõige rohkem 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Heltec T114 jaoks soovitab Heltec
  [umbes 5 V paneeli](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar vajab paneeli, mille pinge on
  [18 kuni 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

12 V paneel vajab sellele mõeldud laadijat, mis tuleb paneeli ja aku vahele.

## Seadista repiiter {#config}

**Flashi see.** Kasuta [flasherit](/firmware/flasher/) ja vali oma plaadi rolliks **Repiiter**. Flashimise samme vaata lehelt [Alustamine](/get-started/#flash).

**Seadista USB kaudu.** Kui repiiter on veel arvutiga ühendatud, ava selle saidi [jadakonsool](/firmware/console/) või [config.meshcore.io](https://config.meshcore.io). Võid kasutada ka mis tahes jadaterminali kiirusel 115200 boodi. Kõige olulisemad käsud:

| Mis | Käsk |
|---|---|
| Muuda administraatori parooli | `password <new password>` |
| Parool külalistele, kes saavad lugeda repiitri olekut | `set guest.password <password>` |
| Parool, millega saab lugeda ka andurite näite, alates versioonist 1.19 | `set ro.password <password>` |
| Anna repiitrile nimi | `set name <name>` |
| Raadio eelseadistus: sagedus, ribalaius, SF, CR (rakendub pärast taaskäivitust) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Töötsükli piirang protsentides | `set dutycycle 10` |
| Raadiokiibi saatevõimsus dBm-ides | `set tx <dBm>` |
| Asukoht, et repiiter kaartidel näha oleks | `set lat <degrees>` ja `set lon <degrees>` |
| Kontaktandmed teistele haldajatele | `set owner.info <text>` |
| Tunnid üleujutuskuulutuste vahel (neid kuuleb kogu võrk) | `set flood.advert.interval <hours>` |
| Saada kuulutus kohe | `advert` |
| Taaskäivita | `reboot` |

Administraatori vaikeparool on `password` ja igaüks, kes sellega sisse logib, saab administraatoriks. Muuda parool enne, kui repiiter eetrisse läheb.

Külalisparool on algul tühi. Siis saab igaüks ilma paroolita külalisena sisse logida ning vaadata repiitri olekut ja selle naabreid. Iga päring tekitab võrgus liiklust. Määra külalisparool ja anna see neile, kes seda vajavad.

Alates versioonist 1.19 võib repiitril olla ka ainult lugemiseks mõeldud parool.
Kes sellega sisse logib, loeb ka repiitri andureid ega muuda midagi. Algul on
see tühi ja siis ei saa keegi seda kasutada. Kõik 3 parooli peavad üksteisest
erinema.

**Hoia kuulutusi vähe.** Repiiter suunab sõnumeid ka ilma kuulutusteta. Selle kuulutused ainult
lisavad selle teiste inimeste kontaktiloendisse. Üleujutuskuulutus levib nagu esimene
sõnum: iga repiiter, mis seda kuuleb, saadab selle edasi, vaikimisi kuni 8 hüppe kaugusele.
Repiiter saadab vaikimisi ühe kuulutuse iga 47 tunni järel. Lülita see välja käsuga
`set flood.advert.interval 0`, kui sinu [kohalik grupp](/community/) seda ei
palu. Kui jätad selle sisse, on pikim intervall 168 tundi. Nullhüppega kuulutus
jõuab ainult otseses levialas olevate sõlmedeni ja kulutab ühe saate. Uus repiiter
saadab neid iga 2 minuti järel, kuni salvestad mõne seadistuse. Kui tahad neid alles
hoida, määra `advert.interval` vahemikku 60 kuni 240 minutit.

**Vali nimi.** Nimeta repiiter nii, nagu sinu kohalik grupp oma repiitreid nimetab.
Kui sul gruppi pole, pane nimesse riik, koht ja lühike nimi, näiteks
`DE-63477-MUF1`. Siis näevad teised operaatorid, kus repiiter asub. Nimi
mahutab kuni 31 baiti. Kuulutusse, mis sisaldab ka asukohta, mahub neist 23.

**Kasuta oma kandi eelseadistust.** [Soovitatavad seaded](/guides/settings/) loetleb käsu `set radio` väärtused riikide kaupa. Teiste väärtustega sinu repiiter võrku ei kuule. EU/UK (Narrow) puhul on käsk `set radio 869.618,62.5,8,8`.

**Sea kell õigeks.** Kui repiitril pole kellamoodulit (RTC), kaotab see iga voolukatkestusega kellaaja ja alustab uuesti 2024. aasta maist. Töö ajal triivib ka selle kell: see läheb ette või jääb maha. Seepärast sea kell aeg-ajalt õigeks: logi rakendusest kaugelt sisse ja kasuta käsku `clock sync` või sea aeg USB kaudu. RTC-mooduliga pead seda harva tegema: see hoiab kellaaega ka voolukatkestuste ajal ja triivib palju vähem. Püsivara leiab DS3231, RV3028, PCF8563 või RX8130 mooduli ise üles.

**GPS-iga plaat** määrab mõlemad ise. Pärast käsku `gps on` võtab repiiter
kellaaja GPS-ist iga 30 minuti järel ja `gps setloc` kopeerib GPS-i asukoha
väärtustesse `lat` ja `lon`. GPS tarbib voolu kogu aeg, kui see on sees. Päikesetoite
korral käivita `gps setloc` kohapeal üks kord ja lülita GPS välja käsuga `gps off`.
Pärast seda vajab kell uuesti käsku `clock sync`. Alates versioonist 1.19 äratab `gps period 1h`
GPS-i kord tunnis, selle asemel, et seda pidevalt sees hoida.

**Kaughaldus.** Kui repiiter on võrgus, logi MeshCore'i rakendusest administraatori parooliga sisse. Seal näed selle olekut ja saad samu käske raadio kaudu kasutada. Mõni käsk töötab ainult USB kaudu, näiteks `set freq` ja tehaseseadete taastamise käsk `erase`.

**Identiteedi säilitamine.** Enne kustutamist sisesta USB kaudu `get prv.key` ja hoia kuvatud privaatvõti kindlas kohas. Pärast kustutamist annavad `set prv.key <key>` ja `reboot` repiitrile vana identiteedi tagasi. Nii leiavad seda tundvad sõlmed repiitri üles sama prefiksi alt.

Käskude täieliku loendi leiad [MeshCore'i CLI juhendist](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Uuenda repiitrit üle õhu {#update}

Kui repiiter on juba kõrgel, uuendad seda maast. Logi MeshCore'i rakenduses
administraatori parooliga sisse, ava repiitri käsurida ja sisesta
`start ota`. Allpool on sammud nRF52 ja ESP32 plaatide jaoks. Iga muu plaat vastab `Error`:
uuenda seda USB kaudu.

**nRF52-plaadid**, näiteks RAK, Heltec T114, Seeed XIAO ja SenseCAP Solar:

1. Laadi [veebipõhisest paigaldajast](https://flasher.meshcore.io) alla oma plaadi uue püsivara **ZIP**.
2. Sisesta `start ota`. Repiiter vastab `OK` ja on Bluetoothis nähtav nimega `<board>_OTA`, näiteks `RAK4631_OTA`.
3. Ava telefonis rakendus nRF Device Firmware Update, vali ZIP ja repiiter ning laadi fail üles. See võtab mõne minuti.

Enne kui nRF52-plaadi üles paned, paigalda sellele [OTAFIX-alglaadur](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX).
Tavalise alglaaduriga saad ebaõnnestunud uuenduse parandada ainult USB kaudu.
OTAFIX-iga läheb plaat tagasi uuendusrežiimi ja sa proovid uuesti Bluetoothi kaudu.
`get bootloader.ver` näitab, milline alglaadur plaadil on: OTAFIX-i korral on vastuses `OTAFIX`.

Pärast uuendamist näitab `ver`, milline püsivara versioon praegu töötab.

**ESP32-plaadid**, näiteks Heltec V3 ja V4:

1. Laadi veebipõhisest paigaldajast alla oma plaadi **non-merged** `.bin`-fail:
   fail, mille nimes pole sõna "merged".
2. Sisesta `start ota`. Repiiter avab WiFi-võrgu nimega `MeshCore-OTA`
   ja saadab vastuseks oma üleslaadimislehe aadressi.
3. WiFi leviala piires ühenda oma telefon või sülearvuti selle võrguga, ava
   aadress ja laadi fail üles.

## Seaduslikud piirangud {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCore'i Euroopa eelseadistused asuvad alamribas **869.40-869.65 MHz**. ELis, Ühendkuningriigis, Šveitsis ja Norras tohivad lähitoimeseadmed seda ilma litsentsita kasutada järgmistes piirides:

- kiirgusvõimsus on kuni **500 mW e.r.p.**;
- töötsükkel on kuni **10%**: ühe seadme kohta kuni 360 sekundit saatmist mis tahes tunni jooksul. Teise võimalusena võib seade kasutada standardis ETSI EN 300 220-2 määratletud meetodit listen-before-talk koos kohanduva sagedusvahetusega;
- kogu signaal, laiusega kuni 250 kHz, peab jääma alamriba sisse.

Riba on jagatud: sa ei tohi segada litsentsitud teenuseid ja teised võivad segada sind.
Raadiol peab olema CE-märgis (Suurbritannias CE või UKCA).
{{< /callout >}}

Allikad: [CEPT ERC soovitus 70-03](https://docdb.cept.org/document/845), lisa 1, riba h1.7; [komisjoni otsus 2006/771/EÜ](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) ja selle muudatused; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), riba O.

### Võimsus: e.r.p. ja sinu antenn {#erp}

Piirang kehtib *kiiratud* võimsuse kohta, mida mõõdetakse lihtsa dipoolantenni suhtes (e.r.p.). Antenni võimendus liidetakse, kaabli kadu lahutatakse. Tootjad annavad antenni võimenduse dBi-des, mis on 2.15 dB rohkem kui sama võimendus dBd-des (dipooli suhtes). Hoia selle tehte tulemus kuni 27 dBm (500 mW) piires:

> saatevõimsus (dBm) + antenni võimendus (dBi) − kaabli kadu (dB) − 2.15 ≤ 27

- Plaat saadab 22 dBm 1 dB kaoga kaabli kaudu 5 dBi antenni: 22 + 5 − 1 − 2.15 = 23.85 dBm, umbes 240 mW e.r.p. See jääb lubatud piiresse.
- 30 dBm (1 W) võimendiga plaat saadab signaali 3 dBi antenni: 30 + 3 − 2.15 = 30.85 dBm, umbes 1.2 W e.r.p. See ületab piirangu, seega vähenda saatevõimsust.

`set tx` määrab LoRa kiibi väljundi dBm-ides. Kiibi SX1262 enda ülempiir on 22 dBm ja püsivara sisestatud arvu ei kontrolli. Lisavõimendiga plaadid, näiteks Heltec V4 või Station G2, saadavad palju suurema võimsusega, kui määratud arv näitab. Vaata enne seadistamist tootja tabelit ja alusta väikesest väärtusest.

### Töötsükkel {#duty-cycle}

Repiiter saadab kõigile enda ümber, seega kulutab ta oma eetriaega kiiremini kui kaasseade. MeshCore'i töötsükli piiraja vaikeväärtus on 50%, mis ületab selles ribas lubatu. Sea igal repiitril väärtuseks 10%:

```text
set dutycycle 10
```

### Sageduse täpsus {#frequency}

Kanal EU/UK (Narrow), 869.618 MHz ribalaiusega 62.5 kHz, ulatub kuni 869.649 MHz-ni: vähem kui 1 kHz alamriba ülemisest piirist allpool. Signaal peab igal temperatuuril ribasse jääma. Selleks on vaja temperatuurikompenseeritud kristalli (TCXO). See on peaaegu igal praegusel plaadil. Vanemad plaadid, millel seda pole, näiteks Heltec V2, triivivad 62.5 kHz juures usaldusväärseks tööks liiga palju.

### Märkused riikide kohta {#countries}

- **ELi liikmesriigid** peavad selle alamriba nendel tingimustel kättesaadavaks tegema (otsus 2006/771/EÜ, artikkel 3).
- **Ühendkuningriik:** samad piirangud on Ofcomi dokumendis [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Šveits ja Liechtenstein:** samad piirangud on OFCOM-i dokumendis [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norra:** samad piirangud on [üldlubade määruses](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Need märkused ei ole õigusnõu. Reeglid muutuvad. Kahtluse korral küsi oma riigi reguleerivalt asutuselt.

## Paigalduse kontrollnimekiri {#checklist}

Enne kui repiitri üles paned, käi läbi
[repiitri kontrollnimekiri](/guides/repeater-checklist/). Selles on kirjas iga asi,
mida kontrollida, koos käsuga, mis seda näitab.

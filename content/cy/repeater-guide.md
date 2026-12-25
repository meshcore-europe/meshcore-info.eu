---
title: Canllaw ailadroddyddion
lead: Mae ailadroddydd mewn man uchel yn anfon negeseuon ymlaen i bawb o'i gwmpas, ar draws tref neu ddyffryn cyfan. Dewisa safle, rho bŵer iddo o'r haul, gosoda fe a chadwa o fewn y gyfraith.
description: 'Cynllunia, pwera, ffurfweddu a defnyddia ailadroddydd MeshCore yn gyfreithlon yn Ewrop: dewis safle, maint system solar, gosodiadau CLI, a therfynau pŵer a chylchred gwaith 868 MHz.'
eyebrow: 868 MHz · hyd at 500 mW · heb drwydded
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Ailadroddyddion sy'n cario'r rhwyll. Dydy cymdeithion, y radios rwyt ti'n anfon negeseuon ohonyn nhw, ddim yn trosglwyddo negeseuon ymlaen. Felly heb ailadroddyddion, dim ond y bobl o fewn ystod uniongyrchol y byddi di'n eu cyrraedd. Mae ailadroddydd yn y lle iawn yn ymestyn y rhwyll i bawb o'i gwmpas. Mae'r canllaw hwn yn dilyn cadarnwedd MeshCore 1.19.0.

Cyn dechrau, siarada â'th [grŵp lleol](/community/). Maen nhw'n gwybod ble mae bylchau yn y ddarpariaeth, pa [ragosodiad mae dy ardal yn ei ddefnyddio](/guides/settings/) a sut i enwi ailadroddyddion. Edrycha ar y [mapiau darpariaeth](/map/) i weld ailadroddyddion yn dy ymyl, a dweda helo ar y [sianeli](/guides/channels/) cyhoeddus neu leol.

## Oes angen un arnat ti? {#need}

Mae ailadroddydd yn trosglwyddo pob neges gorlif mae'n ei chlywed, ac mae pob
ailadroddydd o fewn cyrraedd yn rhannu'r un amser darlledu. Lle mae'r rhwyll eisoes
yn dy gyrraedd di, mae un ailadroddydd arall yn ychwanegu traffig, nid
darpariaeth. Gall cydymaith mewn lle uchel, wrth ffenest atig neu ar falconi,
fod yn ddigon i ti.

Dydy mwy o ailadroddyddion mewn un lle ddim yn rhannu'r gwaith. Mae pob un sy'n clywed
neges yn ei hanfon eto, ar ôl saib byr ar hap. Gyda 5 ailadroddydd o fewn
cyrraedd ei gilydd, mae un neges yn mynd allan 6 gwaith. Mae pob ailadroddydd yn
defnyddio ei [gylch dyletswydd](#duty-cycle) ei hun arni. Dydy chweched ailadroddydd yno
ddim yn gadael unrhyw neges ychwanegol drwodd; dim ond seithfed darllediad mae'n ei
ychwanegu. Mae ailadroddyddion yn ychwanegu capasiti dim ond lle maen nhw'n cario
negeseuon gwahanol: lle na allan nhw glywed ei gilydd, neu mewn
[rhanbarthau](/guides/settings/#traffic) gwahanol. Mae [canolbwynt ac
adenydd](/guides/hub-and-spoke/) yn esbonio pam nad yw asgwrn cefn ar wahân gyda
chelloedd o'i gwmpas yn datrys hyn eto.

Gosoda ailadroddydd lle mae bwlch yn y ddarpariaeth:

- dydy'r [mapiau darpariaeth](/map/) ddim yn dangos ailadroddydd yn dy ymyl, neu dim ond rhai nad yw dy gydymaith yn eu clywed;
- mae dy grŵp lleol yn dweud bod angen un ar yr ardal.

Mae map yn dangos ble mae ailadroddyddion, nid a yw dy gydymaith yn eu cyrraedd.
Gwiria hynny cyn i ti benderfynu:

- **Darganfod nodau cyfagos.** Mae'r offeryn hwn yn ap MeshCore yn gofyn i'r
  ailadroddyddion o fewn ystod uniongyrchol ateb, ac yn dangos pa mor dda mae pob un
  yn dy glywed di. Mae angen cadarnwedd 1.10.0 neu'n ddiweddarach ar dy gydymaith.
- **Cerdded o gwmpas.** Cer â'th gydymaith drwy'r ardal, pingia'r
  ailadroddyddion ac anfona negeseuon prawf. Lle maen nhw'n peidio â chyrraedd,
  mae'r ddarpariaeth ar goll.
- **Dilyn neges brawf.** Anfona neges ar sianel a chwilia amdani ar
  [ddadansoddwr](/map/). Mae'n dangos pa ailadroddyddion a'i hanfonodd ymlaen.

Mewn ardal brysur, mae dy ailadroddydd yn clywed llawer o rai eraill. Gall
[pŵer trosglwyddo](#erp) is fod yn ddigon wedyn, ac mae'n atal dy ailadroddydd rhag
ychwanegu traffig ymhell i ffwrdd.

## Dewis safle {#site}

Mae uchder yn bwysicach na phŵer. Mae LoRa ar 868 MHz yn teithio orau ar hyd llinell welediad glir. Mae bryniau, adeiladau a choed trwchus yn costio llawer mwy o gyrhaeddiad nag y mae ychydig o filiwatiau ychwanegol yn ei ennill yn ôl.

- **Dos yn uchel.** Mae to, mast, adeilad tal neu fryn yn cyrraedd llawer mwy
  na sil ffenest. Mae hyd yn oed ychydig fetrau uwchben y toeau o gwmpas yn helpu.
  Am enghreifftiau, edrycha ar y [safleoedd mae DTIS yn eu defnyddio](https://www.dtis.io/locaties) yn
  yr Iseldiroedd: 30 ailadroddydd, rhwng 10 a 208 m o uchder. Yn Drenthe, mae ailadroddydd
  ar y [tŵr teledu yn Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Cadwa'r antena yn glir.** Gosoda hi uwchben ymylon y to, i ffwrdd o
  fetel, cafnau ac antenâu eraill.
- **Gwiria'r olygfa.** Mae offer fel [HeyWhatsThat](https://www.heywhatsthat.com/)
  yn dangos beth sydd i'w weld o leoliad. Mae ap MeshCore
  [yn cyfrifo beth all ailadroddydd yno ei gyrraedd](#check-site).
- **Gad le rhydd.** Mae llwybr radio angen gofod rhydd o gwmpas y llinell uniongyrchol,
  nid y llinell ei hun yn unig. Ar 868 MHz, mae'r gofod hwnnw tua 20 m yng
  nghanol llwybr 5 km. Dros 20 km, mae tua 40 m.
- **Gofyn am ganiatâd.** Sicrha gydsyniad y perchennog ar gyfer y to neu'r mast, a chytuna
  sut byddi di'n cyrraedd yr ailadroddydd i'w gynnal. Anfona
  [Ailadroddydd ar dy adeilad](/guides/host-a-repeater/) atyn nhw. Mae'n ateb eu
  cwestiynau, ac mae cytundeb byr ynddo i'w lofnodi.

### Gwirio safle yn yr ap {#check-site}

Mae gan fersiwn 1.33 neu ddiweddarach o ap MeshCore yr offer hyn o dan **Tools** yn
ei ddewislen. Maen nhw'n gweithio heb radio wedi'i gysylltu.

- Mae **Line of Sight** yn llunio'r tir rhwng 2 bwynt, a'r gofod sydd ei angen ar y
  signal uwch ei ben. Pwysa'n hir ar 2 bwynt ar y map, neu tapia ailadroddyddion.
- Mae **Antenna Coverage** yn dangos ar y map beth all antena ar 1 pwynt ei gyrraedd.
  Pwysa'n hir ar bwynt neu tapia ailadroddydd. Ychwanega ragor o bwyntiau i gymharu safleoedd.

Ar gyfrifiadur, dewisa **Add Point** yn newislen yr offeryn a theipia'r cyfesurynnau.

Mae'r ddau offeryn yn rhoi'r antena ar dy safle ar 5 m i ddechrau, felly gosod
yr uchder rwyt ti'n ei fwriadu yng ngosodiadau'r offeryn. Mae Antenna Coverage yn rhoi antena
derbyn ar 1 m i ddechrau. Heb radio wedi'i gysylltu, mae Line of Sight yn dechrau ar 915 MHz: gosod
amledd dy [ragosodiad](/guides/settings/) yn ei osodiadau.

Mae'r offer yn cyfrifo ar sail data uchder, a dydyn nhw ddim yn profi dy radio. Gwiria goed
ac adeiladau newydd dy hun. Yna cer â chydymaith i'r safle a gwela pa
ailadroddyddion mae'n eu clywed.

Mae [mesuriad yn Bonn](https://github.com/mclab-hbrs/lora-bonn) yn dangos pam.
Anfonodd synwyryddion ar lorïau sbwriel negeseuon LoRa at 9 derbynnydd ar doeau am
230 diwrnod. Ar yr un pellter, roedd y signal yn aml yn newid ddeg gwaith o un
stryd i'r llall. Wnaeth cyfrifiad gyda data uchder manwl ddim ei ragweld yn well
na fformiwla syml. Daeth y rhan fwyaf o'r negeseuon o tua 3 km, a'r bellaf o 13 km,
gyda gosodiadau LoRaWAN yn hytrach na rhai MeshCore.

![Line of Sight yn ap MeshCore: y tir rhwng 2 bwynt, a'r gofod sydd ei angen ar y signal uwch ei ben](/media/guides/line-of-sight.webp)

![Antenna Coverage yn ap MeshCore: yr ardal y gall antena ar fryn ei chyrraedd, ar fap](/media/guides/antenna-coverage.webp)

## Caledwedd {#hardware}

- **Bwrdd.** Dewisa fwrdd nRF52 pŵer isel fel y
  [Heltec T114](/devices/), RAK WisBlock neu'r SenseCAP Solar Node. Mae byrddau
  ESP32 yn defnyddio mwy o bŵer (mae'r dudalen dyfeisiau yn eu marcio'n High), ac mae hynny'n
  ei gwneud hi'n anodd rhedeg ar ynni solar.
- **Antena.** Defnyddia antena wedi'i gwneud ar gyfer 868 MHz, wedi'i gosod yn fertigol. Mae'r
  [canllaw antenâu](/guides/antenna/) yn trafod mathau, cysylltwyr, cebl a
  gosod. Mae cynnydd yr antena yn cyfrif o fewn y terfyn pŵer cyfreithiol. Gwela
  [Terfynau cyfreithiol](#legal).
- **Cebl.** Cadwa'r cebl cyfechelog yn fyr, neu ddefnyddia gebl colled isel. Ar 868 MHz, gall
  ychydig fetrau o gebl tenau golli hanner dy bŵer.
- **Blwch.** Blwch sy'n dal dŵr (IP65 neu well) gyda chwarren gebl, twll
  awyru neu ddraenio rhag anwedd, a lliw golau neu gysgod rhag yr haul.
  Mae batris yn dioddef mewn gwres, ac elli di ddim eu gwefru o dan y rhewbwynt.
- **Mellt.** Mae antena ar do yn darged. Dilyna'r rheolau lleol ar gyfer
  daearu, neu gosoda hi lle na fyddai mellten yn cyrraedd gwifrau'r
  adeilad.

**Gwela waith adeiladu cyflawn.** Mae'r gymuned Tsiec yn rhestru
[ailadroddyddion wedi'u hadeiladu](https://meshcore.cz/en:hardware:stavby) gyda'u rhannau,
eu prisiau a sgôr risg tân. Enghreifftiau ydyn nhw, a dydy'r wici ddim wedi'u
gwirio. Gall batris fynd ar dân: adeilada un dy hun dim ond os wyt ti'n deall
electroneg.

## Pŵer a maint y system solar {#power}

Rhaid i ailadroddydd solar oroesi wythnosau tywyllaf y gaeaf. Tro'r modd arbed pŵer ymlaen yn gyntaf:
ar ôl `powersaving on`, mae'r ailadroddydd yn cysgu rhwng pecynnau. Mae'n
gweithio ar fyrddau nRF52, ac ar fyrddau ESP32 heb bont yn eu cadarnwedd. Yna
dewisa faint y batri a'r panel:

1. **Mesura'r llwyth.** Rheda'r ailadroddydd wedi'i ffurfweddu drwy fesurydd pŵer USB am ddiwrnod. Darllena'r ynni a ddefnyddiwyd mewn wat-oriau (Wh). Mae traffig dy ardal yn newid y rhif, felly mesura ar y safle os gelli di.
2. **Ychwanega gronfa wrth gefn.** Cynllunia gapasiti batri ar gyfer o leiaf 5 i 7 diwrnod heb haul defnyddiol.
3. **Ffeindia haul dy aeaf.** Mae [teclyn PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) rhad ac am ddim yr UE yn dangos faint o ynni mae panel yn ei gynhyrchu bob mis, mewn unrhyw leoliad. Defnyddia'r mis â'r lleiaf o haul.
4. **Dewisa faint y panel.** Rhaid i'r panel ailgyflenwi defnydd pob dydd yn y mis gwaethaf hwnnw, gyda lle i golledion gwefru.

Enghraifft wedi'i chyfrifo, gyda rhifau tybiedig: mae angen batri o 7 Wh o leiaf ar ailadroddydd sy'n defnyddio 1 Wh y dydd, ar gyfer wythnos wrth gefn, tua 2 Ah o gapasiti defnyddiadwy ar 3.7 V. Os yw PVGIS yn dweud bod panel 1 W ar dy safle yn rhoi 0.5 Wh y dydd ym mis Rhagfyr, mae angen panel 2 W o leiaf arnat ti. Mae 3 i 5 W yn gadael lle ar gyfer cymylau, eira a heneiddio.

### Gogwydda'r panel {#panel}

Mae haul y gaeaf yn aros yn isel, felly prin yw'r golau y mae panel gwastad yn ei ddal. Tro'r panel tua'r de
a'i ogwyddo 60 i 70°. Bydd eira hefyd yn llithro oddi arno'n gynt.

Dyma faint mae pob wat o banel yn ei roi ar ddiwrnod cyffredin ym mis Rhagfyr:

| Lle | Gwastad | Ar ogwydd 60° |
| --- | --- | --- |
| Rhufain | 1.34 Wh | 3.13 Wh |
| München | 0.71 Wh | 1.85 Wh |
| Amsterdam | 0.37 Wh | 1.08 Wh |
| Stockholm | 0.08 Wh | 0.54 Wh |
| Trondheim | 0.01 Wh | 0.08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Cyfrifwyd gyda PVGIS 5.2 ar gyfer panel sy'n wynebu'r de, gyda cholledion o 14%. Mae coed,
adeiladau ac eira yn lleihau'r ffigurau hyn. Gwiriwyd ddiwethaf: 3 Rhagfyr 2026.

**Yn y gogledd pell**, dydy'r haul ddim yn cynnal ailadroddydd drwy'r gaeaf. Ger
Tromsø, dydy e ddim yn rhoi unrhyw beth ym mis Rhagfyr a mis Ionawr, ar unrhyw ongl. Dewisa safle
lle mae pŵer o'r prif gyflenwad, neu disgwylia i'r ailadroddydd stopio nes i'r haul ddod yn ôl.

### Dewisa banel sy'n gweddu i'r bwrdd {#panel-voltage}

Gall gormod o foltiau dorri mewnbwn solar bwrdd. Gwiria derfyn dy fwrdd
cyn i ti brynu panel:

- Mae bwrdd sylfaen RAK19007 yn derbyn
  [5.5 V ar y mwyaf](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Ar gyfer y Heltec T114, mae Heltec yn argymell
  [panel o tua 5 V](https://heltec.org/project/mesh-node-t114/).
- Mae angen panel o
  [18 i 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) ar y Heltec MeshSolar.

Mae angen gwefrydd wedi'i wneud ar ei gyfer ar banel 12 V, rhwng y panel a'r batri.

## Ei osod {#config}

**Fflachia fe.** Defnyddia'r [fflachiwr](/firmware/flasher/) a dewisa **Ailadroddydd** fel rôl dy fwrdd. Edrycha ar [Dechrau arni](/get-started/#flash) am y camau fflachio.

**Gosoda fe dros USB.** Tra bod yr ailadroddydd yn dal wedi'i gysylltu â dy gyfrifiadur, agor y [consol cyfresol](/firmware/console/) ar y wefan hon neu [config.meshcore.io](https://config.meshcore.io). Gelli di hefyd ddefnyddio unrhyw derfynell gyfresol ar 115200 baud. Y gorchmynion pwysicaf:

| Beth | Gorchymyn |
|---|---|
| Newid cyfrinair y gweinyddwr | `password <new password>` |
| Cyfrinair i westeion, sy'n gallu darllen ei statws | `set guest.password <password>` |
| Cyfrinair i ddarllen ei synwyryddion hefyd, ers 1.19 | `set ro.password <password>` |
| Rhoi enw iddo | `set name <name>` |
| Rhagosodiad radio: amledd, lled band, SF, CR (ailgychwyn i'w roi ar waith) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Terfyn cylch dyletswydd, fel canran | `set dutycycle 10` |
| Pŵer trosglwyddo'r sglodyn radio, mewn dBm | `set tx <dBm>` |
| Lleoliad, er mwyn iddo ymddangos ar fapiau | `set lat <degrees>` a `set lon <degrees>` |
| Manylion cyswllt ar gyfer gweithredwyr eraill | `set owner.info <text>` |
| Oriau rhwng adverts gorlif, sef y rhai y mae'r rhwyll gyfan yn eu clywed | `set flood.advert.interval <hours>` |
| Ei gyhoeddi nawr | `advert` |
| Ailgychwyn | `reboot` |

Cyfrinair diofyn y gweinyddwr yw `password`, ac mae unrhyw un sy'n mewngofnodi ag ef yn dod yn weinyddwr. Newidia fe cyn i'r ailadroddydd fynd ar yr awyr.

Mae cyfrinair y gwesteion yn wag i ddechrau. Gall unrhyw un wedyn fewngofnodi fel gwestai heb
gyfrinair a darllen statws yr ailadroddydd a'i gymdogion. Mae pob cais yn
draffig ar y rhwyll. Gosoda gyfrinair i westeion a'i rannu â'r bobl sydd ei
angen.

Ers 1.19, gall ailadroddydd gael cyfrinair darllen yn unig hefyd. Mae pwy bynnag sy'n mewngofnodi
ag ef yn darllen synwyryddion yr ailadroddydd hefyd, ond dydy e'n newid dim. Mae'n wag
i ddechrau, ac felly does neb yn gallu ei ddefnyddio. Rhaid i'r 3 chyfrinair fod yn
wahanol i'w gilydd.

**Cadwa adverts yn brin.** Mae ailadroddydd yn llwybro heb adverts. Dim ond ei roi yn
rhestrau cysylltiadau pobl eraill mae ei adverts yn ei wneud. Mae advert gorlif yn lledu fel neges gyntaf:
mae pob ailadroddydd sy'n ei glywed yn ei anfon eto, hyd at 8 naid yn ddiofyn.
Mae ailadroddydd yn anfon un bob 47 awr yn ddiofyn. Diffodda fe gyda
`set flood.advert.interval 0`, oni bai bod dy [grŵp lleol](/community/) yn gofyn
amdano. Os wyt ti'n ei gadw, 168 awr yw'r cyfnod hiraf. Mae advert dim naid
yn cyrraedd nodau o fewn ystod uniongyrchol yn unig, ac mae'n costio un trosglwyddiad.
Mae ailadroddydd newydd yn anfon un bob 2 funud nes i ti gadw gosodiad. I'w cadw,
gosoda `advert.interval` rhwng 60 a 240 munud.

**Dewisa enw.** Rho enw iddo yn yr un ffordd ag mae dy grŵp lleol yn enwi ei ailadroddyddion.
Os nad oes grŵp, rho'r wlad, y lle ac enw byr ynddo, er enghraifft
`DE-63477-MUF1`. Felly mae gweithredwyr eraill yn gweld ble mae'r ailadroddydd. Gall enw
gynnwys hyd at 31 beit, ac mae lle i 23 mewn advert sydd hefyd yn cario lleoliad.

**Defnyddia'r rhagosodiad ar gyfer dy ardal.** Mae [Gosodiadau a argymhellir](/guides/settings/) yn rhoi'r gwerthoedd `set radio` fesul gwlad. Gyda gwerthoedd eraill dydy dy ailadroddydd ddim yn clywed y mesh. Ar gyfer EU/UK (Narrow) y gorchymyn yw `set radio 869.618,62.5,8,8`.

**Gosoda'r cloc.** Heb fodiwl cloc (RTC), mae ailadroddydd yn colli'r amser bob tro mae'r
pŵer yn torri, ac mae'n dechrau eto o fis Mai 2024. Tra bo'n rhedeg, mae ei gloc hefyd
yn crwydro: mae'n mynd fwyfwy ar y blaen neu ar ei hôl hi. Felly gosoda'r cloc bob hyn a hyn:
mewngofnoda o bell o'r ap a defnyddia `clock sync`, neu gosoda'r amser dros USB. Gyda
modiwl RTC, prin y bydd angen i ti wneud hynny: mae'n cadw'r amser drwy doriadau pŵer ac yn crwydro
llawer llai. Mae'r gadarnwedd yn dod o hyd i fodiwl DS3231, RV3028, PCF8563 neu RX8130
ar ei phen ei hun.

**Mae bwrdd gyda GPS** yn gosod y ddau i ti. Ar ôl `gps on`, mae'r ailadroddydd yn nôl yr
amser o'r GPS bob 30 munud, ac mae `gps setloc` yn copïo ei leoliad i
`lat` a `lon`. Mae'r GPS yn defnyddio pŵer drwy'r amser tra bydd ymlaen. Ar ynni solar, rheda
`gps setloc` unwaith ar y safle a diffodda'r GPS gyda `gps off`. Wedyn bydd angen
`clock sync` ar y cloc eto. Ers 1.19, mae `gps period 1h` yn deffro'r GPS unwaith
yr awr yn lle ei gadw ymlaen.

**Ei reoli o bell.** Unwaith y bydd ar y mesh, mewngofnoda o ap MeshCore gyda chyfrinair y gweinyddwr. Yno rwyt ti'n darllen ei statws ac yn defnyddio'r un gorchmynion dros y radio. Dim ond dros USB mae rhai gorchmynion yn gweithio, fel `set freq` a'r ailosodiad ffatri `erase`.

**Cadw ei hunaniaeth.** Cyn dileu, teipia `get prv.key` dros USB a chadwa'r allwedd breifat mae'n ei dangos mewn lle diogel. Ar ôl dileu, mae `set prv.key <key>` a `reboot` yn rhoi ei hen hunaniaeth yn ôl i'r ailadroddydd, felly mae nodau sy'n ei adnabod yn dod o hyd iddo o dan yr un rhagddodiad.

Mae'r rhestr lawn o orchmynion yn y [cyfeirlyfr CLI MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Ei ddiweddaru dros yr awyr {#update}

Unwaith y bydd yr ailadroddydd wedi'i osod yn uchel, rwyt ti'n ei ddiweddaru o'r ddaear. Mewngofnoda yn
ap MeshCore gyda chyfrinair y gweinyddwr, agor ei linell orchymyn a theipia
`start ota`. Mae'r camau ar gyfer byrddau nRF52 ac ESP32 isod. Mae pob bwrdd arall yn ateb `Error`:
diweddara hwnnw dros USB.

**Byrddau nRF52**, fel RAK, Heltec T114, Seeed XIAO a SenseCAP Solar:

1. Lawrlwytha **ZIP** y gadarnwedd newydd ar gyfer dy fwrdd o'r [fflachiwr gwe](https://flasher.meshcore.io).
2. Teipia `start ota`. Mae'r ailadroddydd yn ateb `OK` ac yn ymddangos dros Bluetooth fel `<board>_OTA`, er enghraifft `RAK4631_OTA`.
3. Agor ap nRF Device Firmware Update ar dy ffôn, dewisa'r ZIP a'r ailadroddydd, ac uwchlwytha. Mae'n cymryd ychydig funudau.

Gosoda'r [cychwynnydd OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
ar fwrdd nRF52 cyn ei godi i'w le. Gyda'r cychwynnydd gwreiddiol, dim ond dros USB y
gelli di drwsio diweddariad sydd wedi methu. Gydag OTAFIX, mae'r bwrdd yn mynd yn ôl i'r
modd diweddaru, ac rwyt ti'n trio eto dros Bluetooth. Mae `get bootloader.ver` yn dangos
pa un sydd ar fwrdd: gydag OTAFIX, mae `OTAFIX` yn yr ateb.

Ar ôl diweddariad, mae `ver` yn dangos fersiwn y gadarnwedd sy'n rhedeg nawr.

**Byrddau ESP32**, fel y Heltec V3 a V4:

1. Lawrlwytha'r `.bin` **heb ei uno** ar gyfer dy fwrdd o'r fflachiwr gwe:
   y ffeil heb "merged" yn ei henw.
2. Teipia `start ota`. Mae'r ailadroddydd yn agor rhwydwaith Wi-Fi o'r enw `MeshCore-OTA`
   ac yn anfon cyfeiriad ei dudalen uwchlwytho yn ei ateb.
3. O fewn cyrraedd y Wi-Fi, cysyllta dy ffôn neu dy liniadur â'r rhwydwaith hwnnw, agora'r
   cyfeiriad ac uwchlwytha'r ffeil.

## Terfynau cyfreithiol {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Mae rhagosodiadau Ewropeaidd MeshCore yn yr is-fand **869.40-869.65 MHz**. Yn yr UE, y DU, y Swistir a Norwy, mae ar agor i ddyfeisiau amrediad byr heb drwydded, o fewn y terfynau hyn:

- **500 mW e.r.p.** o bŵer pelydrol ar y mwyaf;
- **cylchred gwaith o 10%** ar y mwyaf: dim mwy na 360 eiliad o drawsyrru mewn unrhyw awr, fesul dyfais. Fel arall, caiff dyfais ddefnyddio listen-before-talk gydag adaptive frequency agility fel y'i diffinnir yn ETSI EN 300 220-2;
- rhaid i'r signal cyfan, 250 kHz o led ar y mwyaf, aros y tu mewn i'r is-fand.

Mae'r band yn cael ei rannu: chei di ddim tarfu ar wasanaethau trwyddedig, a gall eraill darfu arnat ti.
Rhaid i'r radio gael marc CE (ym Mhrydain Fawr, CE neu UKCA).
{{< /callout >}}

Ffynonellau: [Argymhelliad CEPT ERC 70-03](https://docdb.cept.org/document/845), Atodiad 1, band h1.7;
[Penderfyniad y Comisiwn 2006/771/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) a'i ddiwygiadau;
[ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), band O.

### Pŵer: e.r.p. a'th antena {#erp}

Mae'r terfyn yn berthnasol i'r pŵer *pelydrol*, wedi'i fesur o'i gymharu ag antena deupol syml (e.r.p.). Mae cynnydd yr antena yn cyfrif, ac rwyt ti'n tynnu colled y cebl. Mae gwneuthurwyr yn nodi cynnydd antena mewn dBi, sydd 2.15 dB yn fwy na'r un cynnydd mewn dBd (o'i gymharu â deupol). Cadwa'r swm hwn ar 27 dBm (500 mW) neu'n is:

> pŵer trawsyrru (dBm) + cynnydd antena (dBi) − colled cebl (dB) − 2.15 ≤ 27

- Bwrdd sy'n trawsyrru 22 dBm i antena 5 dBi drwy 1 dB o gebl: 22 + 5 − 1 − 2.15 = 23.85 dBm, tua 240 mW e.r.p. O fewn y terfyn.
- Bwrdd gyda mwyhadur 30 dBm (1 W) i antena 3 dBi: 30 + 3 − 2.15 = 30.85 dBm, tua 1.2 W e.r.p. Dros y terfyn: gostynga'r pŵer trawsyrru.

Mae `set tx` yn gosod allbwn y sglodyn LoRa, mewn dBm. Mae'r sglodyn SX1262 ei hun yn cyrraedd 22 dBm ar y mwyaf, a dydy'r gadarnwedd ddim yn gwirio'r rhif rwyt ti'n ei roi. Mae byrddau gyda mwyhadur ychwanegol, fel y Heltec V4 neu'r Station G2, yn trawsyrru llawer mwy na'r rhif rwyt ti'n ei osod. Gwiria dabl y gwneuthurwr cyn ei osod, a dechreua'n isel.

### Cylchred gwaith {#duty-cycle}

Mae ailadroddydd yn trawsyrru ar ran pawb o'i gwmpas, felly mae'n defnyddio ei amser ar yr awyr yn gyflymach na chydymaith. Y gwerth diofyn ar gyfyngydd cylchred gwaith MeshCore yw 50%, sy'n uwch na'r hyn mae'r band hwn yn ei ganiatáu. Gosoda fe ar 10% ar bob ailadroddydd:

```text
set dutycycle 10
```

### Cywirdeb amledd {#frequency}

Mae sianel EU/UK (Narrow), 869.618 MHz gyda lled band 62.5 kHz, yn cyrraedd hyd at 869.649 MHz: llai nag 1 kHz o dan frig yr is-fand. Rhaid i'r signal aros y tu mewn i'r band ar bob tymheredd. Mae hynny'n gofyn am grisial â chydadfer tymheredd (TCXO). Mae gan bron bob bwrdd cyfredol un. Mae byrddau hŷn hebddo, fel y Heltec V2, yn drifftio gormod i weithio'n ddibynadwy ar 62.5 kHz.

### Nodiadau gwledydd {#countries}

- **Rhaid i aelod-wladwriaethau'r UE** sicrhau bod yr is-fand hwn ar gael ar yr amodau hyn (Penderfyniad 2006/771/EC, Erthygl 3).
- **Y Deyrnas Unedig:** yr un terfynau, yn [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) Ofcom.
- **Y Swistir a Liechtenstein:** yr un terfynau, yn [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) OFCOM.
- **Norwy:** yr un terfynau, yn y [rheoliad ar awdurdodiadau cyffredinol](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Nid cyngor cyfreithiol yw'r nodiadau hyn. Mae rheolau'n newid. Os wyt ti'n ansicr, gwiria gyda'th reoleiddiwr cenedlaethol.

## Rhestr wirio gosod {#checklist}

Cyn i ti osod yr ailadroddydd, dos drwy'r
[rhestr wirio ailadroddydd](/guides/repeater-checklist/). Mae'n nodi pob peth i'w
wirio, a'r gorchymyn sy'n ei ddangos.

---
title: Kartotuvo vadovas
lead: Aukštai pastatytas kartotuvas perduoda žinutes visiems aplinkui, visame mieste ar slėnyje. Pasirink vietą, maitink jį saulės energija, sukonfigūruok ir laikykis įstatymų.
description: 'Kaip Europoje suplanuoti, maitinti, sukonfigūruoti ir teisėtai naudoti MeshCore kartotuvą: vietos parinkimas, saulės sistemos dydis, CLI nustatymai, 868 MHz galios ir darbo ciklo ribos.'
eyebrow: 868 MHz · iki 500 mW · be licencijos
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Retransliatoriai palaiko mesh tinklą. Kompanionai, t. y. radijo stotelės, iš kurių siunti žinutes, žinučių toliau neperduoda. Todėl be retransliatorių pasieki tik tuos žmones, kurie yra tiesioginio ryšio zonoje. Gerai parinktoje vietoje retransliatorius išplečia mesh tinklą visiems aplinkiniams. Šis vadovas parašytas pagal MeshCore programinę įrangą 1.19.0.

Prieš pradėdamas pasikalbėk su savo [vietine grupe](/community/). Jos nariai žino, kur trūksta aprėpties, [kokį nustatymų rinkinį naudoja tavo vietovė](/guides/settings/) ir kaip vadinti kartotuvus. [Aprėpties žemėlapiuose](/map/) patikrink, ar netoli tavęs yra kartotuvų, ir pasisveikink viešuose arba vietiniuose [kanaluose](/guides/channels/).

## Ar tau jo reikia? {#need}

Retransliatorius perduoda toliau kiekvieną išgirstą flood žinutę. Visi veikimo zonoje esantys retransliatoriai dalijasi tuo pačiu eterio laiku. Ten, kur mesh tinklas tave jau pasiekia, dar vienas retransliatorius padidina srautą, o ne aprėptį. Tau gali pakakti aukštai padėto kompaniono: palėpės lange ar balkone.

Daugiau retransliatorių vienoje vietoje darbo tarpusavyje nepasidalija. Kiekvienas, išgirdęs žinutę, po trumpo atsitiktinio laukimo ją persiunčia. Kai 5 retransliatoriai girdi vienas kitą, viena žinutė išsiunčiama 6 kartus. Kiekvienas retransliatorius tam eikvoja savo [darbo ciklą](#duty-cycle). Šeštas retransliatorius ten nepraleidžia nė vienos papildomos žinutės. Jis tik prideda septintą siuntimą. Retransliatoriai padidina talpą tik ten, kur perduoda skirtingas žinutes: kur negirdi vienas kito arba skirtinguose [regionuose](/guides/settings/#traffic). Kodėl atskiras stuburinis tinklas su aplink jį išdėstytomis celėmis to dar neišsprendžia, rasi puslapyje [hub and spoke](/guides/hub-and-spoke/).

Kartotuvą statyk ten, kur trūksta aprėpties:

- [aprėpties žemėlapiuose](/map/) netoli tavęs nėra kartotuvo arba yra tik tokie, kurių tavo kompanionas negirdi;
- vietinė grupė sako, kad vietovei jo reikia.

Žemėlapis rodo, kur yra retransliatoriai, bet ne tai, ar tavo kompanionas juos pasiekia.
Prieš nuspręsdamas tai patikrink:

- **Aptik netoliese esančius mazgus.** Šis MeshCore programėlės įrankis paprašo
  tiesioginio ryšio zonoje esančių retransliatorių atsakyti. Jis parodo, kaip gerai kiekvienas
  iš jų tave girdi. Tavo kompanionui reikia programinės įrangos 1.10.0 ar naujesnės versijos.
- **Pavaikščiok po apylinkes.** Pasiimk kompanioną ir apeik vietovę, pinguok
  retransliatorius ir siųsk bandomąsias žinutes. Kur jos nebepraeina, ten trūksta aprėpties.
- **Sek bandomąją žinutę.** Išsiųsk žinutę kanale ir surask ją
  [analizatoriuje](/map/). Jis parodo, kurie retransliatoriai ją perdavė toliau.

Judrioje vietovėje tavo retransliatorius girdi daug kitų. Tada gali pakakti mažesnės
[siuntimo galios](#erp), o ji neleidžia tavo retransliatoriui kelti papildomo srauto toli nuo tavęs.

## Pasirink vietą {#site}

Aukštis svarbesnis už galią. LoRa signalas 868 MHz dažniu geriausiai sklinda atvira tiesioginio matomumo linija. Kalvos, pastatai ir tankūs medžiai atima kur kas daugiau nuotolio, nei susigrąžintum keliais papildomais milivatais.

- **Kilk aukštai.** Stogas, stiebas, aukštas pastatas ar kalva aprėpia kur kas daugiau
  nei palangė. Padeda net keli metrai virš aplinkinių stogų.
  Pavyzdžių rasi [vietose, kurias naudoja DTIS](https://www.dtis.io/locaties)
  Nyderlanduose: 30 retransliatorių, nuo 10 iki 208 m aukštyje. Drentėje retransliatorius
  stovi ant [Hoogersmilde televizijos bokšto](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Laikyk anteną atviroje vietoje.** Montuok ją virš stogo kraštų, atokiau nuo
  metalo, latakų ir kitų antenų.
- **Patikrink matomumą.** Tokie įrankiai kaip [HeyWhatsThat](https://www.heywhatsthat.com/)
  parodo, kas matyti iš konkrečios vietos. MeshCore programėlė
  [apskaičiuoja, ką ten pastatytas retransliatorius gali pasiekti](#check-site).
- **Palik laisvos erdvės.** Radijo maršrutui reikia laisvos erdvės aplink tiesią liniją,
  ne tik pačios linijos. 868 MHz dažniu ta erdvė siekia apie 20 m aplink
  5 km maršruto vidurį. Kai maršrutas 20 km, ji siekia apie 40 m.
- **Paprašyk leidimo.** Gauk stogo ar stiebo savininko sutikimą ir susitark,
  kaip pateksi prie retransliatoriaus jo prižiūrėti. Nusiųsk savininkui
  [Retransliatorius ant tavo pastato](/guides/host-a-repeater/). Ten jis ras atsakymus į savo
  klausimus ir trumpą susitarimą pasirašyti.

### Patikrink vietą programėlėje {#check-site}

MeshCore programėlės 1.33 ir naujesnės versijos meniu šiuos įrankius rasi skiltyje **Tools**. Jie veikia ir be prijungto radijo.

- **Line of Sight** nubraižo žemės paviršių tarp 2 taškų ir erdvę, kurios signalui reikia virš jo. Ilgai paspausk 2 taškus žemėlapyje arba bakstelėk retransliatorius.
- **Antenna Coverage** žemėlapyje parodo, ką pasiektų antena 1 taške. Ilgai paspausk tašką arba bakstelėk retransliatorių. Pridėk daugiau taškų, kad palygintum vietas.

Kompiuteryje įrankio meniu pasirink **Add Point** ir įvesk koordinates.

Abu įrankiai iš pradžių nustato, kad antena tavo vietoje yra 5 m aukštyje, todėl įrankio nustatymuose nurodyk planuojamą aukštį. Antenna Coverage iš pradžių naudoja priimančiąją anteną 1 m aukštyje. Jei radijas neprijungtas, Line of Sight iš pradžių naudoja 915 MHz dažnį: jo nustatymuose nurodyk savo [profilio](/guides/settings/) dažnį.

Įrankiai skaičiuoja pagal aukščio duomenis ir tavo radijo netikrina. Medžius ir
naujus pastatus patikrink pats, tada nusinešk kompanioną į tą vietą ir pažiūrėk, kuriuos
retransliatorius jis girdi.

[Matavimas Bonoje](https://github.com/mclab-hbrs/lora-bonn) parodo, kodėl.
Jutikliai ant šiukšliavežių 230 dienų siuntė LoRa žinutes 9 imtuvams ant
stogų. Tokiu pat atstumu signalas kaimyninėse gatvėse dažnai skyrėsi dešimt
kartų. Skaičiavimas su išsamiais aukščio duomenimis to nenuspėjo tiksliau
nei paprasta formulė. Dauguma žinučių atkeliavo iš maždaug 3 km, o tolimiausia
iš 13 km. Siuntimui naudoti LoRaWAN nustatymai, ne MeshCore.

![Line of Sight MeshCore programėlėje: žemės paviršius tarp 2 taškų ir erdvė, kurios signalui reikia virš jo](/media/guides/line-of-sight.webp)

![Antenna Coverage MeshCore programėlėje: žemėlapyje pažymėta sritis, kurią gali pasiekti antena ant kalvos](/media/guides/antenna-coverage.webp)

## Įranga {#hardware}

- **Plokštė.** Rinkis mažai energijos naudojančią nRF52 plokštę, pavyzdžiui,
  [Heltec T114](/devices/), RAK WisBlock ar SenseCAP Solar Node. ESP32
  plokštės naudoja daugiau energijos (įrenginių puslapyje jos pažymėtos High).
  Todėl jas sunku maitinti saulės energija.
- **Antena.** Naudok 868 MHz dažniui skirtą anteną ir montuok ją vertikaliai.
  [Antenų vadove](/guides/antenna/) aprašyti antenų tipai, jungtys, kabeliai ir
  montavimas. Antenos stiprinimas įskaičiuojamas į leidžiamą galios ribą. Žr.
  skyrių [Teisinės ribos](#legal).
- **Kabelis.** Naudok trumpą koaksialinį kabelį arba rinkis mažų nuostolių kabelį.
  868 MHz dažniu per kelis metrus plono kabelio gali prarasti pusę galios.
- **Korpusas.** Rinkis nuo oro sąlygų apsaugotą dėžę (IP65 ar geresnę) su kabelio sandarinimo įvore.
  Jai reikia ventiliacijos ar drenažo angos nuo kondensato ir šviesios spalvos ar pavėsio nuo saulės.
  Baterijoms kenkia karštis, o esant minusinei temperatūrai jų įkrauti negalima.
- **Žaibas.** Antena ant stogo yra taikinys žaibui. Įžemindamas laikykis vietinių taisyklių
  arba montuok anteną ten, kur žaibo smūgis nepasiektų pastato elektros instaliacijos.

- **Pažiūrėk užbaigtus surinkimus.** Čekijos bendruomenė pateikia
  [retransliatorių surinkimų](https://meshcore.cz/en:hardware:stavby) sąrašą su dalimis,
  kainomis ir gaisro rizikos įvertinimu. Tai pavyzdžiai, wiki jų netikrino.
  Baterijos gali užsidegti: pats retransliatorių surink tik tada, jei išmanai elektroniką.

## Maitinimas ir saulės sistemos dydis {#power}

Saulės energija maitinamas retransliatorius turi atlaikyti tamsiausias žiemos savaites. Pirmiausia
įjunk energijos taupymą: po `powersaving on` retransliatorius tarp paketų miega. Tai
veikia nRF52 plokštėse ir ESP32 plokštėse, kurių programinėje įrangoje nėra tilto. Tada
apskaičiuok akumuliatoriaus ir saulės skydelio dydį:

1. **Išmatuok apkrovą.** Vieną dieną leisk sukonfigūruotam kartotuvui veikti per USB galios matuoklį. Nuskaityk sunaudotą energiją vatvalandėmis (Wh). Skaičius priklauso nuo srauto tavo vietovėje, todėl, jei gali, matuok vietoje.
2. **Pridėk rezervą.** Akumuliatoriaus talpą planuok bent 5–7 dienoms be naudingos saulės.
3. **Sužinok, kiek saulės būna žiemą.** Nemokamas ES įrankis [PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/) parodo, kiek energijos per mėnesį saulės modulis pagamina bet kurioje vietoje. Rinkis mėnesį, kai saulės mažiausiai.
4. **Parink modulio dydį.** Tą blogiausią mėnesį modulis turi grąžinti visą per dieną sunaudotą energiją, su atsarga įkrovimo nuostoliams.

Pavyzdys su pasirinktais skaičiais: kartotuvui, kuris naudoja 1 Wh per dieną, savaitės rezervui reikia bent 7 Wh akumuliatoriaus, tai apie 2 Ah naudingos talpos esant 3.7 V. Jei PVGIS rodo, kad 1 W modulis tavo vietoje gruodį duoda 0.5 Wh per dieną, tau reikia bent 2 W modulio. Modulis nuo 3 iki 5 W palieka atsargą debesims, sniegui ir senėjimui.

### Pakreipk plokštę {#panel}

Žiemą saulė būna žemai, todėl gulinti plokštė surenka mažai energijos. Atsuk ją į pietus ir pakreipk 60–70° kampu. Tada ir sniegas nuo jos greičiau nuslysta.

Štai kiek energijos kiekvienas plokštės vatas duoda vidutinę gruodžio dieną:

| Vieta | Gulsčia | Pakreipta 60° |
| --- | --- | --- |
| Roma | 1,34 Wh | 3,13 Wh |
| Miunchenas | 0,71 Wh | 1,85 Wh |
| Amsterdamas | 0,37 Wh | 1,08 Wh |
| Stokholmas | 0,08 Wh | 0,54 Wh |
| Tronheimas | 0,01 Wh | 0,08 Wh |
| Tromsė | 0 Wh | 0 Wh |

Apskaičiuota naudojant PVGIS 5.2 į pietus nukreiptai plokštei, įvertinus 14 % nuostolių. Medžiai,
pastatai ir sniegas sumažina šiuos skaičius. Paskutinį kartą tikrinta: 2026 m. gruodžio 3 d.

**Tolimojoje šiaurėje** saulės žiemą retransliatoriui neužteks. Netoli
Tromsės gruodį ir sausį ji nieko neduoda, nesvarbu, kokiu kampu. Rinkis vietą
su elektros tinklo maitinimu arba tikėkis, kad retransliatorius nustos veikti, kol grįš saulė.

### Suderink skydelį su plokšte {#panel-voltage}

Per didelė įtampa gali sugadinti plokštės saulės įėjimą. Prieš pirkdamas skydelį patikrink savo plokštės ribą:

- RAK19007 bazinė plokštė priima
  [ne daugiau kaip 5,5 V](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Heltec T114 plokštei Heltec pataria naudoti
  [maždaug 5 V skydelį](https://heltec.org/project/mesh-node-t114/).
- Heltec MeshSolar reikia
  [nuo 18 iki 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf) skydelio.

12 V skydeliui reikia jam skirto įkroviklio tarp skydelio ir akumuliatoriaus.

## Sukonfigūruok {#config}

**Įrašyk programinę įrangą.** Naudok [įrašymo įrankį](/firmware/flasher/) ir pasirink **Retransliatorius** kaip savo plokštės vaidmenį. Įrašymo žingsnius rasi puslapyje [Kaip pradėti](/get-started/#flash).

**Nustatyk per USB.** Kol retransliatorius dar prijungtas prie kompiuterio, atidaryk šios svetainės [nuosekliąją konsolę](/firmware/console/) arba [config.meshcore.io](https://config.meshcore.io). Taip pat gali naudoti bet kurį nuoseklųjį terminalą 115200 bodų sparta. Svarbiausios komandos:

| Ką | Komanda |
|---|---|
| Pakeisk administratoriaus slaptažodį | `password <new password>` |
| Slaptažodis svečiams, kurie gali skaityti jo būseną | `set guest.password <password>` |
| Slaptažodis, kuriuo galima skaityti ir jo jutiklius (nuo 1.19) | `set ro.password <password>` |
| Suteik jam pavadinimą | `set name <name>` |
| Radijo profilis: dažnis, juostos plotis, SF, CR (įsigalioja paleidus iš naujo) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Darbo ciklo riba procentais | `set dutycycle 10` |
| Radijo lusto siuntimo galia dBm | `set tx <dBm>` |
| Vieta, kad jis būtų rodomas žemėlapiuose | `set lat <degrees>` ir `set lon <degrees>` |
| Kontaktiniai duomenys kitiems operatoriams | `set owner.info <text>` |
| Valandos tarp flood skelbimų, kuriuos girdi visas mesh tinklas | `set flood.advert.interval <hours>` |
| Paskelbk apie jį dabar | `advert` |
| Paleisk iš naujo | `reboot` |

Numatytasis administratoriaus slaptažodis yra `password`, ir kiekvienas, kuris juo prisijungia, tampa administratoriumi. Pakeisk jį, kol kartotuvas dar neišėjo į eterį.

Iš pradžių svečio slaptažodis tuščias. Tada bet kas gali prisijungti kaip svečias be slaptažodžio ir matyti retransliatoriaus būseną bei jo kaimynus. Kiekviena užklausa yra srautas mesh tinkle. Nustatyk svečio slaptažodį ir duok jį tiems, kam jo reikia.

Nuo 1.19 retransliatorius gali turėti ir tik skaitymo slaptažodį. Kas prisijungia
su juo, mato ir retransliatoriaus jutiklius, bet nieko nekeičia. Iš pradžių jis
tuščias, ir tada niekas juo negali naudotis. Visi 3 slaptažodžiai turi skirtis
vienas nuo kito.

**Skelbimų siųsk mažai.** Retransliatorius nukreipia žinutes ir be skelbimų. Skelbimai tik įtraukia jį į kitų žmonių kontaktų sąrašus. Flood skelbimas sklinda kaip pirmoji žinutė: kiekvienas jį išgirdęs retransliatorius persiunčia jį toliau, pagal numatytuosius nustatymus iki 8 šuolių. Pagal numatytuosius nustatymus retransliatorius siunčia jį kas 47 valandas. Išjunk jį komanda `set flood.advert.interval 0`, nebent tavo [vietinė grupė](/community/) jo prašo. Jei jį paliksi, ilgiausias intervalas yra 168 valandos. Nulinio šuolio skelbimas pasiekia tik tiesioginio ryšio zonoje esančius mazgus ir kainuoja vieną siuntimą. Naujas retransliatorius siunčia jį kas 2 minutes, kol neišsaugosi kurio nors nustatymo. Jei nori juos palikti, nustatyk `advert.interval` nuo 60 iki 240 minučių.

**Pasirink pavadinimą.** Pavadink jį taip, kaip savo retransliatorius vadina tavo vietinė grupė.
Jei grupės nėra, įrašyk šalį, vietovę ir trumpą pavadinimą, pavyzdžiui,
`DE-63477-MUF1`. Taip kiti operatoriai matys, kur yra retransliatorius. Pavadinime
telpa iki 31 baito, o skelbime, kuriame yra ir padėtis, telpa 23.

**Naudok savo apylinkės profilį.** [Rekomenduojami nustatymai](/guides/settings/) pateikia `set radio` reikšmes pagal šalis. Su kitomis reikšmėmis tavo retransliatorius tinklo negirdi. EU/UK (Narrow) komanda yra `set radio 869.618,62.5,8,8`.

**Nustatyk laikrodį.** Be laikrodžio modulio (RTC) retransliatorius kaskart dingus elektrai
praranda laiką ir vėl pradeda skaičiuoti nuo 2024 m. gegužės. Kol jis veikia, jo laikrodis dar ir
nukrypsta: vis labiau skuba arba vėluoja. Todėl retkarčiais nustatyk laikrodį: prisijunk
nuotoliniu būdu per programėlę ir naudok `clock sync` arba nustatyk laiką per USB. Su
RTC moduliu to reikia retai: jis išsaugo laiką ir dingus elektrai, o
nukrypsta kur kas mažiau. Programinė įranga pati aptinka DS3231, RV3028, PCF8563 ar RX8130
modulį.

**Plokštė su GPS** pati nustato abu dalykus. Po `gps on` retransliatorius kas 30 minučių
gauna laiką iš GPS, o `gps setloc` įrašo savo padėtį į
`lat` ir `lon`. GPS naudoja energiją visą laiką, kol yra įjungtas. Jei naudoji saulės maitinimą,
įrengimo vietoje vieną kartą paleisk `gps setloc` ir išjunk GPS komanda `gps off`. Po to laikrodžiui
vėl reikės `clock sync`. Nuo 1.19 versijos komanda `gps period 1h` pažadina GPS kartą
per valandą, užuot laikiusi jį įjungtą.

**Valdyk nuotoliu.** Kai kartotuvas jau tinkle, prisijunk prie jo iš MeshCore programėlės administratoriaus slaptažodžiu. Ten matysi jo būseną ir tas pačias komandas galėsi naudoti per radijo ryšį. Kai kurios komandos veikia tik per USB, pavyzdžiui, `set freq` ir gamyklinių nustatymų atkūrimo komanda `erase`.

**Išsaugok jo tapatybę.** Prieš ištrindamas per USB įvesk `get prv.key` ir parodytą privatųjį raktą laikyk saugioje vietoje. Po ištrynimo komandomis `set prv.key <key>` ir `reboot` grąžinsi kartotuvui senąją tapatybę, todėl jį žinantys mazgai ras jį pagal tą patį prefiksą.

Visą komandų sąrašą rasi [MeshCore CLI žinyne](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Atnaujink belaidžiu ryšiu {#update}

Kai retransliatorius jau įrengtas aukštai, jį atnaujini nuo žemės. Prisijunk prie jo
MeshCore programėlėje administratoriaus slaptažodžiu, atidaryk jo komandų eilutę ir įvesk
`start ota`. Toliau rasi žingsnius nRF52 ir ESP32 plokštėms. Bet kuri kita plokštė atsako `Error`:
ją atnaujink per USB.

**nRF52 plokštės**, pavyzdžiui, RAK, Heltec T114, Seeed XIAO ir SenseCAP Solar:

1. Iš [internetinio įrašymo įrankio](https://flasher.meshcore.io) atsisiųsk savo plokštei skirtą naujos programinės įrangos **ZIP** failą.
2. Įvesk `start ota`. Kartotuvas atsako `OK` ir per Bluetooth pasirodo kaip `<board>_OTA`, pavyzdžiui, `RAK4631_OTA`.
3. Telefone atidaryk programėlę nRF Device Firmware Update, pasirink ZIP failą bei kartotuvą ir įkelk. Tai užtrunka kelias minutes.

Prieš iškeldamas nRF52 plokštę aukštai, įdiek jai [OTAFIX paleidyklę](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX).
Su standartine paleidykle nepavykusį atnaujinimą pataisysi tik per USB.
Su OTAFIX plokštė grįžta į atnaujinimo režimą, ir tu bandai dar kartą per Bluetooth.
`get bootloader.ver` parodo, kokia paleidyklė yra plokštėje: jei įdiegta OTAFIX, atsakyme yra `OTAFIX`.

Po atnaujinimo `ver` parodo dabar veikiančios programinės įrangos versiją.

**ESP32 plokštės**, pavyzdžiui, Heltec V3 ir V4:

1. Iš internetinio įrašymo įrankio atsisiųsk savo plokštei skirtą **nesujungtą** `.bin` failą:
   tą, kurio pavadinime nėra „merged“.
2. Įvesk `start ota`. Retransliatorius atidaro Wi-Fi tinklą `MeshCore-OTA`
   ir atsiunčia savo įkėlimo puslapio adresą.
3. Būdamas Wi-Fi ryšio zonoje, prijunk telefoną ar nešiojamąjį kompiuterį prie šio tinklo,
   atidaryk adresą ir įkelk failą.

## Teisinės ribos {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
MeshCore europiniai nustatymų rinkiniai patenka į **869.40-869.65 MHz** pojuostę. ES, Jungtinėje Karalystėje, Šveicarijoje ir Norvegijoje mažo nuotolio įrenginiai ją gali naudoti be licencijos, laikydamiesi šių ribų:

- ne daugiau kaip **500 mW e.r.p.** spinduliuojamosios galios;
- ne daugiau kaip **10% darbo ciklo**: vienas įrenginys per bet kurią valandą gali siųsti ne ilgiau kaip 360 sekundžių. Vietoj to įrenginys gali naudoti klausymąsi prieš siuntimą su adaptyviu dažnio keitimu, kaip apibrėžta ETSI EN 300 220-2;
- visas signalas, ne platesnis kaip 250 kHz, turi likti pojuostės viduje.

Ši juosta yra bendra: negali trikdyti licencijuotų paslaugų, o kiti gali trikdyti tave.
Radijo įrenginys turi būti paženklintas CE ženklu (Didžiojoje Britanijoje CE arba UKCA).
{{< /callout >}}

Šaltiniai: [CEPT ERC rekomendacija 70-03](https://docdb.cept.org/document/845), 1 priedas, juosta h1.7; [Komisijos sprendimas 2006/771/EB](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) ir jo pakeitimai; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), juosta O.

### Galia: e.r.p. ir tavo antena {#erp}

Riba taikoma *spinduliuojamajai* galiai, matuojamai paprasto dipolio antenos atžvilgiu (e.r.p.). Antenos stiprinimas pridedamas, kabelio nuostoliai atimami. Gamintojai antenos stiprinimą nurodo dBi, o tai yra 2.15 dB daugiau nei tas pats stiprinimas dBd (dipolio atžvilgiu). Žiūrėk, kad ši suma neviršytų 27 dBm (500 mW):

> siuntimo galia (dBm) + antenos stiprinimas (dBi) − kabelio nuostoliai (dB) − 2.15 ≤ 27

- Plokštė siunčia 22 dBm į 5 dBi anteną per kabelį su 1 dB nuostoliu: 22 + 5 − 1 − 2.15 = 23.85 dBm, apie 240 mW e.r.p. Riba neviršyta.
- Plokštė su 30 dBm (1 W) stiprintuvu siunčia į 3 dBi anteną: 30 + 3 − 2.15 = 30.85 dBm, apie 1.2 W e.r.p. Riba viršyta, sumažink siuntimo galią.

Komanda `set tx` nustato LoRa lusto išėjimo galią dBm. Pats SX1262 lustas pasiekia daugiausia 22 dBm, o programinė įranga tavo įvesto skaičiaus netikrina. Plokštės su papildomu stiprintuvu, pavyzdžiui, Heltec V4 ar Station G2, siunčia gerokai daugiau, nei nustatai. Prieš nustatydamas patikrink gamintojo lentelę ir pradėk nuo mažos vertės.

### Darbo ciklas {#duty-cycle}

Kartotuvas siunčia visiems aplinkui, todėl savo eterio laiką išnaudoja greičiau nei kompanionas. MeshCore darbo ciklo ribotuvo numatytoji vertė yra 50%, o tai viršija šioje juostoje leidžiamą ribą. Kiekviename kartotuve nustatyk 10%:

```text
set dutycycle 10
```

### Dažnio tikslumas {#frequency}

EU/UK (Narrow) kanalas, 869.618 MHz su 62.5 kHz juostos pločiu, siekia iki 869.649 MHz: mažiau nei 1 kHz iki pojuostės viršutinės ribos. Signalas turi likti juostoje bet kokioje temperatūroje. Tam reikia temperatūriškai kompensuoto kristalo (TCXO). Jį turi beveik visos dabartinės plokštės. Senesnės plokštės be jo, pavyzdžiui, Heltec V2, nukrypsta per toli, todėl 62.5 kHz juostoje patikimai neveikia.

### Pastabos apie šalis {#countries}

- **ES valstybės narės** privalo suteikti šią pojuostę tokiomis sąlygomis (Sprendimas 2006/771/EB, 3 straipsnis).
- **Jungtinė Karalystė:** tos pačios ribos, Ofcom dokumente [IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices).
- **Šveicarija ir Lichtenšteinas:** tos pačios ribos, OFCOM dokumente [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09).
- **Norvegija:** tos pačios ribos, [bendrųjų leidimų reglamente](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Šios pastabos nėra teisinė konsultacija. Taisyklės keičiasi, todėl abejodamas pasitikrink savo šalies reguliavimo institucijoje.

## Įrengimo kontrolinis sąrašas {#checklist}

Prieš iškeldamas retransliatorių aukštai, peržiūrėk
[retransliatoriaus kontrolinį sąrašą](/guides/repeater-checklist/). Jame nurodytas
kiekvienas dalykas, kurį reikia patikrinti, ir komanda, kuri jį parodo.

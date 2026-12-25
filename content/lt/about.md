---
title: Kas yra MeshCore?
lead: MeshCore perduoda tekstines žinutes radijo bangomis, nuo mazgo iki mazgo. Jam nereikia nei interneto, nei abonemento.
description: MeshCore siunčia tekstines žinutes LoRa radijo ryšiu, nuo mazgo iki mazgo, be interneto ir be prenumeratos. Mazgų tipai, maršrutizavimas, šifravimas ir 868 MHz dažnių juosta.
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

MeshCore yra nemokama programinė įranga mažiems LoRa radijo įrenginiams. LoRa yra radijo technologija,
kuri perduoda nedidelius duomenų kiekius dideliais atstumais ir naudoja labai mažai energijos. Radijo įrenginys, kuriame veikia MeshCore,
vadinamas *mazgu*. Susietas su programėle tavo telefone ar nešiojamajame kompiuteryje arba su savo
ekranu ir klaviatūra, jis siunčia tekstą žmonėms už kelių kilometrų. Tarp tavęs ir jų nėra jokio bokšto, maršrutizatoriaus ar paslaugų teikėjo.

Programinės įrangos kodas yra atviras. Ji kuriama saugykloje [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) pagal MIT licenciją.

## Kas MeshCore nėra {#not}

Radijo ryšys tau naujas? Štai ko žmonės dažniausiai tikisi iš MeshCore, o jis to nedaro.

- **Tai nėra internetas ar telefonas.** MeshCore siunčia trumpas tekstines žinutes,
  maždaug tokio ilgio kaip SMS tavo telefone. Jokio balso, nuotraukų, vaizdo įrašų
  ar svetainių, be to, negali susisiekti su įprastu telefono numeriu.
- **Tai nėra skubiosios pagalbos tarnyba.** Jokia skubiosios pagalbos tarnyba nežada klausytis
  mesh tinklo. Žinome, kad mesh tinklas gali veikti. Ar jis veiks
  ekstremalioje situacijoje, niekas nežino.
- **Tai veikia ne akimirksniu ir ne visur.** Žinutė šuoliais keliauja nuo vieno radijo prie
  kito ir gali užtrukti kelias sekundes arba visai nepasiekti adresato.
  Ar ji pasieks tikslą, priklauso nuo retransliatorių aplink tave, aukščio, pastatų ir
  tavo antenos. Mažas radijas patalpoje dažnai nepasiekia nieko. Retransliatorius
  ant stogo siekia kilometrus.
- **Tai nėra paslauga, kurią kažkas tau teikia.** Nėra teikėjo, nėra
  pagalbos linijos ir nėra aprėpties pažado. Mesh tinklas veikia ten, kur
  bendruomenės žmonės įrengė retransliatorius.
- **Ne viskas jame yra privatu.** Tiesioginės žinutės šifruojamos, tačiau
  Public ir grotažymių kanalus gali skaityti bet kas, o tavo mazgo
  pavadinimą ir bendrinamą vietą mato visi, kas yra ryšio zonoje.
  [Stebėtojai](/network/) praneša viešiems žemėlapiams, ką girdi.
  [Šifravimo skyriuje](#encryption) paaiškinta, kas lieka privatu.
- **Ištekliai nėra neriboti.** Visi vienos vietovės naudotojai dalijasi vienu radijo kanalu,
  o [868 MHz juostos](#band) taisyklės riboja, kiek laiko kiekvienas radijas gali siųsti.
  Kiekviena žinutė atima eterio laiko iš visų kitų, todėl botai, dažni skelbimai
  ir bandomosios žinutės sulėtina mesh tinklą visiems.
- **Tai nėra Meshtastic.** Meshtastic yra kita sistema, kuri veikia
  beveik tose pačiose plokštėse. Šios dvi sistemos negali susikalbėti.

## Mesh tinklas per minutę {#mesh}

Vienas LoRa radijo įrenginys mieste pasiekia kelis kilometrus, o nuo kalvos ar stogo gerokai toliau. Kad žinutės nukeliautų toliau, radijo įrenginiai perduoda jas vienas kitam: tai ir yra *mesh* tinklas. MeshCore tinkle žinutes perduoda radijo įrenginiai, vadinami *retransliatoriais*. Išgirdęs žinutę, retransliatorius išsiunčia ją dar kartą, todėl ji gali nukeliauti per visą regioną.

Mesh tinklas niekam nepriklauso. Kiekvienas mazgas ir kiekvienas retransliatorius priklauso kuriam nors bendruomenės nariui. Tinklas siekia tiek, kiek siekia jų retransliatoriai.

## Mazgų rūšys {#roles}

Mazgo rūšį pasirenki, kai įdiegi jame MeshCore. Tavo pirmasis mazgas yra kompanionas. Be 3 žemiau išvardytų, yra ir jutiklio mazgas, kuris matuoja įvairius dalykus: žiūrėk, [kam žmonės jį naudoja](#uses).

**Kompanionas.** Tai tavo asmeninis radijo įrenginys. Su MeshCore programėle telefone ar nešiojamajame kompiuteryje jį susieji per Bluetooth arba USB, o kai kurie kompanionai turi savo ekraną ir klaviatūrą. Programėlėje skaitai ir rašai žinutes. Kompanionas saugo tavo kontaktus ir kanalus, taip pat žinutes, atėjusias, kol programėlė nebuvo prijungta. Kitų žinučių kompanionas neperduoda.

**Retransliatorius.** Tai aukštai pastatytas radijo įrenginys, kuris perduoda visų žinutes. Dauguma jų veikia saulės energija. Savo retransliatoriaus tau reikia tik ten, kur mesh tinklas dar nesiekia. Atskiros programėlės jis neturi. Jį nustatai per USB arba prisijungi slaptažodžiu ir valdai radijo ryšiu. Kaip tai padaryti, rasi [retransliatoriaus vadove](/repeater-guide/).

**Kambario serveris.** Tai nedidelė skelbimų lenta mesh tinkle. Prisijungęs gauni įrašus, kuriuos praleidai būdamas už ryšio zonos ribų, iki 32 paskutinių. Serveris laiko juos tik atmintyje, todėl paleidus jį iš naujo ar dingus elektrai jie išsitrina. Vietos grupė naudoja jį pranešimams.

## Kaip žinutė randa kelią {#routing}

Kiekvienas mazgas turi slaptąjį ir viešąjį raktą. Viešasis raktas yra mazgo tapatybė. Mazgas apie save praneša *skelbimu*: tai pasirašytas paketas su jo pavadinimu ir, jei nori, vieta. Žmogus atsiranda tavo kontaktuose, kai tave pasiekia vienas iš jo skelbimų arba kai nuskenuoji jo QR kodą. Programėlėje yra mygtukas, kuriuo išsiunti savo skelbimą.

Tavo pirmoji žinutė kontaktui išsiunčiama kaip *flood*. Kiekvienas ją išgirdęs retransliatorius
ją persiunčia vieną kartą ir pakeliui prideda savo trumpą ID. Atsakymas
parneša tą ID sąrašą atgal. Nuo tada tavo žinutės tam kontaktui
keliauja įrašytu maršrutu ir jas siunčia tik tame maršrute esantys retransliatoriai. Kai maršrutas
nutrūksta, programėlė vėl siunčia flood. Kiekviena kryptis turi savo maršrutą, todėl
tavo žinutės ir atsakymai gali eiti per skirtingus retransliatorius.

Gavėjas patvirtina kiekvieną tiesioginę žinutę, ir tavo programėlė tada pažymi ją kaip pristatytą. Kartais grįžtant pasimeta tik patvirtinimas. Kitas žmogus tavo žinutę jau perskaitė, o tavo programėlė dar laukia.

Žinutės kanalui neturi vieno adresato, todėl jos visada siunčiamos flood būdu. Niekas
jų nepatvirtina: nematai, kas žinutę gavo, o mazgas už ryšio zonos ribų
jos niekada nebegaus. Įrašus vėlesniam laikui saugo tik [kambario serveris](#roles).

Retransliatoriai įsimena, ką neseniai persiuntė, ir atmeta kopijas, kurios vėl atkeliauja kitu
maršrutu. Žinutė gali pereiti per daugiausia 64 retransliatorius arba per 32, jei profilis naudoja 2 baitų
ID.

## Kaip toli nukeliauja žinutė {#reach}

Stebėtojai yra mazgai, kurie praneša [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), ką girdi. Jų pranešimai rodo, kaip toli žinutės nukeliauja iš tikrųjų. Šie skaičiai yra 2026 m. gruodžio 25 d.

Stebėtojai per 24 valandas išgirdo apie 590 000 skirtingų paketų iš 38 šalių. Vien kanale Public žmonės ankstesnę savaitę rašė nuo 7500 iki 9500 žinučių per dieną.

Dauguma ryšių yra trumpi. Daugiau nei pusė ryšių tarp 2 mazgų yra trumpesni nei 20 km, o 9 iš 10 yra trumpesni nei 100 km. Ilgiausias ryšys iš Nyderlandų, veikiantis abiem kryptimis, siekia 149 km, iki Vokietijos.

Dauguma paketų atkeliauja po kelių šuolių. Šuolis yra vienas žingsnis nuo vieno retransliatoriaus iki kito. Pusė visų skelbimų girdimi per 4 šuolius, o 9 iš 10 per 8.

Taigi pasieki savo miestą ir savo regioną, o kartais ir kaimyninę šalį. Su kitu Europos kraštu nesusirašinėji, ir taip yra tyčia: [regionai](/guides/settings/) išlaiko žinutes vietoje, todėl eterio laiko lieka šalia esantiems žmonėms.

## Šifravimas ir privatumas {#encryption}

Tavo asmeninės žinutės šifruojamos nuo galo iki galo: jas gali skaityti tik tu ir kitas žmogus. Retransliatorius mato, kam skirtas paketas, tik pagal 1 baito užuominą.

Kanalai šifruojami bendru raktu, todėl tai, kas gali juos skaityti, priklauso nuo to, kas turi tą raktą:

- **Public** yra nustatytas kiekviename kompanione. Jo raktas paskelbtas, todėl šį kanalą gali skaityti bet kas.
- **Grotažymių kanalai**, tokie kaip `#utrecht`, raktą gauna iš savo pavadinimo. Prisijungti gali kiekvienas, kas žino pavadinimą, todėl laikyk juos irgi viešais.
- **Privatūs kanalai** naudoja atsitiktinį raktą, kuriuo dalijiesi pats, pavyzdžiui, QR kodu.

Siuntėjo vardas kanalo žinutėje yra paprastas tekstas. Niekas jo netikrina, todėl
bet kas, turintis raktą, gali rašyti bet kokiu vardu. Tiesioginė žinutė pasirašoma
siuntėjo raktu, todėl ten žinai, kas ją parašė.

Skelbimai pasirašomi, bet nešifruojami. Tavo mazgo pavadinimą ir vietą, jei ja dalijiesi, mato visi, esantys ryšio zonoje. Rinkis pavadinimą, kuris neatskleidžia daugiau, nei nori.

## 868 MHz juosta Europoje {#band}

Europoje MeshCore naudoja nedidelę 868 MHz juostos dalį, kuria kiekvienas gali naudotis be licencijos. *Profilis* yra paruoštas radijo reikšmių rinkinys. Europos profilis, EU/UK (Narrow), naudoja 869.618 MHz su 62.5 kHz kanalu. Jis yra pojuostėje 869.40-869.65 MHz, kurioje leidžiama iki 500 mW e.r.p. Įrenginys ten gali siųsti ne daugiau kaip 10% laiko. [Retransliatorių vadovo teisinėje dalyje](/repeater-guide/#legal) rasi detales ir apribojimus pagal šalis.

Visi vienos vietovės žmonės naudoja tą patį profilį, kitaip jų radijo įrenginiai vienas kito negirdi. Kai kurios šalys ir regionai naudoja kitą variantą: kurį, žino tavo [vietos grupė](/community/).

## Kam žmonės jį naudoja {#uses}

- Bendrauti žygiuose, jūroje ir festivaliuose, kur mobilusis ryšys
  perkrautas arba jo nėra. Tai veikia ir
  [be retransliatoriaus](/guides/without-a-repeater/).
- Atsarginis kanalas šeimai ar kaimynams, kai dingsta elektra arba mobilusis ryšys.
  2025 m. balandžio 28 d. Ispanijoje ir Portugalijoje dingo elektra, kai kur
  iki 20 valandų. Puslapis [Kai elektros nėra kelias dienas](/guides/power-cut/)
  parodo, ką paruošti iš anksto.
- Atsarginis ryšys vietos valdžiai, kai sutrinka jos įprasti tinklai.
  Amsterdame [Waag ir miestas](https://waag.org/en/project/nodenet/)
  nuo 2025 m. gruodžio iki 2026 m. gegužės tai išbandė naudodami 30 MeshCore mazgų,
  kuriuos gyventojai laikė namuose.
  Drentėje [saugos regionas ir 2 įmonės](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  bandymui įrengė retransliatorių ant Hogersmildės televizijos bokšto.
- Vietiniai pokalbiai per radijo įrenginius, kuriuos žmonės turi patys.
- Palaikyti paieškos ir gelbėjimo komandos ryšį ten, kur nėra mobiliojo ryšio.
  MeshCore SAR, bendruomenės programėlė iš [Projektų](/projects/), prideda žemėlapius
  ir bendrinamas buvimo vietas.
- Iš namų tikrinti nutolusią vietą. Retransliatoriai ir jutiklių mazgai praneša
  savo baterijos įtampą ir kitus rodmenis, kai jų paklausi.
- Stebėti jutiklį. Jutiklio mazge veikia MeshCore matavimų programinė įranga.
  Mazgas saugo baterijos įtampos istoriją. Prisijunk kaip administratorius, ir jis
  įspės tave, kai baterija išsikraus. Įspėjimus apie kitus rodmenis pridedi savo kodu.
- Nuotoliniu būdu įjungti ar išjungti ką nors, pavyzdžiui, siurblį. Šią funkciją savo kodu
  pridedi prie jutiklio programinės įrangos.
- Eksperimentuoti su radijo ryšiu, antenomis, saulės energija ir atvirojo kodo programine įranga.

Kai kurios valdžios institucijos kuria arba bando atsarginį ryšį MeshCore pagrindu. Šiuos pavyzdžius patikrinome 2026 m. lapkritį.

- Ciklonas Gabrielle nutraukė visą ryšį Tairāwhiti regione, Naujojoje Zelandijoje. 2025 m.
  rugsėjį regiono ekstremaliųjų situacijų valdymo tarnyba įvardijo MeshCore
  [vienu iš bent 6 atsarginių ryšio būdų](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Tinklo pagrindui ji taip pat statė saulės energija maitinamus retransliatorius.
- Vokietijos Bad Kisingeno apskritis
  [kuria tekstinių žinučių tinklą MeshCore pagrindu](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  valdžios institucijoms, skubiosios pagalbos tarnyboms ir svarbiems objektams. Pirmosios
  prisijungia gaisrinės.
- Nyderlandų Hilversumo miesto taryba
  [34 balsais prieš 1 pritarė bandymui](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  su retransliatoriumi ant rotušės bokšto. Savivaldybė
  [bandymą įvertins 2027 m. rudenį](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 Nyderlandų saugumo regionai, kurie organizuoja reagavimą į krizes,
  išbando MeshCore:
  [Pietų Limburgas](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  ir [Drentė](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drentė teigia, kad dar per anksti sakyti, kaip ar kada galėtų jį naudoti.
- Dalfsene, taip pat Nyderlanduose, savanoriai
  [vykdo bandomąjį projektą kartu su savivaldybėmis](https://noodnetoverijssel.nl/).
  Pirmiausia jie naudoja balso radijo ryšį, o MeshCore yra antrasis sluoksnis tekstinėms žinutėms.

Ar mesh tinklas tavo apylinkėse veiks ekstremalioje situacijoje, niekas nežino.

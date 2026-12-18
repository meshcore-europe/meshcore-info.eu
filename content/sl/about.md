---
title: Kaj je MeshCore?
lead: MeshCore pošilja besedilna sporočila po radiu, od vozlišča do vozlišča. Ne potrebuješ interneta ali naročnine.
description: MeshCore pošilja besedilna sporočila po radiu LoRa, od vozlišča do vozlišča, brez interneta ali naročnine. Vrste vozlišč, usmerjanje, šifriranje in pas 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6097329d'
  seeded: '2026-12-18'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', 'f5ffff93', '84186b5b', '99466d49', 'f8008f48', 'e6b1bf13', 'be4643ed']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '681d55b9', '4d086e7e', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', 'deaadc06', '523a2859', 'da56063f', 'fad1588e', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '0c4d0dd2', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc', '02f1fe2f', '875afc9c']
---

MeshCore je brezplačna programska oprema za majhne radijske naprave LoRa. LoRa je radijska tehnika, ki z zelo malo energije pošilja majhne količine podatkov na velike razdalje. Radijski napravi z MeshCore pravimo *vozlišče*. Seznaniš ga z aplikacijo na telefonu ali prenosniku ali pa uporabiš njegov lasten zaslon in tipkovnico. Tako pošiljaš besedilo ljudem, ki so kilometre daleč. Vmes ni nobene bazne postaje, usmerjevalnika ali ponudnika.

Programska oprema je odprtokodna, razvoj poteka na
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) pod licenco
MIT.

## Česa MeshCore ni {#not}

Šele začenjaš z radiem? To ljudje od sistema MeshCore najpogosteje pričakujejo,
a tega ne zmore.

- **To ni internet in ne telefon.** MeshCore pošilja kratka besedilna sporočila,
  približno tako dolga kot SMS na tvojem telefonu. Ni glasu, fotografij, videa
  ali spletnih strani in navadne telefonske številke ne moreš doseči.
- **To ni služba za nujne primere.** Nobena služba za nujne primere ne obljublja,
  da spremlja mrežo. Vemo, da mreža lahko deluje. Ali deluje tudi v nujnem
  primeru, ne ve nihče.
- **Ni takojšen in ga ni povsod.** Sporočilo skače od radia do radia in lahko
  potrebuje nekaj sekund ali pa sploh ne prispe. Ali pride do prejemnika, je
  odvisno od repetitorjev okoli tebe, od višine, stavb in tvoje antene. Majhen
  radio v stavbi pogosto ne doseže nikogar; repetitor na strehi seže kilometre daleč.
- **To ni storitev, ki jo nekdo upravlja zate.** Ni ponudnika, ni podpore in ni
  zagotovljene pokritosti. Mreža obstaja tam, kjer so ljudje iz skupnosti
  postavili repetitorje.
- **Na njej ni vse zasebno.** Neposredna sporočila so šifrirana, kanal Public in
  kanale s ključnikom pa lahko bere vsak, ime tvojega vozlišča in deljeni položaj
  pa vidi vsak v dosegu. [Opazovalci](/network/) vse, kar slišijo, pošiljajo na
  javne zemljevide. [Razdelek o šifriranju](#encryption) pojasni, kaj ostane zasebno.
- **Ni neomejen.** Vsi na območju si delijo en radijski kanal, pravila za
  [pas 868 MHz](#band) pa omejujejo, kako dolgo sme posamezen radio oddajati.
  Vsako sporočilo odvzame čas oddajanja vsem drugim, zato boti, pogoste najave
  in testna sporočila upočasnijo mrežo vsem.
- **To ni Meshtastic.** Meshtastic je drug sistem, ki deluje na skoraj enakih
  ploščicah. Sistema med seboj ne moreta komunicirati.

## Mreža v eni minuti {#mesh}

En radio LoRa v mestu seže nekaj kilometrov, s hriba ali strehe pa precej dlje.
Za večji doseg si radii med seboj posredujejo sporočila: to je *mreža*. V sistemu
MeshCore to delo opravljajo radii, ki jim pravimo *repetitorji*. Repetitor, ki
sliši sporočilo, ga pošlje naprej, zato lahko sporočilo prečka celo regijo.

Mreža ni nikogaršnja last. Vsako vozlišče in vsak repetitor je last nekoga iz
skupnosti. Mreža seže tako daleč, kot sežejo njihovi repetitorji.

## 3 vrste vozlišč {#roles}

Vrsto vozlišča izbereš, ko nanj naložiš vdelano programsko opremo. Tvoje prvo vozlišče je companion.

**Spremljevalec.** Tvoj lastni radio. Z aplikacijo MeshCore na telefonu ali
prenosniku ga povežeš prek povezave Bluetooth ali USB, nekateri pa imajo svoj zaslon in
tipkovnico. V aplikaciji bereš in tipkaš. Spremljevalec hrani tvoje stike in
kanale ter sporočila, ki so prispela, ko aplikacija ni bila povezana. Spremljevalec ne posreduje sporočil za druge.

**Repetitor.** Radio na visoki točki, ki posreduje sporočila za vse. Večina jih
deluje na sončno energijo. Svojega potrebuješ le tam, kamor mreža še ne seže.
Svoje aplikacije nima. Nastaviš ga prek USB ali pa se prijaviš z geslom in ga
upravljaš prek radia. Kako to narediš, piše v
[vodniku za repetitorje](/repeater-guide/).

**Strežnik sobe.** Majhna oglasna deska v mreži. Ko se prijaviš, dobiš objave,
ki so ti ušle zunaj dosega, največ zadnjih 32. Hrani jih le v
pomnilniku, zato jih ponovni zagon ali izpad elektrike izbriše. Lokalna skupina
ga uporablja za obvestila.

## Kako sporočilo najde pot {#routing}

Vsako vozlišče ima skrivni in javni ključ. Javni ključ je njegova identiteta. Vozlišče
se predstavi z *oznanilom*: to je podpisan paket z njegovim imenom in, če tako
izbereš, položajem. Nekdo se pojavi med tvojimi stiki, ko te doseže eno od njegovih
oznanil ali ko skeniraš njegovo kodo QR. V aplikaciji je gumb, s katerim pošlješ svoje.

Prvo sporočilo stiku pošlješ s *poplavljanjem*. Vsak repetitor, ki ga sliši,
ga enkrat posreduje naprej in mu spotoma doda svojo kratko oznako. Odgovor
prinese ta seznam oznak nazaj. Od tedaj tvoja sporočila temu stiku potujejo po
zapisani poti in oddajajo le repetitorji na njej. Ko se pot prekine, aplikacija
spet uporabi poplavljanje. Vsaka smer ima svojo pot, zato lahko tvoja sporočila
in odgovori potujejo prek različnih repetitorjev.

Prejemnik potrdi vsako neposredno sporočilo. Pri prvem sporočilu potrdilo potuje
skupaj s potjo in se vrne s poplavljanjem. Pozneje se vrne po tej poti. Tvoja
aplikacija označi sporočilo kot prispelo šele, ko potrdilo pride do tebe. Sogovornik
ga je torej morda že prebral, tvoja aplikacija pa še čaka. V tem primeru
se je potrdilo izgubilo ali pa je bil signal v povratni smeri prešibek.

Najave pri usmerjanju nimajo nobene vloge. Repetitorji posredujejo poplavljanje in sledijo potem,
čeprav niso slišali niti ene najave. Najava ali koda QR te le doda
med stike druge osebe. Ta potrebuje tvoj javni ključ, da ti lahko pošlje neposredno sporočilo.

Sporočila v kanal nimajo enega naslova, zato vedno potujejo s poplavljanjem. Nihče
jih ne potrdi: ne vidiš, kdo je sporočilo prejel, vozlišče zunaj dosega pa ga
zamudi za vedno. Objave za pozneje hrani le [sobni strežnik](#roles).

Repetitorji si zapomnijo, kaj so nedavno posredovali, in zavržejo kopije, ki
ponovno prispejo po drugi poti. Sporočilo lahko prečka največ 64 repetitorjev oziroma 32, če prednastavitev uporablja 2-bajtne
ID-je.

## Šifriranje in zasebnost {#encryption}

Tvoja neposredna sporočila so šifrirana od konca do konca: brati jih morata le ti
in druga oseba. Repetitor vidi, komu je paket namenjen, le kot 1-bajtni namig.

Kanali so šifrirani s skupnim ključem, zato jih lahko bere tisti, ki ima ta ključ:

- **Public** je nastavljen na vsakem spremljevalcu. Njegov ključ je objavljen,
  zato ga lahko bere vsak.
- **Kanali s ključnikom**, kot je `#utrecht`, dobijo ključ iz svojega imena.
  Pridruži se jim lahko vsak, ki pozna ime, zato jih prav tako obravnavaj kot javne.
- **Zasebni kanali** uporabljajo naključen ključ, ki ga deliš sam, na primer
  v obliki kode QR.

Ime pošiljatelja v sporočilu na kanalu je navadno besedilo. Nihče ga ne preverja,
zato lahko vsak, ki ima ključ, piše pod poljubnim imenom. Neposredno sporočilo
je podpisano s ključem pošiljatelja, zato tam veš, kdo ga je napisal.

Oznanila so podpisana, niso pa šifrirana. Ime tvojega vozlišča in njegov položaj,
če ga deliš, vidijo vsi v dosegu. Izberi ime, ki ne pove več, kot želiš.

## Pas 868 MHz v Evropi {#band}

V Evropi MeshCore uporablja majhen del pasu 868 MHz, ki ga sme vsak uporabljati
brez licence. Njegova evropska radijska prednastavitev, EU/UK (Narrow), je na
869.618 MHz na kanalu širine 62.5 kHz. To je znotraj podpasa 869.40-869.65 MHz,
ki dovoljuje do 500 mW e.r.p. Naprava sme tam oddajati največ 10%
časa. Podrobnosti in omejitve po državah najdeš v
[pravnem razdelku vodnika za repetitorje](/repeater-guide/#legal).

Vsi na istem območju uporabljajo isto prednastavitev, sicer se njihovi radii med seboj ne
slišijo. Nekatere države in regije uporabljajo različico: katero, ve tvoja
[lokalna skupina](/community/).

## Za kaj ga ljudje uporabljajo {#uses}

- Ostajaš v stiku na pohodih, na morju in na festivalih, kjer je mobilno omrežje
  preobremenjeno ali ga ni. To deluje tudi
  [brez repetitorja](/guides/without-a-repeater/).
- Rezervni kanal za družino ali sosede, ko odpove elektrika ali mobilno omrežje.
  28. aprila 2025 sta Španija in Portugalska ostali brez elektrike, ponekod
  do 20 ur. Vodnik [Ko elektrike ni več dni](/guides/power-cut/)
  pokaže, kaj nastaviš, preden se to zgodi.
- Rezerva za lokalne oblasti, ko njihova običajna omrežja odpovejo. V
  Amsterdamu sta [Waag in mesto](https://waag.org/en/project/nodenet/)
  to preizkušala od decembra 2025 do maja 2026, s 30 vozlišči MeshCore, ki so
  jih prebivalci imeli doma.
  V Drenthu so [varnostna regija in 2 podjetji](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  za preizkus postavili repetitor na televizijski stolp v Hoogersmildu.
- Lokalni klepet na radiih, ki so last ljudi samih.
- Stik med ekipo za iskanje in reševanje tam, kjer ni mobilnega omrežja.
  MeshCore SAR, aplikacija skupnosti na strani [Projekti](/projects/), doda
  zemljevide in deljene položaje.
- Preverjanje oddaljene lokacije od doma. Repetitorji in senzorska vozlišča
  sporočijo napetost baterije in druge meritve, ko jih vprašaš.
- Spremljanje senzorja. Senzorsko vozlišče poganja vdelano programsko opremo
  MeshCore za merjenje. Hrani zgodovino napetosti svoje baterije. Prijavi se
  kot skrbnik in opozori te, ko je baterija skoraj prazna. Opozorila za druge
  meritve dodaš z lastno kodo.
- Vklapljanje nečesa daleč stran, na primer črpalke. To dodaš v vdelano
  programsko opremo senzorja z lastno kodo.
- Preizkušanje radia, anten, sončne energije in odprtokodne programske opreme.

Nekatere oblasti gradijo ali preizkušajo rezervni sistem na osnovi MeshCore. Te primere smo preverili novembra 2026.

- Ciklon Gabrielle je v Tairāwhitiju na Novi Zelandiji prekinil vse komunikacije.
  Septembra 2025 je regijska služba za zaščito in reševanje uvrstila MeshCore
  [med vsaj 6 rezervnih načinov za komunikacijo](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Za hrbtenico je gradila tudi repetitorje na sončno energijo.
- Nemško okrožje Bad Kissingen
  [gradi besedilno omrežje na osnovi MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  za oblasti, reševalne službe in kritične objekte. Prvi se povežejo
  gasilski domovi.
- Občinski svet Hilversuma na Nizozemskem je
  [s 34 glasovi proti 1 podprl preizkus](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  z repetitorjem na stolpu mestne hiše. Občina
  [ga bo ocenila jeseni 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 nizozemski varnostni regiji, ki organizirata odziv na krize, preizkušata
  MeshCore:
  [Južni Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  in [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe meni, da je še prezgodaj reči, kako ali kdaj bi ga lahko uporabila.
- V Dalfsnu, prav tako na Nizozemskem, prostovoljci
  [skupaj z občinami izvajajo pilotni projekt](https://noodnetoverijssel.nl/).
  Najprej uporabljajo govorne radijske zveze, MeshCore pa kot drugo plast za besedilo.

Nihče ne ve, ali mreža v tvoji bližini deluje v sili.

## Od kod so podatki {#data}

Iskanje na strani [lokalne skupine](/community/) išče kraje v kopiji
prostih seznamov krajev in poštnih številk iz [GeoNames](https://www.geonames.org/),
ki so na voljo pod licenco
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kopija je shranjena na
tej spletni strani. Tvoje iskanje nikoli ne zapusti tvoje naprave in GeoNames ne prejme nobene
zahteve.

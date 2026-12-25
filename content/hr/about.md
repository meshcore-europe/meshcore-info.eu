---
title: Što je MeshCore?
lead: MeshCore šalje tekstualne poruke radiovezom, od čvora do čvora. Radi bez interneta i bez pretplate.
description: MeshCore šalje tekstualne poruke LoRa radijom, od čvora do čvora, bez interneta i pretplate. Vrste čvorova, usmjeravanje, šifriranje i pojas od 868 MHz.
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

MeshCore je besplatan softver za male LoRa radio uređaje. LoRa je radijska tehnologija
koja šalje male količine podataka na velike udaljenosti, uz vrlo malo energije. Radio uređaj s MeshCoreom
zove se *čvor*. Kad ga upariš s aplikacijom na mobitelu ili laptopu, ili kad ima vlastiti
zaslon i tipkovnicu, šalje tekst ljudima koji su kilometrima daleko. Između nema odašiljača, rutera ni operatera.

Softver je otvorenog koda. Razvija se na [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) pod licencom MIT.

## Što MeshCore nije {#not}

Radio ti je novost? Evo što ljudi najčešće očekuju od MeshCorea, a on to ne radi.

- **Nije internet ni telefon.** MeshCore šalje kratke tekstualne poruke,
  otprilike duge kao SMS na tvom mobitelu. Nema glasa, fotografija, videa
  ni web-stranica, a običan telefonski broj ne možeš dobiti.
- **Nije hitna služba.** Nijedna hitna služba ne obećava da sluša mesh.
  Znamo da mesh može raditi. Radi li i u hitnom slučaju, nitko ne zna.
- **Nije trenutačan i nije posvuda.** Poruka skače od radija do radija i
  može putovati nekoliko sekundi, ili uopće ne stići. Hoće li proći, ovisi o
  repetitorima oko tebe, o visini, zgradama i tvojoj anteni. Mali radio u
  zatvorenom često ne dosegne nikoga. Repetitor na krovu dosegne kilometre.
- **Nije usluga koju netko vodi za tebe.** Nema pružatelja usluge, nema
  korisničke podrške i nema obećanja o pokrivenosti. Mesh postoji tamo gdje
  su ljudi iz zajednice postavili repetitore.
- **Nije sve na njemu privatno.** Izravne poruke su šifrirane. Public i
  hashtag kanale ipak može čitati svatko, a ime tvog čvora i podijeljenu
  poziciju vide svi u dometu.
  [Observeri](/network/) šalju ono što čuju na javne karte. U
  [odjeljku o šifriranju](#encryption) piše što ostaje privatno.
- **Nije neograničen.** Svi na jednom području dijele jedan radijski kanal,
  a pravila za [pojas od 868 MHz](#band) ograničavaju koliko dugo svaki radio
  smije slati. Svaka poruka oduzima vrijeme emitiranja svima ostalima. Zato
  botovi, česti adverti i probne poruke usporavaju mesh za sve.
- **Nije Meshtastic.** Meshtastic je drugi sustav koji radi na gotovo istim
  pločicama. Ta dva sustava ne mogu međusobno komunicirati.

## Mesh u jednoj minuti {#mesh}

Jedan LoRa radiouređaj u gradu doseže nekoliko kilometara, a s brda ili krova mnogo dalje. Za veći domet radiouređaji prenose poruke jedni za druge: to je *mesh*. U MeshCoreu poruke prenose radiouređaji koji se zovu *repetitori*. Repetitor koji čuje poruku ponovno je pošalje, pa ona može prijeći cijelu regiju.

Mesh nije ničiji. Svaki čvor i svaki repetitor pripada nekome iz zajednice. Mesh seže dokle sežu njihovi repetitori.

## Vrste čvorova {#roles}

Vrstu čvora biraš kad na njega instaliraš MeshCore. Tvoj prvi čvor je companion. Osim 3 u nastavku postoji i senzorski čvor, koji mjeri razne stvari: pogledaj [za što ga ljudi koriste](#uses).

**Companion.** Tvoj osobni radiouređaj. Povezuje se s aplikacijom MeshCore na mobitelu ili laptopu preko Bluetootha ili USB-a, a neki imaju vlastiti zaslon i tipkovnicu. U aplikaciji čitaš i tipkaš. Companion čuva tvoje kontakte i kanale te poruke koje su stigle dok aplikacija nije bila povezana. Companion ne prenosi poruke za druge.

**Repetitor.** Radiouređaj postavljen visoko koji prenosi poruke za sve. Većina radi na solarnu energiju. Vlastiti ti treba samo tamo gdje mesh još ne doseže. Nema vlastite aplikacije. Postavljaš ga preko USB-a ili se prijaviš lozinkom i upravljaš njime radiovezom. [Vodič za repetitore](/repeater-guide/) pokazuje kako.

**Room server.** Mala oglasna ploča na meshu. Kad se prijaviš, dobiješ objave koje si propustio dok si bio izvan dometa, najviše zadnje 32. Room server ih čuva samo u memoriji, pa ih ponovno pokretanje ili nestanak struje briše. Lokalna ga grupa koristi za obavijesti.

## Kako poruka pronalazi put {#routing}

Svaki čvor ima tajni i javni ključ. Javni ključ je njegov identitet. Čvor se najavljuje *oglasom*: to je potpisani paket s njegovim imenom i, ako želiš, položajem. Netko se pojavi među tvojim kontaktima kad do tebe stigne jedan od njegovih oglasa ili kad skeniraš njegov QR kod. Aplikacija ima gumb za slanje tvojeg oglasa.

Tvoja prva poruka kontaktu odlazi kao *flood*. Svaki repetitor koji je čuje
proslijedi je jednom i usput doda svoj kratki ID. Odgovor vraća taj popis
ID-ova. Od tada tvoje poruke tom kontaktu idu zapisanim putem, a šalju ih
samo repetitori na njemu. Kad se put prekine, aplikacija ponovno šalje flood.
Svaki smjer ima svoj put, pa tvoje poruke i odgovori mogu ići preko
različitih repetitora.

Primatelj potvrđuje svaku izravnu poruku i tvoja je aplikacija tada označi kao dostavljenu. Ponekad se na povratku izgubi samo potvrda. Druga osoba već je pročitala tvoju poruku dok tvoja aplikacija još čeka.

Poruke u kanalu nemaju jednu adresu, pa uvijek idu kao flood. Nitko ih ne
potvrđuje: ne vidiš tko je poruku primio, a čvor izvan dometa propušta je
zauvijek. Samo [room server](#roles) čuva objave za kasnije.

Repetitori pamte što su nedavno proslijedili i odbacuju kopije koje ponovno
stignu drugim putem. Poruka može prijeći najviše 64 repetitora, ili 32 kad preset ima
ID-ove od 2 bajta.

## Koliko daleko stiže poruka {#reach}

Observeri su čvorovi koji javljaju što čuju na [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Njihova izvješća pokazuju koliko daleko poruke stižu u praksi. Ovi su brojevi od 25. prosinca 2026.

Observeri su čuli oko 590.000 različitih paketa u 24 sata, iz 38 zemalja. Samo na kanalu Public ljudi su u tjednu prije toga pisali 7.500 do 9.500 poruka dnevno.

Većina veza je kratka. Više od polovice veza između 2 čvora kraće je od 20 km, a 9 od 10 kraće je od 100 km. Najduža veza iz Nizozemske koja radi u oba smjera doseže 149 km, do Njemačke.

Većina paketa stigne nakon nekoliko skokova. Skok je jedan korak od jednog repetitora do sljedećeg. Polovica svih adverta čuje se unutar 4 skoka, a 9 od 10 unutar 8.

Dosežeš dakle svoj grad i svoju regiju, a ponekad i susjednu zemlju. Ne dopisuješ se s drugim krajem Europe, i to je namjerno: [regije](/guides/settings/) zadržavaju poruke lokalno, pa ostaje vremena za odašiljanje ljudima u blizini.

## Šifriranje i privatnost {#encryption}

Tvoje izravne poruke šifrirane su s kraja na kraj: mogu ih čitati samo ti i druga osoba. Repetitor o primatelju paketa vidi samo 1-bajtni nagovještaj.

Kanali su šifrirani zajedničkim ključem, pa njihovo čitanje ovisi o tome tko ima taj ključ:

- **Public** je postavljen na svakom companionu. Njegov ključ je objavljen, pa taj kanal svatko može čitati.
- **Hashtag kanali**, poput `#utrecht`, dobivaju ključ iz svojeg imena. Svatko tko zna ime može se pridružiti, pa i njih smatraj javnima.
- **Privatni kanali** koriste nasumičan ključ koji sam dijeliš, na primjer kao QR kod.

Ime pošiljatelja u poruci u kanalu običan je tekst. Nitko ga ne provjerava,
pa svatko tko ima ključ može pisati pod bilo kojim imenom. Izravnu poruku
pošiljatelj potpisuje svojim ključem, pa kod nje znaš tko ju je napisao.

Oglasi su potpisani, ali nisu šifrirani. Ime tvojeg čvora i njegov položaj, ako ga dijeliš, vidi svatko u dometu. Odaberi ime koje ne otkriva više nego što želiš.

## Pojas 868 MHz u Europi {#band}

U Europi MeshCore koristi mali dio pojasa 868 MHz koji svatko smije koristiti bez dozvole. *Preset* je gotov skup radijskih vrijednosti. Europski, EU/UK (Narrow), koristi 869.618 MHz s kanalom od 62.5 kHz. Nalazi se u potpojasu 869.40-869.65 MHz, koji dopušta do 500 mW e.r.p. Uređaj ondje smije odašiljati najviše 10% vremena. [Pravni dio vodiča za repetitore](/repeater-guide/#legal) donosi pojedinosti i ograničenja po zemljama.

Svi na nekom području koriste isti preset, inače se njihovi radiouređaji ne mogu čuti. Neke države i regije koriste inačicu: tvoja [lokalna grupa](/community/) zna koju.

## Za što ga ljudi koriste {#uses}

- Održavanje veze na planinarenju, na moru i na festivalima gdje je mobilna mreža
  preopterećena ili je nema. To funkcionira i
  [bez repetitora](/guides/without-a-repeater/).
- Rezervni kanal za obitelj ili susjede kad nestane struje ili mobilne mreže.
  Dana 28. travnja 2025. Španjolska i Portugal ostali su bez struje, ponegdje
  i do 20 sati. [Kad struje nema danima](/guides/power-cut/)
  pokazuje što trebaš postaviti prije nego što se to dogodi.
- Rezerva za lokalne vlasti kad njihove uobičajene mreže zakažu. U
  Amsterdamu su [Waag i grad](https://waag.org/en/project/nodenet/)
  to testirali od prosinca 2025. do svibnja 2026., s 30 MeshCore čvorova
  koje su stanovnici držali kod kuće.
  U Drentheu su [sigurnosna regija i 2 tvrtke](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) postavile
  repetitor na TV toranj u Hoogersmildeu kako bi to testirale.
- Lokalni chat na radiouređajima koje ljudi sami posjeduju.
- Održavanje veze unutar tima za traganje i spašavanje gdje nema mobilne mreže.
  MeshCore SAR, aplikacija zajednice na stranici [Projekti](/projects/), dodaje karte i
  dijeljene lokacije.
- Provjera udaljene lokacije od kuće. Repetitori i senzorski čvorovi javljaju
  napon baterije i druga očitanja kad ih zatražiš.
- Praćenje senzora. Na senzorskom čvoru radi MeshCoreov firmware za mjerenje.
  Čvor čuva povijest napona svoje baterije. Prijavi se kao admin i čvor će te
  upozoriti kad je baterija pri kraju. Upozorenja za druga očitanja dodaješ
  vlastitim kodom.
- Uključivanje i isključivanje nečega na udaljenom mjestu, na primjer pumpe. To dodaješ u
  senzorski firmware vlastitim kodom.
- Eksperimentiranje s radijem, antenama, solarnom energijom i softverom
  otvorenog koda.

Neke vlasti grade ili testiraju rezervnu vezu na MeshCoreu. Ove smo primjere
provjerili u studenom 2026.

- Ciklona Gabrielle prekinula je sve komunikacije u Tairāwhitiju na Novom Zelandu. U
  rujnu 2025. tamošnja služba za upravljanje izvanrednim situacijama navela je MeshCore kao
  [jedan od barem 6 rezervnih načina komunikacije](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Gradila je i solarne repetitore kao okosnicu mreže.
- Njemački okrug Bad Kissingen
  [gradi mrežu za tekstne poruke na MeshCoreu](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  za vlasti, hitne službe i kritične lokacije. Prve se spajaju vatrogasne postaje.
- Gradsko vijeće Hilversuma u Nizozemskoj
  [izglasalo je pokus s 34 glasa prema 1](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien),
  s repetitorom na tornju gradske vijećnice. Općina
  [će ga ocijeniti u jesen 2027.](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/)
- 2 nizozemske sigurnosne regije, koje organiziraju odgovor na krizu,
  eksperimentiraju s MeshCoreom:
  [Južni Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  i [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe kaže da je prerano reći kako ili kada bi ga mogla koristiti.
- U Dalfsenu, također u Nizozemskoj, volonteri
  [vode pilot-projekt zajedno s općinama](https://noodnetoverijssel.nl/).
  Najprije koriste glasovni radio, a MeshCore kao drugi sloj za tekst.

Radi li mesh u tvojoj blizini u hitnom slučaju, nitko ne zna.

---
title: Šta je MeshCore?
lead: MeshCore šalje tekstualne poruke radio-talasima, od čvora do čvora. Za to ti ne trebaju internet ni pretplata.
description: MeshCore šalje tekstualne poruke preko LoRa radija, od čvora do čvora, bez interneta i pretplate. Vrste čvorova, rutiranje, enkripcija i opseg od 868 MHz.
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

MeshCore je besplatan softver za male LoRa radio-uređaje. LoRa je radio-tehnika koja šalje male količine podataka na velike daljine, uz vrlo malo energije. Radio-uređaj sa MeshCore-om zove se *čvor*. Uparen sa aplikacijom na tvom telefonu ili laptopu, ili preko sopstvenog ekrana i tastature, šalje tekst ljudima kilometrima daleko. Između nema tornja, rutera ni provajdera.

Softver je otvorenog koda. Razvija se na adresi
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore), pod MIT
licencom.

## Šta MeshCore nije {#not}

Tek otkrivaš radio? Ovo ljudi najčešće očekuju od MeshCore-a,
a on to ne radi.

- **To nije internet ni telefon.** MeshCore šalje kratke tekstualne poruke,
  otprilike dužine SMS poruke na tvom telefonu. Nema glasa, fotografija, videa
  ni sajtova, a običan broj telefona ne možeš da pozoveš.
- **To nije hitna služba.** Nijedna hitna služba ne obećava da sluša
  mesh. Znamo da mesh može da radi. Da li radi u hitnom slučaju, niko ne zna.
- **Nije trenutan, i nije svuda.** Poruka skače od radio-uređaja do
  radio-uređaja i može da joj treba nekoliko sekundi, ili da uopšte ne stigne. Da li će stići,
  zavisi od repetitora oko tebe, od visine, zgrada i tvoje antene.
  Mali radio-uređaj u zatvorenom često ne dopire ni do koga. Repetitor na krovu
  dopire kilometrima daleko.
- **To nije usluga koju neko vodi za tebe.** Nema provajdera, službe za podršku
  ni obećane pokrivenosti. Mesh postoji tamo gde su ljudi iz zajednice
  postavili repetitore.
- **Nije sve na njemu privatno.** Direktne poruke su šifrovane, ali
  Public i hashtag kanale može da čita svako. Ime tvog čvora i pozicija koju
  deliš vidljivi su svima u dometu.
  [Observeri](/network/) šalju ono što čuju na javne mape.
  [Odeljak o šifrovanju](#encryption) objašnjava šta ostaje privatno.
- **Nije neograničen.** Svi u jednoj oblasti dele jedan radio-kanal, a
  pravila za [opseg od 868 MHz](#band) ograničavaju koliko dugo svaki radio-uređaj sme da emituje.
  Svaka poruka oduzima vreme emitovanja svima ostalima. Zato botovi, česti adverti
  i probne poruke usporavaju mesh za sve.
- **To nije Meshtastic.** Meshtastic je drugi sistem koji radi na
  uglavnom istim pločama. Ta dva sistema ne mogu međusobno da komuniciraju.

## Mesh za minut {#mesh}

Jedan LoRa radio u gradu dobacuje nekoliko kilometara, a sa brda ili krova
mnogo dalje. Da bi poruke stigle dalje, radio-uređaji ih prenose jedni za druge: to
je *mesh*. U MeshCore mreži taj prenos obavljaju radio-uređaji koji se zovu *repetitori*. Kada
repetitor čuje poruku, ponovo je šalje, pa ona može da pređe ceo region.

Mesh nema vlasnika. Svaki čvor i svaki repetitor pripada nekom iz
zajednice. Mesh dopire dokle dopiru njihovi repetitori.

## Vrste čvorova {#roles}

Vrstu čvora biraš kada na njega instaliraš MeshCore. Tvoj prvi čvor je companion. Pored 3 ispod postoji i senzorski čvor, koji meri razne stvari: pogledaj [za šta ga ljudi koriste](#uses).

**Companion.** Tvoj lični radio. Uparuješ ga sa MeshCore aplikacijom na telefonu ili
laptopu preko Bluetooth veze ili USB kabla, a neki imaju sopstveni ekran i tastaturu. U aplikaciji
čitaš i kucaš poruke. Companion čuva tvoje kontakte i kanale,
kao i poruke koje su stigle dok aplikacija nije bila povezana. Companion ne prenosi poruke za druge.

**Repetitor.** Radio na visokom mestu, koji prenosi poruke za sve. Većina
repetitora radi na solarnu energiju. Sopstveni ti treba samo tamo gde mesh još ne
dopire. Repetitor nema svoju aplikaciju. Podešavaš ga preko USB kabla, ili se
prijaviš lozinkom i upravljaš njime preko radija. U
[vodiču za repetitore](/repeater-guide/) piše kako se to radi.

**Room server.** Mala oglasna tabla na mesh mreži. Kada se prijaviš, dobiješ
objave koje si propustio dok si bio van dometa, najviše poslednje 32. Room server ih čuva
samo u memoriji, pa ih restart ili nestanak struje briše. Lokalna grupa ga koristi
za obaveštenja.

## Kako poruka pronalazi put {#routing}

Svaki čvor ima tajni i javni ključ. Javni ključ je njegov identitet. Čvor
se predstavlja *advertom*: to je potpisani paket sa njegovim imenom i, ako
tako izabereš, pozicijom. Neko se pojavljuje među tvojim kontaktima kada do tebe stigne njegov
advert ili kada skeniraš njegov QR kôd. U aplikaciji postoji dugme kojim šalješ svoj advert.

Tvoja prva poruka nekom kontaktu ide kao *flood*. Svaki repetitor koji
je čuje prenosi je jednom i usput dodaje svoj kratki ID. Odgovor
vraća taj spisak ID-ova. Od tada tvoje poruke tom kontaktu
idu zabeleženom putanjom i šalju ih samo repetitori na njoj. Kada se putanja
prekine, aplikacija ponovo šalje flood. Svaki smer ima sopstvenu putanju, pa
tvoje poruke i odgovori mogu da prođu preko različitih repetitora.

Primalac potvrđuje svaku direktnu poruku i tvoja aplikacija je tada označi kao isporučenu. Ponekad se u povratku izgubi samo potvrda. Druga osoba je već pročitala tvoju poruku dok tvoja aplikacija još čeka.

Poruke u kanalu nemaju jednu adresu, pa se uvek šalju kao flood. Niko
ih ne potvrđuje: ne vidiš ko je poruku primio, a čvor van dometa je
zauvek propušta. Samo [room server](#roles) čuva objave za kasnije.

Repetitori pamte šta su nedavno prosledili i odbacuju kopije koje ponovo stignu drugim putem. Poruka može da pređe najviše 64 repetitora, ili 32 kada preset koristi ID-ove od 2 bajta.

## Koliko daleko stiže poruka {#reach}

Observeri su čvorovi koji javljaju šta čuju sajtu [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Njihovi izveštaji pokazuju koliko daleko poruke stižu u praksi. Ovi brojevi su od 25. decembra 2026.

Observeri su čuli oko 590.000 različitih paketa za 24 sata, iz 38 zemalja. Samo na kanalu Public ljudi su u nedelji pre toga pisali 7.500 do 9.500 poruka dnevno.

Većina veza je kratka. Više od polovine veza između 2 čvora kraće je od 20 km, a 9 od 10 kraće je od 100 km. Najduža veza iz Holandije koja radi u oba smera doseže 149 km, do Nemačke.

Većina paketa stigne posle nekoliko hopova. Hop je jedan korak od jednog repetitora do sledećeg. Polovina svih adverta čuje se u okviru 4 hopa, a 9 od 10 u okviru 8.

Tako dosežeš svoj grad i svoj region, a ponekad i susednu zemlju. Ne dopisuješ se sa drugim krajem Evrope, i to je namerno: [regioni](/guides/settings/) zadržavaju poruke lokalno, pa ostaje vremena za emitovanje ljudima u blizini.

## Šifrovanje i privatnost {#encryption}

Tvoje direktne poruke su šifrovane od kraja do kraja: samo ti i druga
osoba možete da ih čitate. Od primaoca paketa repetitor vidi samo nagoveštaj od 1 bajta.

Kanali su šifrovani zajedničkim ključem, pa od toga ko ima taj ključ
zavisi ko može da ih čita:

- **Public** je podešen na svakom companion uređaju. Njegov ključ je objavljen, pa svako
  može da ga čita.
- **Hashtag kanali**, kao što je `#utrecht`, dobijaju ključ iz svog imena.
  Svako ko zna ime može da se pridruži, zato i njih smatraj javnim.
- **Privatni kanali** koriste nasumičan ključ koji sam deliš, na primer
  kao QR kôd.

Ime pošiljaoca u poruci na kanalu je običan tekst. Niko ga ne proverava, pa
svako ko ima ključ može da piše pod bilo kojim imenom. Direktnu poruku pošiljalac
potpisuje svojim ključem, pa tu znaš ko ju je napisao.

Adverti su potpisani, ali nisu šifrovani. Ime tvog čvora i njegova pozicija, ako
je deliš, vidljivi su svima u dometu. Izaberi ime koje ne otkriva više
nego što želiš.

## Opseg 868 MHz u Evropi {#band}

U Evropi MeshCore koristi mali deo opsega 868 MHz koji svako sme da koristi bez dozvole. *Preset* je gotov skup radio vrednosti. Evropski, EU/UK (Narrow), koristi 869.618 MHz sa kanalom od 62.5 kHz. Nalazi se u podopsegu 869.40-869.65 MHz, koji dozvoljava do 500 mW e.r.p. Uređaj tamo sme da emituje najviše 10% vremena. [Pravni deo vodiča za repetitore](/repeater-guide/#legal) donosi detalje i ograničenja po zemljama.

Svi na jednom području koriste isti preset, inače se njihovi radio-uređaji ne čuju
međusobno. Neke zemlje i regioni koriste varijantu: tvoja
[lokalna grupa](/community/) zna koju.

## Za šta ga ljudi koriste {#uses}

- Da ostaneš u vezi na planinarenju, na moru i na festivalima gde je mobilna mreža
  preopterećena ili je nema. To radi i
  [bez repetitora](/guides/without-a-repeater/).
- Rezervni kanal za porodicu ili komšije kada nestane struje ili mobilne mreže.
  Španija i Portugal su 28. aprila 2025. ostali bez struje, ponegde i do
  20 sati. Tekst [Kada struje nema danima](/guides/power-cut/)
  pokazuje šta da podesiš pre nego što se to desi.
- Rezerva za lokalne vlasti kada njihove uobičajene mreže otkažu. U
  Amsterdamu su [Waag i grad](https://waag.org/en/project/nodenet/)
  to testirali od decembra 2025. do maja 2026, sa 30 MeshCore čvorova koje su
  stanovnici držali kod kuće.
  U Drenteu su [bezbednosni region i 2 firme](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) postavili
  repetitor na TV toranj u Hogersmildeu da bi to testirali.
- Lokalno dopisivanje na radio-uređajima koje ljudi sami poseduju.
- Održavanje veze u timu za traganje i spasavanje tamo gde nema mobilne mreže.
  MeshCore SAR, aplikacija zajednice sa stranice [Projekti](/projects/), dodaje mape i
  deljene lokacije.
- Provera udaljene lokacije iz kuće. Repetitori i senzorski čvorovi javljaju
  napon baterije i druga merenja kada ih pitaš.
- Praćenje senzora. Na senzorskom čvoru radi MeshCore firmver za merenja.
  Čvor čuva istoriju napona svoje baterije. Kad se prijaviš kao admin,
  upozoriće te kada je baterija pri kraju. Upozorenja za druga merenja dodaješ
  sopstvenim kodom.
- Uključivanje i isključivanje nečega na udaljenoj lokaciji, na primer pumpe. To dodaješ u senzorski
  firmver sopstvenim kodom.
- Eksperimentisanje sa radijom, antenama, solarnom energijom i softverom otvorenog koda.

Neki organi vlasti grade ili testiraju rezervni sistem na MeshCore-u. Ove primere smo proverili
u novembru 2026.

- Ciklon Gabrijela je prekinuo svu komunikaciju u Tairavitiju, na Novom Zelandu. U
  septembru 2025. služba za vanredne situacije tog regiona navela je MeshCore kao
  [jedan od najmanje 6 rezervnih načina komunikacije](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Služba je takođe gradila solarne repetitore kao okosnicu mreže.
- Nemački okrug Bad Kisingen
  [gradi mrežu za tekstualne poruke na MeshCore-u](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  za organe vlasti, hitne službe i kritične objekte. Prve se
  povezuju vatrogasne stanice.
- Opštinsko veće Hilversuma, u Holandiji,
  [glasalo je 34 prema 1 za probni rad](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  sa repetitorom na tornju gradske kuće. Opština
  [će ga oceniti u jesen 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 holandska bezbednosna regiona, koji organizuju reagovanje u kriznim situacijama,
  eksperimentišu sa MeshCore-om:
  [Južni Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  i [Drent](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drent smatra da je prerano reći kako ili kada bi mogao da ga koristi.
- U Dalfsenu, takođe u Holandiji, volonteri
  [vode pilot-projekat u saradnji sa opštinama](https://noodnetoverijssel.nl/).
  Prvo koriste govornu radio-vezu, a MeshCore kao drugi sloj za tekst.

Da li mesh u tvojoj blizini radi u hitnom slučaju, to niko ne zna.

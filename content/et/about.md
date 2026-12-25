---
title: Mis on MeshCore?
lead: MeshCore saadab tekstisõnumeid raadio teel, sõlmest sõlme. Selleks ei ole vaja internetti ega lepingut.
description: MeshCore saadab tekstisõnumeid LoRa raadio kaudu sõlmest sõlme, ilma interneti ja tellimuseta. Sõlmede liigid, marsruutimine, krüpteerimine ja 868 MHz sagedusala.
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

MeshCore on tasuta tarkvara väikestele LoRa raadiotele. LoRa on raadiotehnika,
mis saadab vähe andmeid pikkade vahemaade taha ja kulutab väga vähe energiat. MeshCore'iga raadiot
nimetatakse *sõlmeks*. Kui seod selle oma telefoni või sülearvuti rakendusega või kasutad selle enda
ekraani ja klaviatuuri, saadad sellega teksti inimestele kilomeetrite kaugusele. Vahepeal pole masti, ruuterit ega teenusepakkujat.

Tarkvara on avatud lähtekoodiga. Seda arendatakse hoidlas [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) MIT-litsentsi all.

## Mis MeshCore ei ole {#not}

Kas raadio on sulle uus? Siin on asjad, mida inimesed MeshCore'ilt kõige sagedamini ootavad, kuid mida see ei tee.

- **See ei ole internet ega telefon.** MeshCore saadab lühikesi tekstisõnumeid,
  umbes sama pikki kui SMS sinu telefonis. Häält, fotosid, videot
  ega veebilehti pole ning tavalist telefoninumbrit sa sellega kätte ei saa.
- **See ei ole hädaabiteenus.** Ükski hädaabiteenus ei luba võrku
  jälgida. Me teame, et võrk suudab toimida. Kas see toimib ka hädaolukorras,
  ei tea keegi.
- **See ei toimi koheselt ega kõikjal.** Sõnum liigub hüpetena raadiolt
  raadiole ja võib kohale jõuda mõne sekundiga või üldse mitte. Kas see
  läbi jõuab, sõltub ümbruskonna repiiteritest, kõrgusest, hoonetest ja sinu
  antennist. Toas olev väike raadio ei jõua sageli kellenigi. Katusel olev repiiter
  ulatub kilomeetrite kaugusele.
- **See ei ole teenus, mida keegi sinu eest haldab.** Teenusepakkujat,
  kasutajatuge ega levigarantiid pole. Võrk on olemas seal, kus kogukonna
  inimesed on repiitereid püsti pannud.
- **Kõik võrgus ei ole privaatne.** Otsesõnumid on krüpteeritud, kuid
  Public ja räsimärgiga kanaleid saab lugeda igaüks ning sinu sõlme
  nime ja jagatud asukohta näevad kõik, kes on levialas.
  [Vaatlejad](/network/) saadavad kuuldu avalikele kaartidele.
  [Krüpteerimise jaotis](#encryption) selgitab, mis jääb privaatseks.
- **See ei ole piiramatu.** Kõik piirkonna kasutajad jagavad ühte raadiokanalit ja
  [868 MHz sagedusala](#band) reeglid piiravad, kui kaua iga raadio tohib saata.
  Iga sõnum võtab eetriaega kõigilt teistelt, nii et botid, sagedased kuulutused
  ja testsõnumid aeglustavad võrku kõigi jaoks.
- **See ei ole Meshtastic.** Meshtastic on teine süsteem, mis töötab
  suuresti samadel plaatidel. Need kaks ei saa omavahel suhelda.

## Mesh-võrk ühe minutiga {#mesh}

Üks LoRa-raadio ulatub linnas mõne kilomeetri kaugusele, künkalt või katuselt palju kaugemale. Et jõuda kaugemale, edastavad raadiod üksteise sõnumeid: see ongi *mesh-võrk*. MeshCore'is edastavad sõnumeid raadiod, mida nimetatakse *repiiteriteks*. Repiiter saadab kuuldud sõnumi uuesti välja, nii et sõnum võib läbida terve piirkonna.

Mesh-võrk ei kuulu kellelegi. Iga sõlm ja iga repiiter kuulub kellelegi kogukonnast. Mesh-võrk ulatub nii kaugele kui nende repiiterid.

## Sõlmede liigid {#roles}

Sõlme liigi valid siis, kui paigaldad sellele MeshCore'i. Sinu esimene sõlm on companion. Peale allpool toodud 3 on olemas ka andurisõlm, mis mõõdab asju: vaata, [milleks inimesed seda kasutavad](#uses).

**Kaasseade.** Sinu oma raadio. See ühendub sinu telefoni või sülearvuti MeshCore'i rakendusega Bluetoothi või USB kaudu; mõnel on ka oma ekraan ja klaviatuur. Rakenduses loed ja kirjutad sõnumeid. Kaasseade hoiab alles sinu kontaktid ja kanalid ning sõnumid, mis saabusid ajal, kui rakendus polnud ühendatud. Kaasseade ei edasta teiste sõnumeid.

**Repiiter.** Kõrgele paigutatud raadio, mis edastab sõnumeid kõigi jaoks. Enamik töötab päikeseenergial. Oma repiiterit vajad ainult seal, kuhu mesh-võrk veel ei ulatu. Sellel ei ole oma rakendust. Seadistad selle USB kaudu või logid parooliga sisse ja haldad seda raadio kaudu. [Repiiteri juhend](/repeater-guide/) näitab, kuidas seda teha.

**Jututoaserver.** Väike teadetetahvel mesh-võrgus. Sisselogimisel saad postitused, mis jäid sul levist väljas olles nägemata, kuni viimased 32. Server hoiab neid ainult mälus, nii et taaskäivitus või voolukatkestus kustutab need. Kohalik rühm kasutab seda teadete jaoks.

## Kuidas sõnum tee leiab {#routing}

Igal sõlmel on salajane võti ja avalik võti. Avalik võti on sõlme identiteet. Sõlm annab endast märku *teadaandega*: see on allkirjastatud pakett sõlme nime ja soovi korral ka asukohaga. Inimene ilmub sinu kontaktidesse, kui mõni tema teadaanne on sinuni jõudnud või kui skannid tema QR-koodi. Rakenduses on nupp, millega saadad enda teadaande.

Esimene sõnum, mille kontaktile saadad, läheb teele *üleujutusena*. Iga repiiter, mis
selle kuuleb, saadab selle ühe korra edasi ja lisab sellele oma lühikese ID. Vastus
toob selle ID-de nimekirja tagasi. Edaspidi liiguvad sinu sõnumid sellele kontaktile
mööda salvestatud teekonda ja edasi saadavad neid ainult selle teekonna repiiterid. Kui teekond
katkeb, kasutab rakendus uuesti üleujutust. Kummalgi suunal on oma teekond, nii et
sinu sõnumid ja vastused võivad läbida erinevaid repiitereid.

Saaja kinnitab iga otsesõnumi ja sinu rakendus märgib selle siis kohaletoimetatuks. Mõnikord läheb tagasiteel kaduma ainult kinnitus. Teine inimene on sinu sõnumi juba läbi lugenud, kui sinu rakendus alles ootab.

Kanalisse saadetud sõnumitel pole ühte kindlat aadressi, seega levivad need alati üleujutusena. Keegi ei kinnita neid: sa ei näe, kes sõnumi kätte sai, ja levialast väljas olev sõlm jääb sellest jäädavalt ilma. Postitusi säilitab hilisemaks ainult [room server](#roles).

Repiiterid mäletavad, mida nad hiljuti edasi saatsid, ja viskavad ära koopiad,
mis saabuvad uuesti mööda teist teed. Sõnum võib läbida kuni 64 repiiterit või 32, kui eelseadistus kasutab 2-baidiseid
ID-sid.

## Kui kaugele sõnum jõuab {#reach}

Vaatlejad on sõlmed, mis teatavad kuuldust saidile [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Nende teated näitavad, kui kaugele sõnumid tegelikult jõuavad. Need arvud on seisuga 25. detsember 2026.

Vaatlejad kuulsid 24 tunni jooksul umbes 590 000 erinevat paketti 38 riigist. Ainuüksi kanalis Public kirjutasid inimesed sellele eelnenud nädalal 7500 kuni 9500 sõnumit päevas.

Enamik ühendusi on lühikesed. Üle poole ühendustest 2 sõlme vahel on lühemad kui 20 km ja 9 ühendust 10-st on lühemad kui 100 km. Pikim Hollandist lähtuv ühendus, mis toimib mõlemas suunas, ulatub 149 km kaugusele Saksamaale.

Enamik pakette jõuab kohale mõne hüppega. Hüpe on üks samm ühest repiiterist järgmiseni. Pooled kõigist kuulutustest on kuulda 4 hüppe piires ja 9 kuulutust 10-st 8 hüppe piires.

Nii jõuad oma linna ja piirkonnani ning mõnikord ka naaberriiki. Euroopa teise otsaga sa ei vestle ja see on taotluslik: [piirkonnad](/guides/settings/) hoiavad sõnumid kohalikuna, nii et eetriaega jääb lähedal olevatele inimestele.

## Krüpteerimine ja privaatsus {#encryption}

Sinu otsesõnumid on otspunktkrüpteeritud: peale sinu ja teise inimese ei saa neid lugeda keegi. Repiiter näeb paketi saajat ainult 1-baidise vihjena.

Kanalid on krüpteeritud jagatud võtmega, seega sõltub lugejate ring sellest, kellel see võti on:

- **Public** on seadistatud igas kaasseadmes. Selle võti on avaldatud, nii et lugeda saab igaüks.
- **Räsimärgiga kanalid**, näiteks `#utrecht`, saavad võtme oma nimest. Liituda saab igaüks, kes nime teab, seega pea ka neid avalikeks.
- **Privaatsed kanalid** kasutavad juhuslikku võtit, mida jagad ise, näiteks QR-koodina.

Kanalisõnumis on saatja nimi lihttekst. Miski seda ei kontrolli, seega võib igaüks, kellel on võti,
kirjutada mis tahes nime all. Otsesõnumi allkirjastab saatja oma võtmega,
nii et seal tead, kes selle kirjutas.

Teadaanded on allkirjastatud, kuid krüpteerimata. Sinu sõlme nime ja jagamise korral ka asukohta näevad kõik levialas olijad. Vali nimi, mis ei ütle rohkem, kui soovid.

## 868 MHz sagedusala Euroopas {#band}

Euroopas kasutab MeshCore väikest osa 868 MHz sagedusalast, mida igaüks võib kasutada ilma loata. *Eelseadistus* on valmis komplekt raadioväärtusi. Euroopa oma, EU/UK (Narrow), kasutab sagedust 869.618 MHz ja 62.5 kHz laiust kanalit. See asub alamribas 869.40-869.65 MHz, kus on lubatud kuni 500 mW e.r.p. Seade võib seal saata kuni 10% ajast. [Repiiterijuhendi õiguslik osa](/repeater-guide/#legal) annab üksikasjad ja piirangud riikide kaupa.

Kõik ühe piirkonna inimesed kasutavad sama eelseadistust, muidu ei kuule nende raadiod üksteist. Mõned riigid ja piirkonnad kasutavad varianti: sinu [kohalik rühm](/community/) teab, millist.

## Milleks inimesed seda kasutavad {#uses}

- Ühenduse hoidmine matkadel, merel ja festivalidel, kus mobiilivõrk
  on ülekoormatud või puudub. See toimib ka
  [ilma repiiterita](/guides/without-a-repeater/).
- Varukanal perele või naabritele, kui elekter või mobiilivõrgud
  kaovad. 28. aprillil 2025 kadus Hispaanias ja Portugalis elekter, kohati
  kuni 20 tunniks. Juhend [Kui elektrit pole päevi](/guides/power-cut/)
  näitab, mida enne seda seadistada.
- Varulahendus kohalikele omavalitsustele, kui nende tavalised võrgud ei tööta.
  Amsterdamis testisid [Waag ja linn](https://waag.org/en/project/nodenet/)
  seda 2025. aasta detsembrist 2026. aasta maini 30 MeshCore'i sõlmega,
  mida elanikud kodus hoidsid.
  Drenthes panid [päästepiirkond ja 2 ettevõtet](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  testimiseks repiiteri Hoogersmilde telemastile.
- Kohalik vestlus inimeste omaenda raadiotega.
- Otsingu- ja päästemeeskonna ühenduse hoidmine seal, kus mobiilivõrku pole.
  MeshCore SAR, kogukonna rakendus lehelt [Projektid](/projects/), lisab kaardid
  ja jagatud asukohad.
- Kauge paiga kontrollimine kodust. Repiiterid ja andurisõlmed teatavad sinu
  küsimise peale oma aku pinge ja muud näidud.
- Anduri jälgimine. Andurisõlmes töötab MeshCore'i mõõtmiseks mõeldud püsivara.
  See säilitab oma aku pinge ajaloo. Logi sisse administraatorina
  ja see hoiatab sind, kui aku on tühjenemas. Hoiatused teiste näitude kohta
  lisad oma koodiga.
- Millegi lülitamine kaugelt, näiteks pumba. Selle lisad anduri
  püsivarasse oma koodiga.
- Katsetamine raadio, antennide, päikeseenergia ja avatud lähtekoodiga tarkvaraga.

Mõned ametiasutused ehitavad või katsetavad MeshCore'i põhjal varulahendust. Kontrollisime neid näiteid 2026. aasta novembris.

- Tsüklon Gabrielle katkestas Uus-Meremaal Tairāwhitis kogu side. 2025. aasta
  septembris nimetas piirkonna kriisijuhtimine MeshCore'i
  [üheks vähemalt 6 varusidevõimalusest](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Kriisijuhtimine ehitas ka võrgu selgrooks päikeseenergial töötavaid repiitereid.
- Saksamaa Bad Kissingeni maakond
  [ehitab MeshCore'il põhinevat tekstivõrku](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  ametiasutustele, päästeteenistustele ja elutähtsatele objektidele. Esimesena
  liituvad tuletõrjedepood.
- Hollandis kiitis Hilversumi volikogu
  [häältega 34 : 1 heaks katse](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien),
  mille käigus pannakse repiiter raekoja torni. Omavalitsus
  [hindab katset 2027. aasta sügisel](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 Hollandi turvalisuspiirkonda, mis korraldavad kriisile reageerimist,
  katsetavad MeshCore'i:
  [Lõuna-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  ja [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthe hinnangul on veel vara öelda, kuidas või millal ta seda kasutada saaks.
- Dalfsenis, mis on samuti Hollandis,
  [korraldavad vabatahtlikud koos omavalitsustega pilootprojekti](https://noodnetoverijssel.nl/).
  Nad kasutavad eelkõige häälraadiot ja tekstisõnumiteks MeshCore'i teise kihina.

Kas sinu lähedal olev võrk hädaolukorras toimib, seda ei tea keegi.

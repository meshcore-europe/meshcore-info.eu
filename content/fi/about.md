---
title: Mikä MeshCore on?
lead: MeshCore lähettää tekstiviestejä radiolla solmusta solmuun. Se toimii ilman internetiä ja ilman liittymää.
description: MeshCore lähettää tekstiviestejä LoRa-radiolla solmulta solmulle ilman internetiä tai liittymää. Solmutyypit, reititys, salaus ja 868 MHz:n taajuusalue.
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

MeshCore on ilmainen ohjelmisto pienille LoRa-radioille. LoRa on radiotekniikka, joka lähettää pieniä datamääriä pitkien matkojen päähän hyvin pienellä teholla. Radiota, jossa on MeshCore, kutsutaan *solmuksi*. Kun yhdistät sen puhelimesi tai kannettavasi sovellukseen tai käytät sen omaa näyttöä ja näppäimistöä, lähetät tekstiä ihmisille kilometrien päähän. Välissä ei ole mastoa, reititintä eikä palveluntarjoajaa.

Ohjelmisto on avointa lähdekoodia. Sitä kehitetään osoitteessa
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) MIT-lisenssillä.

## Mitä MeshCore ei ole {#not}

Onko radio sinulle uusi asia? Näitä ihmiset odottavat MeshCorelta useimmin,
mutta se ei tee niitä.

- **Se ei ole internet eikä puhelin.** MeshCore lähettää lyhyitä tekstiviestejä,
  suunnilleen puhelimen tekstiviestin mittaisia. Ääntä, kuvia, videota tai
  verkkosivuja ei ole, etkä tavoita tavallista puhelinnumeroa.
- **Se ei ole hätäpalvelu.** Mikään hätäpalvelu ei lupaa kuunnella meshiä.
  Tiedämme, että mesh voi toimia. Toimiiko se hätätilanteessa, sitä ei tiedä kukaan.
- **Se ei ole välitön eikä toimi kaikkialla.** Viesti hyppää radiosta radioon.
  Se voi viedä muutaman sekunnin, tai viesti ei tule perille lainkaan. Viestin
  perillemeno riippuu ympärilläsi olevista toistimista, korkeudesta, rakennuksista ja
  antennistasi. Pieni radio sisätiloissa ei usein tavoita ketään. Katolla oleva
  toistin kantaa kilometrien päähän.
- **Se ei ole palvelu, jota joku ylläpitää puolestasi.** Palveluntarjoajaa,
  tukipalvelua tai kuuluvuuslupausta ei ole. Mesh on olemassa siellä, missä
  yhteisön ihmiset ovat pystyttäneet toistimia.
- **Kaikki meshissä ei ole yksityistä.** Yksityisviestit on salattu. Public-kanavaa
  ja hashtag-kanavia voi kuitenkin lukea kuka tahansa. Solmusi nimen ja jakamasi
  sijainnin näkevät kaikki kantaman sisällä.
  [Tarkkailijat](/network/) raportoivat kuulemansa julkisille kartoille.
  [Salausosio](#encryption) kertoo, mikä pysyy yksityisenä.
- **Se ei ole rajaton.** Kaikki alueen käyttäjät jakavat yhden radiokanavan.
  [868 MHz:n kaistan](#band) säännöt rajoittavat, kuinka kauan kukin radio saa
  lähettää. Jokainen viesti vie lähetysaikaa kaikilta muilta. Siksi botit, tiheät
  ilmoitukset ja testiviestit hidastavat meshiä kaikille.
- **Se ei ole Meshtastic.** Meshtastic on eri järjestelmä, joka toimii pitkälti
  samoilla piirilevyillä. Nämä kaksi eivät pysty viestimään keskenään.

## Mesh minuutissa {#mesh}

Yksi LoRa-radio kantaa kaupungissa muutaman kilometrin, ja mäeltä tai
katolta paljon pidemmälle. Jotta viestit kulkisivat pidemmälle, radiot välittävät niitä toistensa puolesta:
se on *mesh*. MeshCoressa välittämisen hoitavat radiot, joita kutsutaan *toistimiksi*.
Kun toistin kuulee viestin, se lähettää sen uudelleen. Näin viesti voi kulkea koko alueen halki.

Kukaan ei omista meshiä. Jokainen solmu ja jokainen toistin kuuluu jollekulle
yhteisössä. Mesh ulottuu niin pitkälle kuin heidän toistimensa ulottuvat.

## Solmutyypit {#roles}

Valitset solmun tyypin, kun asennat siihen MeshCoren. Ensimmäinen solmusi on companion. Alla olevien 3 lisäksi on anturisolmu, joka mittaa asioita: katso, [mihin ihmiset sitä käyttävät](#uses).

**Companion.** Oma radiosi. Yhdistät sen puhelimesi tai kannettavasi
MeshCore-sovellukseen Bluetoothilla tai USB:llä. Joissakin on oma näyttö ja näppäimistö.
Sovelluksessa luet ja kirjoitat viestit. Companion säilyttää yhteystietosi ja kanavasi
sekä viestit, jotka saapuivat, kun sovellus ei ollut yhdistettynä. Companion ei välitä muiden viestejä.

**Toistin.** Korkealle sijoitettu radio, joka välittää viestejä kaikille. Useimmat
toimivat aurinkovoimalla. Omaa toistinta tarvitset vain siellä, minne mesh ei vielä
ulotu. Sillä ei ole omaa sovellusta. Määrität sen USB:n kautta tai
kirjaudut sisään salasanalla ja hallitset sitä radion kautta.
[Toistinopas](/repeater-guide/) neuvoo, miten se tehdään.

**Room server.** Pieni ilmoitustaulu meshissä. Kun kirjaudut sisään, saat
viestit, jotka menetit ollessasi kantaman ulkopuolella, enintään 32 viimeisintä.
Se säilyttää ne vain muistissa, joten uudelleenkäynnistys tai sähkökatko poistaa ne.
Paikallinen ryhmä käyttää sellaista tiedotteisiin.

## Miten viesti löytää perille {#routing}

Jokaisella solmulla on yksityinen avain ja julkinen avain. Julkinen avain on sen identiteetti. Solmu
ilmoittaa itsestään *ilmoituksella*: allekirjoitetulla paketilla, jossa on sen nimi ja,
jos niin valitset, sen sijainti. Henkilö ilmestyy yhteystietoihisi, kun jokin hänen
ilmoituksistaan tavoittaa sinut tai kun skannaat hänen QR-koodinsa. Sovelluksessa on painike, jolla lähetät oman ilmoituksesi.

Ensimmäinen viestisi yhteystiedolle lähtee *floodina*. Jokainen toistin, joka
kuulee sen, välittää sen kerran ja lisää matkalla siihen oman lyhyen tunnisteensa. Vastaus
tuo tämän tunnistelistan takaisin. Siitä lähtien viestisi tälle yhteystiedolle
kulkevat tallennettua reittiä, ja vain reitin varrella olevat toistimet lähettävät ne. Kun reitti
katkeaa, sovellus lähettää taas floodina. Kummallakin suunnalla on oma reittinsä, joten
viestisi ja vastaukset voivat kulkea eri toistimien kautta.

Vastaanottaja kuittaa jokaisen yksityisviestin, ja sovelluksesi merkitsee sen silloin toimitetuksi. Joskus vain kuittaus katoaa paluumatkalla. Toinen ihminen on jo lukenut viestisi, vaikka sovelluksesi odottaa yhä.

Kanavalle lähetetyillä viesteillä ei ole yhtä osoitetta, joten ne lähtevät aina floodina. Kukaan
ei kuittaa niitä: et näe, kuka viestin sai, ja kantaman ulkopuolella oleva solmu
menettää sen lopullisesti. Vain [room server](#roles) säilyttää viestit myöhemmäksi.

Toistimet muistavat, mitä ne ovat hiljattain välittäneet eteenpäin, ja hylkäävät kopiot, jotka saapuvat
uudelleen toista reittiä pitkin. Viesti voi kulkea enintään 64 toistimen kautta tai 32 toistimen kautta, jos esiasetus käyttää 2-tavuisia
tunnisteita.

## Kuinka pitkälle viesti yltää {#reach}

Tarkkailijat ovat solmuja, jotka raportoivat kuulemansa osoitteeseen [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Niiden raportit näyttävät, kuinka pitkälle viestit käytännössä yltävät. Nämä luvut ovat 25. joulukuuta 2026.

Tarkkailijat kuulivat noin 590 000 eri pakettia 24 tunnissa, 38 maasta. Pelkästään Public-kanavalla ihmiset kirjoittivat edeltävällä viikolla 7 500–9 500 viestiä päivässä.

Useimmat yhteydet ovat lyhyitä. Yli puolet 2 solmun välisistä yhteyksistä on alle 20 km pitkiä, ja 9 yhteyttä 10:stä on alle 100 km pitkiä. Pisin Alankomaista lähtevä yhteys, joka toimii molempiin suuntiin, yltää 149 km:n päähän Saksaan.

Useimmat paketit tulevat perille muutaman hypyn jälkeen. Hyppy on yksi askel toistimelta seuraavalle. Puolet kaikista ilmoituksista kuullaan 4 hypyn sisällä ja 9 ilmoitusta 10:stä 8 hypyn sisällä.

Tavoitat siis oman kaupunkisi ja alueesi ja joskus naapurimaan. Et juttele Euroopan toisen laidan kanssa, ja se on tarkoitus: [alueet](/guides/settings/) pitävät viestit paikallisina, jolloin lähetysaikaa jää lähellä oleville ihmisille.

## Salaus ja yksityisyys {#encryption}

Yksityisviestisi on salattu päästä päähän: vain sinä ja toinen osapuoli
voitte lukea ne. Toistin näkee paketin vastaanottajasta vain 1 tavun vihjeen.

Kanavat on salattu jaetulla avaimella, joten niitä voi lukea se, jolla
avain on:

- **Public** on valmiina jokaisessa companionissa. Sen avain on julkaistu, joten kuka tahansa
  voi lukea sitä.
- **Hashtag-kanavat**, kuten `#utrecht`, saavat avaimensa nimestään.
  Kuka tahansa nimen tietävä voi liittyä, joten pidä niitäkin julkisina.
- **Yksityiset kanavat** käyttävät satunnaista avainta, jonka jaat itse, esimerkiksi
  QR-koodina.

Kanavaviestin lähettäjän nimi on pelkkää tekstiä. Mikään ei tarkista sitä, joten
kuka tahansa avaimen haltija voi kirjoittaa millä nimellä tahansa. Yksityisviesti on
allekirjoitettu lähettäjän avaimella, joten siitä tiedät, kuka sen kirjoitti.

Ilmoitukset on allekirjoitettu, mutta niitä ei ole salattu. Solmusi nimen ja sijainnin, jos
jaat sen, näkevät kaikki kantaman sisällä. Valitse nimi, joka ei kerro enempää
kuin haluat.

## 868 MHz:n kaista Euroopassa {#band}

Euroopassa MeshCore käyttää pientä osaa 868 MHz:n kaistasta, jota kuka tahansa saa käyttää ilman lupaa. *Esiasetus* on valmis joukko radioarvoja. Eurooppalainen esiasetus, EU/UK (Narrow), käyttää taajuutta 869.618 MHz ja kanavaa, jonka leveys on 62.5 kHz. Se on alakaistalla 869.40-869.65 MHz, jolla sallitaan enintään 500 mW e.r.p. Laite saa lähettää siellä enintään 10 % ajasta. [Toistinoppaan lakiosio](/repeater-guide/#legal) kertoo yksityiskohdat ja maakohtaiset rajat.

Kaikki alueen käyttäjät käyttävät samaa esiasetusta, muuten heidän radionsa eivät kuule toisiaan.
Joissakin maissa ja alueilla käytetään muunnelmaa: [paikallinen ryhmäsi](/community/)
tietää, mitä muunnelmaa.

## Mihin sitä käytetään {#uses}

- Yhteydenpito vaelluksilla, merellä ja festivaaleilla, kun mobiiliverkko
  on ruuhkautunut tai sitä ei ole. Tämä toimii myös
  [ilman toistinta](/guides/without-a-repeater/).
- Varakanava perheelle tai naapureille, kun sähkö tai mobiiliverkot
  pettävät. 28. huhtikuuta 2025 Espanjassa ja Portugalissa katkesivat sähköt, paikoin
  jopa 20 tunniksi. Opas [Kun sähköt ovat poikki päiviä](/guides/power-cut/)
  kertoo, mitä kannattaa valmistella ennen kuin niin käy.
- Varajärjestelmä paikallisille viranomaisille, kun niiden tavalliset verkot pettävät.
  Amsterdamissa [Waag ja kaupunki](https://waag.org/en/project/nodenet/)
  kokeilivat tätä joulukuusta 2025 toukokuuhun 2026. Mukana oli 30 MeshCore-solmua,
  joita asukkaat pitivät kotonaan.
  Drenthessä [turvallisuusalue ja 2 yritystä](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  asensivat toistimen Hoogersmilden TV-mastoon kokeillakseen tätä.
- Paikallinen chat ihmisten omilla radioilla.
- Etsintä- ja pelastusryhmän yhteydenpito siellä, missä mobiiliverkkoa ei ole.
  MeshCore SAR on yhteisön sovellus [Projektit](/projects/)-sivulla. Se tuo mukaan kartat ja
  jaetut sijainnit.
- Etäkohteen tarkistaminen kotoa käsin. Toistimet ja anturisolmut kertovat
  akkujännitteensä ja muita lukemia, kun pyydät.
- Anturin seuraaminen. Anturisolmussa toimii MeshCoren mittaamiseen tehty laiteohjelmisto.
  Se tallentaa akkujännitteensä historiaa. Kirjaudu sisään ylläpitäjänä,
  niin se hälyttää sinulle, kun akku on vähissä. Muiden lukemien hälytykset lisäät
  omalla koodillasi.
- Kaukana olevan laitteen, kuten pumpun, kytkeminen. Tämän lisäät
  anturin laiteohjelmistoon omalla koodillasi.
- Kokeileminen radioiden, antennien, aurinkosähkön ja avoimen lähdekoodin ohjelmistojen kanssa.

Jotkin viranomaiset rakentavat tai testaavat MeshCoreen perustuvaa varayhteyttä. Tarkistimme nämä esimerkit marraskuussa 2026.

- Hirmumyrsky Gabrielle katkaisi kaikki yhteydet Tairāwhitissä Uudessa-Seelannissa.
  Syyskuussa 2025 alueen valmiusviranomainen nimesi MeshCoren
  [yhdeksi vähintään 6 varayhteystavasta](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Viranomainen rakensi myös aurinkovoimalla toimivia toistimia verkon rungoksi.
- Saksalainen Bad Kissingenin piirikunta
  [rakentaa MeshCoreen perustuvaa tekstiverkkoa](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  viranomaisille, pelastuspalveluille ja kriittisille kohteille. Paloasemat
  liittyvät verkkoon ensimmäisinä.
- Hilversumin kunnanvaltuusto Alankomaissa
  [äänesti kokeilun puolesta äänin 34–1](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien).
  Kokeilussa toistin on kaupungintalon tornissa. Kunta
  [arvioi kokeilun syksyllä 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 hollantilaista turvallisuusaluetta kokeilee MeshCorea. Turvallisuusalueet järjestävät
  kriisin hoidon. Ne ovat
  [Etelä-Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  ja [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Drenthen mukaan on liian aikaista sanoa, miten tai milloin se voisi käyttää MeshCorea.
- Myös Alankomaissa sijaitsevassa Dalfsenissa vapaaehtoiset
  [pyörittävät pilottia yhdessä kuntien kanssa](https://noodnetoverijssel.nl/).
  He käyttävät ensisijaisesti puheradiota ja MeshCorea toisena kerroksena tekstiviesteille.

Toimiiko lähelläsi oleva mesh hätätilanteessa, sitä ei tiedä kukaan.

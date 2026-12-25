---
title: Suositellut asetukset
layout: settings
lead: Alueesi käyttämä radioesiasetus ja asetukset, joita naapurisi ovat muuttaneet. Valitse maasi, ota esiasetus käyttöön ja kopioi komennot.
description: MeshCoren radion esiasetus kullekin Euroopan alueelle, sen alueet sekä paikallisten ryhmien muuttamat toistimen ja companionin asetukset komentoineen.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Jokainen alla oleva alue käyttää omaa radioesiasetustaan tai muuttaa muutamia MeshCoren
oletusarvoja. Kaikki, mitä ei mainita, pysyy oletusarvossa. Muutat siis vain sen, minkä
alueesi on muuttanut. Toistin välittää viestejä eteenpäin kaikille. Companion on solmu,
jolla lähetät viestisi: se on pariliitetty puhelimeesi tai kannettavaasi Bluetoothilla tai
USB:llä, tai siinä on oma näyttö.

[Toistinopas](/repeater-guide/#config) kertoo, miten pääset toistimesi komentoriville. Tämän sivuston [sarjakonsolissa](/firmware/console/) kirjoitat komennot itse. Jokaisen alueen kohdalla voit myös lähettää sen asetukset USB:n kautta. Katso 868 MHz:n [lakisääteiset rajat](/repeater-guide/#legal).

**Onko sinulla vain companion?** Silloin tarvitset tältä sivulta 2 asiaa: seutusi esiasetuksen ja sen alueen, jos sellaista käytetään. Loppu on toistinta ylläpitäville.

## Pidä liikenne vähäisenä {#traffic}

Nämä asetukset koskevat kaikkia alueita. Jokainen toistin välittää eteenpäin jokaisen
kuulemansa flood-viestin. Yksi viestisi vie yhden lähetyksen ja lisäksi yhden jokaista
sen kuulevaa toistinta kohden. 10 %:n käyttösuhteen rajoissa toistin saa lähettää 360
sekuntia tunnissa. Lyhyen kanavaviestin lähetys kestää noin 0,5 sekuntia EU/UK (Narrow) -esiasetuksella
ja 0,23 sekuntia SF7-esiasetuksella (esimerkiksi Netherlands). Toistin voi siis välittää tunnissa noin
650 tai 1 500 tällaista viestiä, ja kaikki sen ympärillä jakavat tämän määrän.
Tarvetta pidemmälle kulkeva viesti kuluttaa siitä osan.

**Lähetä pienimmälle alueelle, joka tavoittaa ne, joille kirjoitat.**
Alueet ovat sisäkkäisiä: maa, maakunta ja paikallinen ryhmä. Jokaisella on oma
koodinsa, esimerkiksi `nl`, `nl-ov` ja `nl-ov-zwo`. Alueelle `nl-ov-zwo`
lähetetty viesti pysyy tuon ryhmän toistimissa. Toistin välittää vain alueita,
jotka sillä itsellään on. Jos toistimella on `nl`, se ei silti välitä
aluetta `nl-ov`. Lisää jokaiselle toistimelle kaikki alueet, joita se palvelee,
eikä muita. [Paikallinen ryhmäsi](/community/) tietää, mitkä ne ovat.

**Sovi alueista naapuriesi kanssa, jos olet lähellä rajaa.** Toisen maan
lähellä olevalla toistimella voi olla myös sen maan alue, esimerkiksi `fr`
Reinin Saksan puoleisella rannalla. Silloin toistin välittää tuon alueen viestit
rajan yli. Sovi siitä ensin rajan toisella puolella olevan ryhmän kanssa.

**Rajoita, mitä toistimesi välittää eteenpäin.** Nämä asetukset pitävät lähistöllä sen liikenteen,
jonka ei tarvitse kulkea kauas:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: ilmoitukset, joilla solmu kertoo itsestään meshille,
  kulkevat enintään 3 hyppyä.
- `flood.max.unscoped 1`: viesti, jolla ei ole aluetta, kulkee enintään yhden toistimen
  kautta.

**Katso, paljonko ilmoitukset vievät.** Montrealin meshissä yli 1 paketti 6:sta
oli ilmoitus: 188 927 pakettia 1 051 112:sta 30 päivän aikana, laskettuna 20. syyskuuta 2026.
Meshin ylläpitäjät neuvovat nyt
[vähentämään ilmoituksia ja laskemaan hyppyrajaa](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Nämä arvot koskevat Montrealia. Jos alueellasi on muutettu näitä asetuksia, sen omat
arvot ovat alla olevassa luettelossa.

## Nopeampi esiasetus vai vähemmän liikennettä? {#faster}

Vilkkaassa meshissä paketit törmäävät ja viestejä katoaa. Jotkin ryhmät siirtyvät silloin
nopeampaan esiasetukseen. Pienemmällä hajautuskertoimella (SF) jokainen paketti lähtee lyhyemmässä
ajassa, mutta signaali ei kanna aivan yhtä kauas.

Hollantilainen yhteisö mittasi tämän 6.–8. maaliskuuta 2026. Mukana oli 138 solmuparia
24 ylläpitäjältä. Yhteisön
[SF-testiraportin](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) havainnot:

- Samoilla pareilla 33,5 % reittijäljityksistä pääsi toiseen päähän SF8:lla, 59,6 % SF7:llä
  ja 51,5 % SF6:lla.
- Raportin arvion mukaan SF7 kuulee 3 dB huonommin kuin SF8.
- Ruuhka oli tärkein syy epäonnistuneisiin reittijäljityksiin. Hajautuskerroin tuli
  toisena.

Tuossa meshissä lyhyemmät paketit korvasivat 3 dB:n eron. Alankomaat käyttää nyt
SF7:ää, ja [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) neuvoo
sen asetukset vaihe vaiheelta.

Portugali valitsi 868 MHz:n alueelle SF7:n lokakuussa 2025. Sen
[tutkimus](https://www.meshcore.pt/en/docs/articles/estudo868) laskee, kuinka
kauan kunkin paketin lähetys kestää.
[Jatkoartikkeli](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
osoittaa, miksi kapea kanava 869.618 MHz:n taajuudella pysyy erillään LoRaWANista.
LoRaWAN on verkko, jota monet anturit käyttävät.

Hampurin ja Kielin ryhmät testasivat SF7:ää 14. marraskuuta 2026, ja MeshCore
Analyzer mittasi testin. SF7:ään siirtyneet tarkkailijat käyttivät vähemmän aikaa vastaanottoon.
Säilyneiden yhteyksien osuus pysyi tavallisten päivien vaihtelun rajoissa.
[Tulokset](https://meshcore-analyzer.eu/#sf7-hamburg-results) ovat saksaksi.
Sen jälkeen HanseMeshin toistimien ylläpitäjät äänestivät SF7:n puolesta äänin 16–2. Hampuri ja sen
ympäristö
[ovat käyttäneet sitä 6. joulukuuta 2026 lähtien](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Kokeile ensin liikenteen vähentämistä.** Kohdan
[pidä liikenne vähäisenä](#traffic) asetukset eivät lyhennä kantamaa. Vaihda
uuteen esiasetukseen yhtä aikaa alueen kaikkien solmujen kanssa: solmu kuulee vain solmuja, joilla on sama esiasetus.
Sovi siitä [paikallisen ryhmäsi](/community/) kanssa.

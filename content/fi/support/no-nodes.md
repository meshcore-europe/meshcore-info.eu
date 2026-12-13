---
title: Solmuja tai yhteystietoja ei näy
lead: Companion on päällä, sovellus on yhdistetty, mutta yhteystietoluettelo pysyy tyhjänä. Tarkista nämä 4 asiaa, todennäköisin ensin.
description: Eikö MeshCore näytä solmuja tai yhteystietoja? Tarkista radion esiasetus, lähetä flood-ilmoitus, etsi toistin kantaman sisältä ja tarkista kello. Tarkistettu laiteohjelmistoversiota 1.19.0 vasten.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-13'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Tämä sivu perustuu MeshCore-laiteohjelmiston versioon 1.19.0.

## 1. Esiasetuksesi vastaa aluettasi {#preset}

Kaksi solmua kuulee toisensa vain, kun niillä on sama taajuus, kaistanleveys,
levityskerroin ja koodausnopeus. Nämä muodostavat yhdessä radion esiasetuksen.
Jos yksikin arvo poikkeaa, solmusi ei kuule mitään, vaikka muut olisivat aivan lähellä.

Katso alueesi käyttämä esiasetus sivulta [alueesi asetukset](/guides/settings/)
ja aseta samat arvot sovellukseen. Pelkkä esiasetuksen nimi ei riitä: tarkista
kaikki 4 arvoa.

## 2. Olet lähettänyt ilmoituksen {#advert}

Ilmoituksella solmu kertoo meshille nimensä ja avaimensa. Companion on solmu,
jolla lähetät viestejä. Se lähettää ilmoituksen vain, kun painat sovelluksen
ilmoituspainiketta. Valitse flood-ilmoitus: toistimet välittävät sen eteenpäin.
Näin kauempanakin olevat solmut saavat tietää sinusta, ja niiden vastaukset tulevat sinulle.

Toistimet lähettävät flood-ilmoituksen itse, mutta oletuksena vain 47 tunnin välein.
Hiljainen mesh voi näyttää tyhjältä vuorokauden ajan liittymisesi jälkeen. Jos haluat
nähdä toistimen nopeammin, pyydä sen omistajaa tai [paikallista ryhmääsi](/community/)
lähettämään ilmoitus.

## 3. Toistin on kantaman sisällä {#reach}

Companion ei välitä viestejä eteenpäin. Ilman toistinta kantaman sisällä kuulet
vain lähelläsi olevat radiot. Sisätiloissa seinät lyhentävät kantamaa.

- Vie solmu ulos tai korkealla olevan ikkunan ääreen ja lähetä flood-ilmoitus uudelleen.
- Etsi lähelläsi olevia toistimia [kartoilta](/map/) tai kysy
  [paikalliselta ryhmältäsi](/community/), missä lähin toistin on.
- Tarkista, että antenni on kierretty kiinni. Radio voi rikkoutua, jos se lähettää
  ilman antennia.

## 4. Sovellus lisää uudet yhteystiedot {#auto-add}

Sovelluksessa on asetus, jolla se lisää uudet yhteystiedot automaattisesti. Jos asetus on pois päältä,
kuulemasi solmut eivät päädy luetteloosi. Lisäksi sovellus lisää vain solmut, jotka ovat
sen hyppyrajan sisällä. Tarkista molemmat sovelluksen asetuksista.

## Tarkista myös {#also}

**Yhteystiedon "viimeksi nähty" on päivien takaa, vaikka se on aktiivinen.** Jommankumman
2 solmun kello on väärässä. Companion ottaa ajan puhelimestasi. Toistimen
tai room serverin aika tulee sen omistajalta: `clock sync` etäkirjautumisen kautta
tai `time` USB:n kautta.

**Ei vieläkään mitään?** Kysy [paikalliselta ryhmältäsi](/community/) tai katso muut
[ongelmat](/support/).

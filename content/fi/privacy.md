---
title: Tietosuoja
lead: Sivusto ei käytä analytiikkaa eikä seurantaa, eikä sillä ole käyttäjätilejä. Se asettaa yhden evästeen, ja vain silloin, kun valitset teeman.
description: Mitä meshcore-info.eu tallentaa sinusta, mitä se kysyy muilta palvelimilta ja mitä palveluntarjoajamme näkee, kun vierailet sivustolla.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e9508233'
  seeded: '2026-12-25'
  fields: {title: '54a57c31', lead: '167044e4', description: '43c66faf'}
  sections: ['e3b0c442', '84b04987', 'bbeb0ecd', '56802ec6', '98256f33', 'be4643ed', 'fce0b0e5', 'ccb2e4b3']
  blocks: ['e3b0c442', '91a1b25a', '59663c2c', '7bc756ee', '06869261', '0f2a12b5', '02547ce1', 'cc58079c', '118f5506', '363d1082', 'fd1a0c4d', '9ec51846', '6a41f393', 'aee4e1b7', 'a8f45d40', '02f1fe2f', '875afc9c', '61e3b1e8', '4641422b', 'a2ffe488', '6f70988f']
---

## Mitä tämä sivusto ei tee {#not}

- Sivusto ei käytä analytiikka-, tilasto- tai seurantaskriptejä, ei omiaan eikä muiden.
- Sivusto lataa fonttinsa, tyylinsä ja skriptinsä vain tältä sivustolta. Sivustolla ei ole
  muilta sivustoilta upotettuja videoita, somepainikkeita eikä mainoksia.
- Sivustolla ei ole käyttäjätilejä eikä kommentteja. Avaingeneraattori, sarjakonsoli ja
  Paikalliset ryhmät -sivun postinumerohaku toimivat selaimessasi: se, mitä kirjoitat
  niihin, pysyy laitteellasi.
- Tapaamiset-sivun lomake ei lähetä meille mitään. Se avaa GitHub-issuen, johon
  vastauksesi on valmiiksi täytetty, ja GitHub saa ne vasta, kun lähetät issuen.

## Mitä selaimeesi jää {#browser}

Kun valitset teemavalikosta järjestelmän mukaisen, tumman tai vaalean teeman, selaimesi
tallentaa valinnan evästeeseen nimeltä `dmc-mode` 1 vuodeksi. Eväste koskee
meshcore-info.eu-sivustoa ja sen aliverkkotunnuksia, joten jokainen sivu avautuu valitsemallasi tavalla.
Eväste sisältää vain tuon sanan. Jos et valitse mitään, sivusto ei aseta evästettä.
Poistat sen tyhjentämällä selaimesi sivustotiedot.

Etusivu muistaa myös, että olet nähnyt sen avausvideon, mutta vain tässä välilehdessä. Siksi
pääset suoraan sisältöön, kun avaat etusivun uudelleen samassa välilehdessä. Merkintä katoaa,
kun suljet välilehden.

Kun sivulla on tarkistuslista, kuten
[toistimen tarkistuslistassa](/guides/repeater-checklist/), selaimesi muistaa, mitkä
kohdat olet rastinut, joten ne ovat yhä rastitettuina, kun palaat. Merkinnät pysyvät
laitteessasi, kunnes poistat rastit.

Etusivu lukee selaimesi ensisijaiset kielet ja avaa sivuston vastaavan
kieliversion. Tarkistus tapahtuu selaimessasi eikä lähetä mitään. Kun etusivu on valinnut kielen
tai kun valitset kielen kielivalikosta, selaimesi tallentaa kielen laitteellesi. Etusivu
avautuu seuraavalla kerralla tällä kielellä ilman kielestä kertovaa huomautusta.
Poistat sen tyhjentämällä selaimesi sivustotiedot.

## Mitä sivusto kysyy muilta palvelimilta {#requests}

Etusivu ja sivu Verkko näyttävät reaaliaikaisia lukuja osoitteesta [meshcore-analyzer.eu](https://meshcore-analyzer.eu), jota ylläpitää sama vapaaehtoisten ryhmä. Muutama muu sivu, kuten Aloita tästä, näyttää otsikon alla yhden rivin näitä lukuja. Sivu Etsi kanavia kysyy siltä palvelimelta valitsemasi maan kanavat. Jokainen pyyntö sisältää IP-osoitteesi, selaimesi nimen ja version (user agent) ja sivulla Etsi kanavia myös valitun maan. Sivu, jolla näitä lukuja ei ole, ei ota yhteyttä mihinkään muuhun palvelimeen.

## Mitä palveluntarjoajamme näkee {#host}

Cloudflare on hosting-yritys, joka lähettää sinulle jokaisen sivun. Cloudflaren palvelimet
käsittelevät pyyntösi, jotta ne voivat lähettää sivun. Pyyntö sisältää IP-osoitteesi,
sivun osoitteen ja selaimesi nimen ja version (user agent), kuten minkä tahansa
verkkopalvelimen kohdalla. Cloudflaren [tietosuojakäytäntö](https://www.cloudflare.com/privacypolicy/)
kertoo, miten se käsittelee näitä tietoja. Cloudflare pyytää myös selaintasi
ilmoittamaan sille epäonnistuneesta yhteydestä, jotta se näkee katkokset.

Osa sivuista on saatavilla myös alueellisella kielellä. Näillä sivuilla sivusto kysyy palveluntarjoajaltamme,
mistä maasta ja alueelta pyyntösi tulee, jotta se voi tarjota sitä kieltä.
Palveluntarjoaja päättelee sen IP-osoitteestasi. Mitään ei tallenneta eikä kirjata lokiin.
Kun olet valinnut kielen, sivusto lakkaa kysymästä.

Flashaustyökalu hakee korttisi laiteohjelmistotiedoston tämän sivuston kautta MeshCoren
GitHub-julkaisuista. GitHub näkee palvelimemme, ei sinua.

Sivustoa ylläpitävät vapaaehtoiset eivät ota käyttöön Cloudflaren verkkoanalytiikkaa,
eikä heillä ole pääsyä yksittäisten kävijöiden lokeihin.

## Mistä tiedot tulevat {#data}

[Paikallisten ryhmien](/community/) sivun haku etsii paikkoja kopiosta [GeoNames](https://www.geonames.org/)-palvelun vapaista paikka- ja postinumeroluetteloista, joiden lisenssi on [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Kopio on tällä sivustolla. Hakusi ei koskaan poistu laitteeltasi, eikä yhtään pyyntöä mene GeoNames-palveluun.

## Linkit muille sivustoille {#links}

Tämän sivuston linkit vievät paikallisryhmiin, karttoihin, projekteihin, valmistajille ja
GitHubiin. Kun avaat linkin, sen sivuston oma tietosuojakäytäntö pätee.
"Muokkaa tätä sivua GitHubissa" -linkit vievät sinut GitHubiin.

## Kysymykset {#questions}

Avaa issue [GitHubissa](https://github.com/meshcore-europe/meshcore-info.eu/issues), jos
jokin tällä sivulla on epäselvää tai ei enää pidä paikkaansa.

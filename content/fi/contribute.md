---
title: Osallistu
lead: Vapaaehtoiset kirjoittavat, tarkistavat ja kääntävät tämän sivuston. Näin voit auttaa, GitHub-tilin kanssa tai ilman.
description: Lisää yhteisösi, laite tai projekti, tarkista käännös tai paranna opasta meshcore-info.eu-sivustolla.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Koko sivuston sisältö on julkisessa
[GitHub-repositoriossa](https://github.com/meshcore-europe/meshcore-info.eu). Pienet muutokset
ehdotat GitHubin lomakkeella (issue). Isommat muutokset tehdään pull
requestina: se on muutosehdotus tiedostoihin, ja ylläpitäjä tarkistaa sen.
Ylläpitäjä tarkistaa jokaisen muutoksen ennen kuin se julkaistaan.

Eikö sinulla ole GitHub-tiliä? Kerro meille [Discordissa](https://discord.meshcore-info.eu/):
puuttuva ryhmä, väärä tieto tai oudolta kuulostava käännös. Vapaaehtoinen
hoitaa asian siitä eteenpäin.

## Miksi teemme tätä {#why}

Teemme sivustoja meshcore-info.eu ja [meshcore-analyzer.eu](https://meshcore-analyzer.eu/), koska pidämme tekniikasta: radiosta, antenneista ja verkosta, jonka rakennat itse. Ja koska hyvin toimiva mesh auttaa kaikkia, jotka sitä käyttävät. Kun monta toistinta on lähellä toisiaan, mesh toimii edelleen, vaikka yksi putoaisi pois. Siihen tarvitaan ihmisiä, jotka tietävät, mitä asetuksia naapurit käyttävät, ja jotka näkevät, mitä heidän solmunsa tekee. Tämä sivusto selittää sen, ja analysaattori näyttää sen. Molemmat ovat ilmaisia, eikä niissä ole mainoksia, kauppalinkkejä tai seurantaa.

## Lisää yhteisösi {#community}

Ylläpidätkö paikallista MeshCore-ryhmää, johon kuka tahansa voi liittyä? Täytä
[yhteisölomake](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml).
Kirjoita siihen nimi, alue ja julkiset linkit. Kun ryhmäsi on lisätty, se näkyy
[Paikalliset ryhmät](/community/) -sivulla kaikilla kielillä.

## Ehdota laitetta tai projektia {#device-project}

[Laitesivun](/devices/) tekniset tiedot ovat valmistajien dokumentaatiosta, eikä sivu koskaan linkitä kauppoihin. Ehdota laitetta
[laitelomakkeella](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Oletko tehnyt MeshCorelle sovelluksen, työkalun, sillan tai laitteistosuunnitelman, jonka lähdekoodi
on julkinen? Lisää se
[projektilomakkeella](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Tarkista käännös {#translate}

Muunkieliset sivut ovat aluksi konekäännöksiä, ja sivun yläosassa kerrotaan
siitä. Käännökset ovat omassa repositoriossaan,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), joten
sinun ei koskaan tarvitse koskea sivuston koodiin. Jos osaat jotakin kielistä
hyvin, voit parantaa käännöstä:

1. Avaa sivu ja valitse "Help improve this translation". Linkki avaa
   tiedoston GitHubissa, jossa voit muokata sitä selaimessa.
2. Korjaa sanamuodot. Jätä linkit, koodi, numerot ja nimet, kuten MeshCore,
   täsmälleen ennalleen.
3. Vaihda yläosan `translation`-lohkossa `status: ai` muotoon
   `status: human` ja ehdota muutosta.

Lyhyet tekstit, kuten yhteisön tai projektin kuvaus, ovat tiedostossa
`data/i18n/<language>.json`. Korvaa konekäännetty kohta omalla tekstilläsi.
Kirjoita se pelkkänä tekstinä lainausmerkkien väliin.

Käytätkö tekoälyagenttia? Anna sen työskennellä
[käännösrepositoriossa](https://github.com/meshcore-europe/meshcore-i18n),
jossa ovat ohjeet agenteille. Agentti kääntää puuttuvat kohdat ja näyttää
loput sinulle tarkistettavaksi. Vain itse lukemasi teksti lasketaan tarkistetuksi.

Löysitkö väärän sanan, mutta et ehdi korjata sitä? Ilmoita siitä
[käännöslomakkeella](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Paranna opasta {#guides}

Oppaat kirjoitetaan ensin englanniksi ja käännetään siitä muille kielille. Korjauksia
ja uusia aiheita voit ehdottaa
[sisältölomakkeella](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
tai pull requestilla. Faktoilla pitää olla lähde: MeshCoren laiteohjelmisto tai dokumentaatio,
viranomainen, valmistaja tai ylläpitäjä. Kirjoita omin sanoin. Lyhyt
lainaus lähteineen käy.

[Osallistujan opas](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
kertoo, miten työstät sivustoa omalla tietokoneellasi.

## Käännösten tila {#coverage}

"Reviewed" tarkoittaa, että ihminen on tarkistanut käännöksen. "Machine" tarkoittaa
konekäännöstä, jota ei ole vielä tarkistettu. "Outdated" tarkoittaa, että
englanninkielinen teksti on muuttunut käännöksen jälkeen. "Missing" tarkoittaa,
ettei sivulla ole vielä käännöstä.

{{< coverage >}}

## Tekijät {#credits}

Sivusto on tehty [Astrolla](https://astro.build/). Sivustolla käytetään
IBM Plex Sans- ja IBM Plex Mono -kirjasimia SIL Open Font License -lisenssillä. Käännökset
noudattavat
[kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n)-projektin käytäntöjä ja
käyttävät sen MeshCore-sanastoja. Itse MeshCorea kehitetään osoitteessa
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Tekstit ja käännökset on lisensoitu CC BY 4.0 -lisenssillä, koodi MIT-lisenssillä.

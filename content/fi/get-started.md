---
title: Aloita tästä
lead: Uudesta radiosta ensimmäiseen viestiisi meshissä. Tarvitset pienen LoRa-radion, tietokoneen MeshCoren asentamiseen ja puhelimen tai kannettavan sovellusta varten.
description: Asenna MeshCore radioosi selaimesta, muodosta pariliitos sovellukseen, aseta seutusi käyttämä radioesiasetus ja alue ja lähetä ensimmäinen viestisi.
eyebrow: 6 vaihetta · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Nämä vaiheet noudattavat MeshCore-laiteohjelmistoa 1.19.0. Sovelluksen valikoiden nimet voivat vaihdella hieman versioiden välillä.

Nämä sanat toistuvat joka vaiheessa:

- **Levy** on pieni LoRa-radio, jonka ostat. LoRa kuljettaa lyhyitä viestejä pitkälle pienellä virralla.
- **Laiteohjelmisto** on levyllä oleva ohjelmisto. **Flashaaminen** tarkoittaa sen asentamista levylle.
- **Solmu** on levy, jossa on MeshCore. Omastasi tulee **companion**: solmu, josta viestit.
- **Toistin** on solmu, joka välittää muiden viestejä eteenpäin.

## 1. Valitse levy {#device}

Valitse [laitesivulta](/devices/) levy, jonka kohdalla lukee companion. Muodostat siitä pariliitoksen puhelimeen tai kannettavaan Bluetoothilla tai USB:llä. Joissakin levyissä on oma näyttö ja näppäimistö, ja ne toimivat ilman puhelinta.

Ota 868 MHz:n versio. Laatikossa tuleva antenni riittää.

Onko levylläsi nyt Meshtastic? MeshCore korvaa sen, eivätkä nämä 2 voi puhua keskenään.

{{< callout type="warning" >}}
Kiinnitä antenni ennen kuin kytket radion päälle. Jos LoRa-radio lähettää
ilman antennia, sen piiri voi vaurioitua.
{{< /callout >}}

## 2. Asenna siihen MeshCore {#flash}

1. Liitä levy tietokoneeseen USB-datakaapelilla. Jotkin kaapelit vain lataavat, eikä tietokone silloin näe levyä.
2. Avaa [flasher](/firmware/flasher/) selaimessa Chrome, Edge tai Opera.
3. Valitse levysi ja rooliksi **Companion, Bluetooth**. Valitse **Companion, USB**, jos käytät sitä vain kaapelilla.
4. Valitse uudelle levylle **Puhdas asennus** ja paina **Yhdistä ja asenna**. Joillekin levyille kopioit sen sijaan tiedoston levylle; flasher näyttää, miten.

Valitse **Päivitys**, kun asennat myöhemmin uudemman version. Se säilyttää yhteystietosi ja avaimesi, josta muut tunnistavat solmusi. Uusi asennus poistaa molemmat.

Pysähtyykö se kesken? Katso [verkkoflasher ei toimi](/support/flasher/).

## 3. Asenna sovellus {#app}

Virallinen MeshCore-sovellus toimii järjestelmissä Android, iOS, Windows, macOS ja Linux. [MeshCore-sovellukset](/apps/) linkittää jokaiseen versioon ja kertoo, mitä se maksaa. Tietokoneella voit käyttää myös osoitetta [app.meshcore.nz](https://app.meshcore.nz) Chromessa tai Edgessä, USB-kaapelilla.

Pidämme myös [KiekR](https://kiekr.app/)-sovelluksesta: se on puhelimen viestisovellus, joka kartoittaa myös kuuluvuutta. Se on beetavaiheessa. Seuraavat vaiheet noudattavat virallista sovellusta.

## 4. Muodosta pariliitos solmuun {#pair}

Kytke solmu päälle, avaa sovellus ja yhdistä solmuun Bluetoothilla. Kun
sovellus kysyy PIN-koodia:

- jos solmussa **on** näyttö, se näyttää PIN-koodin; kirjoita se;
- jos solmussa **ei ole** näyttöä, koodi on `123456`.

Anna sitten solmullesi nimi. Kaikki meshissä näkevät sen, joten jätä koko nimesi ja osoitteesi pois, ellet halua jakaa niitä.

## 5. Aseta seutusi esiasetus ja alue {#preset}

**Esiasetus on pakollinen.** Se asettaa taajuuden ja 3 muuta radioarvoa. Jos arvosi poikkeavat ympärilläsi olevien solmujen arvoista, et kuule mitään. Valitse sovelluksen radioasetuksista seutusi käyttämä esiasetus:

{{< presets >}}

Eikö maasi ole luettelossa? Käytä silloin esiasetusta **EU/UK (Narrow)**. Eikö esiasetustasi ole sovelluksessa? Kirjoita sen arvot käsin.

**Aseta alue, jos seudullasi käytetään sellaista.** Alue on lyhyt koodi seudulle, jolle viesti on tarkoitettu, kuten `nl` Alankomaille. Uudella companionilla ei ole aluetta, ja joillakin seuduilla toistimet hylkäävät viestin, jossa ei ole aluetta. Silloin luet muiden viestejä, mutta omasi eivät mene läpi.

1. Etsi seutusi [suositelluista asetuksista](/guides/settings/) tai kysy [paikalliselta ryhmältäsi](/community/), mitä koodia käyttää.
2. Syötä se oletusalueeksi sovelluksen kokeellisissa asetuksissa.

Eikö seudullasi käytetä alueita? Jätä kenttä tyhjäksi.

## 6. Tervehdi muita {#hello}

1. **Ilmoita itsestäsi.** Paina sovelluksen ilmoituspainiketta ja valitse *flood*. *Ilmoitus* (advert) on lyhyt viesti, jossa on solmusi nimi. Toistimet välittävät flood-ilmoituksen eteenpäin, jotta kauempana olevat ihmiset voivat lisätä sinut.
2. **Kirjoita Public-kanavalle.** Tämä kanava on jo sovelluksessa, etkä tarvitse yhteystietoja sen käyttöön. Jokainen, joka vastaanottaa viestisi, voi lukea sen.
3. **Anna yhteystietoluettelollesi aikaa.** Joku ilmestyy sinne, kun hänen ilmoituksensa tavoittaa sinut. Toistimet lähettävät oletuksena flood-ilmoituksen 47 tunnin välein, joten tyhjä luettelo ensimmäisenä päivänä on normaalia.
4. **Lisää joku käsin.** Sinun ei tarvitse odottaa ilmoitusta: skannaa hänen solmunsa QR-koodi sovelluksella. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) näyttää sellaisen jokaisen kuulemansa solmun sivulla.
5. **Lähetä yksityisviesti.** Avaa yhteystieto ja kirjoita. Toisellakin ihmisellä täytyy olla sinut yhteystietona.
6. **Lisää kanava.** Napauta sovelluksen oikean yläkulman 3 pistettä, valitse *Add Channel* ja sitten *Join a Hashtag Channel* ja kirjoita nimi. Käytä kokeiluun kanavaa `#test`. [Paikallinen ryhmäsi](/community/) tietää, mitkä kanavat ovat lähelläsi aktiivisia, kuten `#nl`.

Haluatko tavata muut kasvotusten? Katso lähelläsi olevat [tapaamiset](/meetings/).

## Kun jokin ei toimi {#troubleshooting}

- **Sovellus ei löydä solmuasi tai pariliitos epäonnistuu.** Levyllä voi olla USB-versio. Katso [Bluetooth ja pariliitos](/support/bluetooth/).
- **Yhteystietoluettelosi on tyhjä vielä 2 päivän jälkeen.** Katso [ei solmuja tai yhteystietoja](/support/no-nodes/).
- **Luet muiden viestejä, eikä kukaan vastaa.** Tarkista ensin alueesi. Katso [viestit eivät mene perille](/support/messages/#reach).
- **Jokin muu.** Sivulla [Ohjeet](/support/) on oma sivu jokaiselle ongelmalle, ja [paikallinen ryhmäsi](/community/) tuntee ympärilläsi olevan meshin.

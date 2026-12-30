---
title: Aloita tästä
lead: Uudesta radiosta ensimmäiseen viestiisi meshissä. Tarvitset pienen LoRa-radion, tietokoneen MeshCoren asentamiseen ja puhelimen tai kannettavan sovellusta varten.
description: Asenna MeshCore radioosi selaimesta, muodosta pariliitos sovellukseen, aseta seutusi käyttämä radioesiasetus ja alue ja lähetä ensimmäinen viestisi.
eyebrow: 6 vaihetta · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Nämä vaiheet on kirjoitettu MeshCore-laiteohjelmistolle 1.19.0. Omassa sovellusversiossasi valikoiden nimet voivat olla hieman erilaiset.

Nämä sanat toistuvat joka vaiheessa:

- **Levy** on pieni LoRa-laite, jonka ostat. LoRa on radiotekniikka, joka lähettää lyhyitä viestejä pitkälle ja kuluttaa vähän virtaa.
- **Laiteohjelmisto** on levyllä toimiva ohjelmisto. Sen asentamista levylle kutsutaan nimellä **flashaaminen**.
- **Solmu** on levy, jossa on MeshCore. Solmu, jolla lähetät omat viestisi, on nimeltään **companion**.
- **Toistin** on solmu, joka välittää muiden viestejä eteenpäin.

## 1. Valitse levy {#device}

[Laitesivulla](/devices/) kerrotaan, mihin kukin levy sopii. Valitse sellainen, jonka kohdalla lukee companion. Muodostat siitä pariliitoksen puhelimeen tai kannettavaan Bluetoothilla tai USB:llä. On myös levyjä, joissa on oma näyttö ja näppäimistö, ja niiden kanssa et tarvitse puhelinta.

Ota versio taajuudelle 868 MHz. Mukana tulevalla antennilla pääset hyvin alkuun.

Onko levylläsi nyt Meshtastic? Silloin vaihdat sen MeshCoreen. Sen jälkeen et voi enää viestiä Meshtastic-solmujen kanssa.

{{< callout type="warning" >}}
Kiinnitä aina ensin antenni ja kytke levy päälle vasta sitten. Kun LoRa-radio lähettää ilman antennia, sen piiri voi mennä rikki.
{{< /callout >}}

## 2. Asenna siihen MeshCore {#flash}

1. Liitä levy tietokoneeseen USB-kaapelilla. Jos tietokone ei näe levyä, kokeile toista kaapelia. Jotkin kaapelit voivat vain ladata.
2. Avaa [flasher](/firmware/flasher/) selaimessa Chrome, Edge tai Opera.
3. Valitse levysi ja sitten rooli **Companion, Bluetooth**. Jos aiot käyttää sitä vain kaapelilla, valitse **Companion, USB**.
4. Valitse uudelle levylle **Puhdas asennus** ja paina **Yhdistä ja asenna**. Joillekin levyille kopioit itse tiedoston. Silloin flasher näyttää, miten se tehdään.

Jos haluat myöhemmin uudemman version, valitse **Päivitys**. Silloin säilytät yhteystietosi ja myös avaimen, josta muut tunnistavat solmusi. Puhtaassa asennuksessa menetät molemmat.

Jos se ei onnistu, katso [verkkoflasher ei toimi](/support/flasher/).

## 3. Asenna sovellus {#app}

Virallinen MeshCore-sovellus on saatavilla järjestelmiin Android, iOS, Windows, macOS ja Linux. Sivulla [MeshCore-sovellukset](/apps/) ovat kaikki versiot ja niiden hinnat. Tietokoneelle sinun ei tarvitse asentaa mitään: avaa [app.meshcore.nz](https://app.meshcore.nz) Chromessa tai Edgessä ja liitä solmusi USB-kaapelilla.

Pidämme myös sovelluksesta [KiekR](https://kiekr.app/). Sillä lähetät viestejä ja näet kartalta, missä sinulla on kuuluvuutta. KiekR on vielä beetavaiheessa ja vain puhelimelle. Seuraavat vaiheet koskevat virallista sovellusta.

## 4. Muodosta pariliitos solmuun {#pair}

Kytke solmusi päälle, avaa sovellus ja yhdistä Bluetoothilla. Jos sovellus kysyy PIN-koodia, löydät sen solmusi näytöltä. Jos solmussasi ei ole näyttöä, koodi on `123456`.

Anna sitten solmullesi nimi. Kaikki meshissä näkevät sen, joten älä mieluiten käytä koko nimeäsi tai osoitettasi.

## 5. Aseta esiasetuksesi ja alueesi {#preset}

Radiossasi on oltava samat arvot kuin ympärilläsi olevissa solmuissa, muuten et kuule mitään. Sitä varten ovat **esiasetukset**: 1 valinta asettaa kaikki arvot oikein. Valitse sovelluksen radioasetuksista se esiasetus, jota lähelläsi käytetään.

{{< presets >}}

Jos maasi ei ole luettelossa, valitse **EU/UK (Narrow)**. Jos esiasetuksesi puuttuu sovelluksesta, voit myös kirjoittaa arvot itse.

Joillakin seuduilla tarvitset myös **alueen**. Se on lyhyt koodi seudulle, jolle viestisi on menossa, kuten `nl` Alankomaille. Uudella companionilla sitä ei vielä ole. Silloin voit lukea, mitä muut kirjoittavat, mutta aluetta tarkistavat toistimet eivät välitä viestejäsi eteenpäin.

1. Etsi seutusi [suositelluista asetuksista](/guides/settings/) tai kysy [paikalliselta ryhmältäsi](/community/), minkä koodin tarvitset.
2. Kirjoita koodi sovellukseen oletusalueeksi. Kenttä on kokeellisissa asetuksissa.

Jos lähelläsi ei käytetä alueita, jätä kenttä tyhjäksi.

## 6. Tervehdi muita {#hello}

1. **Kerro, että olet paikalla.** Paina sovelluksen ilmoituspainiketta ja valitse *flood*. *Ilmoitus* (advert) on lyhyt viesti, jossa on solmusi nimi. Toistimet välittävät sen eteenpäin, jotta myös kauempana olevat ihmiset voivat lisätä sinut.
2. **Kirjoita jotain Public-kanavalle.** Se kanava on jo sovelluksessasi. Et tarvitse siihen yhteystietoja, ja jokainen, joka vastaanottaa viestisi, voi lukea sen.
3. **Anna yhteystietoluettelollesi vähän aikaa.** Näet jonkun vasta, kun olet vastaanottanut ilmoituksen hänen solmultaan. Toistimet lähettävät sellaisen oletuksena 47 tunnin välein, joten ensimmäisenä päivänä luettelosi voi olla vielä tyhjä.
4. **Lisää joku itse.** Se onnistuu myös ilman ilmoitusta: skannaa solmun QR-koodi sovelluksella. Sivustolla [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) se on jokaisen siellä kuullun solmun sivulla.
5. **Lähetä yksityisviesti.** Avaa yhteystieto ja kirjoita viestisi. Toisellakin ihmisellä täytyy olla sinut yhteystietona.
6. **Lisää kanava.** Napauta oikean yläkulman 3 pistettä, valitse *Add Channel* ja sitten *Join a Hashtag Channel* ja kirjoita nimi. Käytä testiin kanavaa `#test`. [Paikallinen ryhmäsi](/community/) tietää, mitä kanavia lähelläsi on, kuten `#nl`.

Haluaisitko tavata muut myös kasvotusten? Katso, onko lähelläsi [tapaaminen](/meetings/).

## Kun jokin ei toimi {#troubleshooting}

- **Sovellus ei löydä solmuasi tai pariliitos epäonnistuu.** Ehkä asensit levyllesi USB-version. Lue lisää sivulta [Bluetooth ja pariliitos](/support/bluetooth/).
- **Yhteystietoluettelosi on vielä 2 päivän jälkeen tyhjä.** Lue lisää sivulta [ei solmuja tai yhteystietoja](/support/no-nodes/).
- **Luet muiden viestejä, mutta kukaan ei vastaa.** Tarkista ensin, että alueesi on oikea. Lue lisää sivulta [viestit eivät mene perille](/support/messages/#reach).
- **Jokin muu.** Sivulla [Ohjeet](/support/) on oma sivu jokaiselle ongelmalle, ja [paikallinen ryhmäsi](/community/) tuntee ympärilläsi olevan meshin.

---
title: Ota room server käyttöön
lead: Room server on alueesi ilmoitustaulu. Kun joku on ollut kantaman ulkopuolella, hän kirjautuu myöhemmin ja saa viestit, jotka häneltä jäivät näkemättä.
description: 'Ota MeshCore room server käyttöön: asenna laiteohjelmisto, aseta esiasetus, nimi ja salasanat, sijoita laite meshin kantamalle ja kirjaudu sovelluksesta. Tarkistettu laiteohjelmiston versiota 1.19.0 vasten.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-13'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Tämä sivu perustuu MeshCore-laiteohjelmiston versioon 1.19.0.

Kanavalla lähetetty viesti tavoittaa vain ne, jotka ovat sillä hetkellä kantaman sisällä. Room
server säilyttää viestit. Kun kirjaudut sisään, se lähettää sinulle viestit, jotka
menivät sinulta ohi, enintään 32 viimeisintä. Paikallinen ryhmä käyttää sitä
tiedotteisiin ja tapaamisten muistiinpanoihin.

## Mitä kannattaa tietää ensin {#limits}

- **Se säilyttää viestit vain muistissa.** Uudelleenkäynnistys tai sähkökatko
  tyhjentää ne. Kytke se vakaaseen virtalähteeseen.
- **Se ei toista viestejä.** Asenna sitä varten [toistin](/repeater-guide/)
  erilliselle kortille.
- **Yhteen viestiin mahtuu enintään 151 tavua**, hieman vähemmän kuin tekstiviestiin.

## 1. Asenna laiteohjelmisto {#flash}

Kaikki [laitesivun](/devices/) kortit, joiden kohdalla mainitaan room server, käyvät.
Avaa [asennustyökalu](/firmware/flasher/), valitse korttisi ja sitten
**Room server**.

MeshCore-laiteohjelmisto toimii LoRa-korteilla eikä Raspberry Pi -tietokoneella.
Sen lähdekoodissa on room server -versio Raspberry Pi Pico W:lle, joka on pieni
mikrokontrollerikortti.

## 2. Määritä asetukset USB:n kautta {#setup}

Pidä kortti kytkettynä USB-kaapeliin. Avaa [sarjakonsoli](/firmware/console/)
Chromessa tai Edgessä ja kirjoita nämä komennot:

| Mitä | Komento |
| --- | --- |
| Alueesi esiasetus | `set radio <freq>,<bw>,<sf>,<cr>` |
| Laitteen nimi | `set name <name>` |
| Ylläpitäjän salasana | `password <new password>` |
| Liittymissalasana | `set guest.password <password>` |
| Sijainti (valinnainen) | `set lat <lat>` ja `set lon <lon>` |
| Uudelleenkäynnistys | `reboot` |

Sivulla [Suositellut asetukset](/guides/settings/) on esiasetusten arvot alueittain.
Ilman oikeaa esiasetusta room server ei kuule meshiä.

**Vaihda ylläpitäjän salasana.** Aluksi se on `password`, ja kuka tahansa sillä
kirjautuva saa ylläpitäjän oikeudet. Versiosta 1.19 alkaen sen täytyy erota
liittymissalasanasta.

**Valitse liittymissalasana.** Useimmissa versioissa se on aluksi `hello`, ja `get
guest.password` näyttää omasi. Jokainen, joka tietää sen, voi lukea ja kirjoittaa viestejä.
Kerro se niille, jotka haluat mukaan huoneeseen.

**Anna muiden lukea ilman salasanaa**, jos haluat: `set allow.read.only on`
päästää kenet tahansa lukemaan mutta ei kirjoittamaan. Oletuksena asetus on pois päältä,
joten väärä salasana ei saa vastausta.

## 3. Sijoita laite {#place}

Sijoita se paikkaan, jossa jokin meshin toistin kuulee sen. Se lähettää
flood-ilmoituksen 47 tunnin välein, jotta muut voivat lisätä sen. Kun olet sijoittanut
sen, kirjoita kerran `advert`, niin kenenkään ei tarvitse odottaa niin kauan.

## 4. Kirjaudu sovelluksesta {#login}

1. Etsi room server yhteystiedoistasi. Se näkyy siellä, kun sen ilmoitus on
   tavoittanut sinut.
2. Avaa se ja kirjaudu liittymissalasanalla.
3. Viestit, jotka menivät sinulta ohi, saapuvat yksi kerrallaan. Kirjoita
   viesti samaan tapaan kuin chatissa.

Ylläpitäjän salasanalla pääset myös sen asetuksiin. Silloin hallitset sitä
radion kautta samoilla komennoilla kuin USB:n kautta. Osa komennoista toimii
vain USB:n kautta, esimerkiksi `set freq` ja `erase`.

Komennolla `room.post <text>` lähetät viestin room serverin omissa nimissä,
esimerkiksi tiedotteen.

Kaikki komennot, niiden tehtävät ja oletusarvot löytyvät sivulta
[CLI-komennot](/guides/cli/).

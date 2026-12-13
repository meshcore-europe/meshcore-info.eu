---
title: Ryhmäviestit ilman toistinta
lead: Vaelluksella, veneessä tai festarialueella mikään toistin ei ehkä yllä luoksesi. Solmusi kuulevat silti toisensa suoralla kantamalla, ja oma toistin vie viestit pidemmälle.
description: 'Käytä MeshCorea ryhmänä siellä, minne mikään toistin ei yllä: viesti suoralla kantamalla, tuo oma toistin tai käytä Repeat Modea taajuudella 869.495 MHz. Tarkistettu laiteohjelmistoversiota 1.19.0 vasten.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Tämä sivu perustuu MeshCoren laiteohjelmistoon 1.19.0.

## Suoralla kantamalla {#direct}

Companion-laitteet ovat solmuja, joilla lähetät viestejä. Ne kuulevat toisensa ilman toistinta,
kun ne ovat suoralla kantamalla. Et tarvitse mitään muuta.

- Valitse kaikille sama esiasetus.
- Yksityisviestejä varten kummankin pitää lisätä toinen yhteystiedoksi. Lähetä
  ilmoitus. Kantaman sisällä riittää ilmoitus ilman hyppyjä.
- Koko ryhmän kesken käytä yksityistä kanavaa, jolla on yhteinen avain, tai hashtag-kanavaa.

Seinät, mäet ja ihmisten kehot lyhentävät kantamaa.

## Ota toistin mukaan {#repeater}

Toistin on solmu, joka välittää viestejä eteenpäin. Oma mukana tuomasi toistin on paras keino
päästä kauemmas. Asenna laitteelle toistimen laiteohjelmisto
[flasherilla](/firmware/flasher/). Anna sille sitten esiasetuksesi, nimi ja uusi
ylläpitäjän salasana. Vaiheet löydät [toistinoppaasta](/repeater-guide/#config).

Sijoita se niin korkealle kuin pystyt: telttakeppiin, mastoon tai mäelle. Virran
saat varavirtalähteestä tai akusta.

Omat solmusi pitävät tavalliset asetuksensa. Olet taas meshissä heti, kun
jokin sen toistimista on lähellä.

- **Alue.** Uusi toistin välittää viestit, joilla ei ole aluetta. Lähettääkö
  jonkun sovellus viestit jollakin alueella, oletusalueena tai kanavan kautta? Lisää
  se alue toistimelle tai poista se sovelluksesta.
- **Lähetysaika.** Kirjoita `set dutycycle 10`. Toistimen oletus on 50%, ja
  Euroopan raja tällä kaistalla on 10%.

Liikkuva toistin rikkoo reitit, jotka solmusi ovat oppineet. Nollaa
yhteystiedon reitti sovelluksessa tai käytä kanavaa.

[Room server](/guides/room-server/) säilyttää 32 viimeisintä viestiä niille,
jotka olivat kantaman ulkopuolella. Oletuksena se ei toista viestejä.

## Repeat Mode {#repeat-mode}

Kun Repeat Mode on päällä, myös companion välittää viestejä eteenpäin. Tila on ollut
mukana laiteohjelmistosta 1.13 lähtien. Se toimii vain 3 taajuudella: 433.000, 869.495 ja
918.000 MHz. Euroopassa sopii vain 869.495 MHz. 433.000 on hieman lupavapaan kaistan
alapuolella, ja taajuudella 918 on suuressa osassa Eurooppaa hyvin tiukka raja.

Käytä sitä vain viimeisenä keinona sen rajoitusten vuoksi:

- **Poistut meshistä.** Mikään eurooppalainen esiasetus ei käytä taajuutta 869.495 MHz.
  Koko ryhmä vaihtaa samoihin 4 radioarvoon ja jälkeenpäin takaisin.
- **Käytä 62.5 tai 125 kHz:n kaistanleveyttä.** 250 kHz menee kaistan reunan yli.
  Kaista ulottuu 869.4:stä 869.65 MHz:iin.
- **Vähintään yhdellä solmulla on Repeat Mode päällä.**
- **Pidä ryhmä pienenä.** Laiteohjelmisto ei rajoita, kuinka kauas viesti
  välitetään.
- **Lähetä vähän.** Laillinen raja on 10% ajasta, eikä companion pysäytä sinua
  ennen 50%:a.

## Testaa kotona {#test}

Tee kaikki asetukset ennen lähtöä. Kävele kauemmas muista ja katso, missä viestit
lakkaavat kulkemasta. Lataa jokainen solmu ja pakkaa mukaan vara-akku.

## Hätätilanteet {#emergencies}

Älä luota siihen, että voit kutsua MeshCorella apua: kukaan ei ehkä ole kantaman sisällä,
eikä kenenkään tarvitse kuunnella. Vuorilla pidä mukanasi henkilökohtainen hätälähetin (PLB).
Merellä pidä mukanasi PLB ja VHF-radio.

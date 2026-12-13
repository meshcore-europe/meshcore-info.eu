---
title: Toistimesi ei kuule mitään
lead: Toistimesi on käynnissä, mutta sen listassa ei näy yhtään lähellä olevaa solmua. Tarkista esiasetus, vastaanoton vahvistus, antenni, kohinataso ja häiriöt tässä järjestyksessä.
description: Eikö MeshCore-toistimesi kuule mitään? Tarkista sen radion esiasetus, vastaanoton lisävahvistus, antenni, kohinataso ja häiriöt sen taajuuden lähellä. Jokaiseen kohtaan on omat komentonsa. Tarkistettu laiteohjelmistoversiota 1.19.0 vasten.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Tämä sivu perustuu MeshCore-laiteohjelmiston versioon 1.19.0. Kirjoita komennot
[sarjakonsoliin](/firmware/console/) USB:n kautta tai etäkirjautumalla
companionistasi. [CLI-komennot](/guides/cli/)-sivu selittää jokaisen komennon.

## 1. Tarkista, mitä toistin kuulee {#check}

`neighbors` listaa toistimet, jotka se on kuullut suoraan, niiden 8 viimeisen
ilmoituksen perusteella. `stats-radio` toimii vain USB:n kautta. Se näyttää
kohinatason, viimeisimmän signaalin voimakkuuden ja vastaanottovirheet.

## 2. Esiasetus vastaa aluettasi {#preset}

```
get radio
```

Näiden 4 arvon (taajuus, kaistanleveys, levityskerroin ja koodaussuhde) on
vastattava [alueesi asetusten](/guides/settings/) esiasetusta. Jos yksikin
arvo poikkeaa, toistin ei kuule mitään.

## 3. Vastaanoton lisävahvistus on päällä {#rxgain}

```
get radio.rxgain
```

Vastauksen pitäisi olla `on`. Jos päivitit toistimen versioon 1.14.1 tai
uudempaan tyhjentämättä flash-muistia, asetus voi olla `off`. Kytke se päälle
komennolla `set radio.rxgain on`.

## 4. Antenni {#antenna}

Tarkista, että antenni on kierretty tiukasti kiinni ja sopii 868 MHz:lle.
Varmista myös, ettei sen kaapeli ole litistynyt tai märkä.
[Antenniopas](/guides/antenna/) käsittelee liittimiä ja kaapelihäviötä.

## 5. Lue kohinataso {#noise}

`stats-radio` näyttää kohinatason dBm-yksikköinä. Se on radiokohina, jonka
toistimesi kuulee, kun kukaan ei lähetä. Mitä pienempi arvo, sitä hiljaisempi
ympäristö. 2. joulukuuta 2026 puolet
[MeshCore Analyzerin](https://meshcore-analyzer.eu/#observers) 1 543
tarkkailijasta mittasi -109 dBm tai vähemmän. Hiljaisin neljännes mittasi -115
tai vähemmän, äänekkäin kymmenesosa -91 tai enemmän.

- **-110 tai vähemmän:** hiljainen paikka. Jos toistin ei silti kuule mitään,
  syy löytyy kohdista 2–4.
- **Yli -100:** toistimesi on puolikuuro. Jokainen dB yli -110:n tarkoittaa,
  että solmu tarvitsee yhden dB:n enemmän signaalia tavoittaakseen sen. Siksi
  se ei kuule heikkoja solmuja, jotka hiljainen toistin kuulee. Etsi
  voimakasta lähetintä antennin läheltä, esimerkiksi matkapuhelinmastoa
  samalla katolla. Kokeile sitten kohtaa 6 ja sen jälkeen suodatinta, jos se
  ei auta.

**Valitse suodatin.** Radion ja antennin väliin asennettu suodatin päästää
oman taajuusalueesi läpi ja estää muut. Pienitehoiselle solmulle riittää
pieni SAW-suodatin. Käytä kaviteettisuodatinta mastossa, jossa on
matkapuhelinantenneja, tai jos teho ylittää SAW-suodattimen nimellistehon.
Sen häviöt ovat pienemmät, ja se kestää useita watteja.
[Antenniopas](/guides/antenna/#filters) vertailee näitä kahta ja kertoo, mitä
datalehdestä kannattaa tarkistaa.

Jos toistimesi on myös tarkkailija, MeshCore Analyzerin sivu näyttää sen
kohinatason tunneittain kaaviona. Jos kohinataso hyppää tiettyinä kellonaikoina,
syynä on todennäköisesti lähetin, joka on päällä juuri silloin.

## 6. Häiriö kuurouttaa radion {#agc}

Voimakas lähetin toistimesi taajuuden lähellä voi tehdä sen radiosta kuuron
heikoille signaaleille. Apua on siitä, että nollaat radion vahvistuksen säädön
muutaman sekunnin välein:

```
set agc.reset.interval 4
```

Arvo on sekunteina, ja se pyöristetään alaspäin 4:n monikertaan. `0` kytkee
toiminnon pois päältä, ja se on oletusarvo.

**Etkö vieläkään pääse eteenpäin?** Kysy [paikalliselta ryhmältäsi](/community/)
tai katso muut [ongelmat](/support/).

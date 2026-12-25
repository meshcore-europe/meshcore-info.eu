---
title: Sovellus ei löydä solmuasi tai yhteys katkeaa
lead: 'MeshCore-sovellus ei näe solmuasi Bluetoothin kautta, pariliitos epäonnistuu tai yhteys katkeilee. Tarkista ensin laiteohjelmisto: se on yleisin syy.'
description: Eikö MeshCore-sovellus löydä solmuasi Bluetoothin kautta? Tarkista asentamasi laiteohjelmisto, pariliitoskoodi, puhelimen vanha pariliitos ja pelastustila. Tarkistettu laiteohjelmistoversiota 1.19.0 vasten.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Tämä sivu vastaa MeshCore-laiteohjelmiston versiota 1.19.0.

## 1. Tarkista, että flashasit Bluetooth-companionin {#firmware}

Vain Bluetooth-companionin laiteohjelmisto saa yhteyden sovellukseen Bluetoothin kautta.

- **Companion USB** toimii vain kaapelin kautta.
- **Toistimessa ja room serverissä** ei ole Bluetoothia lainkaan. Tavoitat ne
  companionistasi meshin kautta tai USB:n kautta
  [sarjakonsolissa](/firmware/console/).

Asenna laiteohjelmisto uudelleen [flasherilla](/firmware/flasher/) ja valitse
Bluetoothin companion.

## 2. Pariliitoskoodi {#pin}

Sovellus kysyy PIN-koodia. Näytöllinen kortti näyttää sen. Ilman näyttöä
oletuskoodi on `123456`.

## 3. Pariliitos epäonnistuu toistuvasti {#pairing}

Puhelimessasi voi olla yhä vanha pariliitos, esimerkiksi jos asensit kortille
laiteohjelmiston uudelleen. Poista solmu puhelimen Bluetooth-asetuksista, sammuta
Bluetooth ja kytke se taas päälle. Muodosta sitten pariliitos uudelleen.

## 4. Yhteys katkeilee {#drops}

Pidä puhelin lähellä solmua. Heltec V3:n sisäänrakennettu Bluetooth-antenni on
pieni, ja sen kantama on vain muutama metri.

## 5. Mikään ei auta {#rescue}

**Joissakin korteissa on käyttäjäpainike**, esimerkiksi joissakin RAK-korteissa
ja Heltec T114:ssä. Pidä sitä painettuna 8 ensimmäisen sekunnin aikana kortin
käynnistyttyä. Silloin companion avaa pelastuskonsolin USB:n kautta.
Osoitteessa [flasher.meshcore.io](https://flasher.meshcore.io) olevassa
konsolissa komento `set pin <pin>` asettaa uuden Bluetooth-PIN-koodin. Komento
`erase` tyhjentää laitteen.

**Aloita alusta.** Tyhjennä flash-muisti flasherissa ja asenna Bluetoothin
companion uudelleen. Samalla häviävät myös avaimesi ja yhteystietosi. Jos
sovellus vielä saa yhteyden, vie asetuksesi ensin talteen ja tuo ne
lopuksi takaisin.

**Etkö pääse eteenpäin?** Kysy [paikalliselta ryhmältäsi](/community/) tai katso
muita [ongelmia](/support/).

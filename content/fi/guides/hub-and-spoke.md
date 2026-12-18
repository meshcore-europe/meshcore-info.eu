---
title: 'Hub and spoke: runkoverkko meshille?'
lead: Muutama korkealla sijaitseva toistin muodostaa runkoverkon, ja niiden ympärillä on pieniä companion-solujen ryhmiä. Tässä kerrotaan, mitä se ratkaisisi, miksi MeshCore ei siihen nyt pysty ja millä pääset tänään lähes samaan.
description: 'Hub and spoke MeshCorelle: runkoverkko omalla taajuudellaan tai 2.4 GHz:llä ja paikalliset solut. Mitä se ratkaisisi, mikä sen estää laiteohjelmistossa 1.19.0 ja mikä toimii jo nyt.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Ajatus nousee esiin aina, kun paikallinen mesh täyttyy. Nykyinen MeshCore ei siihen pysty.
Alueilla, harvemmilla toistimilla ja useammilla companioneilla saat suurimman osan
siitä, mitä malli lupaa, nykyisellä laiteohjelmistollasi. Tämä sivu
perustuu MeshCoren laiteohjelmistoon 1.19.0.

## Ajatus {#idea}

Hub and spoke jakaa meshin kahteen kerrokseen, kuten toimiston Wi-Fi-tukiasemat:

- **Runkoverkko.** Muutama toistin korkeilla paikoilla välittää liikennettä
  alueiden välillä, omalla taajuudellaan tai 2.4 GHz:llä.
- **Solut.** Jokaisen runkoverkkopaikan ympärillä on noin 10 km:n solu, jossa
  on 1–3 toistinta. Vierekkäiset solut käyttävät eri taajuuksia. Silloin ne
  eivät vie toistensa lähetysaikaa.

Toistin välittää viestejä kaikille. Companion on solmu, josta lähetät viestejä.
Se on pariliitetty puhelimeesi. Solun sisällä companionit viestivät omien
toistintensa kautta. Vain kauemmas menevä liikenne kulkee runkoverkon kautta.

## Miksi ajatus houkuttaa {#why}

Kaikki toisensa kuulevat solmut jakavat yhden kanavan. Vain yksi niistä voi
lähettää kerrallaan. Kukin toistin lähettää enintään 360 sekuntia tunnissa:
tämä on 10 %:n [käyttösuhde](/repeater-guide/#duty-cycle). SF7-esiasetuksella,
kuten Netherlands, lyhyen kanavaviestin lähetys kestää noin 0,23 sekuntia.
Yksi toistin välittää siis noin 1 500 tällaista viestiä tunnissa.

Jokainen flood aiheuttaa yhden lähetyksen kultakin toistimelta, joka sen kuulee.
Kun 5 toistinta on toistensa kantamalla, yksi viesti lähetetään 6 kertaa.
Kuvittele kaupunki, jossa 10 000 ihmistä lähettää kukin yhden viestin. Kun
toistin välittää 1 500 viestiä tunnissa, sille kertyy yli 6 tuntia lähettämistä.

Hub and spoke pienentää kumpaakin lukua. Jokainen solu saa oman kanavansa. Viesti
pysyy solussaan, ellei sitä ole tarkoitettu kauemmas.

## Miksi MeshCore ei pysty siihen nyt {#why-not}

**Solmussa on yksi radio yhdellä taajuudella.** Toistin kuuntelee ja lähettää
asettamallasi taajuudella. Jos haluat välittää liikennettä solun ja toisella
taajuudella toimivan runkoverkon välillä, tarvitset 2 korttia ja niiden välille
sillan. MeshCoressa silta on olemassa: se toimii sarjakaapelin tai ESP-NOW:n kautta.
ESP-NOW on Espressifin Wi-Fi-yhteys ESP32-korttien välillä (`get bridge.type`).

**Silta välittää kaiken.** Silta vie toiselle puolelle kaiken, minkä sen toistin
lähettää. Toisella puolella viesti lähtee uudelleen floodina. Ilman
[alueita](/guides/settings/#traffic) jokainen flood jokaisesta solusta päätyy
kaikkiin muihin soluihin, eikä runkoverkko säästä mitään. Tässä työn tekevät
alueet eikä erillinen taajuus.

**Companionit eivät vaihda solua.** Companion käyttää yhtä taajuutta, jonka
asetat sovelluksessa. MeshCoressa ei ole keinoa liittää companionia soluun tai
siirtää sitä seuraavaan soluun, kun liikut. Kumpikin vaatisi uuden
laiteohjelmiston jokaiseen companioniin sekä sovelluksen, joka on mukana
toiminnassa.

**Kaistalle mahtuu 4 kanavaa.** MeshCoren eurooppalaiset esiasetukset ovat
välillä 869.40–869.65 MHz, ja kaista on 250 kHz leveä. Siihen mahtuu 4 kanavaa,
kukin 62.5 kHz. Jokainen solmu jokaisella kanavalla noudattaa 10 %:n
käyttösuhdetta. Lisäksi kaksi radiota samassa kotelossa vierekkäisillä
kanavilla kuurouttaa toisensa: kun toinen lähettää, toinen kuulee huonosti.

**2.4 GHz kantaa lyhyemmälle.** 2.4 GHz:n kaistalla solmu saa säteillä enintään
100 mW e.i.r.p., antennin vahvistus mukaan lukien. 869 MHz:llä toistin saa
säteillä 500 mW e.r.p., ja taajuus kantaa pidemmälle. 10 km:n matkalla 2.4 GHz
-yhteys vaatii esteettömän näköyhteyden ja lautasantennin kumpaankin päähän.
Silloin kyse on kiinteästä linkistä 2 maston välillä eikä itsestään muuttuvasta
verkosta.

**Kukaan ei hallinnoi meshiä.** Kuka tahansa voi pystyttää toistimen mille
katolle tahansa ja millä asetuksilla tahansa. Runkoverkko toimii vain, jos
korkeiden paikkojen omistajat sopivat taajuuksista, alueista ja siitä, kuka
muodostaa yhteyden kehenkin. Siihen tarvitaan paikallinen ryhmä, ei laiteohjelmiston
ominaisuutta.

## Mikä toimii jo nyt {#today}

Näillä keinoilla saat suurimman osan siitä, mitä hub and spoke lupaa,
laiteohjelmistolla 1.19.0:

- **Vähemmän toistimia, enemmän companioneja.** Jos mesh jo kuuluu luoksesi,
  ullakon ikkunalla oleva companion ei lisää liikennettä. Samaan paikkaan sijoitettu
  toistin lisää lähetyksen jokaiseen floodiin. Katso
  [tarvitsetko toistimen?](/repeater-guide/#need)
- **Alueet soluina.** Liitä kukin toistin vain niihin alueisiin, joita se
  palvelee. Silloin `nl-ov-zwo`-alueen viesti pysyy tuon ryhmän toistimilla.
  Tämä on solu ilman omaa taajuutta.
- **Hyppyrajat.** Komennoilla `set flood.max.unscoped 1` ja
  `set flood.max.advert 3` pidät alueettoman liikenteen lähiseudulla. Löydät ne
  alueittain [suositelluista asetuksista](/guides/settings/#traffic).
- **Sovitut korkeat paikat.** Suunnittele alueita yhdistävät harvat toistimet
  yhdessä [paikallisen ryhmäsi](/community/) kanssa: mihin ne sijoitetaan,
  mitä alueita ne palvelevat ja millä teholla ne lähettävät.
- **Pidä floodit loitolla.** Sivulla [Tee meshistä kestävä](/guides/resilient/)
  näet, miten tunnistat floodin ja mikä asetus pysäyttää sen.

## Lähteet {#sources}

- MeshCore 1.19.0:n komentoviite:
  [silta, alueet ja hyppyrajat](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40–869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  liite 1, kaista h1.7. Katso [lakisääteiset rajat](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  kohta 4.3.2.2: enintään 20 dBm (100 mW) e.i.r.p. Tarkistettu 15. joulukuuta 2026.

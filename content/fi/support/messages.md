---
title: Viestit eivät mene perille
lead: Lähetät viestin, mutta vastaanottaja ei koskaan saa sitä. Selvitä ensin, onko kyse yksityisviestistä vai kanavasta. Tarkista sitten sen tyypin syyt.
description: Eivätkö MeshCore-viestit mene perille? Tarkista yhteystiedot molemmissa päissä, toistimien alueet, kanavan nimi ja avain sekä solmusi kantama. Tarkistettu laiteohjelmistoa 1.19.0 vasten.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-13'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Tämä sivu perustuu MeshCore-laiteohjelmistoon 1.19.0. Tarkista ensin, näkeekö
solmusi muita solmuja lainkaan. Jos ei näe, aloita sivulta
[ei solmuja tai yhteystietoja](/support/no-nodes/).

## Yksityisviesti ei mene perille {#direct}

**Sinun ja toisen osapuolen täytyy olla toistensa yhteystiedoissa.** Solmu hylkää viestin
tuntemattomalta lähettäjältä eikä kerro siitä lähettäjälle. Lähetä
flood-ilmoitus ja pyydä toista lähettämään samanlainen. Sen jälkeen kumpikin
näkyy toisen listassa.

**Vanhat yhteystiedot toimivat, uudet eivät koskaan.** Ensimmäinen viesti
leviää floodina. Jos viestissä on alue, toistin välittää sen eteenpäin vain,
kun toistimella on sama alue. Viesti ilman aluetta menee läpi, ellei toistin
estä sellaisia. Myöhemmät viestit kulkevat opittua reittiä, eikä aluetarkistus
pysäytä niitä. Kysy [paikalliselta ryhmältäsi](/community/), mitkä alueet
lähistön toistimilla on. Tarkista myös
[oman alueesi asetukset](/guides/settings/#traffic).

**Viesti menee perille, mutta kuittaus ei.** Vastaanottaja luki viestisi, mutta
sovelluksesi odottaa yhä. Paluureitti voi olla heikompi kuin menoreitti.
Ensimmäisen viestin kohdalla vastaanottajan sovellus lähettää kuittauksen
floodina omalla alueellaan. Jos alueesi eroaa vastaanottajan alueesta eikä
millään toistimella ole kumpaakin, kuittaus ei koskaan tavoita sinua. Sovi
yhteystietosi kanssa yhteisestä alueesta tai kysy
[paikalliselta ryhmältäsi](/community/), mitä aluetta kannattaa käyttää.

**Ennen toimi, nyt ei enää.** Viesti tunnetulle yhteystiedolle kulkee sen
oppimaa reittiä. Jos jokin reitin toistin katoaa, viesti häviää matkalla.
Nollaa sovelluksessa tämän yhteystiedon reitti. Silloin seuraava viesti leviää
floodina ja löytää uuden reitin.

## Kanavaviesti ei mene perille {#channel}

**Käytät samaa kanavaa kuin toinen osapuoli.** Kanava on nimi ja avain. Hashtag-kanavalla, kuten
`#nl`, avain määräytyy nimestä, joten sama nimi tarkoittaa samaa kanavaa.
Tarkista kirjoitusasu `#`-merkin kanssa. Yksityisellä kanavalla sinulla ja
toisella osapuolella täytyy olla sama avain. Sivulla [Löydä kanavia](/guides/channels/)
näet maassasi kuullut kanavat avaimineen.

**Lähistön toistimilla on kanavan alue.** Kanavaviesti leviää aina floodina.
Jos viestissä on alue, toistin ilman tätä aluetta ei välitä sitä eteenpäin,
kuten ylempänä ensimmäisen yksityisviestin kohdalla. Ilman aluetta viesti menee
läpi, ellei toistin estä sellaisia.

## Viestisi ei lähde liikkeelle {#reach}

Luet muiden viestejä, mutta kukaan ei vastaa sinulle. Esiasetuksesi on siis
oikea: väärällä esiasetuksella et kuulisi mitään.

**Katso, kuuliko toistin sinua.** Sovellus voi laskea, kuinka monta kertaa
solmusi kuuli toistimen välittävän viestisi eteenpäin. Jos näin kävi, lähellä
olevalla toistimella on viestisi. Vastaanottajasta se ei kerro mitään.
Yksityisviestistä saat kuittauksen vastaanottajalta, kanavaviestistä et koskaan.

**Toistin tavoittaa sinut, mutta sinä et tavoita sitä.** Korkealla oleva
toistin hyvällä antennilla tavoittaa pienen solmun. Solmun signaali on silti
liian heikko erottuakseen kohinasta toistimen luona.
Vaikka toistin on yhteystietolistassasi, se ei aina ole kantaman sisällä:
toistimet välittävät ilmoituksia eteenpäin, oletuksena enintään 8 hyppyä.
[Kartoista](/map/) näet, missä toistimia on. Vie solmu ulos tai korkean
ikkunan ääreen ja tarkista, että antenni on kierretty kiinni. Rakentajat
kertovat 868 MHz:lle myydyistä antenneista, jotka on tehty 915 MHz:lle. Katso
[antenniopas](/guides/antenna/).
[Jäljitä reitti](/support/reach-repeater/#ping) nähdäksesi, mikä hyppy on heikko.

**Viesteissäsi ei ole aluetta.** Uuteen companioniin ei ole asetettu aluetta.
Monella seudulla toistimet on asetettu hylkäämään alueettoman viestin, heti tai
tietyn hyppymäärän jälkeen. Solmusi ei suodata vastaanottamiaan viestejä alueen
mukaan, joten luet edelleen muiden viestejä. Kysy
[paikalliselta ryhmältäsi](/community/), mikä alue kannattaa asettaa.

**Olet asettanut pidemmät reittitiivisteet.** Toistimet, joissa on
laiteohjelmisto 1.13 tai vanhempi, hylkäävät viestit, joiden reittitiiviste on
2 tai 3 tavua. Palauta arvoksi 1 tavu sovelluksen kokeellisista asetuksista ja
lähetä uudelleen.

**Sovellus näyttää Heltec V4:ssä 10 dBm.** Arvo on oikea, joten älä nosta sitä.
Piirilevyn vahvistin nostaa sen noin 22 dBm:iin.

**Vieläkö jumissa?** Kysy [paikalliselta ryhmältäsi](/community/) tai katso
muut [ongelmat](/support/).

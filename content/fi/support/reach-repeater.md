---
title: Yhteys toistimeen
lead: 'Toistimeen saat yhteyden meshin kautta companionista: kirjaudu sisään sen salasanalla ja lue sen tila. Bluetooth ei yhdisty toistimeen.'
description: 'Näin saat yhteyden MeshCore-toistimeen: kirjaudu sovelluksesta meshin kautta vieraana tai ylläpitäjänä, tarkista, että se vastaa, ja jäljitä reitti siihen. Tarkistettu laiteohjelmistoversiota 1.19.0 vasten.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Tämä sivu perustuu MeshCore-laiteohjelmiston versioon 1.19.0. Valikoiden nimet voivat
vaihdella hieman sovelluksen versioiden välillä.

Toistimessa ei ole Bluetoothia. Saat siihen yhteyden meshin tai kaapelin kautta:

- **Meshin kautta** companionisi sovelluksesta. Tämä toimii kaikkialla,
  minne mesh ulottuu.
- **USB:n kautta** kaapelilla, [sarjakonsolissa](/firmware/console/).

## Kirjaudu sisään meshin kautta {#login}

1. Etsi toistin yhteystiedoistasi. Se näkyy siellä, kun sen ilmoitus on
   tavoittanut sinut. Toistimet lähettävät ilmoituksen 47 tunnin välein.
2. Avaa toistin ja kirjaudu sisään.
   - **Vieraana** vierassalasanalla, tai ilman salasanaa, jos toistimella ei ole sellaista.
     Näet toistimen tilan ja sen naapurit.
   - **Vain luku -salasanalla**, jos omistaja on asettanut sellaisen. Näet myös
     toistimen anturit. Toistimissa tämä salasana on ollut versiosta 1.19 lähtien.
   - **Ylläpitäjänä** ylläpitäjän salasanalla. Voit myös muuttaa toistimen asetuksia.
     Katso [toistimen hallinta](/support/manage-repeater/).
3. Kun olet kirjautunut, pyydä toistimelta sen tila: akun varaus, käyntiaika
   sekä lähetettyjen ja kuultujen pakettien määrä.

Jokainen pyyntö on liikennettä meshissä. Kirjaudu sisään tarpeen mukaan, älä ajastetusti.

## Tarkista, että toistin vastaa {#ping}

Vastaus kirjautumiseesi on jo tarkistus: toistin kuuli sinut, ja sinä kuulit sen.
Jos vastausta ei tule, jompikumpi viesti ei mennyt perille. Yritä uudelleen
korkeammalta paikalta tai tarkista reitti alla kuvatulla tavalla.

**Jäljitä reitti.** Voit lähettää sovelluksesta jäljityksen reittiä pitkin yhteystietoon.
Jokainen matkan varrella oleva toistin lisää tiedon siitä, miten hyvin se kuuli
edellisen. Näin näet, mikä hyppy on heikko.

## Toistin ei vastaa {#fails}

- **Salasana on väärä.** Toistin ei vastaa väärään salasanaan lainkaan,
  joten näyttää siltä, että se on kantaman ulkopuolella.
- **Toistin on kantaman ulkopuolella.** Katso sivulta
  [ei solmuja tai yhteystietoja](/support/no-nodes/#reach), miten löydät
  toistimen kantaman sisältä.
- **Reitti toistimeen on katkennut.** Nollaa toistimen reitti sovelluksessa,
  niin seuraava kirjautuminen lähetetään floodina.

Seuraavaksi: [toistimen hallinta](/support/manage-repeater/).

---
title: Toistimen hallinta
lead: Kirjaudu sovelluksesta ylläpitäjänä ja muuta toistimen asetuksia radion kautta, ilman että kiipeät sen luo. Muutama komento vaatii USB-kaapelin.
description: 'Määritä MeshCore-toistin etänä: kirjaudu sovelluksesta ylläpitäjänä, muuta sen asetuksia meshin kautta, aseta sen kello ja katso, mikä vaatii USB-yhteyden. Tarkistettu laiteohjelmistoa 1.19.0 vasten.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-13'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Tämä sivu perustuu MeshCore-laiteohjelmiston versioon 1.19.0. Valikoiden nimet
voivat vaihdella hieman sovellusversioiden välillä.

Uuden toistimen asetat ensin kuntoon USB:n kautta: esiasetuksen, nimen ja
salasanat. [Toistinoppaassa](/repeater-guide/#config) näet, miten se tehdään.
Kun toistin on meshissä, hallitset sitä mistä tahansa, minne mesh ulottuu.

## Kirjaudu ylläpitäjänä {#login}

1. Etsi toistin yhteystiedoistasi ja avaa se.
2. Kirjaudu ylläpitäjän salasanalla. Jos toistin ei vastaa, katso
   [toistimen tavoittaminen](/support/reach-repeater/).
3. Avaa sen asetukset tai komentorivi, jos haluat kirjoittaa komentoja.

Androidilla ja iOS:llä sovellus pakottaa sinut odottamaan pyyntöjen välillä,
ellet avaa etähallintaa sovelluksen sisäisellä ostolla. Windows- ja
macOS-sovelluksissa se on valmiiksi avattu. Katso [MeshCore-sovellukset](/apps/#cost).

## Mitä voit muuttaa {#settings}

Radion kautta käytät samoja komentoja kuin USB:n kautta. Näitä tarvitset
useimmin:

| Mitä | Komento |
| --- | --- |
| Toistimen nimi | `set name <name>` |
| Toistimen sijainti | `set lat <degrees>` ja `set lon <degrees>` |
| Toistimen kello puhelimesi ajasta | `clock sync` |
| Flood-ilmoitusten väli tunteina | `set flood.advert.interval <hours>` |
| Lähetä ilmoitus nyt | `advert` |
| Uudelleenkäynnistys | `reboot` |

**Käytä alueesi arvoja.** Alueesi on voinut muuttaa joitakin oletusarvoja,
kuten ilmoitusten välin tunteina. [Suositellut asetukset](/guides/settings/)
-sivulla ne on lueteltu alueittain kopioitavine komentoineen. Sen osio
[liikenteen vähentäminen](/guides/settings/#traffic) pätee kaikilla alueilla.

**Aseta kello aika ajoin.** Ilman kellomoduulia toistin menettää kellonajan
jokaisessa sähkökatkossa. `clock sync` asettaa sen puhelimesi ajasta.

**Päivitä se langattomasti.** `start ota` käynnistää laiteohjelmistopäivityksen
sitä tukevilla korteilla. [Toistinoppaassa](/repeater-guide/#update) on
vaiheet.

## Mikä vaatii USB:n {#usb}

Jotkin komennot toimivat vain USB:n kautta, kuten `set freq` ja tehdasasetusten
palautus `erase`. Jos vaihdat esiasetuksen radion kautta, yhteys voi myös
katketa: toistin ei silloin enää kuule companion-laitettasi. Vaihda esiasetus
USB:n kautta.

Kaikki komennot toimintoineen ja oletusarvoineen löydät sivulta
[CLI-komennot](/guides/cli/).

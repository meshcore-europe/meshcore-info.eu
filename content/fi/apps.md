---
title: MeshCore-sovellukset
lead: Löydä MeshCore-sovellus puhelimeesi tai tietokoneeseesi. Virallinen sovellus toimii Androidissa, iOS:ssä, Windowsissa, macOS:ssä ja Linuxissa sekä selaimessa.
description: Mikä MeshCore-sovellus toimii puhelimessasi tai tietokoneessasi. Virallinen sovellus Androidille, iOS:lle, Windowsille, macOS:lle, Linuxille ja verkkoon, mitä se maksaa, sekä muut sovellukset, kuten KiekR. Tarkistettu sovelluksen versiota 1.52.0 vasten.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Tämä sivu perustuu viralliseen MeshCore-sovelluksen versioon 1.52.0, jonka
tarkistimme 2. joulukuuta 2026, sekä MeshCore-laiteohjelmiston versioon 1.19.0.

Sovellus on yhteydessä omaan radioosi, *companioniin*: se on solmu, josta
lähetät viestisi. Ilman companionia sovelluksella ei ole mitään, minkä kautta
lähettää. Valitse [laitesivulta](/devices/) levy, jonka kohdalla lukee
companion.

## Virallinen sovellus {#official}

Virallisen MeshCore-sovelluksen tekee Liam Cottle. Sama sovellus toimii
kaikilla alustoilla. Sivulta [meshcore.io](https://meshcore.io) löydät
linkit kaikkiin versioihin.

| Alusta | Mistä saat sen |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) tai APK-tiedosto [lataussivulta](https://files.liamcottle.net/MeshCore/) |
| iPhone ja iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 tai uudempi |
| Windows, macOS, Linux | [Lataussivu](https://files.liamcottle.net/MeshCore/) |
| Selain | [app.meshcore.nz](https://app.meshcore.nz) Chromessa tai Edgessä, ei asennettavaa |

Puhelin yhdistyy companioniin Bluetoothilla. Verkkosovellus yhdistyy
USB-kaapelilla. Asenna companioniin yhteyteen sopiva laiteohjelmisto:
[asennustyökalussa](/firmware/flasher/) on oma versio Bluetoothille ja
USB:lle. [Aloitusoppaan](/get-started/) avulla pääset uudesta levystä
ensimmäiseen viestiisi.

## Mitä se maksaa {#cost}

Sovellus on ilmainen, eikä viestittely vaadi ostoksia. Androidissa ja
iOS:ssä yksi sovelluksen sisäinen osto poistaa odotusajan, kun hallitset
toistinta tai room serveriä radion kautta. Windows- ja macOS-versioissa
tämä on avattu maksutta.

Virallinen sovellus ei ole avointa lähdekoodia. Laiteohjelmisto on, ja sen
lisenssi on MIT.

## Muut sovellukset {#others}

Nämä sovellukset ovat muiden tekijöiden tekemiä. Jokaisella on oma sivunsa,
josta löydät lataukset ja tuen. Kaikki ne toimivat MeshCore-companionin
kanssa.

### Viestien lähettämiseen {#messaging}

- [KiekR](https://kiekr.app/) on viestittelyyn tarkoitettu puhelinsovellus,
  joka myös kartoittaa kuuluvuutta ja voi lähettää kuulemansa
  analysointipalveluihin. Se on beetavaiheessa: Androidille Google Playssa,
  iPhonelle TestFlightin kautta.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) on avoimen
  lähdekoodin sovellus Androidille, iOS:lle, Windowsille, macOS:lle ja
  Linuxille. Sen verkkoversio toimii vain USB:n kautta.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) on natiivisovellus
  iPhonelle, iPadille ja Macille.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) on
  työpöytäsovellus macOS:lle, Linuxille ja Windowsille. Se toimii myös
  Meshtastic- ja Reticulum-radioiden kanssa.
- [mc-webui](https://github.com/MarekWo/mc-webui) lisää meshcore-cli:n
  päälle verkkokäyttöliittymän, joten voit viestiä selaimesta.

### Yhteen tehtävään {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) tallentaa jokaisen paketin, jonka
  companionisi kuulee, yhdessä GPS-sijaintisi kanssa. Kävelet tai ajat kohti
  ei-toivotun liikenteen lähdettä.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kartoittaa kuuluvuutta Androidilla, kun kävelet tai ajat.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) on offline-sovellus
  etsintä- ja pelastusryhmille. Siinä on viestit, puhe, kuvat, kartat ja
  jaetut sijainnit.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) on
  komentorivityökalu, jolla lähetät ja luet viestejä Bluetoothin, USB:n tai
  TCP:n kautta.
- [Home Assistant -integraatio](https://github.com/meshcore-dev/meshcore-ha)
  yhdistää companionisi Home Assistantiin USB:n, Bluetoothin tai TCP:n
  kautta.

Sivulla [Projektit](/projects/) on lisää MeshCoreen perustuvia työkaluja.

## Eikö jokin toimi? {#help}

Jos sovellus ei löydä solmuasi tai pariliitos epäonnistuu, katso
[sovellus ei löydä solmuasi tai menettää yhteyden siihen](/support/bluetooth/).

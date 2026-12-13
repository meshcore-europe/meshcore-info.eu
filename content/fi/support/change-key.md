---
title: Vaihda avaimesi
lead: Julkinen avaimesi on solmusi identiteetti. Anna toistimelle avain, jonka etuliite on vapaa, tai siirrä companionisi avain uudelle laitteelle.
description: 'Vaihda MeshCore-solmun julkinen avain: aseta toistimelle uusi avain USB:n kautta tai tuo avain companioniin sovelluksessa. Näet myös, mikä muuttuu yhteystiedoillesi. Tarkistettu laiteohjelmistoa 1.19.0 vasten.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Tämä sivu perustuu MeshCore-laiteohjelmistoon 1.19.0. Valikoiden nimet voivat
vaihdella hieman sovellusversioiden välillä.

Jokaisella solmulla on yksityinen avain ja julkinen avain. Ne luodaan
satunnaisesti, kun flashaat solmun ensimmäisen kerran. Julkinen avain on solmun
identiteetti: yhteystiedot tunnistavat sen tästä avaimesta, ja reitti nimeää
toistimen avaimen ensimmäisten tavujen eli *etuliitteen* perusteella.

**Uusi avain tekee sinusta muiden silmissä uuden solmun.** Yhteystiedot, jotka
tunsivat vanhan avaimen, eivät enää tavoita sinua. Lähetä sen jälkeen
flood-ilmoitus, jotta ne voivat lisätä sinut uudelleen.

## Luo avain {#make}

[Avaimen luonti](/guides/keygen/) -työkalulla luot avaimen selaimessasi ja
valitset sille etuliitteen itse. Valitse etuliite, jota mikään lähelläsi oleva
toistin ei käytä.

## Toistimessa tai room serverissä {#repeater}

Kytke laite USB:llä ja avaa [sarjakonsoli](/firmware/console/):

1. `get prv.key` näyttää nykyisen yksityisen avaimen. Tallenna se turvalliseen paikkaan.
2. `set prv.key <key>` asettaa uuden avaimen.
3. `reboot` ottaa uuden avaimen käyttöön.

## Companionissa {#companion}

Vie sovelluksessa companionisi yksityinen avain talteen, ennen kuin muutat
mitään. Tuo sen jälkeen uusi avain sovelluksen asetuksissa.

Samoilla vaiheilla siirrät identiteettisi uudelle laitteelle: vie avain
vanhasta companionista ja tuo se uuteen. Yhteystietosi tavoittavat sinut sen
jälkeen kuten ennenkin.

## Pidä avaimesi turvassa {#safe}

Kuka tahansa, jolla on yksityinen avaimesi, voi lähettää viestejä sinun
nimissäsi. Älä jaa avainta äläkä näytä sitä kuvakaappauksessa.

---
title: Selainflasheri ei toimi
lead: Selain ei löydä korttiasi, tai flashaus katkeaa kesken. Tarkista selain, kaapeli ja kortin tila.
description: Eikö MeshCoren selainflasheri toimi? Käytä Chromea, Edgeä tai Operaa ja datakaapelia. Valitse oikea portti, laita nRF52-kortti DFU-tilaan ja anna Linuxissa itsellesi pääsy sarjaporttiin. Tarkistettu laiteohjelmistoversiolla 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Tämä sivu perustuu MeshCoren laiteohjelmistoon 1.19.0 ja tämän sivuston flasheriin.

## 1. Käytä Chromea, Edgeä tai Operaa {#browser}

[Flasheri](/firmware/flasher/) keskustelee kortin kanssa selaimesi sarjaporttituen
kautta. Avaa se tietokoneella Chromessa, Edgessä tai Operassa.

## 2. Käytä datakaapelia {#cable}

Osa USB-kaapeleista vain lataa. Sellaisella kaapelilla kortti saa virtaa, mutta
selain ei koskaan näe sitä. Kokeile toista kaapelia ja kytke kortti suoraan
tietokoneeseen ilman hubia.

## 3. Valitse oikea portti {#port}

Kun selain kysyy porttia, irrota kortti ja katso, mikä rivi katoaa listasta.
Se on korttisi.

## 4. Laita nRF52-kortti DFU-tilaan {#dfu}

Kortit, joissa on nRF52-piiri, kuten RAK ja Seeed T1000-E, ottavat uuden
laiteohjelmiston vastaan DFU-tilassa. Paina sivulla
[flasher.meshcore.io](https://flasher.meshcore.io) ensin `Enter DFU mode` ja
flashaa sitten. Voit myös kopioida UF2-tiedoston [flasherista](/firmware/flasher/)
asemalle, jonka kortti näyttää DFU-tilassa.

## 5. Anna Linuxissa itsellesi pääsy porttiin {#linux}

Linuxissa flashaus voi epäonnistua virheellä `Failed to open serial port`.
Käyttäjälläsi pitää olla pääsy porttiin:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Kortit, jotka liittyvät piirin oman USB-liitännän kautta, kuten Heltec V4, näkyvät
sen sijaan nimellä `/dev/ttyACM0`. Käytä tätä nimeä komennossa. Löydät omasi ajamalla
komennon `ls /dev/ttyACM* /dev/ttyUSB*` kortti kytkettynä ja sitten ilman sitä.
Katoava nimi on korttisi.

Voit myös lisätä itsesi `dialout`-ryhmään ja kirjautua uudelleen sisään.

## 6. Flashaus onnistui, mutta kortti ei käynnisty {#erase}

Paina sivulla [flasher.meshcore.io](https://flasher.meshcore.io) `Erase Flash`
ja flashaa sitten uudelleen. Samalla solmun avain ja yhteystiedot poistuvat.

**Etkö vieläkään pääse eteenpäin?** Kysy [paikalliselta ryhmältäsi](/community/)
tai katso muut [ongelmat](/support/).

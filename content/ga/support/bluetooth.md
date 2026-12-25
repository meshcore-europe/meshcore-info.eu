---
title: Ní aimsíonn nó ní choinníonn an aip do nód
lead: 'Ní fheiceann aip MeshCore do nód thar Bluetooth, teipeann ar an bpéireáil, nó titeann an nasc arís agus arís eile. Seiceáil na dochtearraí ar dtús: sin an chúis is coitianta.'
description: Ní aimsíonn aip MeshCore do nód thar Bluetooth? Seiceáil na dochtearraí a lasc tú, an cód péireála, an seanphéireáil ar do ghuthán agus an mód tarrthála. Seiceáilte in aghaidh dochtearraí 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

Tá an leathanach seo bunaithe ar dhochtearraí MeshCore 1.19.0.

## 1. Seiceáil gurb é an compánach Bluetooth atá ar an mbord {#firmware}

Ní dhéanann ach dochtearraí an chompánaigh Bluetooth cumarsáid leis an aip thar Bluetooth.

- **Compánach USB**: ní oibríonn sé ach thar chábla.
- **Athsheoltóir agus freastalaí seomra**: níl Bluetooth ar bith acu. Sroicheann tú
  iad thar an mogalra ó do chompánach, nó thar USB sa
  [chonsól sraitheach](/firmware/console/).

Splancáil arís leis an [splancálaí](/firmware/flasher/) agus roghnaigh an compánach
Bluetooth.

## 2. An cód péireála {#pin}

Iarrann an aip UAP ort. Má tá scáileán ar an mbord, taispeánann sé an UAP. Gan scáileán,
is é `123456` an UAP réamhshocraithe.

## 3. Teipeann ar an bpéireáil arís agus arís eile {#pairing}

B'fhéidir go bhfuil seanphéireáil fós ar do ghuthán, mar shampla tar éis duit an
bord a splancáil arís. Bain an nód as socruithe Bluetooth do ghutháin. Múch
Bluetooth agus cas air arís é, agus déan an phéireáil arís.

## 4. Titeann an nasc arís agus arís eile {#drops}

Coinnigh an guthán gar don nód. Ar an Heltec V3, tá an aeróg Bluetooth
ionsuite beag agus ní shroicheann sí ach cúpla méadar.

## 5. Ní chabhraíonn aon rud {#rescue}

**Tá cnaipe úsáideora ar roinnt bord**, mar shampla roinnt bord RAK agus an
Heltec T114. Coinnigh síos é laistigh den chéad 8 soicind tar éis don bhord
tosú. Osclaíonn an compánach consól tarrthála thar USB ansin. Sa chonsól ar
[flasher.meshcore.io](https://flasher.meshcore.io), socraíonn `set pin <pin>`
UAP Bluetooth nua, agus glanann `erase` an gléas.

**Tosaigh as an nua.** Ar an splancálaí, glan an chuimhne flash agus splancáil an
compánach Bluetooth arís. Scriosann sé seo d'eochair agus do theagmhálaithe
freisin. Má nascann an aip fós, easpórtáil do shocruithe ar dtús, agus
iompórtáil iad ina dhiaidh sin.

**Fós i bhfostú?** Cuir ceist ar do [ghrúpa áitiúil](/community/), nó féach na
[fadhbanna](/support/) eile.

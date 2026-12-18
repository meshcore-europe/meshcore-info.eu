---
title: Ní oibríonn an splancálaí gréasáin
lead: Ní fheiceann an brabhsálaí do bhord, nó stopann an splancáil leath bealaigh. Seiceáil an brabhsálaí, an cábla agus mód an bhoird.
description: Nach n-oibríonn splancálaí gréasáin MeshCore? Úsáid Chrome, Edge nó Opera, cábla sonraí, an port ceart, mód DFU ar bhord nRF52, agus ar Linux rochtain ar an bport sraitheach. Seiceáilte in aghaidh dochtearraí 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Tá an leathanach seo bunaithe ar dhochtearraí MeshCore 1.19.0 agus ar an splancálaí ar an suíomh seo.

## 1. Úsáid Chrome, Edge nó Opera {#browser}

Déanann an [splancálaí](/firmware/flasher/) cumarsáid leis an mbord trí thacaíocht
do bhrabhsálaí do phoirt shraitheacha. Oscail é in Chrome, Edge nó Opera, ar ríomhaire.

## 2. Úsáid cábla sonraí {#cable}

Ní dhéanann roinnt cáblaí USB ach luchtú. Le cábla mar sin, faigheann an bord
cumhacht ach ní fheiceann an brabhsálaí é ar chor ar bith. Bain triail as cábla eile,
agus ceangail go díreach leis an ríomhaire, gan mol.

## 3. Roghnaigh an port ceart {#port}

Nuair a iarrann an brabhsálaí port ort, dícheangail an bord agus féach cén
iontráil a imíonn. Sin é do bhord.

## 4. Cuir bord nRF52 i mód DFU {#dfu}

Glacann boird a bhfuil sceall nRF52 iontu, ar nós RAK agus an Seeed T1000-E, le dochtearraí
nua i mód DFU. Ar [flasher.meshcore.io](https://flasher.meshcore.io), brúigh
`Enter DFU mode` ar dtús, ansin splanc. Is féidir leat freisin an comhad UF2 ón
[splancálaí](/firmware/flasher/) a chóipeáil chuig an tiomántán a thaispeánann
an bord i mód DFU.

## 5. Ar Linux, tabhair rochtain ar an bport duit féin {#linux}

Ar Linux, d'fhéadfadh an splancálaí teip le `Failed to open serial port`.
Teastaíonn rochtain ar an bport ó d'úsáideoir:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Nochtann boird a cheanglaíonn trí USB na sceallóige féin, ar nós an Heltec V4,
mar `/dev/ttyACM0` ina ionad. Úsáid an t-ainm sin san ordú. Chun ainm do bhoird a aimsiú,
rith `ls /dev/ttyACM* /dev/ttyUSB*` agus an bord ceangailte isteach, agus arís gan é.
Is é an t-ainm a imíonn do bhord.

Nó cuir tú féin leis an ngrúpa `dialout` agus logáil isteach arís.

## 6. D'éirigh leis an splancáil, ach ní thosaíonn an bord {#erase}

Ar [flasher.meshcore.io](https://flasher.meshcore.io), brúigh `Erase Flash`,
ansin splanc arís. Scriosann sé seo eochair agus teagmhálaithe an nóid freisin.

**Fós i sáinn?** Cuir ceist ar do [ghrúpa áitiúil](/community/), nó féach ar na
[fadhbanna](/support/) eile.

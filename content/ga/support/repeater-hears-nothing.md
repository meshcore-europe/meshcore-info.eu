---
title: Ní chloiseann d'athsheoltóir faic
lead: Tá d'athsheoltóir ar siúl, ach níl nód ar bith in aice leis ar a liosta. Seiceáil an réamhshocrú, an treisiú glactha, an aeróg, an t-urlár torainn agus an trasnaíocht, san ord sin.
description: Ní chloiseann d'athsheoltóir MeshCore faic? Seiceáil a réamhshocrú raidió, an treisiú glactha breise, an aeróg, an t-urlár torainn agus trasnaíocht gar dá mhinicíocht, leis na horduithe do gach ceann. Seiceáilte in aghaidh dochtearraí 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Baineann an leathanach seo le dochtearraí MeshCore 1.19.0. Clóscríobh na horduithe sa
[chonsól sraitheach](/firmware/console/) thar USB, nó trí logáil isteach ó chian ó do
chompánach. Mínítear gach ordú ar an leathanach [orduithe CLI](/guides/cli/).

## 1. Seiceáil cad a chloiseann sé {#check}

Liostaíonn `neighbors` na hathsheoltóirí a chuala sé go díreach, as na 8 bhfógra deireanacha uathu.
Taispeánann `stats-radio`, thar USB amháin, an t-urlár torainn, neart an chomhartha
dheireanaigh agus na hearráidí glactha.

## 2. Oireann an réamhshocrú do do cheantar {#preset}

```
get radio
```

Caithfidh na 4 luach (minicíocht, bandaleithead, fachtóir scaipthe agus ráta códaithe)
a bheith ar aon dul leis an réamhshocrú sna [socruithe do do cheantar](/guides/settings/).
Má tá ceann amháin difriúil, ní chloiseann an t-athsheoltóir faic.

## 3. Tá an treisiú glactha breise ar siúl {#rxgain}

```
get radio.rxgain
```

Ba cheart go dtaispeánfadh sé `on`. Má nuashonraigh tú athsheoltóir go 1.14.1 nó níos déanaí
gan an splanc a scriosadh, d'fhéadfadh `off` a bheith ann. Cuir ar siúl é le `set radio.rxgain on`.

## 4. An aeróg {#antenna}

Seiceáil go bhfuil an aeróg scriúáilte go daingean, go n-oireann sí do 868 MHz, agus nach bhfuil
a cábla brúite ná fliuch. Pléann an [treoir aeróige](/guides/antenna/) nascóirí agus
caillteanas cábla.

## 5. Léigh an t-urlár torainn {#noise}

Taispeánann `stats-radio` an t-urlár torainn in dBm: an torann raidió a chloiseann
d'athsheoltóir nuair nach bhfuil aon duine ag tarchur. Dá ísle an luach, is ea is ciúine é. Ar
2 Nollaig 2026, bhí -109 dBm nó níos ísle ag leath de na 1,543 breathnóir ar an [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers).
Bhí -115 nó níos ísle ag an gceathrú is ciúine, agus -91 nó níos airde ag an deichiú
is torannaí.

- **-110 nó níos ísle:** láthair chiúin. Mura gcloiseann sé faic fós, tá an
  chúis i gcéimeanna 2 go 4.
- **Os cionn -100:** tá d'athsheoltóir leathbhodhar. Le gach dB os cionn -110, teastaíonn
  dB breise comhartha ó nód chun é a bhaint amach. Mar sin cailleann sé na nóid laga
  a chloiseann athsheoltóir ciúin. Lorg tarchuradóir láidir gar don aeróg, mar
  chrann fón póca ar an díon céanna. Ansin bain triail as céim 6, agus as scagaire
  mura gcabhraíonn sé sin.

**Roghnaigh an scagaire.** Ligeann scagaire idir an raidió agus an aeróg do bhanda féin
tríd agus coscann sé an chuid eile. Is leor scagaire beag SAW do nód ar chumhacht íseal.
Ar chrann le haeróga fón póca, nó os cionn chumhacht rátáilte an scagaire SAW,
úsáid scagaire cuasa: is lú an caillteanas ann agus seasann sé roinnt vatanna.
Cuireann an [treoir aeróige](/guides/antenna/#filters) an dá cheann i gcomparáid agus
insíonn sí cad atá le seiceáil sa bhileog sonraí.

Más breathnóir é d'athsheoltóir freisin, taispeánann a leathanach ar an MeshCore Analyzer
a urlár torainn in aghaidh na huaire i gcairt. Má léimeann an t-urlár ag uaireanta
seasta, is comhartha é sin ar tharchuradóir atá ar siúl ag na huaireanta sin.

## 6. Bodhraíonn trasnaíocht an raidió {#agc}

Is féidir le tarchuradóir láidir gar do mhinicíocht d'athsheoltóra a raidió a
bhodhrú do chomharthaí laga. Cabhraíonn sé má athshocraíonn tú rialú treisithe an raidió
gach cúpla soicind:

```
set agc.reset.interval 4
```

Is i soicindí atá an luach, slánaithe síos go hiolrach de 4. Múchann `0` é,
agus sin an réamhshocrú.

**Fós i bhfostú?** Cuir ceist ar do [ghrúpa áitiúil](/community/), nó féach na
[fadhbanna](/support/) eile.

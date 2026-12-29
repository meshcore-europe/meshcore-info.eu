---
title: Cuir tús leis
lead: Ó raidió nua go dtí do chéad teachtaireacht ar an mogalra. Teastaíonn raidió beag LoRa uait, ríomhaire chun MeshCore a shuiteáil air, agus fón nó ríomhaire glúine don aip.
description: Suiteáil MeshCore ar do raidió ó do bhrabhsálaí, péireáil an aip, socraigh an réamhshocrú raidió agus an réigiún a úsáidtear i do cheantar, agus seol do chéad teachtaireacht.
eyebrow: 6 chéim · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Leanann na céimeanna seo dochtearraí MeshCore 1.19.0. D'fhéadfadh ainmneacha na roghchlár san aip a bheith beagán difriúil idir leaganacha.

Tagann na focail seo ar ais i ngach céim:

- Is é an **bord** an raidió beag LoRa a cheannaíonn tú. Iompraíonn LoRa teachtaireachtaí gearra i bhfad ar bheagán cumhachta.
- Is iad na **dochtearraí** na bogearraí ar an mbord. Ciallaíonn **flaiseáil** iad a shuiteáil air.
- Is éard is **nód** ann bord a bhfuil MeshCore ag rith air. Déantar **compánach** de do cheannsa: an nód a scríobhann tú uaidh.
- Is éard is **athsheoltóir** ann nód a chuireann teachtaireachtaí daoine eile ar aghaidh.

## 1. Roghnaigh bord {#device}

Roghnaigh bord ón [leathanach gléasanna](/devices/) a bhfuil compánach luaite leis. Péireálann tú é le d'fhón nó le do ríomhaire glúine thar Bluetooth nó USB. Tá scáileán agus méarchlár dá gcuid féin ag roinnt bord agus oibríonn siad gan fón.

Faigh an leagan 868 MHz. Is leor an t-aeróg sa bhosca.

An bhfuil Meshtastic ag rith ar do bhord faoi láthair? Glacann MeshCore a áit, agus ní féidir leis an 2 cheann labhairt lena chéile.

{{< callout type="warning" >}}
Ceangail an aeróg sula gcuireann tú an raidió ar siúl. Má tharchuireann raidió LoRa gan aeróg,
féadfaidh sé damáiste a dhéanamh dá shlis féin.
{{< /callout >}}

## 2. Suiteáil MeshCore air {#flash}

1. Ceangail an bord le do ríomhaire le cábla sonraí USB. Ní dhéanann roinnt cáblaí ach luchtú, agus ansin ní fheiceann do ríomhaire an bord.
2. Oscail an [flaiseálaí](/firmware/flasher/) in Chrome, Edge nó Opera.
3. Roghnaigh do bhord agus **Compánach, Bluetooth** mar ról. Roghnaigh **Compánach, USB** mura n-úsáidfidh tú é ach le cábla.
4. Roghnaigh **Suiteáil úr** do bhord nua agus brúigh **Ceangail agus flaiseáil**. I gcás roinnt bord, cóipeálann tú comhad chuig an mbord ina ionad sin; taispeánann an flaiseálaí conas.

Roghnaigh **Nuashonrú** nuair a shuiteálann tú leagan níos nuaí níos déanaí. Coinníonn sé do theagmhálaithe agus d'eochair, a n-aithníonn daoine eile do nód aisti. Scriosann suiteáil nua an dá rud.

An stopann sé leath bealaigh? Féach [ní oibríonn an flaiseálaí gréasáin](/support/flasher/).

## 3. Suiteáil an aip {#app}

Ritheann aip oifigiúil MeshCore ar Android, iOS, Windows, macOS agus Linux. Tá nasc chuig gach leagan ar [Aipeanna MeshCore](/apps/), agus deir sé cé mhéad a chosnaíonn sé. Ar ríomhaire is féidir leat [app.meshcore.nz](https://app.meshcore.nz) a úsáid freisin in Chrome nó Edge, le cábla USB.

Is maith linn [KiekR](https://kiekr.app/) freisin, aip teachtaireachtaí don fhón a dhéanann mapáil ar an gclúdach chomh maith. Tá sé i mbéite. Leanann na chéad chéimeanna eile an aip oifigiúil.

## 4. Péireáil do nód {#pair}

Cuir do nód ar siúl, oscail an aip agus ceangail leis trí Bluetooth. Nuair a iarrtar
PIN ort:

- taispeánann nód **le** scáileán PIN; clóscríobh an ceann sin;
- úsáideann nód **gan** scáileán `123456`.

Ansin tabhair ainm ar do nód. Feiceann gach duine ar an mogalra é, mar sin fág d'ainm iomlán agus do sheoladh as mura mian leat iad a roinnt.

## 5. Socraigh réamhshocrú agus réigiún do cheantair {#preset}

**Tá an réamhshocrú riachtanach.** Socraíonn sé an mhinicíocht agus 3 luach raidió eile. Le luachanna atá difriúil ó na nóid thart ort, ní chloiseann tú tada. I socruithe raidió na haipe, roghnaigh an réamhshocrú a úsáidtear i do cheantar:

{{< presets >}}

Nach bhfuil do thír ar an liosta? Úsáid **EU/UK (Narrow)** mar sin. Nach bhfuil do réamhshocrú san aip? Cuir isteach a luachanna de láimh.

**Socraigh an réigiún má úsáideann do cheantar ceann.** Is cód gearr é réigiún don cheantar a bhfuil teachtaireacht dírithe air, mar shampla `nl` don Ísiltír. Níl réigiún ar bith ag compánach nua, agus i gceantair áirithe caitheann athsheoltóirí teachtaireacht gan réigiún i leataobh. Ansin léann tú daoine eile, ach ní théann do theachtaireachtaí féin tríd.

1. Cuardaigh do cheantar sna [socruithe molta](/guides/settings/), nó fiafraigh de do [ghrúpa áitiúil](/community/) cén cód ba cheart a úsáid.
2. Cuir isteach é mar réigiún réamhshocraithe, i socruithe turgnamhacha na haipe.

Nach n-úsáideann do cheantar réigiúin? Fág an réimse folamh.

## 6. Abair heileo {#hello}

1. **Cuir tú féin in aithne.** Brúigh an cnaipe fógra san aip agus roghnaigh *flood*. Is teachtaireacht ghearr é *fógra* (advert) le hainm do nóid. Cuireann athsheoltóirí fógra flood ar aghaidh, ionas gur féidir le daoine níos faide i gcéin thú a chur leis freisin.
2. **Scríobh in Public.** Tá an cainéal seo san aip cheana féin agus ní theastaíonn teagmhálaithe uait chun é a úsáid. Is féidir le duine ar bith a fhaigheann do theachtaireacht í a léamh.
3. **Tabhair am do do liosta teagmhálaithe.** Bíonn duine le feiceáil ann nuair a shroicheann a fhógra thú. De réir réamhshocraithe seolann athsheoltóirí fógra flood gach 47 uair an chloig, mar sin is gnách liosta folamh an chéad lá.
4. **Cuir duine leis de láimh.** Ní gá fanacht le fógra: scan cód QR a nóid leis an aip. Taispeánann [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) ceann ar leathanach gach nóid atá cloiste aige.
5. **Seol teachtaireacht phríobháideach.** Oscail teagmhálaí agus scríobh. Caithfidh tusa a bheith mar theagmhálaí ag an duine eile freisin.
6. **Cuir cainéal leis.** Tapáil na 3 phonc ag barr na haipe ar dheis, roghnaigh *Add Channel* agus ansin *Join a Hashtag Channel*, agus clóscríobh an t-ainm. Úsáid `#test` le rudaí a thriail. Tá a fhios ag do [ghrúpa áitiúil](/community/) cé na cainéil atá gníomhach in aice leat, mar shampla `#nl`.

Ar mhaith leat bualadh leis na daoine eile go pearsanta? Féach ar na [cruinnithe](/meetings/) in aice leat.

## Nuair nach n-oibríonn rud éigin {#troubleshooting}

- **Ní aimsíonn an aip do nód, nó teipeann ar an bpéireáil.** B'fhéidir gurb é an leagan USB atá ar an mbord. Féach [Bluetooth agus péireáil](/support/bluetooth/).
- **Tá do liosta teagmhálaithe fós folamh tar éis 2 lá.** Féach [gan nóid ná teagmhálaithe](/support/no-nodes/).
- **Léann tú daoine eile, ach ní fhreagraíonn aon duine.** Seiceáil do réigiún ar dtús. Féach [ní shroicheann teachtaireachtaí a gceann scríbe](/support/messages/#reach).
- **Rud éigin eile.** Tá leathanach ag [Cabhair](/support/) do gach fadhb, agus tá aithne ag do [ghrúpa áitiúil](/community/) ar an líonra thart ort.

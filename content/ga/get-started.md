---
title: Cuir tús leis
lead: Ó raidió nua go dtí do chéad teachtaireacht ar an mogalra. Teastaíonn raidió beag LoRa uait, ríomhaire chun MeshCore a shuiteáil air, agus fón nó ríomhaire glúine don aip.
description: Suiteáil MeshCore ar do raidió ó do bhrabhsálaí, péireáil an aip, socraigh an réamhshocrú raidió agus an réigiún a úsáidtear i do cheantar, agus seol do chéad teachtaireacht.
eyebrow: 6 chéim · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Scríobhadh na céimeanna seo do dhochtearraí MeshCore 1.19.0. I do leagan féin den aip, d'fhéadfadh ainmneacha beagán difriúil a bheith ar na roghchláir.

Tagann na focail seo ar ais i ngach céim:

- Is é an **bord** an gléas beag LoRa a cheannaíonn tú. Is teicníc raidió é LoRa a sheolann teachtaireachtaí gearra i bhfad agus a úsáideann beagán cumhachta.
- Is iad na **dochtearraí** na bogearraí a ritheann ar an mbord. Tugtar **flaiseáil** ar iad a shuiteáil air.
- Is éard is **nód** ann bord a bhfuil MeshCore air. Tugtar **compánach** ar an nód a seolann tú do theachtaireachtaí féin uaidh.
- Is éard is **athsheoltóir** ann nód a chuireann teachtaireachtaí daoine eile ar aghaidh.

## 1. Roghnaigh bord {#device}

Deir an [leathanach gléasanna](/devices/) cad dó a bhfuil gach bord oiriúnach. Roghnaigh ceann a bhfuil compánach luaite leis. Péireálann tú é le d'fhón nó le do ríomhaire glúine thar Bluetooth nó USB. Tá boird ann freisin a bhfuil a scáileán agus a méarchlár féin acu, agus ní theastaíonn fón uait leo sin.

Faigh an leagan do 868 MHz. Leis an aeróg sa bhosca is féidir leat tosú gan stró.

An bhfuil Meshtastic ar do bhord faoi láthair? Cuir MeshCore ina áit mar sin. Ina dhiaidh sin ní féidir leat labhairt le nóid Meshtastic a thuilleadh.

{{< callout type="warning" >}}
Ceangail an aeróg ar dtús i gcónaí, agus ná cuir an bord ar siúl ach ina dhiaidh sin. Nuair a tharchuireann raidió LoRa gan aeróg, d'fhéadfadh an slis briseadh.
{{< /callout >}}

## 2. Suiteáil MeshCore air {#flash}

1. Ceangail an bord le do ríomhaire le cábla USB. Mura bhfeiceann do ríomhaire an bord, bain triail as cábla eile. Ní féidir le roinnt cáblaí ach luchtú.
2. Oscail an [flaiseálaí](/firmware/flasher/) in Chrome, Edge nó Opera.
3. Roghnaigh do bhord agus ansin an ról **Compánach, Bluetooth**. Mura n-úsáidfidh tú é ach le cábla, roghnaigh **Compánach, USB**.
4. I gcás bord nua, roghnaigh **Suiteáil úr** agus brúigh **Ceangail agus flaiseáil**. I gcás roinnt bord, cóipeálann tú féin comhad chuig an mbord. Taispeánann an flaiseálaí duit ansin conas é a dhéanamh.

Más mian leat leagan níos nuaí níos déanaí, roghnaigh **Nuashonrú**. Coinníonn tú do theagmhálaithe ansin, agus an eochair a n-aithníonn daoine eile do nód aisti freisin. Le suiteáil úr cailleann tú an dá rud.

Mura n-oibríonn sé, féach [ní oibríonn an flaiseálaí gréasáin](/support/flasher/).

## 3. Suiteáil an aip {#app}

Tá aip oifigiúil MeshCore ann do Android, iOS, Windows, macOS agus Linux. Ar [Aipeanna MeshCore](/apps/) tá gach leagan agus a phraghas. Ar ríomhaire ní gá duit aon rud a shuiteáil: oscail [app.meshcore.nz](https://app.meshcore.nz) in Chrome nó Edge agus ceangail do nód le cábla USB.

Is maith linn [KiekR](https://kiekr.app/) freisin. Leis an aip sin seolann tú teachtaireachtaí agus feiceann tú ar léarscáil cá bhfuil clúdach agat. Tá KiekR fós i mbéite agus níl sé ann ach don fhón. Baineann na chéad chéimeanna eile leis an aip oifigiúil.

## 4. Péireáil do nód {#pair}

Cuir do nód ar siúl, oscail an aip agus ceangail trí Bluetooth. Má iarrann an aip PIN, tá sé ar scáileán do nóid. Mura bhfuil scáileán ag do nód, is é `123456` an PIN.

Tabhair ainm do do nód ansin. Feiceann gach duine ar an líonra an t-ainm sin, mar sin is fearr gan d'ainm iomlán ná do sheoladh a úsáid.

## 5. Socraigh do réamhshocrú agus do réigiún {#preset}

Caithfidh na luachanna céanna a bheith ag do raidió agus atá ag na nóid thart ort, nó ní chloiseann tú tada. Sin an fáth a bhfuil **réamhshocruithe** ann: socraíonn 1 rogha gach luach i gceart. I socruithe raidió na haipe, roghnaigh an réamhshocrú a úsáidtear in aice leat.

{{< presets >}}

Mura bhfuil do thír ar an liosta, roghnaigh **EU/UK (Narrow)**. Má tá do réamhshocrú ar iarraidh san aip, is féidir leat na luachanna a chur isteach de láimh freisin.

I gceantair áirithe teastaíonn **réigiún** uait freisin. Is cód gearr é don cheantar inar cheart do do theachtaireacht dul, mar shampla `nl` don Ísiltír. Níl réigiún ar bith ag compánach nua go fóill. Is féidir leat a léamh ansin cad a scríobhann daoine eile, ach ní chuireann athsheoltóirí a fhéachann ar an réigiún do theachtaireachtaí ar aghaidh.

1. Cuardaigh do cheantar sna [socruithe molta](/guides/settings/), nó fiafraigh de do [ghrúpa áitiúil](/community/) cén cód atá uait.
2. Cuir isteach an cód sin san aip mar réigiún réamhshocraithe. Tá an réimse sna socruithe turgnamhacha.

Mura n-úsáidtear réigiúin in aice leat, fág an réimse folamh.

## 6. Abair heileo {#hello}

1. **Cuir in iúl go bhfuil tú ann.** Brúigh an cnaipe fógra san aip agus roghnaigh *flood*. Is teachtaireacht ghearr é *fógra* (advert) le hainm do nóid. Cuireann athsheoltóirí ar aghaidh é, ionas gur féidir le daoine níos faide i gcéin thú a chur leis freisin.
2. **Scríobh rud éigin in Public.** Tá an cainéal sin i d'aip cheana féin. Ní theastaíonn teagmhálaithe uait dó, agus is féidir le duine ar bith a fhaigheann do theachtaireacht í a léamh.
3. **Tabhair beagán ama do do liosta teagmhálaithe.** Ní fheiceann tú duine go dtí go bhfaigheann tú fógra óna nód. De réir réamhshocraithe seolann athsheoltóirí ceann gach 47 uair an chloig, mar sin d'fhéadfadh do liosta a bheith folamh fós an chéad lá.
4. **Cuir féin duine leis.** Is féidir é sin a dhéanamh gan fógra freisin: scan cód QR an nóid leis an aip. Ar [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) tá sé ar leathanach gach nóid a chualathas ansin.
5. **Seol teachtaireacht phríobháideach.** Oscail teagmhálaí agus clóscríobh do theachtaireacht. Caithfidh tusa a bheith mar theagmhálaí ag an duine eile freisin.
6. **Cuir cainéal leis.** Tapáil na 3 phonc ag an mbarr ar dheis, roghnaigh *Add Channel* agus ansin *Join a Hashtag Channel*, agus clóscríobh an t-ainm. Le haghaidh tástála, úsáid `#test`. Tá a fhios ag do [ghrúpa áitiúil](/community/) cé na cainéil atá in aice leat, mar shampla `#nl`.

Ar mhaith leat bualadh leis na daoine eile go pearsanta freisin? Féach an bhfuil [cruinniú](/meetings/) in aice leat.

## Nuair nach n-oibríonn rud éigin {#troubleshooting}

- **Ní aimsíonn an aip do nód, nó teipeann ar an bpéireáil.** B'fhéidir gur chuir tú an leagan USB ar do bhord. Léigh tuilleadh ag [Bluetooth agus péireáil](/support/bluetooth/).
- **Tá do liosta teagmhálaithe fós folamh tar éis 2 lá.** Léigh tuilleadh ag [gan nóid ná teagmhálaithe](/support/no-nodes/).
- **Léann tú daoine eile, ach ní fhreagraíonn aon duine.** Seiceáil ar dtús an bhfuil do réigiún ceart. Léigh tuilleadh ag [ní shroicheann teachtaireachtaí a gceann scríbe](/support/messages/#reach).
- **Rud éigin eile.** Tá leathanach do gach fadhb in [Cabhair](/support/), agus tá aithne ag do [ghrúpa áitiúil](/community/) ar an líonra thart ort.

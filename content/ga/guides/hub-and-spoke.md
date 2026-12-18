---
title: 'Mol agus spócaí: cnámh droma don mhogalra?'
lead: Cúpla athsheoltóir ard mar chnámh droma, le cealla beaga compánach thart orthu. Seo an méid a réiteodh sé sin, an fáth nach féidir le MeshCore é a dhéanamh inniu, agus an rud a thugann formhór an bhealaigh duit anois.
description: 'Mol agus spócaí do MeshCore: cnámh droma ar a minicíocht féin nó ar 2.4 GHz, le cealla áitiúla. An méid a réiteodh sé, an rud a choisceann é i ndochtearraí 1.19.0, agus an rud a oibríonn inniu.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Tagann an smaoineamh aníos aon uair a líonann mogalra áitiúil. Ní féidir le
MeshCore é a dhéanamh inniu. Le réigiúin, níos lú athsheoltóirí agus níos mó
compánach, faigheann tú formhór a ngeallann sé, leis na dochtearraí atá agat
cheana. Leanann an leathanach seo dochtearraí MeshCore 1.19.0.

## An smaoineamh {#idea}

Roinneann mol agus spócaí an mogalra ina dhá shraith, cosúil le pointí rochtana
Wi-Fi in oifig:

- **An cnámh droma.** Iompraíonn cúpla athsheoltóir ar shuímh arda trácht idir
  ceantair, ar a minicíocht féin nó ar 2.4 GHz.
- **Na cealla.** Timpeall gach suímh den chnámh droma, tá cill de thart ar
  10 km le 1 go 3 athsheoltóir. Úsáideann cealla comharsanacha minicíochtaí
  éagsúla, mar sin ní thógann siad am aeir óna chéile.

Seolann athsheoltóir teachtaireachtaí ar aghaidh do chách. Is é compánach an
nód óna seolann tú teachtaireachtaí, péireáilte le do ghuthán. I gcill, labhraíonn
compánaigh trína n-athsheoltóirí féin. Ní théann ach trácht d'áiteanna níos
faide ar shiúl thar an gcnámh droma.

## An fáth a bhfuil sé tarraingteach {#why}

Roinneann gach nód a chloiseann a chéile cainéal amháin. Ní féidir ach le
ceann amháin acu seoladh ag an am céanna. Seolann gach athsheoltóir 360
soicind san uair ar a mhéad: an [timthriall dualgais](/repeater-guide/#duty-cycle)
de 10%. Ar réamhshocrú SF7 mar Netherlands, tógann teachtaireacht ghearr
chainéil thart ar 0.23 soicind. Mar sin seolann athsheoltóir amháin thart ar
1,500 díobh ar aghaidh san uair.

Cosnaíonn gach tuile tarchur amháin do gach athsheoltóir a chloiseann í. Má tá
5 athsheoltóir i raon a chéile, téann teachtaireacht amháin amach 6 huaire.
Samhlaigh baile ina seolann 10,000 duine teachtaireacht amháin an duine. Ag
1,500 san uair, sin breis is 6 huaire an chloig de sheoladh do gach athsheoltóir.

Tugann mol agus spócaí aghaidh ar an dá uimhir. Faigheann gach cill a cainéal
féin. Fanann teachtaireacht ina cill féin mura bhfuil sí ceaptha d'áit níos
faide ar shiúl.

## An fáth nach féidir le MeshCore é a dhéanamh inniu {#why-not}

**Tá raidió amháin ar mhinicíocht amháin ag nód.** Éisteann agus seolann
athsheoltóir ar an minicíocht a shocraíonn tú. Chun trácht a iompar idir cill
agus cnámh droma ar mhinicíocht eile, teastaíonn 2 bhord uait, ceangailte le
droichead. Tá sé sin ag MeshCore: thar chábla sraitheach nó thar ESP-NOW, nasc
Wi-Fi Espressif idir boird ESP32 (`get bridge.type`).

**Seolann droichead gach rud ar aghaidh.** Seolann an droichead trasna an rud a
sheolann a athsheoltóir. Scaipeann an taobh eile mar thuile é arís. Gan
[réigiúin](/guides/settings/#traffic), sroicheann gach tuile ó gach cill gach
cill eile, agus ní shábhálann an cnámh droma faic. Is iad na réigiúin a dhéanann
an obair anseo, ní an mhinicíocht ar leith.

**Ní athraíonn compánaigh cill.** Úsáideann compánach an t-aon mhinicíocht a
shocraíonn tú san aip. Níl aon bhealach ag MeshCore chun compánach a chur i
gcill, ná chun é a bhogadh go dtí an chéad chill eile nuair a thaistealaíonn
tú. Theastódh dochtearraí nua ar gach compánach don dá rud, agus aip a ghlacann
páirt.

**Tá spás sa bhanda do 4 chainéal.** Tá réamhshocruithe Eorpacha MeshCore idir
869.40 agus 869.65 MHz, 250 kHz ar leithead. Luíonn 4 chainéal de 62.5 kHz
ann. Coinníonn gach nód ar gach cainéal an timthriall dualgais de 10%. Ina
theannta sin, bodhraíonn dhá raidió in aon bhosca, ar chainéil chomharsanacha, a
chéile: fad a sheolann ceann acu, is beag a chloiseann an ceann eile.

**Ní théann 2.4 GHz chomh fada.** Sa bhanda 2.4 GHz, is féidir le nód 100 mW
e.i.r.p. a radú ar a mhéad, gnóthachan an aeróige san áireamh. Ar 869 MHz, is
féidir le hathsheoltóir 500 mW e.r.p. a radú, ar mhinicíocht a théann níos
faide. Thar 10 km, teastaíonn léargas glan agus mias ag an dá cheann do nasc
2.4 GHz. Is nasc seasta idir 2 chrann é sin, ní eangach a athraíonn as a stuaim
féin.

**Níl duine ar bith i gceannas ar an mogalra.** Is féidir le duine ar bith
athsheoltóir a chur suas, ar aon díon, le haon socrú. Ní oibríonn cnámh droma
ach má aontaíonn úinéirí na suíomh ard ar mhinicíochtaí, ar réigiúin agus ar cé
a nascann le cé. Teastaíonn grúpa áitiúil chuige sin, ní gné dochtearraí.

## An rud a oibríonn inniu {#today}

Le dochtearraí 1.19.0, faigheann tú formhór a ngeallann mol agus spócaí leis
na céimeanna seo:

- **Níos lú athsheoltóirí, níos mó compánach.** Áit a sroicheann an mogalra
  thú cheana, ní chuireann compánach ag fuinneog an áiléir trácht ar bith
  leis. Cuireann athsheoltóir ansin tarchur le gach tuile. Féach
  [an bhfuil ceann ag teastáil uait?](/repeater-guide/#need)
- **Réigiúin mar chealla.** Ná cuir gach athsheoltóir ach sna réigiúin a
  bhfreastalaíonn sé orthu. Ansin fanann teachtaireacht do `nl-ov-zwo` leis na
  hathsheoltóirí sa ghrúpa sin. Sin í an chill, gan a minicíocht féin.
- **Teorainneacha léime.** Coinníonn `set flood.max.unscoped 1` agus
  `set flood.max.advert 3` trácht gan réigiún gar don bhaile. Liostaíonn na
  [socruithe molta](/guides/settings/#traffic) iad de réir ceantair.
- **Suímh arda, comhaontaithe.** Pleanáil na cúpla athsheoltóir a nascann
  ceantair le chéile in éineacht le do [ghrúpa áitiúil](/community/): cá seasann
  siad, cé na réigiúin atá acu, cé mhéad cumhachta a sheolann siad.
- **Coinnigh tuilte amach.** Taispeánann [Déan an mogalra athléimneach](/guides/resilient/)
  conas tuile a aithint agus cén socrú a stopann í.

## Foinsí {#sources}

- Tagairt orduithe MeshCore 1.19.0:
  [droichead, réigiúin agus teorainneacha léime](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 go 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  Iarscríbhinn 1, banda h1.7. Féach na [teorainneacha dlíthiúla](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clásal 4.3.2.2: 20 dBm (100 mW) e.i.r.p. ar a mhéad. Seiceáilte ar 15 Nollaig 2026.

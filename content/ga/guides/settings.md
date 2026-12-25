---
title: Socruithe molta
layout: settings
lead: An réamhshocrú raidió a úsáideann do cheantar, agus na socruithe a d'athraigh do chomharsana. Roghnaigh do thír, socraigh an réamhshocrú agus cóipeáil na horduithe.
description: An réamhshocrú raidió MeshCore do gach limistéar san Eoraip, a réigiúin, agus na socruithe athsheoltóra agus compánaigh a d'athraigh grúpaí áitiúla, leis na horduithe.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Úsáideann gach ceantar thíos a réamhshocrú raidió féin, nó athraíonn sé cúpla
socrú réamhshocraithe de chuid MeshCore. Fanann gach rud nach bhfuil liostaithe
ag an luach réamhshocraithe, mar sin ní athraíonn tú ach a ndearna do cheantar a
athrú. Cuireann athsheoltóir teachtaireachtaí ar aghaidh do chách. Is é an
compánach an nód óna seolann tú teachtaireachtaí: é péireáilte le do ghuthán nó
le do ríomhaire glúine trí Bluetooth nó USB, nó le scáileán dá chuid féin.

Taispeánann an [treoir athsheoltóra](/repeater-guide/#config) conas teacht ar líne
ordaithe d'athsheoltóra. Is sa [chonsól sraitheach](/firmware/console/) ar an suíomh
seo a chlóscríobhann tú féin orduithe. Faoi gach réimse, is féidir leat a shocruithe
a sheoladh thar USB freisin. Féach chomh maith ar na [teorainneacha dlíthiúla](/repeater-guide/#legal)
ar 868 MHz.

**Nach bhfuil agat ach compánach?** Mar sin teastaíonn 2 rud uait ón leathanach seo: réamhshocrú do cheantair agus a réigiún, má úsáideann sé ceann. Is do dhaoine a reáchtálann athsheoltóir an chuid eile.

## Coinnigh an trácht íseal {#traffic}

Baineann na socruithe seo le gach ceantar. Cuireann gach athsheoltóir gach teachtaireacht tuile a chloiseann sé ar aghaidh. Cosnaíonn teachtaireacht amháin uait tarchur amháin, móide tarchur amháin do gach athsheoltóir a chloiseann í. Faoin timthriall dualgais 10%, is féidir le hathsheoltóir tarchur ar feadh 360 soicind san uair. Maireann teachtaireacht ghearr cainéil thart ar 0.5 soicind ar an réamhshocrú EU/UK (Narrow) agus 0.23 soicind ar réamhshocrú SF7 ar nós Netherlands. Mar sin is féidir le hathsheoltóir thart ar 650 nó 1,500 díobh a chur ar aghaidh san uair. Roinneann gach duine timpeall air an líon sin. Ídíonn teachtaireacht a théann níos faide ná mar is gá cuid de.

**Seol chuig an réigiún is lú a shroicheann na daoine a scríobhann tú chucu.**
Luíonn réigiúin taobh istigh dá chéile: tír, cúige, grúpa áitiúil, agus a chód
féin ag gach ceann, mar shampla `nl`, `nl-ov` agus `nl-ov-zwo`. Fanann teachtaireacht
do `nl-ov-zwo` i measc na n-athsheoltóirí sa ghrúpa sin. Ní chuireann athsheoltóir
ar aghaidh ach na réigiúin atá aige féin: ní leor `nl` a bheith aige chun `nl-ov` a
chur ar aghaidh. Cuir gach athsheoltóir i ngach réigiún a bhfreastalaíonn sé air,
agus sna réigiúin sin amháin; tá a fhios ag do [ghrúpa áitiúil](/community/)
cé na cinn iad.

**In aice le teorainn, socraigh na réigiúin le do chomharsana.** Is féidir le hathsheoltóir
atá gar do thír eile réigiún na tíre sin a choinneáil freisin, mar shampla `fr` ar
thaobh na Gearmáine den Réin. Ansin seolann sé teachtaireachtaí don réigiún sin
thar an teorainn. Socraigh é leis an ngrúpa ar an taobh eile ar dtús.

**Teorannaigh an méid a chuireann d'athsheoltóir ar aghaidh.** Coinníonn na socruithe seo
gar don bhaile an trácht nach gá dó taisteal i bhfad:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: taistealaíonn fógraí (adverts), a fhógraíonn nód don
  mhesh, 3 léim ar a mhéad.
- `flood.max.unscoped 1`: téann teachtaireacht gan réigiún trí athsheoltóir amháin
  ar a mhéad.

**Féach cad a chosnaíonn fógraí.** I mogalra Montreal, bhí níos mó ná 1 as gach 6
phaicéad ina fhógra: 188,927 as 1,051,112 i 30 lá, arna gcomhaireamh an 20 Meán Fómhair 2026.
Molann a oibreoirí anois
[níos lú fógraí agus teorainn léimeanna níos ísle](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Baineann na luachanna sin le Montreal. Má d'athraigh do cheantar na socruithe seo, tá a
luachanna féin sa liosta thíos.

## Réamhshocrú níos tapúla nó níos lú tráchta? {#faster}

Ar mhogalra gnóthach, imbhuaileann paicéid a chéile agus cailltear teachtaireachtaí. Bogann roinnt grúpaí ansin chuig réamhshocrú níos tapúla. Seolann fachtóir leathnaithe (SF) níos ísle gach paicéad in am níos giorra, ach ní shroicheann sé chomh fada céanna.

Thomhais pobal na hÍsiltíre é seo ó 6 go 8 Márta 2026, ar 138 péire nód
ó 24 oibreoir. Fuair a
[dtuarascáil tástála SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) amach:

- Ar na péirí céanna, shroich 33.5% de na rianta an taobh eile ar SF8, 59.6% ar
  SF7 agus 51.5% ar SF6.
- Measann an tuarascáil go gcloiseann SF7 3 dB níos lú ná SF8.
- Ba é an plódú príomhchúis na rianta ar theip orthu. Ba é an fachtóir
  leathnaithe an dara cúis.

Sa mhogalra sin, rinne na paicéid níos giorra cúiteamh ar an 3 dB. Úsáideann an Ísiltír SF7 anois, agus tugann [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) na socruithe céim ar chéim.

D'roghnaigh an Phortaingéil SF7 do 868 MHz i nDeireadh Fómhair 2025. Ríomhann a
[staidéar](https://www.meshcore.pt/en/docs/articles/estudo868) an t-am a
thógann gach paicéad. Taispeánann an
[obair leantach](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
cén fáth a bhfanann cainéal cúng ar 869.618 MHz glan ó LoRaWAN, líonra a
mbaineann go leor braiteoirí úsáid as.

Thástáil grúpaí i Hamburg agus i Kiel SF7 ar an 14 Samhain 2026, agus thomhais an MeshCore
Analyzer é. Chaith na breathnóirí a d'aistrigh go SF7 níos lú ama ag glacadh.
D'fhan an sciar de na naisc a sheas laistigh de raon na ngnáthlaethanta.
Tá na [torthaí](https://meshcore-analyzer.eu/#sf7-hamburg-results) i nGearmáinis.
Vótáil oibreoirí athsheoltóirí HanseMesh ansin 16 in aghaidh 2 ar son SF7. Tá sé in úsáid
i Hamburg agus sa cheantar máguaird
[ón 6 Nollaig 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Bain triail as níos lú tráchta ar dtús.** Ní chailleann tú aon raon leis na socruithe faoi
[coinnigh an trácht íseal](#traffic). Aistrigh gach nód sa cheantar chuig réamhshocrú nua
ag an am céanna: ní chloiseann nód ach nóid ar a réamhshocrú féin.
Aontaigh air le do [ghrúpa áitiúil](/community/).

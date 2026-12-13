---
title: Seol teachtaireachtaí mar ghrúpa gan athsheoltóir
lead: Ar shiúlóid, ar bhád nó ar pháirc féile, b'fhéidir nach sroichfidh aon athsheoltóir thú. Cloiseann do nóid a chéile fós i raon díreach, agus tugann athsheoltóir a thugann tú leat níos faide thú.
description: 'Úsáid MeshCore mar ghrúpa áit nach sroicheann aon athsheoltóir thú: seol teachtaireachtaí laistigh de raon díreach, tabhair d''athsheoltóir féin leat, nó úsáid Repeat Mode ar 869.495 MHz. Seiceáilte i gcoinne dochtearraí 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-13'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Baineann an leathanach seo le dochtearraí MeshCore 1.19.0.

## I raon díreach {#direct}

Cloiseann compánaigh, na nóid óna seolann tú teachtaireachtaí, a chéile gan athsheoltóir
nuair atá siad i raon díreach. Níl aon rud breise ag teastáil uait.

- Cuir gach duine ar an réamhshocrú céanna.
- Le haghaidh teachtaireachtaí díreacha, caithfidh an duine eile a bheith agat mar
  theagmhálaí, agus tusa aigesean. Seol fógra; i raon, is leor fógra gan léim.
- Don ghrúpa ar fad, úsáid cainéal príobháideach le heochair chomhroinnte, nó cainéal
  haischlibe.

Laghdaíonn ballaí, cnoic agus coirp daoine an raon.

## Tabhair athsheoltóir leat {#repeater}

Is nód é athsheoltóir a chuireann teachtaireachtaí ar aghaidh. Athsheoltóir dá chuid féin a
thabhairt leat, sin an bealach is fearr le dul níos faide. Splancáil bord mar athsheoltóir sa
[splancálaí](/firmware/flasher/), ansin tabhair do réamhshocrú, ainm agus pasfhocal riaracháin
nua dó. Tá na céimeanna sa [treoir athsheoltóra](/repeater-guide/#config).

Cuir é chomh hard agus is féidir leat: ar chuaille pubaill, ar chrann nó ar chnoc. Tugann
banc cumhachta nó ceallra cumhacht dó.

Coinníonn do nóid féin a ngnáthshocruithe. Bíonn tú ar an mogalra arís
chomh luath agus a bhíonn ceann d'athsheoltóirí an mhogalra in aice leat.

- **Réigiún.** Cuireann athsheoltóir nua teachtaireachtaí ar aghaidh gan réigiún. An seolann
  aip duine éigin le réigiún, mar réigiún réamhshocraithe nó ar an gcainéal? Cuir an réigiún
  sin leis an athsheoltóir, nó glan é san aip.
- **Am craolta.** Clóscríobh `set dutycycle 10`. Tosaíonn athsheoltóir ag 50%, agus is é 10%
  an teorainn san Eoraip sa bhanda seo.

Briseann athsheoltóir a bhogann na bealaí a d'fhoghlaim do nóid. Athshocraigh an chonair chuig
teagmhálaí san aip, nó úsáid cainéal.

Coinníonn [freastalaí seomra](/guides/room-server/) na 32 phostáil is déanaí do dhaoine
a bhí as raon. Ní athsheolann sé de réir réamhshocraithe.

## Mód Athsheolta {#repeat-mode}

Nuair atá Mód Athsheolta ar siúl, cuireann compánach teachtaireachtaí ar aghaidh freisin. Tá
sé ann ó dhochtearraí 1.13 i leith. Ní oibríonn sé ach ar 3 mhinicíocht: 433.000, 869.495 agus
918.000 MHz. San Eoraip, ní oireann ach 869.495 MHz. Tá 433.000 díreach faoi bhun an bhanda
saor ó cheadúnas. Tá teorainn an-dian ar 918 i gcuid mhór den Eoraip.

Úsáid é mar rogha dheireanach, mar gheall ar a theorainneacha:

- **Fágann tú an mogalra.** Ní úsáideann aon réamhshocrú Eorpach 869.495 MHz. Aistríonn gach
  duine sa ghrúpa go dtí na 4 luach raidió céanna, agus ar ais ina dhiaidh sin.
- **Úsáid leithead banda 62.5 nó 125 kHz.** Téann 250 kHz thar imeall an bhanda. Ritheann an
  banda ó 869.4 go 869.65 MHz.
- **Tá Mód Athsheolta ar siúl ag nód amháin ar a laghad.**
- **Coinnigh an grúpa beag.** Ní chuireann na dochtearraí teorainn le cé chomh fada a
  chuirtear teachtaireacht ar aghaidh.
- **Seol beagán.** Is é 10% den am an teorainn dhlíthiúil. Ní stopann compánach thú roimh 50%.

## Déan tástáil sa bhaile {#test}

Socraigh gach rud sula n-imíonn tú. Scar ó na daoine eile agus féach cá stopann na
teachtaireachtaí. Luchtaigh gach nód agus pacáil ceallra breise.

## Éigeandálaí {#emergencies}

Ná bí ag brath ar MeshCore chun cabhair a iarraidh: b'fhéidir nach mbeidh aon duine i raon, agus
níl ar aon duine a bheith ag éisteacht. Sna sléibhte, iompair rabhchán aimsithe pearsanta (PLB).
Ar muir, iompair PLB agus raidió VHF.

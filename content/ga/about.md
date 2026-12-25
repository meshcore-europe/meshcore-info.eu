---
title: Cad é MeshCore?
lead: Seolann MeshCore teachtaireachtaí téacs thar raidió, ó nód go nód. Oibríonn sé gan an t-idirlíon agus gan síntiús.
description: Seolann MeshCore teachtaireachtaí téacs trí raidió LoRa, ó nód go nód, gan an t-idirlíon ná síntiús. Cineálacha nód, ródú, criptiú agus an banda 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

Is bogearraí saor in aisce é MeshCore do raidiónna beaga LoRa. Is teicníc raidió é LoRa
a sheolann beagán sonraí thar achair fhada, ar fhíorbheagán cumhachta. *Nód* a thugtar ar raidió
a bhfuil MeshCore air. Péireálann tú é leis an aip ar do ghuthán nó ar do ríomhaire glúine, nó úsáideann tú
a scáileán agus a mhéarchlár féin. Ansin seolann sé téacs chuig daoine atá ciliméadair uait. Níl aon túr, ródaire ná soláthraí sa lár.

Bogearraí foinse oscailte atá iontu. Forbraítear iad ag [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) faoin gceadúnas MIT.

## Cad nach bhfuil i MeshCore {#not}

An bhfuil raidió nua duit? Seo na rudaí is minice a mbíonn daoine ag súil leo ó MeshCore, agus nach ndéanann sé.

- **Ní hé an t-idirlíon ná guthán atá ann.** Seolann MeshCore teachtaireachtaí gearra téacs, thart ar fhad teachtaireachta téacs ar do ghuthán. Níl glór, grianghraif, físeáin ná suíomhanna gréasáin ann, agus ní féidir leat gnáthuimhir ghutháin a shroicheadh.
- **Ní seirbhís éigeandála atá ann.** Ní gheallann aon seirbhís éigeandála go n-éistfidh sí ar an mogalra. Tá a fhios againn gur féidir leis an mogalra oibriú. Níl a fhios ag aon duine an oibreoidh sé in éigeandáil.
- **Níl sé láithreach, agus níl sé i ngach áit.** Léimeann teachtaireacht ó raidió go raidió. D'fhéadfadh sí cúpla soicind a thógáil, nó gan teacht ar chor ar bith. Braitheann sé ar na hathsheoltóirí timpeall ort an dtéann sí tríd. Braitheann sé freisin ar airde, ar fhoirgnimh agus ar d'aeróg. Is minic nach sroicheann raidió beag istigh duine ar bith; is féidir le hathsheoltóir ar dhíon ciliméadair a shroicheadh.
- **Ní seirbhís í a chuireann duine éigin ar fáil duit.** Níl soláthraí, deasc chabhrach ná gealltanas clúdaigh ann. Tá an mogalra ann san áit ar chuir daoine ón bpobal athsheoltóirí in airde.
- **Níl gach rud air príobháideach.** Tá teachtaireachtaí díreacha criptithe. Ach is féidir le duine ar bith Public agus na cainéil haischlibe a léamh. Feiceann gach duine laistigh de raon ainm do nóid agus an suíomh a roinneann tú. Tuairiscíonn [breathnóirí](/network/) an méid a chloiseann siad do léarscáileanna poiblí. Míníonn an [chuid faoi chriptiú](#encryption) cad a fhanann príobháideach.
- **Níl sé gan teorainn.** Roinneann gach duine i gceantar cainéal raidió amháin. Cuireann na rialacha don [bhanda 868 MHz](#band) teorainn le cé chomh fada is féidir le gach raidió seoladh. Tógann gach teachtaireacht am craolta ó gach duine eile. Mar sin cuireann botanna, fógraí minice agus teachtaireachtaí tástála moill ar an mogalra do chách.
- **Ní Meshtastic atá ann.** Córas eile is ea Meshtastic a oibríonn ar na boird chéanna, nach mór. Ní féidir leis an dá chóras labhairt le chéile.

## An mogalra i nóiméad {#mesh}

Sroicheann raidió LoRa amháin cúpla ciliméadar i mbaile, agus i bhfad níos faide ó chnoc nó ó dhíon. Le dul níos faide, cuireann raidiónna teachtaireachtaí ar aghaidh dá chéile: sin *mogalra*. In MeshCore, is iad raidiónna ar a dtugtar *athsheoltóirí* a chuireann ar aghaidh iad. Nuair a chloiseann athsheoltóir teachtaireacht, seolann sé arís í, ionas gur féidir léi réigiún iomlán a thrasnú.

Ní le haon duine an mogalra. Is le duine éigin sa phobal gach nód agus gach athsheoltóir. Sroicheann an mogalra chomh fada agus a shroicheann a gcuid athsheoltóirí.

## Na cineálacha nód {#roles}

Roghnaíonn tú cén cineál nóid a bheidh ann nuair a shuiteálann tú MeshCore air. Is compánach é do chéad nód. Seachas na 3 cinn thíos, tá nód braiteora ann freisin, a thomhaiseann rudaí: féach [cad chuige a n-úsáideann daoine é](#uses).

**Compánach.** Do raidió féin. Nascann tú é leis an aip MeshCore ar do ghuthán nó ar do ríomhaire glúine trí Bluetooth nó USB; tá a scáileán agus a mhéarchlár féin ag cuid acu. San aip a léann agus a chlóscríobhann tú. Coinníonn an compánach do theagmhálaithe agus do chainéil, agus na teachtaireachtaí a tháinig nuair nach raibh an aip nasctha. Ní chuireann compánach teachtaireachtaí daoine eile ar aghaidh.

**Athsheoltóir.** Raidió in áit ard a chuireann teachtaireachtaí ar aghaidh do chách. Ritheann a bhformhór ar chumhacht na gréine. Ní theastaíonn do cheann féin uait ach san áit nach sroicheann an mogalra fós. Níl aip dá chuid féin aige. Socraíonn tú é trí USB, nó logálann tú isteach le pasfhocal agus bainistíonn tú é thar an raidió. Taispeánann an [treoir athsheoltóra](/repeater-guide/) conas é sin a dhéanamh.

**Freastalaí seomra.** Clár beag teachtaireachtaí ar an mogalra. Nuair a logálann tú isteach, faigheann tú na postálacha a chaill tú agus tú as raon, suas leis an 32 is déanaí. Ní choinníonn sé iad ach sa chuimhne, mar sin glanann atosú nó gearradh cumhachta iad. Úsáideann grúpa áitiúil ceann le haghaidh fógraí.

## Conas a aimsíonn teachtaireacht a bealach {#routing}

Tá eochair rúnda agus eochair phoiblí ag gach nód. Is í an eochair phoiblí a aitheantas. Fógraíonn nód é féin le *fógra*: paicéad sínithe lena ainm agus, más mian leat, a shuíomh. Nochtann duine i measc do theagmhálaithe tar éis d'fhógra uaidh thú a shroicheadh, nó nuair a scanálann tú a chód QR. Tá cnaipe san aip chun do cheann féin a sheoladh.

Téann do chéad teachtaireacht chuig teagmhálaí amach mar *thuile*. Gach athsheoltóir a chloiseann í, cuireann sé ar aghaidh í uair amháin. Cuireann sé a ID gearr féin léi ar an mbealach. Tugann an freagra an liosta sin d'IDanna ar ais. Ón am sin ar aghaidh, leanann do theachtaireachtaí chuig an teagmhálaí sin an chonair a taifeadadh. Ní sheolann ach na hathsheoltóirí atá uirthi. Nuair a bhristear an chonair, seolann an aip tuile arís. Tá a chonair féin ag gach treo. Mar sin is féidir le do theachtaireachtaí agus leis na freagraí dul trí athsheoltóirí éagsúla.

Deimhníonn an faighteoir gach teachtaireacht dhíreach, agus marcálann d'aip ansin í mar sheachadta. Uaireanta ní chailltear ach an deimhniú ar an mbealach ar ais. Tá do theachtaireacht léite ag an duine eile cheana féin agus d'aip fós ag fanacht.

Níl seoladh aonair ag teachtaireachtaí chuig cainéal, mar sin téann siad amach mar thuile i gcónaí. Ní dheimhníonn aon duine iad: ní fheiceann tú cé a fuair teachtaireacht, agus cailleann nód atá as raon í go deo. Ní choinníonn ach [freastalaí seomra](#roles) postálacha le haghaidh ar ball.

Cuimhníonn athsheoltóirí ar an méid a chuir siad ar aghaidh le déanaí. Caitheann siad uathu cóipeanna a thagann arís ar bhealach eile. Is féidir le teachtaireacht dul trí suas le 64 athsheoltóir, nó 32 nuair a úsáideann an réamhshocrú IDanna 2 bheart.

## Cé chomh fada a théann teachtaireacht {#reach}

Is nóid iad breathnóirí a thuairiscíonn an méid a chloiseann siad do [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Léiríonn a dtuairiscí cé chomh fada a théann teachtaireachtaí i ndáiríre. Is ón 25 Nollaig 2026 na huimhreacha seo.

Chuala na breathnóirí thart ar 590,000 paicéad éagsúil in 24 uair an chloig, ó 38 tír. Ar an gcainéal Public amháin, scríobh daoine 7,500 go 9,500 teachtaireacht in aghaidh an lae an tseachtain roimhe sin.

Tá formhór na nasc gearr. Tá níos mó ná leath de na naisc idir 2 nód níos giorra ná 20 km, agus tá 9 as 10 níos giorra ná 100 km. Sroicheann an nasc is faide ón Ísiltír a oibríonn sa dá threo 149 km, isteach sa Ghearmáin.

Tagann formhór na bpaicéad tar éis cúpla léim. Is céim amháin í léim ó athsheoltóir amháin go dtí an chéad cheann eile. Cloistear leath de na fógraí ar fad laistigh de 4 léim, agus 9 as 10 laistigh de 8.

Mar sin sroicheann tú do bhaile féin agus do réigiún féin, agus uaireanta an tír béal dorais. Ní dhéanann tú comhrá leis an taobh eile den Eoraip, agus is d'aon ghnó é sin: coinníonn [réigiúin](/guides/settings/) teachtaireachtaí áitiúil, rud a fhágann am craolta ag na daoine in aice láimhe.

## Criptiú agus príobháideacht {#encryption}

Tá do theachtaireachtaí díreacha criptithe ó cheann go ceann: ní féidir ach leatsa agus leis an duine eile iad a léamh. Ní fheiceann athsheoltóir cé dó an paicéad ach mar leid 1 bheart.

Tá cainéil criptithe le heochair roinnte, mar sin is iad na daoine a bhfuil an eochair sin acu a fhéadann iad a léamh:

- **Public**: tá sé socraithe ar gach compánach. Tá a eochair foilsithe, mar sin is féidir le duine ar bith é a léamh.
- **Cainéil haischlibe**, ar nós `#utrecht`: faigheann siad a n-eochair óna n-ainm. Is féidir le duine ar bith a bhfuil an t-ainm ar eolas aige dul isteach iontu, mar sin caith leo mar chainéil phoiblí freisin.
- **Cainéil phríobháideacha**: úsáideann siad eochair randamach a roinneann tú féin, mar shampla mar chód QR.

Is gnáththéacs é ainm an tseoltóra i dteachtaireacht chainéil. Ní sheiceálann aon ní é, mar sin
is féidir le duine ar bith ag a bhfuil an eochair scríobh faoi ainm ar bith. Síníonn an seoltóir teachtaireacht dhíreach
lena eochair féin, mar sin tá a fhios agat ansin cé a scríobh í.

Tá fógraí sínithe ach níl siad criptithe. Feiceann gach duine laistigh de raon ainm do nóid, agus a shuíomh má roinneann tú é. Roghnaigh ainm nach ndeir níos mó ná mar is mian leat.

## An banda 868 MHz san Eoraip {#band}

San Eoraip úsáideann MeshCore cuid bheag den bhanda 868 MHz, ar féidir le duine ar bith é a úsáid gan cheadúnas. Is éard is *réamhshocrú* ann tacar réidh de luachanna raidió. Úsáideann an ceann Eorpach, EU/UK (Narrow), 869.618 MHz le cainéal 62.5 kHz. Tá sé san fhobhanda 869.40-869.65 MHz, a cheadaíonn suas le 500 mW e.r.p. Ní féidir le gléas craoladh ann ach 10% den am ar a mhéad. Tá na sonraí agus na teorainneacha de réir tíre i [gcuid dhlíthiúil an treoraí athsheoltóra](/repeater-guide/#legal).

Úsáideann gach duine i gceantar an réamhshocrú céanna, nó ní chloiseann a gcuid raidiónna a chéile. Úsáideann roinnt tíortha agus réigiún leagan eile: tá a fhios ag do [ghrúpa áitiúil](/community/) cén ceann.

## Cad chuige a n-úsáideann daoine é {#uses}

- Fanacht i dteagmháil ar shiúlóidí, ar muir agus ag féilte, áit a bhfuil an líonra móibíleach
  plódaithe nó nach bhfuil sé ann ar chor ar bith. Oibríonn sé seo freisin
  [gan athsheoltóir](/guides/without-a-repeater/).
- Cainéal cúltaca do theaghlach nó do chomharsana nuair a theipeann ar an leictreachas nó ar na líonraí móibíleacha.
  Ar 28 Aibreán 2025, chaill an Spáinn agus an Phortaingéil an leictreachas, in áiteanna ar feadh
  suas le 20 uair an chloig. Taispeánann [Nuair a bhíonn an leictreachas imithe ar feadh laethanta](/guides/power-cut/)
  cad ba cheart duit a shocrú sula dtarlaíonn sé sin.
- Cúltaca d'údaráis áitiúla nuair a theipeann ar a ngnáthlíonraí. In
  Amstardam, thástáil [Waag agus an chathair](https://waag.org/en/project/nodenet/)
  é seo ó Nollaig 2025 go Bealtaine 2026, le 30 nód MeshCore a bhí ag
  cónaitheoirí ina dtithe féin.
  In Drenthe, chuir an [réigiún sábháilteachta agus 2 chomhlacht](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  athsheoltóir ar an túr teilifíse ag Hoogersmilde chun é a thástáil.
- Comhrá áitiúil ar raidiónna is le daoine féin.
- Foireann chuardaigh agus tarrthála a choinneáil i dteagmháil áit nach bhfuil líonra móibíleach ann.
  Cuireann MeshCore SAR, aip phobail atá ar [Tionscadail](/projects/), léarscáileanna agus
  suíomhanna roinnte leis.
- Láthair iargúlta a sheiceáil ón mbaile. Tuairiscíonn athsheoltóirí agus nóid braiteora
  voltas a gceallraí agus léamha eile nuair a iarrann tú orthu.
- Súil a choinneáil ar bhraiteoir. Ritheann nód braiteora dochtearraí tomhais
  MeshCore. Coinníonn sé stair de voltas a cheallraí. Logáil isteach mar riarthóir, agus
  tabharfaidh sé rabhadh duit nuair a bhíonn an ceallra ag ídiú. Le do chód féin, cuireann tú
  rabhaidh do léamha eile leis.
- Rud éigin i bhfad uait a chasadh air nó as, mar shampla caidéal. Le do chód féin, cuireann tú é sin
  le dochtearraí an bhraiteora.
- Turgnaimh a dhéanamh le raidió, aeróga, fuinneamh gréine agus bogearraí foinse oscailte.

Tá roinnt údarás ag tógáil nó ag tástáil cúltaca bunaithe ar MeshCore. Sheiceálamar
na samplaí seo i mí na Samhna 2026.

- Ghearr Cioclón Gabrielle gach cumarsáid i dTairāwhiti, sa Nua-Shéalainn. I
  Meán Fómhair 2025, d'ainmnigh bainistíocht éigeandála an réigiúin MeshCore mar
  [cheann de 6 bhealach cúltaca ar a laghad chun cumarsáid a dhéanamh](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Bhí sí ag tógáil athsheoltóirí gréine freisin mar chnámh droma.
- Tá ceantar Bad Kissingen sa Ghearmáin
  [ag tógáil líonra téacs ar MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  d'údaráis, do sheirbhísí éigeandála agus do láithreacha ríthábhachtacha. Nascann na stáisiúin
  dóiteáin ar dtús.
- Vótáil comhairle Hilversum, san Ísiltír,
  [34 in aghaidh 1 ar son trialach](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  le hathsheoltóir ar thúr halla an bhaile. Déanfaidh an bardas
  [measúnú air i bhfómhar 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- Tá 2 réigiún sábháilteachta san Ísiltír, a eagraíonn an fhreagairt ar ghéarchéim,
  ag triail MeshCore:
  [Limburg Theas](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  agus [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Deir Drenthe go bhfuil sé róluath a rá conas nó cathain a d'fhéadfadh sé é a úsáid.
- In Dalfsen, san Ísiltír freisin, reáchtálann oibrithe deonacha
  [tionscadal píolótach in éineacht leis na bardais](https://noodnetoverijssel.nl/).
  Úsáideann siad raidió gutha ar dtús agus MeshCore mar dhara ciseal don téacs.

Níl a fhios ag aon duine an oibreoidh an mogalra in aice leat in éigeandáil.

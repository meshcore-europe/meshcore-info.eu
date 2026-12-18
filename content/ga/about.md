---
title: Cad é MeshCore?
lead: Seolann MeshCore teachtaireachtaí téacs thar raidió, ó nód go nód. Oibríonn sé gan an t-idirlíon agus gan síntiús.
description: Seolann MeshCore teachtaireachtaí téacs trí raidió LoRa, ó nód go nód, gan an t-idirlíon ná síntiús. Cineálacha nód, ródú, criptiú agus an banda 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6097329d'
  seeded: '2026-12-18'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', 'f5ffff93', '84186b5b', '99466d49', 'f8008f48', 'e6b1bf13', 'be4643ed']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '681d55b9', '4d086e7e', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', 'deaadc06', '523a2859', 'da56063f', 'fad1588e', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '0c4d0dd2', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc', '02f1fe2f', '875afc9c']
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

## Na 3 chineál nóid {#roles}

Roghnaíonn tú cén cineál nóid atá ann nuair a chuireann tú na dochtearraí air. Is compánach é do chéad nód.

**Compánach.** Do raidió féin. Nascann tú é leis an aip MeshCore ar do ghuthán nó ar do ríomhaire glúine trí Bluetooth nó USB; tá a scáileán agus a mhéarchlár féin ag cuid acu. San aip a léann agus a chlóscríobhann tú. Coinníonn an compánach do theagmhálaithe agus do chainéil, agus na teachtaireachtaí a tháinig nuair nach raibh an aip nasctha. Ní chuireann compánach teachtaireachtaí daoine eile ar aghaidh.

**Athsheoltóir.** Raidió in áit ard a chuireann teachtaireachtaí ar aghaidh do chách. Ritheann a bhformhór ar chumhacht na gréine. Ní theastaíonn do cheann féin uait ach san áit nach sroicheann an mogalra fós. Níl aip dá chuid féin aige. Socraíonn tú é trí USB, nó logálann tú isteach le pasfhocal agus bainistíonn tú é thar an raidió. Taispeánann an [treoir athsheoltóra](/repeater-guide/) conas é sin a dhéanamh.

**Freastalaí seomra.** Clár beag teachtaireachtaí ar an mogalra. Nuair a logálann tú isteach, faigheann tú na postálacha a chaill tú agus tú as raon, suas leis an 32 is déanaí. Ní choinníonn sé iad ach sa chuimhne, mar sin glanann atosú nó gearradh cumhachta iad. Úsáideann grúpa áitiúil ceann le haghaidh fógraí.

## Conas a aimsíonn teachtaireacht a bealach {#routing}

Tá eochair rúnda agus eochair phoiblí ag gach nód. Is í an eochair phoiblí a aitheantas. Fógraíonn nód é féin le *fógra*: paicéad sínithe lena ainm agus, más mian leat, a shuíomh. Nochtann duine i measc do theagmhálaithe tar éis d'fhógra uaidh thú a shroicheadh, nó nuair a scanálann tú a chód QR. Tá cnaipe san aip chun do cheann féin a sheoladh.

Téann do chéad teachtaireacht chuig teagmhálaí amach mar *thuile*. Gach athsheoltóir a chloiseann í, cuireann sé ar aghaidh í uair amháin. Cuireann sé a ID gearr féin léi ar an mbealach. Tugann an freagra an liosta sin d'IDanna ar ais. Ón am sin ar aghaidh, leanann do theachtaireachtaí chuig an teagmhálaí sin an chonair a taifeadadh. Ní sheolann ach na hathsheoltóirí atá uirthi. Nuair a bhristear an chonair, seolann an aip tuile arís. Tá a chonair féin ag gach treo. Mar sin is féidir le do theachtaireachtaí agus leis na freagraí dul trí athsheoltóirí éagsúla.

Deimhníonn an glacadóir gach teachtaireacht dhíreach. Le chéad teachtaireacht, taistealaíonn an deimhniú leis an gconair agus téann sé ar ais mar thuile. Ina dhiaidh sin, leanann sé an chonair ar ais. Ní mharcálann d'aip go bhfuil teachtaireacht tagtha ach nuair a shroicheann an deimhniú thú. Mar sin, b'fhéidir go bhfuil sí léite ag an duine eile agus d'aip fós ag fanacht. Sa chás sin, cailleadh an deimhniú, nó bhí an comhartha ar an mbealach ar ais rólag.

Níl baint ag fógraí leis an ródú. Cuireann athsheoltóirí tuilte ar aghaidh agus leanann siad conairí
gan fiú fógra amháin a chloisteáil. Ní dhéanann fógra, nó cód QR, ach thú a chur
le teagmhálaithe duine éigin. Teastaíonn d'eochair phoiblí uathu chun teachtaireacht dhíreach a sheoladh chugat.

Níl seoladh aonair ag teachtaireachtaí chuig cainéal, mar sin téann siad amach mar thuile i gcónaí. Ní dheimhníonn aon duine iad: ní fheiceann tú cé a fuair teachtaireacht, agus cailleann nód atá as raon í go deo. Ní choinníonn ach [freastalaí seomra](#roles) postálacha le haghaidh ar ball.

Cuimhníonn athsheoltóirí ar an méid a chuir siad ar aghaidh le déanaí. Caitheann siad uathu cóipeanna a thagann arís ar bhealach eile. Is féidir le teachtaireacht dul trí suas le 64 athsheoltóir, nó 32 nuair a úsáideann an réamhshocrú IDanna 2 bheart.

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

San Eoraip, úsáideann MeshCore cuid bheag den bhanda 868 MHz atá ar fáil do chách gan cheadúnas. Tá a réamhshocrú raidió Eorpach, EU/UK (Narrow), ar 869.618 MHz ar chainéal 62.5 kHz. Tá sé sin laistigh den fhobhanda 869.40-869.65 MHz, a cheadaíonn suas le 500 mW e.r.p. Ní fhéadann gléas seoladh ansin ach ar feadh 10% den am ar a mhéad. Tá na sonraí agus na teorainneacha in aghaidh na tíre sa [chuid dhlíthiúil den treoir athsheoltóra](/repeater-guide/#legal).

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

## Cá as a dtagann na sonraí {#data}

Lorgaíonn an cuardach ar an leathanach [grúpaí áitiúla](/community/) áiteanna i gcóip de
na liostaí saor in aisce d'áiteanna agus de chóid phoist ó [GeoNames](https://www.geonames.org/),
faoin gceadúnas
[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Tá an chóip ar
an suíomh seo. Ní fhágann do chuardach do ghléas riamh, agus ní théann aon iarratas chuig
GeoNames.

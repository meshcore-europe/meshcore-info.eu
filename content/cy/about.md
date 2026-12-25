---
title: Beth yw MeshCore?
lead: Mae MeshCore yn anfon negeseuon testun dros y radio, o nod i nod. Mae'n gweithio heb y rhyngrwyd a heb danysgrifiad.
description: Mae MeshCore yn anfon negeseuon testun drwy radio LoRa, o nod i nod, heb y rhyngrwyd na thanysgrifiad. Mathau o nodau, llwybro, amgryptio a'r band 868 MHz.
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

Meddalwedd am ddim ar gyfer radios LoRa bach yw MeshCore. Mae LoRa yn dechneg radio
sy'n anfon symiau bach o ddata dros bellteroedd hir, ar ychydig iawn o bŵer. *Nod* yw'r enw
ar radio gyda MeshCore. Wedi'i baru â'r ap ar dy ffôn neu dy liniadur, neu â'i
sgrin a'i fysellfwrdd ei hun, mae'n anfon testun at bobl gilometrau i ffwrdd. Does dim mast, llwybrydd na darparwr yn y canol.

Cod agored yw'r feddalwedd. Mae'r datblygwyr yn gweithio arni yn
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore) dan drwydded MIT.

## Beth nad yw MeshCore {#not}

Wyt ti'n newydd i radio? Dyma'r pethau mae pobl yn eu disgwyl amlaf gan MeshCore, ond nad yw'n eu gwneud.

- **Nid y rhyngrwyd na ffôn yw MeshCore.** Mae MeshCore yn anfon negeseuon testun byr,
  tua hyd neges destun ar dy ffôn. Dim llais, lluniau, fideo
  na gwefannau, a fedri di ddim cyrraedd rhif ffôn arferol.
- **Nid gwasanaeth brys yw e.** Does dim gwasanaeth brys yn addo gwrando
  ar y rhwyll. Rydyn ni'n gwybod bod y rhwyll yn gallu gweithio. Does neb yn gwybod
  a yw'n gweithio mewn argyfwng.
- **Dyw e ddim yn syth, a dyw e ddim ym mhobman.** Mae neges yn neidio o radio i
  radio a gall gymryd ychydig eiliadau, neu beidio cyrraedd o gwbl. Mae cyrraedd ai
  peidio yn dibynnu ar yr ailadroddyddion o dy gwmpas, ar uchder, adeiladau a dy
  antena. Yn aml, dyw radio bach dan do ddim yn cyrraedd neb; mae ailadroddydd ar do
  yn cyrraedd cilometrau.
- **Nid gwasanaeth mae rhywun yn ei redeg i ti yw e.** Does dim darparwr, dim
  desg gymorth a dim addewid o ddarpariaeth. Mae'r rhwyll yn bodoli lle mae pobl yn
  y gymuned wedi codi ailadroddyddion.
- **Dyw popeth arno ddim yn breifat.** Mae negeseuon uniongyrchol wedi'u hamgryptio,
  ond gall unrhyw un ddarllen Public a'r sianeli hashnod. Mae enw dy nod a'r
  safle rwyt ti'n ei rannu i'w gweld gan bawb o fewn cyrraedd.
  Mae [arsylwyr](/network/) yn adrodd yr hyn maen nhw'n ei glywed i fapiau cyhoeddus. Mae'r
  [adran amgryptio](#encryption) yn esbonio beth sy'n aros yn breifat.
- **Dyw e ddim yn ddiderfyn.** Mae pawb mewn ardal yn rhannu un sianel radio, ac
  mae rheolau'r [band 868 MHz](#band) yn cyfyngu ar ba mor hir y caiff pob radio anfon.
  Mae pob neges yn cymryd amser darlledu oddi wrth bawb arall, felly mae botiau, adverts
  aml a negeseuon prawf yn arafu'r rhwyll i bawb.
- **Nid Meshtastic yw e.** System wahanol yw Meshtastic sy'n rhedeg ar
  fyrddau tebyg iawn. Dyw'r ddwy ddim yn gallu siarad â'i gilydd.

## Y rhwyll mewn munud {#mesh}

Mae un radio LoRa yn cyrraedd ychydig gilometrau mewn tref, a llawer ymhellach o fryn neu do. I gyrraedd ymhellach, mae radios yn trosglwyddo negeseuon dros ei gilydd: dyna yw *rhwyll*. Yn MeshCore, radios o'r enw *ailadroddyddion* sy'n gwneud y trosglwyddo. Pan fydd ailadroddydd yn clywed neges, mae'n ei hanfon eto, felly gall y neges groesi rhanbarth cyfan.

Does neb yn berchen ar y rhwyll. Mae pob nod a phob ailadroddydd yn perthyn i rywun yn y gymuned. Mae'r rhwyll yn cyrraedd cyn belled ag y mae eu hailadroddyddion nhw'n cyrraedd.

## Y mathau o nod {#roles}

Rwyt ti'n dewis pa fath o nod fydd e pan fyddi di'n gosod MeshCore arno. Companion yw dy nod cyntaf. Heblaw'r 3 isod mae nod synhwyrydd hefyd, sy'n mesur pethau: edrycha [ar gyfer beth mae pobl yn ei ddefnyddio](#uses).

**Cydymaith.** Dy radio dy hun. Mae'n paru â'r ap MeshCore ar dy ffôn neu dy liniadur dros Bluetooth neu USB. Mae gan rai eu sgrin a'u bysellfwrdd eu hunain. Yn yr ap rwyt ti'n darllen ac yn teipio. Mae'r cydymaith yn cadw dy gysylltiadau a'th sianeli, a'r negeseuon a gyrhaeddodd tra nad oedd yr ap wedi'i gysylltu. Dydy cydymaith ddim yn trosglwyddo negeseuon dros bobl eraill.

**Ailadroddydd.** Radio mewn man uchel sy'n trosglwyddo negeseuon dros bawb. Mae'r rhan fwyaf yn rhedeg ar bŵer solar. Dim ond lle nad yw'r rhwyll yn cyrraedd eto mae angen dy un dy hun arnat ti. Does ganddo ddim ap ei hun. Rwyt ti'n ei osod dros USB, neu'n mewngofnodi â chyfrinair ac yn ei reoli dros y radio. Mae'r [canllaw ailadroddyddion](/repeater-guide/) yn dangos sut.

**Gweinydd ystafell.** Bwrdd negeseuon bach ar y rhwyll. Pan fyddi di'n mewngofnodi, byddi di'n cael y negeseuon a gollaist ti tra oeddet ti allan o gyrraedd, hyd at y 32 diwethaf. Dim ond yn y cof mae'n eu cadw, felly mae ailgychwyn neu doriad pŵer yn eu dileu. Mae grŵp lleol yn defnyddio un ar gyfer cyhoeddiadau.

## Sut mae neges yn canfod ei ffordd {#routing}

Mae gan bob nod allwedd gyfrinachol ac allwedd gyhoeddus. Yr allwedd gyhoeddus yw ei hunaniaeth. Mae nod yn ei gyhoeddi ei hun gyda *hysbyseb*: pecyn wedi'i lofnodi sy'n cynnwys ei enw ac, os wyt ti'n dewis, ei leoliad. Mae rhywun yn ymddangos yn dy gysylltiadau ar ôl i un o'u hysbysebion dy gyrraedd, neu pan fyddi di'n sganio eu cod QR. Mae gan yr ap fotwm i anfon dy hysbyseb dy hun.

Mae dy neges gyntaf at gyswllt yn mynd allan fel *gorlif*. Mae pob ailadroddydd
sy'n ei chlywed yn ei hanfon ymlaen unwaith, ac yn ychwanegu ei ID byr ei hun wrth fynd. Mae'r ateb
yn dod â'r rhestr honno o IDs yn ôl. O hynny ymlaen, mae dy negeseuon at y cyswllt hwnnw
yn dilyn y llwybr a gofnodwyd, a dim ond yr ailadroddyddion arno sy'n anfon. Pan fydd y llwybr
yn torri, mae'r ap yn anfon gorlif eto. Mae gan bob cyfeiriad ei lwybr ei hun, felly
gall dy negeseuon a'r atebion fynd drwy ailadroddyddion gwahanol.

Mae'r derbynnydd yn cadarnhau pob neges uniongyrchol, ac wedyn mae dy ap yn ei marcio fel un sydd wedi cyrraedd. Weithiau dim ond y cadarnhad sy'n mynd ar goll ar y ffordd yn ôl. Mae'r person arall eisoes wedi darllen dy neges tra bod dy ap yn dal i aros.

Does gan negeseuon at sianel ddim un cyfeiriad, felly maen nhw bob amser yn gorlifo. Does neb
yn eu cadarnhau: dwyt ti ddim yn gweld pwy gafodd un, ac mae nod y tu hwnt i gyrraedd yn ei
cholli am byth. Dim ond [gweinydd ystafell](#roles) sy'n cadw negeseuon tan wedyn.

Mae ailadroddyddion yn cofio beth maen nhw wedi'i anfon ymlaen yn ddiweddar. Maen nhw'n gollwng copïau sy'n cyrraedd eto ar hyd llwybr arall. Gall neges groesi hyd at 64 ailadroddydd, neu 32 pan fo'r rhagosodiad yn defnyddio IDs 2 beit.

## Pa mor bell mae neges yn cyrraedd {#reach}

Nodau sy'n adrodd yr hyn maen nhw'n ei glywed i [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) yw arsylwyr. Mae eu hadroddiadau'n dangos pa mor bell mae negeseuon yn cyrraedd yn ymarferol. Mae'r ffigurau hyn o 25 Rhagfyr 2026.

Clywodd yr arsylwyr tua 590,000 o becynnau gwahanol mewn 24 awr, o 38 gwlad. Ar y sianel Public yn unig, ysgrifennodd pobl rhwng 7,500 a 9,500 o negeseuon y dydd yn ystod yr wythnos flaenorol.

Mae'r rhan fwyaf o ddolenni'n fyr. Mae mwy na hanner y dolenni rhwng 2 nod yn fyrrach na 20 km, ac mae 9 o bob 10 yn fyrrach na 100 km. Mae'r ddolen hiraf o'r Iseldiroedd sy'n gweithio i'r ddau gyfeiriad yn cyrraedd 149 km, i mewn i'r Almaen.

Mae'r rhan fwyaf o becynnau'n cyrraedd ar ôl ychydig o neidiau. Un cam o un ailadroddydd i'r nesaf yw naid. Mae hanner yr holl adverts yn cael eu clywed o fewn 4 naid, a 9 o bob 10 o fewn 8.

Felly rwyt ti'n cyrraedd dy dref a dy ranbarth, ac weithiau'r wlad drws nesaf. Dwyt ti ddim yn sgwrsio â phen arall Ewrop, ac mae hynny'n fwriadol: mae [rhanbarthau](/guides/settings/) yn cadw negeseuon yn lleol, sy'n gadael amser ar yr awyr i'r bobl gerllaw.

## Amgryptio a phreifatrwydd {#encryption}

Mae dy negeseuon uniongyrchol wedi'u hamgryptio o'r naill ben i'r llall: dim ond ti a'r person arall sy'n gallu eu darllen. Dim ond fel awgrym 1 beit mae ailadroddydd yn gweld i bwy mae pecyn yn mynd.

Mae sianeli wedi'u hamgryptio ag allwedd a rennir, felly mae pwy sy'n gallu eu darllen yn dibynnu ar bwy sydd â'r allwedd honno:

- **Public**: mae'r sianel hon wedi'i gosod ar bob cydymaith. Mae ei hallwedd wedi'i chyhoeddi, felly gall unrhyw un ei darllen.
- **Sianeli hashnod**, fel `#utrecht`: mae eu hallwedd yn dod o'u henw. Gall unrhyw un sy'n gwybod yr enw ymuno, felly ystyria nhw'n gyhoeddus hefyd.
- **Sianeli preifat**: maen nhw'n defnyddio allwedd ar hap rwyt ti'n ei rhannu dy hun, er enghraifft fel cod QR.

Testun plaen yw enw'r anfonwr mewn neges sianel. Does dim byd yn ei wirio, felly
gall unrhyw un sydd â'r allwedd ysgrifennu dan unrhyw enw. Mae neges uniongyrchol wedi'i llofnodi ag
allwedd yr anfonwr, felly gyda honno rwyt ti'n gwybod pwy a'i hysgrifennodd.

Mae hysbysebion wedi'u llofnodi ond heb eu hamgryptio. Gall pawb o fewn cyrraedd weld enw dy nod, a'i leoliad os wyt ti'n ei rannu. Dewisa enw nad yw'n dweud mwy nag rwyt ti eisiau.

## Y band 868 MHz yn Ewrop {#band}

Yn Ewrop, mae MeshCore yn defnyddio rhan fach o'r band 868 MHz, y gall unrhyw un ei ddefnyddio heb drwydded. Set barod o werthoedd radio yw *rhagosodiad* (preset). Mae'r un Ewropeaidd, EU/UK (Narrow), yn defnyddio 869.618 MHz gyda sianel 62.5 kHz o led. Mae yn yr is-fand 869.40-869.65 MHz, sy'n caniatáu hyd at 500 mW e.r.p. Yno caiff dyfais drawsyrru am 10% o'r amser ar y mwyaf. Mae [rhan gyfreithiol y canllaw ailadroddyddion](/repeater-guide/#legal) yn rhoi'r manylion a'r terfynau fesul gwlad.

Mae pawb mewn ardal yn defnyddio'r un rhagosodiad, neu ni all eu radios glywed ei gilydd. Mae rhai gwledydd a rhanbarthau yn defnyddio amrywiad: mae dy [grŵp lleol](/community/) yn gwybod pa un.

## I beth mae pobl yn ei ddefnyddio {#uses}

- Cadw mewn cysylltiad ar deithiau cerdded, ar y môr ac mewn gwyliau lle mae'r rhwydwaith symudol
  dan ormod o bwysau neu ddim yno. Mae hyn hefyd yn gweithio
  [heb ailadroddydd](/guides/without-a-repeater/).
- Sianel wrth gefn i deulu neu gymdogion pan fydd y pŵer neu'r rhwydweithiau symudol
  yn methu. Ar 28 Ebrill 2025 collodd Sbaen a Phortiwgal eu pŵer, mewn rhai mannau am
  hyd at 20 awr. Mae [Pan fydd y pŵer i ffwrdd am ddyddiau](/guides/power-cut/)
  yn dangos beth i'w osod cyn i hynny ddigwydd.
- Dull wrth gefn i awdurdodau lleol pan fydd eu rhwydweithiau arferol yn methu. Yn
  Amsterdam, profodd [Waag a'r ddinas](https://waag.org/en/project/nodenet/)
  hyn o fis Rhagfyr 2025 i fis Mai 2026, gyda 30 nod MeshCore yr oedd
  trigolion yn eu cadw gartref.
  Yn Drenthe, rhoddodd y [rhanbarth diogelwch a 2 gwmni](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/)
  ailadroddydd ar y tŵr teledu yn Hoogersmilde i'w brofi.
- Sgwrsio lleol ar radios y mae pobl yn berchen arnyn nhw eu hunain.
- Cadw tîm chwilio ac achub mewn cysylltiad lle does dim rhwydwaith symudol.
  Mae MeshCore SAR, ap cymunedol ar [Prosiectau](/projects/), yn ychwanegu mapiau a
  lleoliadau wedi'u rhannu.
- Gwirio safle anghysbell o adref. Mae ailadroddyddion a nodau synhwyrydd yn rhoi gwybod am
  foltedd eu batri a darlleniadau eraill pan fyddi di'n gofyn.
- Cadw llygad ar synhwyrydd. Mae nod synhwyrydd yn rhedeg cadarnwedd MeshCore ar gyfer mesur
  pethau. Mae'n cadw hanes foltedd ei fatri. Mewngofnoda fel gweinyddwr ac mae'n
  dy rybuddio pan fydd y batri'n mynd yn isel. Rwyt ti'n ychwanegu rhybuddion ar gyfer
  darlleniadau eraill â dy god dy hun.
- Troi rhywbeth ymlaen neu i ffwrdd o bell, fel pwmp. Rwyt ti'n ychwanegu hynny at
  gadarnwedd y synhwyrydd â dy god dy hun.
- Arbrofi gyda radio, antenâu, pŵer solar a meddalwedd cod agored.

Mae rhai awdurdodau'n adeiladu neu'n profi system wrth gefn ar MeshCore. Fe wnaethon ni wirio'r enghreifftiau hyn ym mis Tachwedd 2026.

- Torrodd Seiclon Gabrielle bob cyfathrebu yn Tairāwhiti, Seland Newydd. Ym mis
  Medi 2025, enwodd gwasanaeth rheoli argyfwng y rhanbarth MeshCore yn
  [un o o leiaf 6 ffordd wrth gefn o gyfathrebu](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Roedd y gwasanaeth hefyd yn adeiladu ailadroddyddion solar yn asgwrn cefn.
- Mae ardal Bad Kissingen yn yr Almaen
  [yn adeiladu rhwydwaith testun ar MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  ar gyfer awdurdodau, y gwasanaethau brys a safleoedd hanfodol. Gorsafoedd tân
  sy'n cysylltu gyntaf.
- Yn yr Iseldiroedd,
  [pleidleisiodd cyngor Hilversum 34 i 1 dros dreial](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  gydag ailadroddydd ar dŵr neuadd y dref. Bydd y fwrdeistref
  [yn ei werthuso yn hydref 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- Mae 2 ranbarth diogelwch yn yr Iseldiroedd, sy'n trefnu'r ymateb i argyfwng,
  yn arbrofi gyda MeshCore:
  [De Limburg](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  a [Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Yn ôl Drenthe, mae'n rhy gynnar i ddweud sut neu bryd y gallai ei ddefnyddio.
- Yn Dalfsen, hefyd yn yr Iseldiroedd, mae gwirfoddolwyr
  [yn rhedeg cynllun peilot ochr yn ochr â'r bwrdeistrefi](https://noodnetoverijssel.nl/).
  Maen nhw'n defnyddio radio llais yn gyntaf a MeshCore fel ail haen ar gyfer testun.

Does neb yn gwybod a yw'r rhwyll o dy gwmpas di'n gweithio mewn argyfwng.

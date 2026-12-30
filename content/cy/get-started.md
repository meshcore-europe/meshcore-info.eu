---
title: Dechrau arni
lead: O radio newydd i dy neges gyntaf ar y mesh. Mae angen radio LoRa bach arnat ti, cyfrifiadur i osod MeshCore ar y radio, a ffôn neu liniadur ar gyfer yr ap.
description: Gosoda MeshCore ar dy radio o'r porwr, para'r ap, gosoda'r rhagosodiad radio a'r rhanbarth mae dy ardal yn eu defnyddio, ac anfona dy neges gyntaf.
eyebrow: 6 cham · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Mae'r camau hyn wedi'u hysgrifennu ar gyfer cadarnwedd MeshCore 1.19.0. Yn dy fersiwn di o'r ap, efallai fod gan y dewislenni enwau ychydig yn wahanol.

Mae'r geiriau hyn yn dod yn ôl ym mhob cam:

- Y **bwrdd** yw'r ddyfais LoRa fach rwyt ti'n ei phrynu. Techneg radio yw LoRa sy'n anfon negeseuon byr dros bellter hir ac yn defnyddio ychydig o ynni.
- Y **gadarnwedd** yw'r feddalwedd sy'n rhedeg ar y bwrdd. Yr enw ar ei gosod yno yw **fflachio**.
- Bwrdd â MeshCore arno yw **nod**. Yr enw ar y nod rwyt ti'n anfon dy negeseuon dy hun ohono yw **companion**.
- Nod sy'n anfon negeseuon pobl eraill ymlaen yw **ailadroddydd**.

## 1. Dewisa fwrdd {#device}

Mae'r [dudalen dyfeisiau](/devices/) yn dweud beth mae pob bwrdd yn addas ar ei gyfer. Dewisa un sy'n rhestru companion. Rwyt ti'n ei baru â dy ffôn neu dy liniadur dros Bluetooth neu USB. Mae byrddau â'u sgrin a'u bysellfwrdd eu hunain hefyd, a does dim angen ffôn arnat ti gyda'r rheini.

Cymer y fersiwn ar gyfer 868 MHz. Gyda'r antena yn y blwch gelli di ddechrau'n syth.

Oes Meshtastic ar dy fwrdd nawr? Yna rho MeshCore yn ei le. Wedyn fyddi di ddim yn gallu siarad â nodau Meshtastic mwyach.

{{< callout type="warning" >}}
Cysyllta'r antena yn gyntaf bob tro, a dim ond wedyn tro'r bwrdd ymlaen. Pan fydd radio LoRa yn trawsyrru heb antena, gall y sglodyn dorri.
{{< /callout >}}

## 2. Gosoda MeshCore arno {#flash}

1. Cysyllta'r bwrdd â dy gyfrifiadur gyda chebl USB. Os nad yw dy gyfrifiadur yn gweld y bwrdd, rho gynnig ar gebl arall. Dim ond gwefru mae rhai ceblau'n gallu ei wneud.
2. Agor y [fflachiwr](/firmware/flasher/) yn Chrome, Edge neu Opera.
3. Dewisa dy fwrdd ac yna'r rôl **Cydymaith, Bluetooth**. Os mai dim ond gyda chebl y byddi di'n ei ddefnyddio, dewisa **Cydymaith, USB**.
4. Ar gyfer bwrdd newydd, dewisa **Gosodiad newydd** a phwysa **Cysyllta a fflachia**. Ar rai byrddau, ti sy'n copïo ffeil i'r bwrdd. Wedyn mae'r fflachiwr yn dangos i ti sut mae gwneud hynny.

Os wyt ti eisiau fersiwn mwy newydd yn nes ymlaen, dewisa **Diweddariad**. Felly rwyt ti'n cadw dy gysylltiadau, a hefyd yr allwedd mae eraill yn adnabod dy nod wrthi. Gyda gosodiad newydd rwyt ti'n colli'r ddau.

Os nad yw'n gweithio, edrycha ar [dydy'r fflachiwr gwe ddim yn gweithio](/support/flasher/).

## 3. Gosod yr ap {#app}

Mae ap swyddogol MeshCore ar gael ar gyfer Android, iOS, Windows, macOS a Linux. Ar dudalen [Apiau MeshCore](/apps/) mae pob fersiwn a'i phris. Ar gyfrifiadur does dim rhaid i ti osod dim byd: agor [app.meshcore.nz](https://app.meshcore.nz) yn Chrome neu Edge a chysyllta dy nod â chebl USB.

Rydyn ni hefyd yn hoffi [KiekR](https://kiekr.app/). Gyda'r ap hwnnw rwyt ti'n anfon negeseuon ac yn gweld ar fap ble mae gennyt ti signal. Mae KiekR yn dal mewn beta a dim ond ar gyfer dy ffôn. Mae'r camau nesaf yn ymwneud â'r ap swyddogol.

## 4. Paru dy nod {#pair}

Tro dy nod ymlaen, agor yr ap a chysyllta dros Bluetooth. Os bydd yr ap yn gofyn am PIN, mae ar sgrin dy nod. Os nad oes sgrin gan dy nod, y PIN yw `123456`.

Wedyn rho enw i dy nod. Mae pawb ar y rhwydwaith yn gweld yr enw hwnnw, felly gwell peidio â defnyddio dy enw llawn na dy gyfeiriad.

## 5. Gosoda dy ragosodiad a dy ranbarth {#preset}

Rhaid i dy radio gael yr un gwerthoedd â'r nodau o dy gwmpas, neu dwyt ti'n clywed dim. Dyna yw pwrpas **rhagosodiadau**: mae 1 dewis yn gosod pob gwerth yn iawn. Yng ngosodiadau radio'r ap, dewisa'r rhagosodiad mae pobl yn dy ymyl yn ei ddefnyddio.

{{< presets >}}

Os nad yw dy wlad ar y rhestr, dewisa **EU/UK (Narrow)**. Os yw dy ragosodiad ar goll yn yr ap, gelli di hefyd roi'r gwerthoedd i mewn â llaw.

Mewn rhai ardaloedd mae angen **rhanbarth** arnat ti hefyd. Cod byr yw hwn ar gyfer yr ardal lle mae angen i dy neges fynd, fel `nl` ar gyfer yr Iseldiroedd. Does gan companion newydd ddim un eto. Wedyn gelli di ddarllen beth mae eraill yn ei ysgrifennu, ond dydy ailadroddyddion sy'n edrych ar y rhanbarth ddim yn anfon dy negeseuon ymlaen.

1. Chwilia am dy ardal yn y [gosodiadau a argymhellir](/guides/settings/), neu gofynna i dy [grŵp lleol](/community/) pa god sydd ei angen arnat ti.
2. Rho'r cod hwnnw i mewn yn yr ap fel y rhanbarth diofyn. Mae'r maes yn y gosodiadau arbrofol.

Os nad yw pobl yn dy ymyl yn defnyddio rhanbarthau, gad y maes yn wag.

## 6. Dweud helo {#hello}

1. **Dangosa dy fod ti yno.** Pwysa'r botwm advert yn yr ap a dewisa *flood* (gorlif). Neges fer ag enw dy nod yw *advert*. Mae ailadroddyddion yn ei hanfon ymlaen, fel bod pobl ymhellach i ffwrdd yn gallu dy ychwanegu hefyd.
2. **Ysgrifenna rywbeth yn Public.** Mae'r sianel honno eisoes yn dy ap. Does dim angen cysylltiadau arnat ti, a gall unrhyw un sy'n derbyn dy neges ei darllen.
3. **Rho ychydig o amser i dy restr cysylltiadau.** Dim ond ar ôl derbyn advert o nod rhywun rwyt ti'n ei weld. Yn ddiofyn mae ailadroddyddion yn anfon un bob 47 awr, felly gall dy restr fod yn wag o hyd ar y diwrnod cyntaf.
4. **Ychwanega rywun dy hun.** Mae hynny'n gweithio heb advert hefyd: sgania god QR y nod gyda'r ap. Ar [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) mae ar dudalen pob nod sydd wedi'i glywed yno.
5. **Anfona neges breifat.** Agor gyswllt a theipia dy neges. Rhaid i'r person arall dy gael di fel cyswllt hefyd.
6. **Ychwanega sianel.** Tapia'r 3 dot ar y dde uchaf, dewisa *Add Channel* ac yna *Join a Hashtag Channel*, a theipia'r enw. Ar gyfer prawf, defnyddia `#test`. Mae dy [grŵp lleol](/community/) yn gwybod pa sianeli sydd yn dy ardal di, fel `#nl`.

Hoffet ti gwrdd â'r lleill wyneb yn wyneb hefyd? Edrycha a oes [cyfarfod](/meetings/) yn dy ymyl.

## Pan nad yw rhywbeth yn gweithio {#troubleshooting}

- **Dydy'r ap ddim yn dod o hyd i dy nod, neu mae'r paru'n methu.** Efallai dy fod ti wedi rhoi'r fersiwn USB ar dy fwrdd. Darllena ymlaen yn [Bluetooth a pharu](/support/bluetooth/).
- **Mae dy restr cysylltiadau'n dal yn wag ar ôl 2 ddiwrnod.** Darllena ymlaen yn [dim nodau na chysylltiadau](/support/no-nodes/).
- **Rwyt ti'n darllen pobl eraill, ond does neb yn ateb.** Edrycha yn gyntaf a yw dy ranbarth yn gywir. Darllena ymlaen yn [dydy negeseuon ddim yn cyrraedd](/support/messages/#reach).
- **Rhywbeth arall.** Yn [Help](/support/) mae tudalen ar gyfer pob problem, ac mae dy [grŵp lleol](/community/) yn adnabod y rhwydwaith o dy gwmpas.

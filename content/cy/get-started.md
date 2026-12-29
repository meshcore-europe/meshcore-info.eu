---
title: Dechrau arni
lead: O radio newydd i dy neges gyntaf ar y mesh. Mae angen radio LoRa bach arnat ti, cyfrifiadur i osod MeshCore ar y radio, a ffôn neu liniadur ar gyfer yr ap.
description: Gosoda MeshCore ar dy radio o'r porwr, para'r ap, gosoda'r rhagosodiad radio a'r rhanbarth mae dy ardal yn eu defnyddio, ac anfona dy neges gyntaf.
eyebrow: 6 cham · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Mae'r camau hyn yn dilyn cadarnwedd MeshCore 1.19.0. Gall enwau'r dewislenni yn yr ap amrywio ychydig rhwng fersiynau.

Mae'r geiriau hyn yn dod yn ôl ym mhob cam:

- Y **bwrdd** yw'r radio LoRa bach rwyt ti'n ei brynu. Mae LoRa yn cario negeseuon byr ymhell gydag ychydig o ynni.
- Y **gadarnwedd** yw'r feddalwedd ar y bwrdd. Ystyr **fflachio** yw ei gosod yno.
- Bwrdd sy'n rhedeg MeshCore yw **nod**. Mae dy un di'n dod yn **companion**: y nod rwyt ti'n ysgrifennu ohono.
- Nod sy'n anfon negeseuon pobl eraill ymlaen yw **ailadroddydd**.

## 1. Dewisa fwrdd {#device}

Dewisa fwrdd o'r [dudalen dyfeisiau](/devices/) sy'n rhestru companion. Rwyt ti'n ei baru â dy ffôn neu dy liniadur dros Bluetooth neu USB. Mae gan rai byrddau eu sgrin a'u bysellfwrdd eu hunain ac maen nhw'n gweithio heb ffôn.

Cymer y fersiwn 868 MHz. Mae'r antena yn y blwch yn gwneud y tro.

Ydy dy fwrdd yn rhedeg Meshtastic nawr? Mae MeshCore yn cymryd ei le, a does dim modd i'r 2 hyn siarad â'i gilydd.

{{< callout type="warning" >}}
Cysyllta'r antena cyn i ti droi'r radio ymlaen. Gall radio LoRa sy'n trawsyrru
heb antena niweidio ei sglodyn ei hun.
{{< /callout >}}

## 2. Gosoda MeshCore arno {#flash}

1. Cysyllta'r bwrdd â dy gyfrifiadur gyda chebl data USB. Dim ond gwefru mae rhai ceblau, ac wedyn dydy'r cyfrifiadur ddim yn gweld y bwrdd.
2. Agor y [fflachiwr](/firmware/flasher/) yn Chrome, Edge neu Opera.
3. Dewisa dy fwrdd a **Cydymaith, Bluetooth** fel rôl. Dewisa **Cydymaith, USB** os mai dim ond gyda chebl y byddi di'n ei ddefnyddio.
4. Dewisa **Gosodiad newydd** ar gyfer bwrdd newydd a phwysa **Cysyllta a fflachia**. Ar rai byrddau rwyt ti'n copïo ffeil i'r bwrdd yn lle hynny; mae'r fflachiwr yn dangos sut.

Dewisa **Diweddariad** pan fyddi di'n gosod fersiwn newydd yn nes ymlaen. Mae'n cadw dy gysylltiadau a dy allwedd, sef sut mae eraill yn adnabod dy nod. Mae gosodiad newydd yn dileu'r ddau.

Ydy e'n stopio hanner ffordd? Edrycha ar [dydy'r fflachiwr gwe ddim yn gweithio](/support/flasher/).

## 3. Gosod yr ap {#app}

Mae ap swyddogol MeshCore yn rhedeg ar Android, iOS, Windows, macOS a Linux. Mae [Apiau MeshCore](/apps/) yn rhoi dolen i bob fersiwn ac yn dweud faint mae'n ei gostio. Ar gyfrifiadur gelli di hefyd ddefnyddio [app.meshcore.nz](https://app.meshcore.nz) yn Chrome neu Edge, gyda chebl USB.

Rydyn ni hefyd yn hoffi [KiekR](https://kiekr.app/), ap negeseuon ar gyfer dy ffôn sydd hefyd yn mapio'r signal. Mae mewn beta. Mae'r camau nesaf yn dilyn yr ap swyddogol.

## 4. Paru dy nod {#pair}

Tro dy nod ymlaen, agor yr ap a chysyllta â'r nod dros Bluetooth. Pan fydd yr
ap yn gofyn am PIN:

- mae nod **gyda** sgrin yn dangos PIN; teipia hwnnw;
- mae nod **heb** sgrin yn defnyddio `123456`.

Wedyn rho enw i dy nod. Mae pawb ar y mesh yn gallu ei weld, felly paid â rhoi dy enw llawn a dy gyfeiriad os nad wyt ti am eu rhannu.

## 5. Gosoda'r rhagosodiad a'r rhanbarth ar gyfer dy ardal {#preset}

**Mae'r rhagosodiad yn orfodol.** Mae'n gosod yr amledd a 3 gwerth radio arall. Gyda gwerthoedd gwahanol i'r nodau o dy gwmpas, dwyt ti'n clywed dim. Yng ngosodiadau radio'r ap, dewisa'r rhagosodiad mae dy ardal yn ei ddefnyddio:

{{< presets >}}

Dydy dy wlad ddim ar y rhestr? Yna defnyddia **EU/UK (Narrow)**. Dydy dy ragosodiad ddim yn yr ap? Rho ei werthoedd i mewn â llaw.

**Gosoda'r rhanbarth os yw dy ardal yn defnyddio un.** Cod byr ar gyfer yr ardal mae neges wedi'i bwriadu iddi yw rhanbarth, fel `nl` ar gyfer yr Iseldiroedd. Does gan companion newydd ddim un, ac mewn rhai ardaloedd mae ailadroddyddion yn gollwng neges heb ranbarth. Wedyn rwyt ti'n darllen pobl eraill, ond dydy dy negeseuon di ddim yn mynd drwodd.

1. Chwilia am dy ardal yn y [gosodiadau a argymhellir](/guides/settings/), neu gofynna i dy [grŵp lleol](/community/) pa god i'w ddefnyddio.
2. Rho fe i mewn fel y rhanbarth diofyn, yng ngosodiadau arbrofol yr ap.

Dydy dy ardal ddim yn defnyddio rhanbarthau? Gad y maes yn wag.

## 6. Dweud helo {#hello}

1. **Cyflwyna dy hun.** Pwysa'r botwm advert yn yr ap a dewisa *flood* (gorlif). Neges fer ag enw dy nod yw *advert*. Mae ailadroddyddion yn anfon advert gorlif ymlaen, fel bod pobl ymhellach i ffwrdd yn gallu dy ychwanegu hefyd.
2. **Ysgrifenna yn Public.** Mae'r sianel hon eisoes yn yr ap a does dim angen cysylltiadau arnat ti i'w defnyddio. Gall unrhyw un sy'n derbyn dy neges ei darllen.
3. **Rho amser i dy restr cysylltiadau.** Mae rhywun yn ymddangos yno pan fydd ei advert yn dy gyrraedd. Yn ddiofyn mae ailadroddyddion yn anfon advert gorlif bob 47 awr, felly mae rhestr wag ar y diwrnod cyntaf yn normal.
4. **Ychwanega rywun â llaw.** Does dim rhaid aros am advert: sgania god QR ei nod gyda'r ap. Mae [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) yn dangos un ar dudalen pob nod mae wedi'i glywed.
5. **Anfona neges breifat.** Agor gyswllt a theipia. Rhaid i'r person arall dy gael di fel cyswllt hefyd.
6. **Ychwanega sianel.** Tapia'r 3 dot ar y dde uchaf yn yr ap, dewisa *Add Channel* ac yna *Join a Hashtag Channel*, a theipia'r enw. Defnyddia `#test` i roi cynnig ar bethau. Mae dy [grŵp lleol](/community/) yn gwybod pa sianeli sy'n weithredol yn dy ardal di, fel `#nl`.

Eisiau cwrdd â'r lleill wyneb yn wyneb? Edrycha ar y [cyfarfodydd](/meetings/) yn dy ymyl.

## Pan nad yw rhywbeth yn gweithio {#troubleshooting}

- **Dydy'r ap ddim yn dod o hyd i dy nod, neu mae'r paru'n methu.** Efallai fod gan y bwrdd y fersiwn USB. Edrycha ar [Bluetooth a pharu](/support/bluetooth/).
- **Mae dy restr cysylltiadau'n dal yn wag ar ôl 2 ddiwrnod.** Edrycha ar [dim nodau na chysylltiadau](/support/no-nodes/).
- **Rwyt ti'n darllen pobl eraill, ond does neb yn ateb.** Gwiria dy ranbarth yn gyntaf. Edrycha ar [dydy negeseuon ddim yn cyrraedd](/support/messages/#reach).
- **Rhywbeth arall.** Mae gan [Help](/support/) dudalen ar gyfer pob problem, ac mae dy [grŵp lleol](/community/) yn adnabod y rhwydwaith o dy gwmpas.

---
title: Lehen urratsak
lead: Irrati berri batetik zure lehen mezura mesh sarean. LoRa irrati txiki bat behar duzu, bertan MeshCore instalatzeko ordenagailu bat, eta aplikaziorako telefono bat edo ordenagailu eramangarri bat.
description: Instalatu MeshCore zure irratian nabigatzailetik, parekatu aplikazioa, ezarri zure inguruak erabiltzen dituen irrati-preseta eta eskualdea, eta bidali zure lehen mezua.
eyebrow: 6 urrats · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Urrats hauek MeshCore 1.19.0 firmwarerako idatzita daude. Zure aplikazioaren bertsioan, menuek izen apur bat desberdina izan dezakete.

Hitz hauek urrats guztietan agertzen dira:

- **Plaka** erosten duzun LoRa gailu txikia da. LoRa irrati-teknika bat da: mezu laburrak urrutira bidaltzen ditu eta energia gutxi gastatzen du.
- **Firmwarea** plakan dabilen softwarea da. Hura bertan instalatzeari **flasheatzea** deitzen zaio.
- **Nodo** bat MeshCore duen plaka bat da. Zure mezuak bidaltzeko erabiltzen duzun nodoari **companion** deitzen zaio.
- **Errepikagailu** bat besteen mezuak birbidaltzen dituen nodo bat da.

## 1. Aukeratu plaka bat {#device}

[Gailuen orrian](/devices/) plaka bakoitza zertarako egokia den jartzen du. Aukeratu companion jartzen duen bat. Telefonoarekin edo ordenagailu eramangarriarekin parekatzen duzu, Bluetooth edo USB bidez. Badira pantaila eta teklatu propioak dituzten plakak ere, eta horiekin ez duzu telefonorik behar.

Hartu 868 MHz maiztasunerako bertsioa. Kutxan datorren antenarekin lasai has zaitezke.

Zure plakak Meshtastic dauka orain? Orduan, jarri MeshCore haren ordez. Gero ezin duzu gehiago Meshtastic nodoekin hitz egin.

{{< callout type="warning" >}}
Konektatu beti lehenik antena, eta piztu plaka gero bakarrik. LoRa irrati batek antenarik gabe transmititzen duenean, txipa honda daiteke.
{{< /callout >}}

## 2. Instalatu MeshCore bertan {#flash}

1. Konektatu plaka ordenagailura USB kable batekin. Ordenagailuak plaka ikusten ez badu, probatu beste kable bat. Kable batzuek kargatu bakarrik egin dezakete.
2. Ireki [flasherra](/firmware/flasher/) Chrome, Edge edo Opera nabigatzailean.
3. Aukeratu zure plaka eta gero **Companion, Bluetooth** rola. Kablearekin bakarrik erabiliko baduzu, aukeratu **Companion, USB**.
4. Plaka berri batekin, aukeratu **Instalazio berria** eta sakatu **Konektatu eta flasheatu**. Plaka batzuetan zuk kopiatzen duzu fitxategi bat plakara. Orduan flasherrak nola egiten den erakusten dizu.

Geroago bertsio berriago bat nahi baduzu, aukeratu **Eguneratzea**. Horrela kontaktuak gordetzen dituzu, eta baita besteek zure nodoa ezagutzeko erabiltzen duten gakoa ere. Instalazio berri batekin biak galtzen dituzu.

Ez badabil, ikusi [web flasherra ez dabil](/support/flasher/).

## 3. Instalatu aplikazioa {#app}

MeshCore aplikazio ofiziala Android, iOS, Windows, macOS eta Linux sistemetarako dago. [MeshCore aplikazioak](/apps/) orrian bertsio guztiak eta haien prezioak daude. Ordenagailu batean ez duzu ezer instalatu behar: ireki [app.meshcore.nz](https://app.meshcore.nz) Chrome edo Edge nabigatzailean eta konektatu zure nodoa USB kable batekin.

[KiekR](https://kiekr.app/) ere gustatzen zaigu. Aplikazio horrekin mezuak bidaltzen dituzu eta mapa batean ikusten duzu non duzun estaldura. KiekR beta fasean dago oraindik, eta telefonorako bakarrik da. Hurrengo urratsak aplikazio ofizialari buruzkoak dira.

## 4. Parekatu zure nodoa {#pair}

Piztu nodoa, ireki aplikazioa eta konektatu Bluetooth bidez. Aplikazioak PIN bat eskatzen badu, nodoaren pantailan aurkituko duzu. Nodoak pantailarik ez badu, hau da: `123456`.

Gero, jarri izen bat nodoari. Sareko guztiek ikusten dute izen hori, beraz hobe da zure izen osoa edo helbidea ez erabiltzea.

## 5. Ezarri zure preseta eta eskualdea {#preset}

Zure irratiak inguruko nodoen balio berak izan behar ditu, bestela ez duzu ezer entzuten. Horretarako daude **presetak**: aukera 1 eginda balio guztiak ondo geratzen dira. Aplikazioaren irrati-ezarpenetan, aukeratu zure inguruan erabiltzen den preseta.

{{< presets >}}

Zure herrialdea zerrendan ez badago, aukeratu **EU/UK (Narrow)**. Zure preseta aplikazioan falta bada, balioak eskuz ere sar ditzakezu.

Inguru batzuetan **eskualde** bat ere behar duzu. Zure mezuak iritsi behar duen ingururako kode labur bat da, adibidez `nl` Herbehereetarako. Companion berri batek ez du oraindik eskualderik. Orduan besteek idazten dutena irakur dezakezu, baina eskualdeari begiratzen dioten errepikagailuek ez dituzte zure mezuak birbidaltzen.

1. Bilatu zure ingurua [gomendatutako ezarpenetan](/guides/settings/), edo galdetu zure [tokiko taldeari](/community/) zein kode behar duzun.
2. Sartu kode hori aplikazioan eskualde lehenetsi gisa. Eremua ezarpen esperimentaletan dago.

Zure inguruan eskualderik erabiltzen ez bada, utzi eremua hutsik.

## 6. Esan kaixo {#hello}

1. **Jakinarazi hor zaudela.** Sakatu iragarki-botoia aplikazioan eta aukeratu *flood*. *Iragarki* bat (advert) zure nodoaren izena daraman mezu labur bat da. Errepikagailuek birbidali egiten dute, urrunago dagoen jendeak ere gehi zaitzan.
2. **Idatzi zerbait Public kanalean.** Kanal hori zure aplikazioan dago dagoeneko. Ez duzu kontakturik behar, eta zure mezua jasotzen duen edonork irakur dezake.
3. **Eman denbora pixka bat kontaktu-zerrendari.** Norbait ikusteko, lehenik haren nodoaren iragarki bat jaso behar duzu. Errepikagailuek 47 orduro bidaltzen dute bat lehenespenez, beraz lehen egunean zerrenda hutsik egon daiteke oraindik.
4. **Gehitu zuk norbait.** Iragarkirik gabe ere egin daiteke: eskaneatu nodoaren QR kodea aplikazioarekin. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) gunean, han entzundako nodo bakoitzaren orrian dago.
5. **Bidali mezu pribatu bat.** Ireki kontaktu bat eta idatzi zure mezua. Beste pertsonak ere kontaktu gisa eduki behar zaitu.
6. **Gehitu kanal bat.** Ukitu goian eskuineko 3 puntuak, aukeratu *Add Channel* eta gero *Join a Hashtag Channel*, eta idatzi izena. Proba baterako, erabili `#test`. Zure [tokiko taldeak](/community/) badaki zein kanal dauden zure inguruan, adibidez `#nl`.

Besteak aurrez aurre ere ezagutu nahi dituzu? Begiratu ea [topaketaren](/meetings/) bat dagoen zure inguruan.

## Zerbait ondo ez dabilenean {#troubleshooting}

- **Aplikazioak ez du zure nodoa aurkitzen, edo parekatzeak huts egiten du.** Agian USB bertsioa jarri duzu plakan. Jarraitu irakurtzen hemen: [Bluetooth eta parekatzea](/support/bluetooth/).
- **Zure kontaktu-zerrenda hutsik dago oraindik 2 egun igarota.** Jarraitu irakurtzen hemen: [ez dago nodorik ez kontakturik](/support/no-nodes/).
- **Besteen mezuak irakurtzen dituzu, baina inork ez du erantzuten.** Begiratu lehenik zure eskualdea zuzena den. Jarraitu irakurtzen hemen: [mezuak ez dira iristen](/support/messages/#reach).
- **Beste zerbait.** [Laguntza](/support/) atalean orri bat dago arazo bakoitzerako, eta zure [tokiko taldeak](/community/) zure inguruko sarea ezagutzen du.

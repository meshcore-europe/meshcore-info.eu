---
title: Lehen urratsak
lead: Irrati berri batetik zure lehen mezura mesh sarean. LoRa irrati txiki bat behar duzu, bertan MeshCore instalatzeko ordenagailu bat, eta aplikaziorako telefono bat edo ordenagailu eramangarri bat.
description: Instalatu MeshCore zure irratian nabigatzailetik, parekatu aplikazioa, ezarri zure inguruak erabiltzen dituen irrati-preseta eta eskualdea, eta bidali zure lehen mezua.
eyebrow: 6 urrats · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Urrats hauek MeshCore firmware 1.19.0 bertsioari jarraitzen diote. Aplikazioko menuen izenak apur bat alda daitezke bertsio batetik bestera.

Hitz hauek urrats guztietan agertzen dira:

- **Plaka** erosten duzun LoRa irrati txikia da. LoRa teknologiak mezu laburrak urrutira eramaten ditu energia gutxirekin.
- **Firmwarea** plakako softwarea da. **Flasheatzea** hura bertan instalatzea da.
- **Nodo** bat MeshCore darabilen plaka bat da. Zurea **companion** bihurtzen da: mezuak idazteko erabiltzen duzun nodoa.
- **Errepikagailu** bat besteen mezuak birbidaltzen dituen nodo bat da.

## 1. Aukeratu plaka bat {#device}

Aukeratu [gailuen orrian](/devices/) companion aukera duen plaka bat. Telefonoarekin edo ordenagailu eramangarriarekin parekatzen duzu, Bluetooth edo USB bidez. Plaka batzuek pantaila eta teklatu propioak dituzte eta telefonorik gabe dabiltza.

Hartu 868 MHz bertsioa. Kutxan datorren antenak balio du.

Zure plakak Meshtastic darabil orain? MeshCore-k haren lekua hartzen du, eta 2 horiek ezin dute elkarrekin hitz egin.

{{< callout type="warning" >}}
Konektatu antena irratia piztu aurretik. Antenarik gabe transmititzen duen LoRa irrati batek bere txipa honda dezake.
{{< /callout >}}

## 2. Instalatu MeshCore bertan {#flash}

1. Konektatu plaka ordenagailura USB datu-kable batekin. Kable batzuek kargatu bakarrik egiten dute, eta orduan ordenagailuak ez du plaka ikusten.
2. Ireki [flasherra](/firmware/flasher/) Chrome, Edge edo Opera nabigatzailean.
3. Aukeratu zure plaka eta **Companion, Bluetooth** rol gisa. Aukeratu **Companion, USB** kablearekin bakarrik erabiliko baduzu.
4. Aukeratu **Instalazio berria** plaka berri baterako eta sakatu **Konektatu eta flasheatu**. Plaka batzuetan, horren ordez, fitxategi bat kopiatzen duzu plakara; flasherrak erakusten du nola.

Aukeratu **Eguneratzea** geroago bertsio berriago bat instalatzean. Zure kontaktuak eta zure gakoa gordetzen ditu; gako horrekin ezagutzen dute besteek zure nodoa. Instalazio berri batek biak ezabatzen ditu.

Erdibidean gelditzen da? Ikusi [web flasherra ez dabil](/support/flasher/).

## 3. Instalatu aplikazioa {#app}

MeshCore aplikazio ofiziala Android, iOS, Windows, macOS eta Linux sistemetan dabil. [MeshCore aplikazioak](/apps/) orriak bertsio bakoitzerako esteka du eta zenbat balio duen esaten du. Ordenagailu batean [app.meshcore.nz](https://app.meshcore.nz) ere erabil dezakezu Chrome edo Edge nabigatzailean, USB kable batekin.

[KiekR](https://kiekr.app/) ere gustatzen zaigu, estaldura ere mapatzen duen telefonorako mezularitza-aplikazioa. Beta fasean dago. Hurrengo urratsek aplikazio ofizialari jarraitzen diote.

## 4. Parekatu zure nodoa {#pair}

Piztu nodoa, ireki aplikazioa eta konektatu nodora Bluetooth bidez. PIN bat eskatzen dizunean:

- pantaila **duen** nodo batek PIN bat erakusten du; idatzi hori;
- pantailarik **ez duen** nodo batek `123456` erabiltzen du.

Ondoren, eman izen bat zure nodoari. Mesh sareko guztiek ikus dezakete, beraz ez jarri zure izen osoa eta helbidea, partekatu nahi ez badituzu.

## 5. Ezarri zure inguruko preseta eta eskualdea {#preset}

**Preseta nahitaezkoa da.** Maiztasuna eta beste 3 irrati-balio ezartzen ditu. Inguruko nodoen balioak ez bezalakoekin, ez duzu ezer entzuten. Aplikazioaren irrati-ezarpenetan, aukeratu zure inguruak erabiltzen duen preseta:

{{< presets >}}

Zure herrialdea ez dago zerrendan? Orduan erabili **EU/UK (Narrow)**. Zure preseta ez dago aplikazioan? Sartu haren balioak eskuz.

**Ezarri eskualdea zure inguruak bat erabiltzen badu.** Eskualde bat mezu baten helburu den ingururako kode labur bat da, adibidez `nl` Herbehereetarako. Companion berri batek ez du eskualderik, eta inguru batzuetan errepikagailuek eskualderik gabeko mezua baztertzen dute. Orduan besteen mezuak irakurtzen dituzu, baina zureak ez dira pasatzen.

1. Bilatu zure ingurua [gomendatutako ezarpenetan](/guides/settings/), edo galdetu zure [tokiko taldeari](/community/) zein kode erabili.
2. Sartu eskualde lehenetsi gisa, aplikazioaren ezarpen esperimentaletan.

Zure inguruak ez du eskualderik erabiltzen? Utzi eremua hutsik.

## 6. Esan kaixo {#hello}

1. **Eman zure berri.** Sakatu iragarki-botoia aplikazioan eta aukeratu *flood*. *Iragarki* bat (advert) zure nodoaren izena daraman mezu labur bat da. Errepikagailuek flood iragarkia birbidaltzen dute, urrunago dagoen jendeak ere gehi zaitzan.
2. **Idatzi Public kanalean.** Kanal hau aplikazioan dago dagoeneko, eta ez duzu kontakturik behar erabiltzeko. Zure mezua jasotzen duen edonork irakur dezake.
3. **Eman denbora zure kontaktu-zerrendari.** Norbait han agertzen da haren iragarkia zuregana iristen denean. Errepikagailuek 47 orduro bidaltzen dute flood iragarki bat lehenespenez, beraz lehen egunean zerrenda hutsik egotea normala da.
4. **Gehitu norbait eskuz.** Ez duzu iragarki baten zain egon beharrik: eskaneatu haren nodoaren QR kodea aplikazioarekin. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) guneak bat erakusten du entzun duen nodo bakoitzaren orrian.
5. **Bidali mezu pribatu bat.** Ireki kontaktu bat eta idatzi. Beste pertsonak ere kontaktu gisa eduki behar zaitu.
6. **Gehitu kanal bat.** Ukitu aplikazioan goian eskuineko 3 puntuak, aukeratu *Add Channel* eta gero *Join a Hashtag Channel*, eta idatzi izena. Probak egiteko, erabili `#test`. Zure [tokiko taldeak](/community/) badaki zein kanal dauden aktibo zure inguruan, adibidez `#nl`.

Besteak aurrez aurre ezagutu nahi dituzu? Ikusi zure inguruko [topaketak](/meetings/).

## Zerbait ondo ez dabilenean {#troubleshooting}

- **Aplikazioak ez du zure nodoa aurkitzen, edo parekatzeak huts egiten du.** Baliteke plakak USB bertsioa izatea. Ikusi [Bluetooth eta parekatzea](/support/bluetooth/).
- **Zure kontaktu-zerrenda hutsik dago oraindik 2 egun igarota.** Ikusi [ez dago nodorik ez kontakturik](/support/no-nodes/).
- **Besteen mezuak irakurtzen dituzu, baina inork ez du erantzuten.** Egiaztatu lehenik zure eskualdea. Ikusi [mezuak ez dira iristen](/support/messages/#reach).
- **Beste zerbait.** [Laguntza](/support/) atalak orri bat du arazo bakoitzerako, eta zure [tokiko taldeak](/community/) zure inguruko sarea ezagutzen du.

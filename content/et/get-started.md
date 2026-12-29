---
title: Alustamine
lead: Uuest raadiost esimese sõnumini võrgus. Vaja on väikest LoRa raadiot, arvutit, millega sellele MeshCore paigaldada, ja telefoni või sülearvutit rakenduse jaoks.
description: Paigalda MeshCore oma raadiole brauserist, seo rakendus, määra oma kandis kasutatav raadio eelseadistus ja piirkond ning saada esimene sõnum.
eyebrow: 6 sammu · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Need sammud järgivad MeshCore'i püsivara 1.19.0. Rakenduse menüüde nimed võivad versiooniti veidi erineda.

Need sõnad korduvad igas sammus:

- **Plaat** on väike LoRa raadio, mille ostad. LoRa kannab lühikesi sõnumeid kaugele vähese energiaga.
- **Püsivara** on plaadil olev tarkvara. **Flashimine** tähendab selle sinna paigaldamist.
- **Sõlm** on plaat, millel töötab MeshCore. Sinu omast saab **companion**: sõlm, millelt kirjutad.
- **Repiiter** on sõlm, mis edastab teiste sõnumeid.

## 1. Vali plaat {#device}

Vali [seadmete lehelt](/devices/) plaat, mille juures on kirjas companion. Seod selle telefoni või sülearvutiga Bluetooth või USB kaudu. Mõnel plaadil on oma ekraan ja klaviatuur ning see töötab ilma telefonita.

Võta 868 MHz versioon. Karbis olev antenn sobib.

Sinu plaadil töötab praegu Meshtastic? MeshCore asendab selle ja need 2 ei saa omavahel suhelda.

{{< callout type="warning" >}}
Ühenda antenn enne raadio sisselülitamist. LoRa-raadio võib ilma antennita saates oma kiipi kahjustada.
{{< /callout >}}

## 2. Paigalda sellele MeshCore {#flash}

1. Ühenda plaat arvutiga USB andmekaabli abil. Mõni kaabel ainult laeb ja siis arvuti plaati ei näe.
2. Ava [flasher](/firmware/flasher/) brauseris Chrome, Edge või Opera.
3. Vali oma plaat ja rolliks **Kaasseade, Bluetooth**. Vali **Kaasseade, USB**, kui kasutad seda ainult kaabliga.
4. Uue plaadi puhul vali **Uus paigaldus** ja vajuta **Ühenda ja kirjuta**. Mõne plaadi puhul kopeerid selle asemel faili plaadile; flasher näitab, kuidas.

Vali **Uuendus**, kui paigaldad hiljem uuema versiooni. See säilitab sinu kontaktid ja võtme, mille järgi teised sinu sõlme ära tunnevad. Uus paigaldus kustutab mõlemad.

Jääb poole peal seisma? Vaata [veebiflasher ei tööta](/support/flasher/).

## 3. Paigalda rakendus {#app}

Ametlik MeshCore'i rakendus töötab süsteemides Android, iOS, Windows, macOS ja Linux. [MeshCore'i rakendused](/apps/) lingib igale versioonile ja ütleb, mis see maksab. Arvutis saad kasutada ka aadressi [app.meshcore.nz](https://app.meshcore.nz) brauseris Chrome või Edge, USB kaabliga.

Meile meeldib ka [KiekR](https://kiekr.app/), telefoni sõnumirakendus, mis kaardistab ka leviala. See on beetaversioonis. Järgmised sammud järgivad ametlikku rakendust.

## 4. Seo sõlm rakendusega {#pair}

Lülita sõlm sisse, ava rakendus ja ühendu sõlmega Bluetoothi kaudu. Kui rakendus küsib PIN-koodi:

- **ekraaniga** sõlm näitab PIN-koodi, sisesta see;
- **ekraanita** sõlm kasutab koodi `123456`.

Seejärel anna oma sõlmele nimi. Seda näevad kõik võrgus olijad, nii et jäta oma täisnimi ja aadress välja, kui sa ei taha neid jagada.

## 5. Määra oma kandi eelseadistus ja piirkond {#preset}

**Eelseadistus on kohustuslik.** See määrab sageduse ja veel 3 raadioväärtust. Kui väärtused erinevad ümbritsevate sõlmede omadest, ei kuule sa midagi. Vali rakenduse raadioseadetes eelseadistus, mida sinu kandis kasutatakse:

{{< presets >}}

Sinu riiki ei ole loendis? Kasuta siis **EU/UK (Narrow)**. Sinu eelseadistust ei ole rakenduses? Sisesta selle väärtused käsitsi.

**Määra piirkond, kui sinu kandis seda kasutatakse.** Piirkond on lühike kood ala kohta, kuhu sõnum on mõeldud, näiteks `nl` Hollandi jaoks. Uuel companion-sõlmel piirkonda ei ole ja mõnes kandis viskavad repiiterid piirkonnata sõnumi ära. Siis loed teisi, aga sinu sõnumid läbi ei lähe.

1. Otsi oma kant üles [soovitatud seadetest](/guides/settings/) või küsi oma [kohalikult grupilt](/community/), millist koodi kasutada.
2. Sisesta see vaikepiirkonnaks rakenduse eksperimentaalsetes seadetes.

Sinu kandis piirkondi ei kasutata? Jäta väli tühjaks.

## 6. Ütle tere {#hello}

1. **Anna endast teada.** Vajuta rakenduses kuulutuse nuppu ja vali *flood*. *Kuulutus* (advert) on lühike sõnum sinu sõlme nimega. Repiiterid edastavad flood-kuulutuse edasi, et ka kaugemal olevad inimesed saaksid sind lisada.
2. **Kirjuta kanalis Public.** See kanal on rakenduses juba olemas ja selle kasutamiseks ei ole kontakte vaja. Igaüks, kes sinu sõnumi kätte saab, saab seda lugeda.
3. **Anna kontaktide loendile aega.** Keegi ilmub sinna siis, kui tema kuulutus sinuni jõuab. Repiiterid saadavad vaikimisi flood-kuulutuse iga 47 tunni järel, nii et tühi loend esimesel päeval on tavaline.
4. **Lisa keegi käsitsi.** Kuulutust ei pea ootama: skanni rakendusega tema sõlme QR-kood. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) näitab seda iga kuuldud sõlme lehel.
5. **Saada privaatsõnum.** Ava kontakt ja kirjuta. Ka teisel inimesel peab sind kontaktina olema.
6. **Lisa kanal.** Puuduta rakenduses üleval paremal 3 punkti, vali *Add Channel* ja siis *Join a Hashtag Channel* ning sisesta nimi. Katsetamiseks kasuta kanalit `#test`. Sinu [kohalik grupp](/community/) teab, millised kanalid on sinu lähedal aktiivsed, näiteks `#nl`.

Tahad teistega päriselt kohtuda? Vaata enda lähedal toimuvaid [kohtumisi](/meetings/).

## Kui miski ei tööta {#troubleshooting}

- **Rakendus ei leia sinu sõlme või sidumine ebaõnnestub.** Plaadil võib olla USB-versioon. Vaata [Bluetooth ja sidumine](/support/bluetooth/).
- **Kontaktide loend on tühi ka 2 päeva pärast.** Vaata [sõlmi ega kontakte ei ole](/support/no-nodes/).
- **Loed teisi, aga keegi ei vasta.** Kontrolli kõigepealt oma piirkonda. Vaata [sõnumid ei jõua kohale](/support/messages/#reach).
- **Midagi muud.** [Abi](/support/) sisaldab lehte iga probleemi kohta ja sinu [kohalik grupp](/community/) tunneb sinu ümbruse võrku.

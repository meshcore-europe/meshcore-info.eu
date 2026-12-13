---
title: MeshCore'i rakendused
lead: Leia MeshCore'i rakendus oma telefoni või arvuti jaoks. Ametlik rakendus töötab Androidis, iOS-is, Windowsis, macOS-is ja Linuxis ning brauseris.
description: Milline MeshCore'i rakendus sinu telefonis või arvutis töötab. Ametlik rakendus Androidile, iOS-ile, Windowsile, macOS-ile, Linuxile ja veebi jaoks, selle hind ning muud rakendused, näiteks KiekR. Kontrollitud rakenduse versiooniga 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

See leht põhineb ametliku MeshCore'i rakenduse versioonil 1.52.0, mida kontrolliti
2. detsembril 2026, ja MeshCore'i püsivara versioonil 1.19.0.

Rakendus suhtleb sinu enda raadioga, mida nimetatakse *companion*'iks: see on
sõlm, millelt sa sõnumeid saadad. Ilma companion'ita pole rakendusel midagi,
mille kaudu saata. Vali [seadmete lehelt](/devices/) plaat, mille juures on
märgitud companion.

## Ametlik rakendus {#official}

Ametliku MeshCore'i rakenduse teeb Liam Cottle. Sama rakendus töötab igal
platvormil. Lehel [meshcore.io](https://meshcore.io) on lingid kõigile
versioonidele.

| Platvorm | Kust saada |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) või APK-fail [allalaadimislehelt](https://files.liamcottle.net/MeshCore/) |
| iPhone ja iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 või uuem |
| Windows, macOS, Linux | [Allalaadimisleht](https://files.liamcottle.net/MeshCore/) |
| Brauser | [app.meshcore.nz](https://app.meshcore.nz) Chrome'is või Edge'is, midagi pole vaja paigaldada |

Telefon ühendub sinu companion'iga Bluetoothi kaudu. Veebirakendus ühendub
USB-kaabli kaudu. Laadi companion'ile sobiv püsivara: [flasher](/firmware/flasher/)
pakub üht Bluetoothi ja teist USB jaoks. Juhend [Alustamine](/get-started/)
viib sind uuest plaadist esimese sõnumini.

## Mis see maksab {#cost}

Rakendus on tasuta ja sõnumite saatmiseks ei pea midagi ostma. Androidis ja
iOS-is eemaldab üks rakendusesisene ost ooteaja, kui haldad repiiterit või
room serverit raadio kaudu. Windowsi ja macOS-i versioonides on see tasuta
lukust lahti.

Ametlik rakendus ei ole avatud lähtekoodiga. Püsivara on avatud lähtekoodiga, MIT-litsentsi alusel.

## Muud rakendused {#others}

Neid rakendusi teevad teised tegijad. Igaühel on oma leht allalaadimiste ja
toega. Kõik need suhtlevad MeshCore'i companion'iga.

### Sõnumite saatmiseks {#messaging}

- [KiekR](https://kiekr.app/) on telefonirakendus sõnumite saatmiseks. Sellega
  saad ka levi kaardistada ja kuuldu analüsaatoritesse üles laadida. See on
  beetaversioonis: Androidile Google Plays, iPhone'ile TestFlighti kaudu.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) on avatud
  lähtekoodiga rakendus Androidile, iOS-ile, Windowsile, macOS-ile ja Linuxile.
  Selle veebiversioon töötab ainult USB kaudu.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) on natiivne rakendus
  iPhone'ile, iPadile ja Macile.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) on
  töölauarakendus macOS-ile, Linuxile ja Windowsile. See suhtleb ka
  Meshtasticu ja Reticulumi raadiotega.
- [mc-webui](https://github.com/MarekWo/mc-webui) lisab meshcore-cli peale
  veebiliidese, nii et saad sõnumeid saata brauserist.

### Ühe kindla töö jaoks {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) logib iga paketi, mida sinu companion
  kuuleb, koos sinu GPS-asukohaga. Sa kõnnid või sõidad soovimatu liikluse
  allika suunas.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  kaardistab Androidis levi, kui sa kõnnid või sõidad.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) on võrguühenduseta
  rakendus otsingu- ja päästemeeskondadele. Selles on sõnumid, hääl, pildid,
  kaardid ja jagatud asukohad.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) abil saadad ja
  loed sõnumeid käsurealt, Bluetoothi, USB või TCP kaudu.
- [Home Assistanti integratsioon](https://github.com/meshcore-dev/meshcore-ha)
  ühendab sinu companion'i Home Assistantiga, USB, Bluetoothi või TCP kaudu.

Lehel [Projektid](/projects/) on veel tööriistu, mis tuginevad MeshCore'ile.

## Midagi ei tööta? {#help}

Rakendus ei leia sinu sõlme või sidumine ebaõnnestub: vaata lehte
[rakendus ei leia sinu sõlme või ei hoia ühendust](/support/bluetooth/).

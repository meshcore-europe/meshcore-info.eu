---
title: Upravljanje repetitorja
lead: V aplikaciji se prijaviš kot skrbnik in nastavitve repetitorja spreminjaš prek radia, ne da bi plezal do njega. Za nekaj ukazov potrebuješ kabel USB.
description: 'Oddaljeno nastavljanje repetitorja MeshCore: v aplikaciji se prijaviš kot skrbnik, nastavitve spreminjaš prek mreže, nastaviš uro in izveš, kaj zahteva USB. Preverjeno na vdelani programski opremi 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Imena menijev se med
različicami aplikacije lahko nekoliko razlikujejo.

Nov repetitor najprej nastaviš prek USB: prednastavitev, ime in gesla. Kako to
narediš, piše v [vodniku za repetitor](/repeater-guide/#config). Ko je repetitor
v mreži, ga upravljaš od kjerkoli, kamor seže mreža.

## Prijava kot skrbnik {#login}

1. Poišči repetitor med stiki in ga odpri.
2. Prijavi se s skrbniškim geslom. Če repetitor ne odgovori, preberi
   [kako doseči repetitor](/support/reach-repeater/).
3. Odpri njegove nastavitve ali ukazno vrstico, kjer vtipkaš ukaze.

V sistemih Android in iOS moraš med zahtevami čakati, razen če oddaljeno
upravljanje odkleneš z nakupom v aplikaciji. V aplikacijah za Windows in macOS
je upravljanje že odklenjeno. Glej [aplikacije MeshCore](/apps/#cost).

## Kaj lahko spremeniš {#settings}

Prek radia uporabljaš iste ukaze kot prek USB. Te potrebuješ najpogosteje:

| Kaj | Ukaz |
| --- | --- |
| Ime | `set name <name>` |
| Položaj | `set lat <degrees>` in `set lon <degrees>` |
| Ura, po času tvojega telefona | `clock sync` |
| Število ur med najavami s poplavljanjem | `set flood.advert.interval <hours>` |
| Takojšnja najava | `advert` |
| Ponovni zagon | `reboot` |

**Uporabi vrednosti svojega območja.** Tvoje območje je morda spremenilo nekaj
privzetih vrednosti, na primer število ur med najavami. Na strani
[priporočene nastavitve](/guides/settings/) so naštete po območjih, skupaj z
ukazi za kopiranje. Razdelek [manj prometa](/guides/settings/#traffic) velja za
vsa območja.

**Občasno nastavi uro.** Repetitor brez modula za uro ob vsakem izpadu
napajanja izgubi čas. Z ukazom `clock sync` ga nastaviš po telefonu.

**Posodobi ga brezžično.** Z ukazom `start ota` zaženeš posodobitev vdelane
programske opreme na ploščah, ki to podpirajo. Korake najdeš v
[vodniku za repetitor](/repeater-guide/#update).

## Kaj zahteva USB {#usb}

Nekateri ukazi delujejo samo prek USB, na primer `set freq` in ponastavitev na
tovarniške nastavitve `erase`. Če prednastavitev spremeniš prek radia, lahko
izgubiš povezavo: repetitor potem ne sliši več tvojega companiona.
Prednastavitev zato spreminjaj prek USB.

Vse ukaze z opisom delovanja in začetno vrednostjo najdeš na strani
[ukazi CLI](/guides/cli/).

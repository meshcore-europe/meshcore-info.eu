---
title: Retransliatoriaus valdymas
lead: Prisijunk programėlėje kaip administratorius ir keisk retransliatoriaus nustatymus per radiją, nelipdamas prie jo. Kelioms komandoms reikia USB laido.
description: 'Nuotolinis MeshCore retransliatoriaus valdymas: prisijunk programėlėje kaip administratorius, keisk nustatymus per mesh tinklą, nustatyk laikrodį ir sužinok, kam reikia USB. Patikrinta su programine įranga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Šis puslapis atitinka MeshCore programinę įrangą 1.19.0. Skirtingose programėlės
versijose meniu pavadinimai gali šiek tiek skirtis.

Naują retransliatorių pirmiausia nustatai per USB: jo profilį, pavadinimą ir
slaptažodžius. Kaip tai padaryti, rasi [retransliatoriaus vadove](/repeater-guide/#config).
Kai jis jau veikia mesh tinkle, gali jį valdyti iš bet kurios vietos, kurią pasiekia
mesh tinklas.

## Prisijunk kaip administratorius {#login}

1. Rask retransliatorių savo kontaktuose ir atidaryk jį.
2. Prisijunk su administratoriaus slaptažodžiu. Jei jis neatsako, žiūrėk
   [kaip pasiekti retransliatorių](/support/reach-repeater/).
3. Atidaryk jo nustatymus arba komandų eilutę, kur gali rašyti komandas.

Android ir iOS programėlėje tarp užklausų turi palaukti, nebent nuotolinį
valdymą atrakini pirkiniu programėlėje. Windows ir macOS programėlėse jis jau
atrakintas. Daugiau rasi puslapyje [MeshCore programėlės](/apps/#cost).

## Ką gali pakeisti {#settings}

Per radiją naudoji tas pačias komandas kaip per USB. Dažniausiai tau prireiks
šių:

| Ką | Komanda |
| --- | --- |
| Pavadinimą | `set name <name>` |
| Padėtį | `set lat <degrees>` ir `set lon <degrees>` |
| Laikrodį pagal telefono laiką | `clock sync` |
| Valandas tarp flood skelbimų | `set flood.advert.interval <hours>` |
| Paskelbti jį dabar | `advert` |
| Paleisti iš naujo | `reboot` |

**Naudok savo vietovės reikšmes.** Tavo vietovėje kai kurios numatytosios
reikšmės gali būti pakeistos, pavyzdžiui, valandos tarp skelbimų.
[Rekomenduojamuose nustatymuose](/guides/settings/) jos pateiktos pagal vietoves,
kartu su komandomis, kurias gali nukopijuoti. Ten esantis skyrius
[kaip sumažinti srautą](/guides/settings/#traffic) galioja visoms vietovėms.

**Retkarčiais nustatyk laikrodį.** Be laikrodžio modulio retransliatorius
praranda laiką kaskart dingus elektrai. Komanda `clock sync` nustato jį
pagal tavo telefoną.

**Atnaujink jį belaidžiu ryšiu.** Komanda `start ota` paleidžia programinės įrangos
atnaujinimą plokštėse, kurios tai palaiko. Žingsnius rasi
[retransliatoriaus vadove](/repeater-guide/#update).

## Kam būtinas USB {#usb}

Kai kurios komandos veikia tik per USB, pavyzdžiui, `set freq` ir gamyklinių
nustatymų atkūrimas `erase`. Jei profilį pakeisi per radiją, gali prarasti ryšį:
tada retransliatorius nebegirdi tavo kompaniono. Profilį keisk per USB.

Visas komandas, ką jos daro ir kokias pradines reikšmes turi, rasi puslapyje
[CLI komandos](/guides/cli/).

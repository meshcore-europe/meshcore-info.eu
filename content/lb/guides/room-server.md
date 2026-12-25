---
title: Room Server ariichten
lead: Ee Room Server ass e Messageboard fir deng Ëmgéigend. Wien ausser Reechwäit war, loggt sech méi spéit an a kritt d'Posts, déi e verpasst huet.
description: 'Riicht e MeshCore Room Server an: flash en, setz säi Preset, säin Numm a seng Passwierder, stell en do op, wou d''Mesh en erreecht, a logg dech an der App an. Gepréift mat der Firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Dës Säit baséiert op der MeshCore Firmware 1.19.0.

Eng Message an engem Kanal erreecht nëmmen déi Leit, déi grad a Reechwäit sinn. E Room
Server behält d'Posts. Wann s du dech aloggs, schéckt en dir déi, déi s du
verpasst hues, bis zu de leschten 32. Eng lokal Grupp benotzt een fir Ukënnegungen
a Notize vu Versammlungen.

## Wat s du als éischt wësse solls {#limits}

- **E späichert d'Posts nëmmen am Aarbechtsspäicher.** En Neistart oder e Stroumausfall läscht se. Gëff em eng stabil Stroumversuergung.
- **Standardméisseg repetéiert en net.** Dofir setz e [Repeater](/repeater-guide/) op en eegent Board.
- **E Post huet Plaz fir bis zu 151 Bytes**, e bësse manner wéi en Textmessage.

## 1. Flashen {#flash}

All Board op der [Säit mat den Apparater](/devices/), bei deem Room Server steet,
funktionéiert. Maach de [Flasher](/firmware/flasher/) op, wiel däi Board an dann
**Room server**.

D'MeshCore Firmware leeft op LoRa-Boards, net op engem Raspberry Pi Computer.
Hire Quellcode huet e Room Server Build fir de Raspberry Pi Pico W, e klengt
Mikrocontroller-Board.

## 2. Iwwer USB ariichten {#setup}

Looss d'Board um USB-Kabel. Maach d'[Seriell Konsol](/firmware/console/) a Chrome, Edge oder Opera op an tipp dës Kommandoen:

| Wat | Befeel |
| --- | --- |
| Preset fir deng Géigend | `set radio <freq>,<bw>,<sf>,<cr>` |
| Säin Numm | `set name <name>` |
| Admin-Passwuert | `password <new password>` |
| Passwuert fir eranzekommen | `set guest.password <password>` |
| Seng Positioun, optional | `set lat <lat>` an `set lon <lon>` |
| Neistart | `reboot` |

[Recommandéiert Astellungen](/guides/settings/) weist d'Preset-Wäerter fir all Géigend.
Ouni de richtege Preset héiert de Room Server de Mesh net.

**Änner d'Admin-Passwuert.** Am Ufank ass et `password`, a jiddereen, deen sech
domat aloggt, gëtt Admin. Zënter 1.19 muss et anescht si wéi d'Passwuert fir
eranzekommen.

**Wiel d'Passwuert fir eranzekommen.** Déi meescht Builds fänke mat `hello` un; `get
guest.password` weist dir däint. Jiddereen, deen et kennt, ka liesen a posten. Gëff
et de Leit, déi s du dobäi wëlls.

**Looss anerer ouni Passwuert liesen**, wann s du wëlls: `set allow.read.only on`
léisst jiddereen eran fir ze liesen, awer net fir ze posten. Standardméisseg ass et aus,
dofir kritt e falscht Passwuert keng Äntwert.

## 3. Placéieren {#place}

Stell en do op, wou e Repeater vum Mesh en héiert. Hie schéckt all 47 Stonnen
en Flood-Advert, sou datt anerer en dobäisetze kënnen. Tipp eemol `advert`,
nodeems s du en opgestallt hues, da muss keen esou laang waarden.

## 4. Aus der App aloggen {#login}

1. Fann de Room Server an denge Kontakter. Hien erschéngt, nodeems säin Advert
   dech erreecht huet.
2. Maach en op a logg dech mam Passwuert fir eranzekommen an.
3. D'Posts, déi s du verpasst hues, kommen een nom aneren eran. Schreif e Post
   wéi eng Message an engem Chat.

Mam Admin-Passwuert kriss du och Zougrëff op seng Astellungen. Da verwalts du en
iwwer Funk, mat deene selwechte Befeeler wéi iwwer USB. E puer Befeeler
funktionéieren nëmmen iwwer USB, zum Beispill `set freq` an `erase`.

Mat `room.post <text>` posts du eng Message am Numm vum Room Server selwer, zum
Beispill eng Ukënnegung.

All Befeel, mat deem, wat en mécht, an dem Wäert, mat deem en ufänkt, steet an
[CLI-Befeeler](/guides/cli/).

---
title: Stel in room server yn
lead: In room server is in berjochtenboerd foar dyn omkriten. Minsken dy't bûten berik wiene, logge letter yn en krije de berjochten dy't se mist hawwe.
description: 'Set in MeshCore room server op: flash him, stel syn preset, namme en wachtwurden yn, pleats him dêr''t de mesh him berikt en log yn fan de app út. Kontrolearre mei firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '1a336daa'
  seeded: '2026-12-25'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', '7d2b6306', 'a2cac539', '78f9240f', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '1a58570e', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'e8cd46fa', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Dizze side folget MeshCore firmware 1.19.0.

In berjocht yn in kanaal berikt allinnich de minsken dy't op dat stuit binnen berik binne. In room server bewarret de berjochten. As do ynlogst, stjoert er dy de berjochten dy't do mist hast, oant de lêste 32. In pleatslike groep brûkt der ien foar oankundigings en notysjes fan gearkomsten.

## Wat do earst witte moatst {#limits}

- **Hy bewarret berjochten allinnich yn it ûnthâld.** In werstart of stroomsteuring wisket se. Jou him fêste stroom.
- **Hy werhellet standert net.** Set dêrfoar in [repeater](/repeater-guide/) op in apart board.
- **In berjocht kin oant 151 bytes befetsje**, wat minder as in tekstberjocht.

## 1. Flashe it {#flash}

Elk board op de [apparatenside](/devices/) dat room server neamt, wurket.
Iepenje de [flasher](/firmware/flasher/), kies dyn board en kies
**Room server**.

De MeshCore firmware draait op LoRa boards, net op in Raspberry Pi kompjûter.
De boarnekoade hat in room server build foar de Raspberry Pi Pico W, in lyts
microcontroller board.

## 2. Stel him yn oer USB {#setup}

Hâld it board oan de USB-kabel. Iepenje de [seriële konsole](/firmware/console/) yn Chrome, Edge of Opera, en typ dizze kommando's:

| Wat | Kommando |
| --- | --- |
| De preset fan dyn gebiet | `set radio <freq>,<bw>,<sf>,<cr>` |
| Syn namme | `set name <name>` |
| Admin-wachtwurd | `password <new password>` |
| Wachtwurd om mei te dwaan | `set guest.password <password>` |
| Syn posysje, opsjoneel | `set lat <lat>` en `set lon <lon>` |
| Opnij starte | `reboot` |

Yn [Oanrikkemandearre ynstellingen](/guides/settings/) steane de wearden fan de preset foar elk gebiet.
Sûnder de goede preset heart de room server it mesh net.

**Feroarje it admin-wachtwurd.** It is earst `password`, en elkenien dy't dêrmei
ynlogt, wurdt behearder. Sûnt 1.19 moat it oars wêze as it wachtwurd om
mei te dwaan.

**Kies it wachtwurd om mei te dwaan.** De measte builds begjinne mei `hello`; `get
guest.password` lit dines sjen. Elkenien dy't it ken, kin lêze en skriuwe. Jou it
oan de minsken dy'tsto yn de room hawwe wolst.

**Lit oaren meilêze sûnder wachtwurd**, asto dat wolst: mei `set allow.read.only on`
kin elkenien deryn om te lêzen, mar net om te skriuwen. Standert stiet it út, en dan krijt
in ferkeard wachtwurd gjin antwurd.

## 3. Set it del {#place}

Set him wêr't in repeater fan de mesh him heart. Er stjoert elke 47 oere in
flood advert, sadat oaren him tafoegje kinne. Typ ien kear `advert` neidatst
him delset hast, sadat nimmen sa lang wachtsje hoecht.

## 4. Log yn fanút de app {#login}

1. Sykje de room server yn dyn kontakten. Er ferskynt neidat syn advert dy berikt hat.
2. Iepenje him en log yn mei it wachtwurd om mei te dwaan.
3. De berjochten dy't do mist hast, komme ien foar ien binnen. Skriuw in berjocht lykas in berjocht yn in chat.

Mei it adminwachtwurd krijst do ek tagong ta syn ynstellings. Do behearst him dan oer de radio, mei deselde kommando's as oer USB. Guon kommando's wurkje allinnich oer USB, lykas `set freq` en `erase`.

Mei `room.post <text>` pleatst do in berjocht út namme fan de room server sels, bygelyks in oankundiging.

Elk kommando, mei wat it docht en de wearde dêr't it mei begjint, stiet yn [CLI-kommando's](/guides/cli/).

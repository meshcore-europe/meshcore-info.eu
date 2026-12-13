---
title: Configurează un room server
lead: Un room server este un panou de mesaje pentru zona ta. Cine a fost în afara razei se conectează mai târziu și primește postările pierdute.
description: 'Configurează un room server MeshCore: instalezi firmware-ul, setezi presetarea, numele și parolele, îl așezi unde îl prinde mesh-ul și te conectezi din aplicație. Verificat cu firmware-ul 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e6b089dc'
  seeded: '2026-12-13'
  fields: {title: 'f009824a', lead: 'fee6ea65', description: '64bad31d'}
  sections: ['e445de0c', 'd5a2ba81', 'a2cac539', 'd9f101ec', 'a7e43b6c', '90136e6c']
  blocks: ['83a99ea7', '2a59dfc9', 'ea00d951', '7e664843', '8d420aad', '5af18a4f', 'e0312c5c', 'ed7ec5eb', 'ab1e7d03', 'adc42fbc', 'e239d5d7', '3ecc7110', '99c60406', '65274640', '3b844705', 'a414b40c', 'd4b15a52', '3710550c', '280cac91', '6483d354', '74b9da73']
---

Pagina aceasta urmează firmware-ul MeshCore 1.19.0.

Un mesaj pe canal ajunge doar la cei aflați în rază în acel moment. Un room
server păstrează postările. Când te conectezi, îți trimite ce ai pierdut,
până la ultimele 32. Un grup local îl folosește pentru anunțuri și notițe de
la întâlniri.

## Ce trebuie să știi mai întâi {#limits}

- **Păstrează postările doar în memorie.** O repornire sau o pană de curent
  le șterge. Alimentează-l de la o sursă stabilă.
- **Nu retransmite.** Pentru asta, pune un [repetor](/repeater-guide/) pe o
  placă separată.
- **O postare are cel mult 151 de octeți**, ceva mai puțin decât un SMS.

## 1. Instalează firmware-ul {#flash}

Merge orice placă de pe [pagina de dispozitive](/devices/) la care apare room
server. Deschide [flasherul](/firmware/flasher/), alege placa și selectează
**Room server**.

Firmware-ul MeshCore rulează pe plăci LoRa, nu pe un calculator Raspberry Pi.
În codul sursă există o versiune de room server pentru Raspberry Pi Pico W, o
placă mică cu microcontroler.

## 2. Configurează-l prin USB {#setup}

Lasă placa conectată la cablul USB. Deschide [consola serială](/firmware/console/)
în Chrome sau Edge și scrie aceste comenzi:

| Ce | Comandă |
| --- | --- |
| Presetarea zonei tale | `set radio <freq>,<bw>,<sf>,<cr>` |
| Numele lui | `set name <name>` |
| Parola de admin | `password <new password>` |
| Parola de acces | `set guest.password <password>` |
| Poziția lui, opțional | `set lat <lat>` și `set lon <lon>` |
| Repornire | `reboot` |

[Setările recomandate](/guides/settings/) dau valorile presetărilor pentru
fiecare zonă. Fără presetarea corectă, room serverul nu aude mesh-ul.

**Schimbă parola de admin.** Inițial este `password`, iar oricine se conectează
cu ea devine admin. De la 1.19 trebuie să difere de parola de acces.

**Alege parola de acces.** Majoritatea versiunilor pornesc cu `hello`; `get
guest.password` ți-o arată pe a ta. Oricine o știe poate citi și posta. Dă-o
celor pe care îi vrei în cameră.

**Lasă-i pe alții să citească fără parolă**, dacă vrei: `set allow.read.only on`
îi lasă pe toți să intre ca să citească, dar nu și să posteze. Implicit este
dezactivat, așa că o parolă greșită nu primește niciun răspuns.

## 3. Amplasează-l {#place}

Pune-l într-un loc unde îl aude un repetor al mesh-ului. Trimite un anunț
flood la fiecare 47 de ore, ca alții să-l poată adăuga. Scrie o dată `advert`
după ce l-ai amplasat, ca să nu aștepte nimeni atât.

## 4. Conectează-te din aplicație {#login}

1. Caută room serverul în contactele tale. Apare după ce anunțul lui a ajuns
   la tine.
2. Deschide-l și conectează-te cu parola de acces.
3. Postările pe care le-ai pierdut sosesc una câte una. Scrie o postare ca pe
   un mesaj într-un chat.

Cu parola de admin ai acces și la setările lui. Apoi îl administrezi prin
radio, cu aceleași comenzi ca prin USB. Unele comenzi merg doar prin USB, de
exemplu `set freq` și `erase`.

Cu `room.post <text>` publici un mesaj în numele room serverului, de exemplu
un anunț.

Toate comenzile, cu ce face fiecare și cu valoarea inițială, sunt în
[Comenzi CLI](/guides/cli/).

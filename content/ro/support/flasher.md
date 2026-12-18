---
title: Flasherul web nu funcționează
lead: Browserul nu îți vede placa sau scrierea firmware-ului se oprește la jumătate. Verifică browserul, cablul și modul plăcii.
description: Flasherul web MeshCore nu funcționează? Folosește Chrome, Edge sau Opera, un cablu de date, portul corect, modul DFU pe o placă nRF52 și, pe Linux, acces la portul serial. Verificat cu firmware-ul 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Pagina aceasta descrie firmware-ul MeshCore 1.19.0 și flasherul de pe acest site.

## 1. Folosește Chrome, Edge sau Opera {#browser}

[Flasherul](/firmware/flasher/) comunică cu placa prin suportul pentru port
serial din browser. Deschide-l în Chrome, Edge sau Opera, pe un computer.

## 2. Folosește un cablu de date {#cable}

Unele cabluri USB doar încarcă. Cu un astfel de cablu, placa primește curent,
dar browserul nu o vede deloc. Încearcă alt cablu și conectează placa direct
la computer, fără hub.

## 3. Alege portul corect {#port}

Când browserul îți cere un port, deconectează placa și urmărește ce intrare
dispare. Aceea este placa ta.

## 4. Treci placa nRF52 în modul DFU {#dfu}

Plăcile cu cip nRF52, cum ar fi RAK și Seeed T1000-E, primesc firmware nou
în modul DFU. Pe [flasher.meshcore.io](https://flasher.meshcore.io), apasă
întâi `Enter DFU mode`, apoi scrie firmware-ul. Poți și să copiezi fișierul
UF2 din [flasher](/firmware/flasher/) pe unitatea pe care o afișează placa
în modul DFU.

## 5. Pe Linux, dă-ți acces la port {#linux}

Pe Linux, flasherul poate da eroarea `Failed to open serial port`.
Utilizatorul tău are nevoie de acces la port:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Plăcile care se conectează prin USB-ul propriu al cipului, cum ar fi Heltec V4,
apar în schimb ca `/dev/ttyACM0`. Folosește acest nume în comandă. Ca să îl
găsești pe al tău, rulează `ls /dev/ttyACM* /dev/ttyUSB*` cu placa conectată
și apoi fără ea. Numele care dispare este al plăcii tale.

Sau adaugă-te în grupul `dialout` și autentifică-te din nou.

## 6. Firmware-ul s-a scris, dar placa nu pornește {#erase}

Pe [flasher.meshcore.io](https://flasher.meshcore.io), apasă `Erase Flash`,
apoi scrie din nou firmware-ul. Astfel ștergi și cheia nodului, și contactele.

**Tot nu merge?** Întreabă [grupul local](/community/) sau vezi celelalte
[probleme](/support/).

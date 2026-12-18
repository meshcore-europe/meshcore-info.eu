---
title: De Web-Flasher funktionéiert net
lead: De Browser gesäit däi Board net, oder d'Flashen hält an der Mëtt op. Kontrolléier de Browser, de Kabel an de Modus vum Board.
description: De MeshCore-Web-Flasher funktionéiert net? Huel Chrome, Edge oder Opera, en Datekabel, de richtege Port, den DFU-Modus op engem nRF52-Board, an op Linux Zougrëff op de serielle Port. Gepréift mat der Firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Dës Säit baséiert op der MeshCore-Firmware 1.19.0 an op dem Flasher vun dëser Websäit.

## 1. Huel Chrome, Edge oder Opera {#browser}

De [Flasher](/firmware/flasher/) schwätzt iwwer déi serielle Ports vun dengem
Browser mam Board. Maach en op engem Computer a Chrome, Edge oder Opera op.

## 2. Huel en Datekabel {#cable}

Verschidde USB-Kabele kënnen nëmme lueden. Mat esou engem Kabel kritt de Board
Stroum, mee de Browser gesäit en ni. Probéier en anere Kabel a steck de Board
direkt un de Computer, ouni Hub.

## 3. Wiel de richtege Port {#port}

Wann de Browser dech no engem Port freet, zitt de Board eraus a kuck, wéi eng
Entrée verschwënnt. Dat ass däi Board.

## 4. Setz en nRF52-Board an den DFU-Modus {#dfu}

Boards mat engem nRF52-Chip, wéi RAK an de Seeed T1000-E, huelen nei Firmware
am DFU-Modus un. Dréck op [flasher.meshcore.io](https://flasher.meshcore.io)
fir d'éischt op `Enter DFU mode`, an da flash. Du kanns och d'UF2-Datei vum
[Flasher](/firmware/flasher/) op de Laufwierk kopéieren, deen de Board am
DFU-Modus weist.

## 5. Gëff dir op Linux Zougrëff op de Port {#linux}

Op Linux kann de Flasher mat `Failed to open serial port` ofbriechen. Däi
Benotzerkont brauch Zougrëff op de Port:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Boards, déi sech iwwer den eegenen USB vum Chip verbannen, wéi den Heltec V4, erschéngen
amplaz als `/dev/ttyACM0`. Benotz dann dee Numm am Befehl. Fir däin erauszefannen,
fëier `ls /dev/ttyACM* /dev/ttyUSB*` mat agestachem Board aus, an dann nach eng
Kéier ouni d'Board. Den Numm, dee verschwënnt, ass däi Board.

Oder setz dech an d'Grupp `dialout` a mell dech nei un.

## 6. D'Flashen huet geklappt, mee de Board start net {#erase}

Dréck op [flasher.meshcore.io](https://flasher.meshcore.io) op `Erase Flash`,
an da flash nach eng Kéier. Dobäi läschs du och de Schlëssel an d'Kontakter vum
Node.

**Kënns du ëmmer nach net weider?** Fro deng [lokal Grupp](/community/), oder
kuck dir déi aner [Problemer](/support/) un.

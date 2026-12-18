---
title: Webflasheren virker ikke
lead: Nettleseren finner ikke kortet ditt, eller flashingen stopper halvveis. Sjekk nettleseren, kabelen og modusen kortet står i.
description: Virker ikke MeshCore-webflasheren? Bruk Chrome, Edge eller Opera, en datakabel, riktig port og DFU-modus på et nRF52-kort. På Linux trenger du tilgang til serieporten. Kontrollert mot firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Denne siden gjelder MeshCore-firmware 1.19.0 og flasheren på dette nettstedet.

## 1. Bruk Chrome, Edge eller Opera {#browser}

[Flasheren](/firmware/flasher/) kommuniserer med kortet via nettleserens
støtte for serieporter. Åpne den i Chrome, Edge eller Opera på en datamaskin.

## 2. Bruk en datakabel {#cable}

Noen USB-kabler kan bare lade. Med en slik kabel får kortet strøm, men
nettleseren finner det aldri. Prøv en annen kabel, og koble den rett til
datamaskinen uten hub.

## 3. Velg riktig port {#port}

Når nettleseren ber deg velge port, trekker du ut kortet og ser hvilken
oppføring som forsvinner. Den oppføringen er kortet ditt.

## 4. Sett et nRF52-kort i DFU-modus {#dfu}

Kort med en nRF52-brikke, som RAK og Seeed T1000-E, tar imot ny firmware
i DFU-modus. På [flasher.meshcore.io](https://flasher.meshcore.io) trykker du
først på `Enter DFU mode` og flasher deretter. Du kan også kopiere UF2-filen fra
[flasheren](/firmware/flasher/) til stasjonen kortet viser i DFU-modus.

## 5. Gi deg selv tilgang til porten på Linux {#linux}

På Linux kan flasheren feile med `Failed to open serial port`. Brukeren din
må ha tilgang til porten:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Kort som kobler til via brikkens egen USB, som Heltec V4, dukker i stedet opp
som `/dev/ttyACM0`. Bruk det navnet i kommandoen. For å finne ditt kjører du
`ls /dev/ttyACM* /dev/ttyUSB*` med kortet tilkoblet og en gang til uten.
Navnet som forsvinner, er kortet ditt.

Du kan også legge deg selv til i gruppen `dialout` og logge inn på nytt.

## 6. Flashingen gikk bra, men kortet starter ikke {#erase}

På [flasher.meshcore.io](https://flasher.meshcore.io) trykker du på `Erase Flash`
og flasher på nytt. Da sletter du også nodens nøkkel og kontakter.

**Står du fortsatt fast?** Spør den [lokale gruppen](/community/) din, eller se de andre
[problemene](/support/).

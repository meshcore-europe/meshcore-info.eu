---
title: El flasher web no funciona
lead: El navegador no detecta la placa, o la càrrega del firmware s'atura a mitges. Revisa el navegador, el cable i el mode de la placa.
description: El flasher web de MeshCore no funciona? Fes servir Chrome, Edge o Opera, un cable de dades, el port correcte, el mode DFU en una placa nRF52 i, a Linux, accés al port sèrie. Comprovat amb el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Aquesta pàgina es basa en el firmware 1.19.0 de MeshCore i en el flasher d'aquest web.

## 1. Fes servir Chrome, Edge o Opera {#browser}

El [flasher](/firmware/flasher/) es comunica amb la placa a través del suport
de port sèrie del navegador. Obre'l amb Chrome, Edge o Opera, en un ordinador.

## 2. Fes servir un cable de dades {#cable}

Alguns cables USB només carreguen. Amb un d'aquests, la placa rep corrent però
el navegador no la detecta mai. Prova un altre cable i connecta'l directament
a l'ordinador, sense cap concentrador.

## 3. Tria el port correcte {#port}

Quan el navegador et demani un port, desconnecta la placa i mira quina entrada
desapareix. Aquesta és la teva placa.

## 4. Posa una placa nRF52 en mode DFU {#dfu}

Les plaques amb un xip nRF52, com les RAK i la Seeed T1000-E, accepten
firmware nou en mode DFU. A [flasher.meshcore.io](https://flasher.meshcore.io),
prem primer `Enter DFU mode` i després carrega el firmware. També pots copiar
el fitxer UF2 del [flasher](/firmware/flasher/) a la unitat que la placa
mostra en mode DFU.

## 5. A Linux, dona't accés al port {#linux}

A Linux, el flasher pot fallar amb `Failed to open serial port`. El teu usuari
necessita accés al port:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Les plaques que es connecten per l'USB del mateix xip, com la Heltec V4,
apareixen en canvi com a `/dev/ttyACM0`. Fes servir aquest nom a l'ordre. Per
trobar el teu, executa `ls /dev/ttyACM* /dev/ttyUSB*` amb la placa connectada i
torna-ho a fer sense. El nom que desapareix és la teva placa.

També pots afegir-te al grup `dialout` i tornar a iniciar la sessió.

## 6. El firmware s'ha carregat, però la placa no arrenca {#erase}

A [flasher.meshcore.io](https://flasher.meshcore.io), prem `Erase Flash` i
torna a carregar el firmware. Això també esborra la clau i els contactes del
node.

**Encara no te'n surts?** Pregunta al teu [grup local](/community/) o consulta
els altres [problemes](/support/).

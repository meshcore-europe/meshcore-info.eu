---
title: Il web flasher non funziona
lead: Il browser non vede la tua scheda, oppure il flashing si blocca a metà. Controlla il browser, il cavo e la modalità della scheda.
description: Il web flasher di MeshCore non funziona? Usa Chrome, Edge o Opera e un cavo dati. Scegli la porta giusta e metti la scheda nRF52 in modalità DFU. Su Linux ti serve l'accesso alla porta seriale. Verificato con il firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Questa pagina si basa sul firmware MeshCore 1.19.0 e sul flasher di questo sito.

## 1. Usa Chrome, Edge o Opera {#browser}

Il [flasher](/firmware/flasher/) comunica con la scheda tramite il supporto
per le porte seriali del browser. Aprilo in Chrome, Edge o Opera, su un computer.

## 2. Usa un cavo dati {#cable}

Alcuni cavi USB servono solo per la ricarica. Con uno di questi la scheda
riceve corrente, ma il browser non la vede mai. Prova un altro cavo e
collegalo direttamente al computer, senza hub.

## 3. Scegli la porta giusta {#port}

Quando il browser ti chiede una porta, scollega la scheda e guarda quale voce
sparisce. Quella è la tua scheda.

## 4. Metti una scheda nRF52 in modalità DFU {#dfu}

Le schede con chip nRF52, come RAK e Seeed T1000-E, ricevono il nuovo firmware
in modalità DFU. Su [flasher.meshcore.io](https://flasher.meshcore.io) premi
prima `Enter DFU mode`, poi avvia il flashing. Puoi anche copiare il file UF2
dal [flasher](/firmware/flasher/) sull'unità che la scheda mostra in modalità DFU.

## 5. Su Linux, datti l'accesso alla porta {#linux}

Su Linux il flasher può fallire con `Failed to open serial port`. Il tuo utente
deve avere accesso alla porta:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Le schede che si collegano tramite la porta USB del chip stesso, come la Heltec V4,
appaiono invece come `/dev/ttyACM0`. Usa quel nome nel comando. Per trovare il tuo,
esegui `ls /dev/ttyACM* /dev/ttyUSB*` con la scheda collegata e poi di nuovo senza.
Il nome che sparisce è la tua scheda.

In alternativa, aggiungiti al gruppo `dialout` ed esegui di nuovo l'accesso.

## 6. Il flashing è riuscito, ma la scheda non si avvia {#erase}

Su [flasher.meshcore.io](https://flasher.meshcore.io) premi `Erase Flash`,
poi ripeti il flashing. Così cancelli anche la chiave e i contatti del nodo.

**Sei ancora bloccato?** Chiedi al tuo [gruppo locale](/community/), oppure
consulta gli altri [problemi](/support/).

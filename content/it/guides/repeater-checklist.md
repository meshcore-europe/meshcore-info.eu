---
title: Checklist del ripetitore
lead: Controlla il tuo ripetitore prima di installarlo. Ogni riga indica cosa controllare, il comando che lo mostra e la guida che lo spiega.
description: 'Una checklist per un ripetitore MeshCore prima di montarlo su un tetto o un palo: cosa controllare via USB, come montarlo e il test da fare prima di andartene.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Un ripetitore sul tetto è difficile da raggiungere, quindi controllalo finché è ancora sulla tua scrivania. La [guida al ripetitore](/repeater-guide/) spiega ogni passaggio. I valori, come il preset e i limiti di hop, vengono dalle [impostazioni per la tua zona](/guides/settings/). Digita i comandi via USB, per esempio nella [console seriale](/firmware/console/). Questo elenco si riferisce al firmware MeshCore 1.19.0.

## Prima di iniziare {#start}

- [ ] Le [mappe di copertura](/map/) o il tuo [gruppo locale](/community/) indicano che
      nella zona serve un ripetitore. Vedi [Ti serve un ripetitore?](/repeater-guide/#need)
- [ ] Il proprietario del luogo ha dato il suo consenso e puoi accedere al ripetitore per
      la manutenzione. Vedi [Un ripetitore sul tuo edificio](/guides/host-a-repeater/).
- [ ] Batteria e pannello sono dimensionati per il mese invernale peggiore. Vedi
      [Dimensionare alimentazione e pannello solare](/repeater-guide/#power).

## Alla scrivania, via USB {#usb}

- [ ] La scheda usa il firmware **Repeater**: `ver` ne mostra la versione. Vedi
      [Configuralo](/repeater-guide/#config).
- [ ] Su una scheda nRF52, la risposta a `get bootloader.ver` contiene `OTAFIX`.
      Vedi [Aggiornalo via radio](/repeater-guide/#update).
- [ ] `get radio` mostra il preset della tua zona.
- [ ] `get dutycycle` mostra 10. Vedi [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` sommato al guadagno della tua antenna resta entro 500 mW e.r.p. Vedi
      [Potenza: e.r.p. e la tua antenna](/repeater-guide/#erp).
- [ ] La password dell'amministratore non è più `password`.
- [ ] `get guest.password` mostra una password.
- [ ] `get name` mostra il nome che il tuo gruppo locale usa per i suoi ripetitori.
- [ ] `get lat` e `get lon` mostrano la posizione del sito.
- [ ] `get owner.info` indica come gli altri operatori possono contattarti.
- [ ] `region` mostra le regioni della tua zona. `get flood.max.advert` e
      `get flood.max.unscoped` mostrano i limiti di hop della zona. Vedi
      [Riduci il traffico](/guides/settings/#traffic).
- [ ] Hai conservato in un posto sicuro la chiave privata che ottieni con `get prv.key`.
- [ ] `clock` mostra l'ora attuale, in UTC.
- [ ] Con l'alimentazione solare, `powersaving` mostra `on`.

## Sul tetto {#roof}

- [ ] L'antenna va collegata prima di alimentare il ripetitore.
- [ ] L'antenna sta in verticale in cima al palo, lontano da parti metalliche. Vedi
      [Montaggio](/guides/antenna/#mounting).
- [ ] Ogni connettore all'aperto è sigillato e il cavo forma un'ansa antigoccia.
- [ ] Il contenitore è chiuso e ha uno sfiato o un foro di scarico. Vedi
      [Hardware](/repeater-guide/#hardware).
- [ ] Sulla scatola c'è un'etichetta che dice come contattarti, con il link
      `meshcore-info.eu/found`. Spiega a chi la trova
      [che cos'è la scatola](/found-a-repeater/).

## Prima di andartene {#leave}

- [ ] Da lontano, raggiungi il ripetitore dall'app con il tuo companion.
- [ ] Hai inviato `advert`, così i nodi di tutta la mesh vengono a sapere del ripetitore.
- [ ] Il tuo [gruppo locale](/community/) sa che il ripetitore è attivo.

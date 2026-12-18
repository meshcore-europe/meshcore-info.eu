---
title: Quando la corrente manca per giorni
lead: MeshCore funziona senza internet e senza rete elettrica, ma solo se lo prepari prima che la corrente salti. Ecco cosa organizzare adesso e come usare la mesh durante il blackout.
description: 'Prepara MeshCore per un lungo blackout: carica e prova il tuo companion, conosci il canale del gruppo locale, tieni acceso il ripetitore a batteria o a energia solare e trasmetti meno durante il blackout.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Con un companion e un ripetitore a batteria, i messaggi continuano a passare
anche senza corrente e senza internet. Funziona però solo se prepari tutto
in anticipo. Durante un blackout non puoi scaricare un'app, cercare un
canale o comprare una scheda. Questa pagina si basa sul firmware MeshCore 1.19.0.

{{< callout type="warning" >}}
MeshCore non è un servizio di emergenza. Se sei in pericolo, chiama il 112.
Nessuno sa se la mesh vicino a te porterà un messaggio durante una crisi:
dipende dai ripetitori intorno a te, dalle loro batterie e dal traffico.
{{< /callout >}}

## Prima che salti la corrente {#before}

- **Configura subito il tuo companion.** Il companion è il nodo da cui
  scrivi, abbinato al tuo telefono. L'app MeshCore comunica con il companion
  via Bluetooth, senza internet. Installa il firmware, fai l'abbinamento e imposta
  oggi stesso il [preset](/guides/settings/) della tua zona.
- **Salva contatti e canali.** Aggiungi come contatti le persone che vuoi
  raggiungere ed entra nei canali della tua zona. Durante il blackout non
  avrai un sito dove cercarli.
- **Concorda un canale con chi vive con te.** Scegli un canale e un orario
  per controllarlo, per esempio ogni ora esatta. Scrivilo su carta.
- **Conosci il tuo gruppo locale.** Il tuo [gruppo locale](/community/) sa
  quali ripetitori hanno una batteria e forse gestisce un canale apposito.
  Chiedi adesso.
- **Ricarica e tieni carico.** Tieni un power bank per il telefono e per il
  companion, e ricarica entrambi ogni mese. Verifica quanto dura il tuo
  companion con una carica.
- **Fai una prova.** Una volta al mese manda un messaggio a qualcuno che
  abita a qualche via di distanza. Così sai che funziona prima di averne bisogno.

## Il tuo ripetitore {#repeater}

Un ripetitore inoltra i messaggi per tutti. Se è collegato alla rete
elettrica, si spegne quando salta la corrente. Per tenerlo acceso:

- **Dagli una batteria.** Calcola almeno 5-7 giorni senza sole. La
  [guida al ripetitore](/repeater-guide/#power) spiega come misurare il
  consumo e dimensionare batteria e pannello.
- **Attiva il risparmio energetico.** Con `powersaving on` il ripetitore
  va in sospensione tra un pacchetto e l'altro.
- **Rimetti l'ora dopo il blackout.** Un ripetitore senza modulo orologio
  perde l'ora a ogni interruzione di corrente. Con `clock sync` dal telefono
  la reimposti.

## Durante il blackout {#during}

- **Trasmetti meno.** Ogni ripetitore che riceve il tuo messaggio lo
  ritrasmette, e tutti condividono il tempo di trasmissione. Scrivi messaggi
  brevi e non ripetere un messaggio che non ha ancora ricevuto risposta.
- **Resta nella tua regione.** Invia alla [regione](/guides/settings/#traffic)
  più piccola che raggiunge le persone a cui scrivi.
- **Risparmia le batterie.** Abbassa la luminosità dello schermo del telefono
  e controlla la mesh agli orari concordati, non tutto il giorno.
- **Aspettati dei buchi.** Le [mappe di copertura](/map/) e gli strumenti di
  analisi hanno bisogno di internet, quindi smettono di funzionare. Un
  ripetitore con la batteria scarica esce dalla mesh, e i messaggi possono
  allora prendere un altro percorso o non arrivare.

## Cos'altro ti serve {#else}

MeshCore trasporta brevi messaggi di testo. Non sostituisce una radio per le
notizie né una linea telefonica verso i servizi di emergenza. Le autorità
del tuo paese indicano cos'altro tenere in casa, come
[Denk vooruit](https://www.denkvooruit.nl) nei Paesi Bassi e il
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
in Germania.

Le [linee guida sulla preparazione della popolazione](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
della Commissione europea, di novembre 2026, suggeriscono che un piano familiare
indichi come raggiungere famiglia e amici quando le reti mobili non
funzionano. La mesh può essere uno di questi modi, una volta che l'hai provata da
casa. Le linee guida non citano nessuna radio mesh.

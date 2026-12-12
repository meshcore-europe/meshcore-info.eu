---
title: Cambiare la tua chiave
lead: La tua chiave pubblica è l'identità del tuo nodo. Puoi dare a un ripetitore una chiave con un prefisso libero, oppure spostare la chiave del tuo companion su una nuova scheda.
description: 'Cambiare la chiave pubblica di un nodo MeshCore: imposti una nuova chiave su un ripetitore via USB, oppure importi una chiave nel tuo companion dall''app. E cosa cambia per i tuoi contatti. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Questa pagina si basa sul firmware MeshCore 1.19.0. I nomi dei menu possono
variare un po' tra una versione dell'app e l'altra.

Ogni nodo ha una chiave privata e una chiave pubblica. Il nodo le genera in modo
casuale la prima volta che lo flashi. La chiave pubblica è la sua identità: i contatti
lo riconoscono da quella chiave. Un percorso indica un ripetitore con i primi
byte della chiave, il *prefisso*.

**Per tutti gli altri, una nuova chiave è un nuovo nodo.** I contatti che
conoscevano la vecchia chiave non ti raggiungono più. Dopo il cambio invia un
annuncio flood, così possono aggiungerti di nuovo.

## Creare una chiave {#make}

Con [Genera una chiave](/guides/keygen/) crei una chiave nel browser, con un
prefisso a tua scelta. Scegline uno che non usi nessun ripetitore vicino a te.

## Su un ripetitore o un room server {#repeater}

Via USB, nella [console seriale](/firmware/console/):

1. Con `get prv.key` vedi la chiave privata attuale. Conservala in un posto sicuro.
2. Con `set prv.key <key>` imposti quella nuova.
3. Con `reboot` la nuova chiave diventa attiva.

## Sul tuo companion {#companion}

Prima di cambiare qualcosa, esporta dall'app la chiave privata del tuo
companion. Poi importa la nuova chiave nelle impostazioni dell'app.

Con gli stessi passaggi sposti la tua identità su una nuova scheda: esporta la
chiave dal vecchio companion e importala su quello nuovo. Così i tuoi contatti
ti raggiungono come prima.

## Tieni al sicuro la tua chiave {#safe}

Chi ha la tua chiave privata può inviare messaggi a nome tuo. Non condividerla
e non metterla in uno screenshot.

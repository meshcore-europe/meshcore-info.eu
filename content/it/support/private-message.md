---
title: Inviare un messaggio privato
lead: 'Apri un contatto e scrivi. Solo quella persona può leggere il messaggio: è cifrato end to end, e l’app ti mostra quando è arrivato.'
description: 'Inviare un messaggio privato (diretto) con MeshCore: apri un contatto e scrivi, vedi quando è arrivato e cosa fare se non arriva. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Questa pagina segue il firmware MeshCore 1.19.0. I nomi dei menu possono
cambiare un po’ tra una versione dell’app e l’altra.

Un messaggio privato, o messaggio diretto, va a un solo contatto. Un messaggio
sul canale va a tutti quelli che hanno quel canale.

## Invialo {#send}

1. Tu devi avere l’altra persona tra i contatti, e lei deve avere te. Vedi
   [aggiungere un contatto](/support/add-contact/).
2. Apri il contatto nell’app e scrivi il messaggio.
3. Invialo. L’app lo contrassegna quando l’altra parte conferma che è arrivato.

Solo quel contatto può leggerlo: è cifrato end-to-end. I ripetitori lungo la
strada lo inoltrano senza leggerlo.

## Come trova la strada {#route}

Il tuo primo messaggio a un contatto va in flood: ogni ripetitore che lo
sente lo inoltra. La conferma riporta indietro il percorso seguito dal messaggio.
I messaggi successivi seguono quel percorso, e trasmettono solo i ripetitori
che ne fanno parte.

Se il percorso si interrompe, l’app invia di nuovo il messaggio e, di default,
manda in flood l’ultimo tentativo. Poi un nuovo percorso prende il posto del
vecchio. Puoi anche azzerare tu stesso il percorso verso quel contatto
nell’app.

## Il messaggio non arriva {#fails}

Un messaggio senza conferma non ha raggiunto l’altra parte, oppure la
conferma si è persa sulla via del ritorno. Vedi
[i messaggi non arrivano](/support/messages/#direct) per le cause, dalla più
probabile in giù.

Avanti: [raggiungere un ripetitore](/support/reach-repeater/).

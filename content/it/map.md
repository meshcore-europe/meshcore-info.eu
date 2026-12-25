---
title: Mappe di copertura
layout: map
lead: Guarda fin dove arriva la mesh, dove si trovano i nodi e come viaggiano i messaggi. Queste mappe le gestiscono comunità di tutta Europa.
description: 'Mappe MeshCore in tempo reale, mappe di copertura e analizzatori di pacchetti per l''Europa e per paese: vedi i nodi vicino a te e fin dove arriva la mesh.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'e0c67ce5'
  seeded: '2026-12-25'
  fields: {title: '4b9f20a0', lead: 'fedb89bb', description: '1221974d'}
  sections: ['e0c67ce5']
  blocks: ['e867bc5e', '9d4a2ad8', '763fc710', '290333c4', '9fef7e16']
---

Un nodo compare su queste mappe quando il proprietario lo pubblica, o quando lo sente un *observer*: un nodo che riferisce via internet ciò che sente. Quindi nessuna mappa è completa. Gli analizzatori mostrano il traffico che i loro observer ricevono: pacchetti, percorsi e attività dei canali. I messaggi diretti restano cifrati, quindi nessun analizzatore mostra cosa dicono.

Un nodo si trova sulla mappa dove l'ha messo il suo proprietario. Questa
posizione può essere sbagliata o non aggiornata. Un messaggio flood segue più
percorsi contemporaneamente. La rotta su una mappa è il percorso della copia
arrivata per prima: le altre non vengono registrate.

Un percorso su una mappa ti sembra improbabile? Controlla 2 dei suoi nodi con
Line of Sight nell'app MeshCore. La [guida ai ripetitori](/repeater-guide/#check-site)
spiega come fare.

Queste mappe hanno bisogno di internet, la mesh no. [La rete](/network/) spiega perché.

Gestisci un ripetitore, cioè un nodo che inoltra i messaggi? Imposta la sua
posizione con `set lat` e `set lon`, così le mappe possono collocarlo. La
[guida al ripetitore](/repeater-guide/#config) ti spiega come fare.

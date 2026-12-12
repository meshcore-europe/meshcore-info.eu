---
title: Raggiungere un ripetitore
lead: 'Raggiungi un ripetitore attraverso la mesh, dal tuo companion: accedi con la sua password e leggi il suo stato. Con il Bluetooth non ti colleghi a un ripetitore.'
description: 'Collegati a un ripetitore MeshCore: accedi attraverso la mesh dall''app come ospite o come admin, controlla che risponda e traccia il percorso fino a lui. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Questa pagina si basa sul firmware MeshCore 1.19.0. I nomi dei menu possono
variare un po' tra le versioni dell'app.

Un ripetitore non ha il Bluetooth. Lo raggiungi attraverso la mesh o con un cavo:

- **Attraverso la mesh**, dall'app sul tuo companion. Funziona da qualsiasi
  punto raggiunto dalla mesh.
- **Via USB**, con un cavo, nella [console seriale](/firmware/console/).

## Accedere attraverso la mesh {#login}

1. Cerca il ripetitore tra i tuoi contatti. Compare dopo che il suo annuncio
   ti ha raggiunto; i ripetitori ne inviano uno ogni 47 ore.
2. Aprilo e accedi.
   - Come **ospite**, con la password ospite, oppure senza se non ne ha una.
     Vedi il suo stato e i suoi vicini.
   - Con la **password di sola lettura**, se il proprietario ne ha impostata
     una. Leggi anche i suoi sensori. I ripetitori hanno questa password dalla 1.19.
   - Come **admin**, con la password admin. Puoi anche modificarne le
     impostazioni. Vedi [gestire un ripetitore](/support/manage-repeater/).
3. Una volta dentro, chiedi il suo stato: la batteria, da quanto tempo è acceso
   e quanti pacchetti ha inviato e ricevuto.

Ogni richiesta genera traffico sulla mesh. Accedi quando ti serve, non a
intervalli fissi.

## Controllare che risponda {#ping}

La risposta al tuo accesso è la verifica: il ripetitore ti ha sentito, e tu
hai sentito lui. Se non c'è risposta, uno dei due segnali non è arrivato.
Riprova da un punto più alto, oppure controlla il percorso qui sotto.

**Traccia il percorso.** Dall'app puoi inviare una traccia lungo il percorso
verso un contatto. Ogni ripetitore lungo il percorso aggiunge quanto bene ha
sentito quello precedente. Così vedi quale hop è debole.

## Non risponde {#fails}

- **La password è sbagliata.** Un ripetitore non risponde affatto a una
  password sbagliata, quindi sembra fuori portata.
- **È fuori portata.** Vedi
  [nessun nodo o contatto](/support/no-nodes/#reach) per capire come trovare
  un ripetitore a portata.
- **Il percorso verso il ripetitore si è interrotto.** Azzera il percorso verso
  il ripetitore nell'app, così il prossimo accesso va in flood.

Avanti: [gestire un ripetitore](/support/manage-repeater/).

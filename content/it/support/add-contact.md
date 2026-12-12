---
title: Aggiungere un contatto
lead: Una persona compare tra i tuoi contatti quando il suo annuncio ti raggiunge, oppure quando scansioni il suo codice QR. Invia anche tu il tuo annuncio, così può aggiungerti.
description: 'Aggiungere un contatto MeshCore: da un annuncio, con un codice QR o condividendo il tuo. Perché un contatto non compare e cosa controllare. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Questa pagina si basa sul firmware MeshCore 1.19.0. I nomi dei menu possono
variare leggermente da una versione dell'app all'altra.

Un contatto è un nodo che il tuo companion conosce: una persona, un ripetitore
o un room server. Per scambiarvi messaggi diretti dovete essere l'uno nei
contatti dell'altro.

## Da un annuncio {#advert}

Un *annuncio* è il breve pacchetto con cui un nodo comunica il proprio nome e
la propria chiave.

1. Chiedi all'altra persona di inviare un annuncio flood dalla sua app.
2. Il suo nome compare tra i tuoi contatti quando l'annuncio ti raggiunge.
3. Invia anche tu un annuncio flood, così l'altra persona riceve il tuo.

Un annuncio flood passa attraverso i ripetitori. Un annuncio a zero hop arriva
solo alle radio che ti sentono direttamente.

**Il tuo companion aggiunge da solo i nuovi nodi**, a meno che tu non abbia
disattivato questa funzione. Nelle impostazioni dell'app vedi quali tipi
aggiunge: persone, ripetitori, room server, sensori. Se la funzione è
disattivata, aggiungi tu il nodo dall'elenco degli annunci ricevuti.

## Con un codice QR {#qr}

Apri il tuo contatto nell'app e mostrane il codice QR. L'altra persona lo
scansiona e tu compari tra i suoi contatti. Funziona anche senza radio, per
esempio a un [incontro](/meetings/).

## Il contatto non compare {#missing}

- **Il suo annuncio non ti ha raggiunto.** Senza un ripetitore a portata, senti
  solo le radio vicine. Vedi [nessun nodo o contatto](/support/no-nodes/).
- **La tua lista contatti è piena.** L'app può sostituire il contatto più
  vecchio che non è tra i preferiti. Elimina i contatti che non usi più.

Avanti: [inviare un messaggio privato](/support/private-message/).

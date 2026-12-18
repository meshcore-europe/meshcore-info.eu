---
title: Creare un canale privato
lead: Un canale privato è una chat di gruppo per le persone che scegli tu. Lo crei nell'app, condividi la sua chiave con loro e solo loro possono leggerlo.
description: 'Creare un canale privato MeshCore: crealo nell''app, condividi la chiave come codice QR, aggiungi un canale che qualcuno ha condiviso con te e scopri cosa ne vedono ancora gli altri. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Questa pagina segue il firmware MeshCore 1.19.0. I nomi dei menu possono
cambiare un po' da una versione dell'app all'altra.

Un canale è un nome più una chiave. Il canale Public e i canali hashtag, come
`#utrecht`, hanno una chiave che chiunque può conoscere. Un canale privato
riceve una chiave casuale. Solo le persone a cui la dai possono leggerlo.

## Creare il canale {#make}

1. Apri i canali nell'app e tocca il pulsante per aggiungerne uno.
2. Scegli di creare un canale privato e dagli un nome.
3. L'app genera una chiave casuale per il canale. Puoi scriverci subito.

Il nome è solo un'etichetta sul tuo nodo. È la chiave a decidere chi legge il
canale. Due canali privati con lo stesso nome restano quindi due canali.

## Condividere la chiave {#share}

Apri il canale e condividilo. L'app mostra un codice QR con il nome e la
chiave.

- **Mostra il codice QR** alle persone che vuoi nel canale, per esempio a un
  [incontro](/meetings/).
- **Invia la chiave** solo tramite una chat di cui ti fidi, o con un messaggio
  privato sulla mesh. Non pubblicarla mai in un canale, in una chat di gruppo o in un forum.

Chi ha la chiave può leggere il canale e scriverci. Può anche passare la
chiave ad altri. Non puoi revocarla. Per escludere qualcuno, crea un nuovo
canale e condividine la chiave solo con gli altri.

## Aggiungere un canale condiviso con te {#add}

1. Apri i canali nell'app e tocca il pulsante per aggiungerne uno.
2. Scansiona il codice QR, oppure scegli di unirti a un canale privato e
   inserisci il nome e la chiave.
3. Da quel momento vedi i messaggi del canale. Quelli inviati prima non li
   ricevi.

Un nodo ha un numero fisso di posti per i canali, da 8 a 40 sulla maggior
parte delle schede. Quando sono tutti occupati, rimuovi un canale che non usi più.

## Chi può leggerlo {#who}

Solo i nodi con la chiave possono leggere un messaggio. I ripetitori lo
inoltrano senza leggerlo, come un [messaggio privato](/support/private-message/).

Ciò che gli altri vedono comunque, e ciò che gli [observer](/network/) segnalano alle mappe:

- che è partito un messaggio nel canale, quando e attraverso quali ripetitori;
- un indizio di 1 byte sulla chiave, decisamente troppo corto per ricavarla.

Non vedono il nome del canale, il testo né chi l'ha scritto.

Dentro il canale un nome non è una prova. Chiunque abbia la chiave può
scrivere con qualsiasi nome. Per qualcosa che solo una persona può dire, usa
un [messaggio privato](/support/private-message/).

Un messaggio di canale viaggia sempre in flood, quindi occupa tempo di
trasmissione in tutta la zona. Scrivi messaggi brevi.

Avanti: [raggiungere un ripetitore](/support/reach-repeater/).

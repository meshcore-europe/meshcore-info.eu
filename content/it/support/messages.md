---
title: I messaggi non arrivano
lead: Mandi un messaggio e l'altra persona non lo riceve mai. Capisci se è un messaggio diretto o un messaggio su un canale, poi controlla le cause di quel tipo.
description: I messaggi MeshCore non arrivano? Controlla i contatti da entrambe le parti, le regioni sui ripetitori, nome e chiave del canale e la portata del tuo nodo. Verificato con il firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Questa pagina segue il firmware MeshCore 1.19.0. Prima di tutto verifica che il tuo
nodo veda altri nodi. Se non li vede, parti da
[nessun nodo o contatto](/support/no-nodes/).

## Un messaggio diretto non arriva {#direct}

**Dovete avervi a vicenda tra i contatti.** Un nodo scarta il messaggio di chi
non conosce, senza avvisare il mittente. Manda un annuncio flood e chiedi all'altra
persona di mandarne uno anche lei. A quel punto ognuno compare nella lista dell'altro.

**I contatti vecchi funzionano, quelli nuovi mai.** Il primo messaggio va in
flood. Se porta una regione, un ripetitore lo inoltra solo se ha quella regione.
Un messaggio senza regione passa, a meno che il ripetitore blocchi quelli senza.
I messaggi successivi seguono un percorso appreso, e nessun controllo di regione
li ferma. Chiedi al tuo [gruppo locale](/community/) quali regioni hanno i
ripetitori della tua zona, e controlla
[le impostazioni per la tua zona](/guides/settings/#traffic).

**Il messaggio arriva, la conferma no.** L'altra persona ha letto il tuo
messaggio, ma la tua app aspetta ancora. Il percorso di ritorno può essere più
debole di quello di andata. Al primo messaggio, l'app di chi riceve manda la
conferma in flood nella propria regione. Se la tua regione e quella dell'altra persona sono diverse e
nessun ripetitore le ha entrambe, la conferma non ti raggiunge mai. Mettiti
d'accordo con il tuo contatto su una sola regione, oppure chiedi al tuo
[gruppo locale](/community/) quale usare.

**Prima funzionava, poi ha smesso.** Un messaggio a un contatto noto segue il
percorso che ha appreso. Se un ripetitore su quel percorso sparisce, il
messaggio si perde per strada. Nell'app azzera il percorso verso quel contatto:
così il messaggio successivo va in flood e trova un nuovo percorso.

## Un messaggio sul canale non arriva {#channel}

**Controlla che il canale sia lo stesso sui due nodi.** Un canale è un nome e una chiave. Per un canale hashtag come `#nl`, la chiave deriva dal nome, quindi lo stesso nome dà lo stesso canale. Controlla l'ortografia, con il `#`. Per un canale privato, a ciascuno dei due serve la stessa chiave. [Trova i canali](/guides/channels/) mostra i canali sentiti nel tuo paese, con le loro chiavi.

**Controlla la regione del canale.** Un messaggio di canale parte sempre in flood. Quando porta una regione, un ripetitore che non ha quella regione non lo inoltra, come per un primo messaggio diretto qui sopra. Senza regione passa, a meno che il ripetitore non blocchi quei messaggi.

## Il tuo messaggio non esce {#reach}

Leggi quello che scrivono gli altri, ma nessuno ti risponde. Quindi il tuo
preset è giusto: con quello sbagliato non sentiresti proprio niente.

**Guarda se un ripetitore ti ha sentito.** L'app può contare quante volte il
tuo nodo ha sentito un ripetitore inoltrare il tuo messaggio. Se è successo, un
ripetitore vicino a te ha il tuo messaggio, ma questo non dice nulla di chi lo
riceve. Un messaggio diretto riceve una conferma dal destinatario. Un messaggio
sul canale non la riceve mai.

**Un ripetitore ti raggiunge, tu non raggiungi lui.** Un ripetitore in alto con
una buona antenna raggiunge un piccolo nodo. Il segnale di quel nodo invece è
troppo debole per emergere dal rumore lassù. Un ripetitore nella tua lista
contatti non è sempre a portata: i ripetitori inoltrano gli annunci, di default
fino a 8 hop. Sulle [mappe](/map/) vedi dove sono i ripetitori. Porta il nodo
all'aperto o a una finestra alta, e controlla che l'antenna sia avvitata. Chi
costruisce nodi segnala antenne vendute per 868 MHz ma fatte per 915 MHz: vedi
la [guida alle antenne](/guides/antenna/).
[Traccia il percorso](/support/reach-repeater/#ping) per vedere quale hop è
debole.

**Controlla che i tuoi messaggi portino una regione.** Un companion nuovo non ha nessuna regione impostata. In molte zone i ripetitori scartano un messaggio senza regione, subito o dopo un certo numero di hop. Il tuo nodo non filtra per regione ciò che riceve, quindi continui a leggere gli altri. Chiedi al tuo [gruppo locale](/community/) quale regione impostare.

**Controlla la dimensione dell'hash del percorso.** I ripetitori con firmware 1.13 o precedente scartano i messaggi con un hash del percorso di 2 o 3 byte. Riportalo a 1 byte nelle impostazioni sperimentali dell'app e invia di nuovo.

**L'app mostra 10 dBm su un Heltec V4.** È corretto, quindi non alzarlo:
l'amplificatore sulla scheda lo porta a circa 22 dBm.

**Ancora bloccato?** Chiedi al tuo [gruppo locale](/community/), oppure guarda
gli altri [problemi](/support/).

---
title: Non compare nessun nodo o contatto
lead: Il tuo companion è acceso, l'app è collegata, ma l'elenco dei contatti resta vuoto. Controlla queste 4 cose, partendo dalla più probabile.
description: MeshCore non mostra nodi o contatti? Controlla il preset radio, invia un annuncio flood, cerca un ripetitore a portata e verifica l'orologio. Verificato con il firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Questa pagina si basa sul firmware MeshCore 1.19.0.

## 1. Controlla il tuo preset {#preset}

Due nodi si sentono solo se usano la stessa frequenza, larghezza di banda,
spreading factor e coding rate. Insieme, questi valori formano il preset radio.
Se anche uno solo è diverso, il tuo nodo non sente niente, per quanto vicini
siano gli altri.

Cerca il preset usato nella tua zona nelle [impostazioni per la tua zona](/guides/settings/)
e impostalo uguale nell'app. Il nome del preset da solo non basta: controlla
i 4 valori.

## 2. Invia un annuncio {#advert}

Con un annuncio un nodo comunica alla mesh il suo nome e la sua chiave. Un
companion, cioè il nodo da cui invii i messaggi, ne manda uno solo quando premi
il pulsante dell'annuncio nell'app. Scegli l'annuncio flood: i ripetitori lo
inoltrano, così i nodi più lontani vengono a sapere di te e le loro risposte
tornano a te.

I ripetitori inviano da soli un annuncio flood, ma solo ogni 47 ore per impostazione predefinita, e alcuni proprietari lo disattivano. La tua lista può restare vuota per 2 giorni dopo il tuo arrivo. Per vedere prima un ripetitore, chiedi al proprietario, o al tuo [gruppo locale](/community/), di inviare un annuncio.

## 3. Trova un ripetitore a portata {#reach}

Il tuo companion non inoltra i messaggi. Senza un ripetitore a portata, senti
solo le radio vicine a te. Al chiuso, i muri riducono la portata.

- Porta il nodo all'aperto o vicino a una finestra in alto, e invia di nuovo un
  annuncio flood.
- Cerca sulle [mappe](/map/) i ripetitori vicini a te, oppure chiedi al tuo
  [gruppo locale](/community/) dove si trova il ripetitore più vicino.
- Controlla che l'antenna sia avvitata. Una radio che trasmette senza antenna
  si può rompere.

## 4. Lascia che l'app aggiunga i nuovi contatti {#auto-add}

L'app ha un'impostazione per aggiungere da sola i nuovi contatti. Se
l'opzione è disattivata, i nodi che senti non finiscono nel tuo elenco.
Inoltre l'app aggiunge solo i nodi entro il suo limite di hop.
Controlla entrambe le cose nelle impostazioni dell'app.

## Controlla anche {#also}

**Un contatto risulta "visto l'ultima volta" giorni fa, anche se è attivo.** Uno
dei 2 nodi ha l'ora sbagliata. Un companion prende l'ora dal tuo telefono. Un
ripetitore o un room server riceve l'ora dal suo proprietario: con `clock sync`
tramite un login remoto, oppure con `time` via USB.

**Ancora niente?** Chiedi al tuo [gruppo locale](/community/), oppure consulta
gli altri [problemi](/support/).

---
title: Console seriale
layout: console
lead: Invia comandi al tuo ripetitore dal browser, tramite USB.
description: Configura un ripetitore, un room server o un sensore MeshCore tramite USB da Chrome, Edge o Opera, con una console seriale nel browser e senza installare nulla.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Un ripetitore inoltra i messaggi, un room server conserva i post di un gruppo e un sensore riporta le letture. Non hanno un'app, quindi li configuri digitando comandi via USB. Collega il nodo al computer, apri questa pagina in Chrome, Edge o Opera su un computer e scegli la porta del tuo nodo. La console invia prima `get role` e `ver`, così sa che cos'è il tuo nodo. Entrambi leggono soltanto. Poi mostra ciò che dice il tuo nodo; digita un comando come `get name` e premi Invio. Mentre digiti, suggerisce i comandi che il tuo nodo capisce, e Tab inserisce il primo.

Un companion, il nodo da cui invii i messaggi, comunica invece con l'app tramite USB. La sua riga di comando si trova
nell'app MeshCore, dalla versione 1.50 in poi.

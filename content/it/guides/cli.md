---
title: Comandi CLI
layout: cli
lead: Tutti i comandi per il tuo ripetitore, room server, sensore o companion, raggruppati per ciò che vuoi fare. Leggi cosa fa ciascuno e il valore iniziale, inserisci il tuo e copialo.
description: 'Tutti i comandi del firmware MeshCore 1.19.0 per ripetitori, room server, sensori e companion, raggruppati per attività: cosa fa ciascuno, il valore iniziale impostato dal firmware e quali nodi lo hanno.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-12'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Questi comandi seguono il firmware MeshCore 1.19.0 e sono ricavati dal suo codice sorgente. Un comando aggiunto in una versione recente indica la versione necessaria. Un ripetitore inoltra i messaggi, un room server conserva i post per un gruppo, un sensore trasmette le sue misure. Room server, sensori e companion hanno molti comandi in comune. Ogni comando indica su quali nodi è disponibile. "Quale nodo?" mostra solo i comandi del tuo.

Su un ripetitore, un room server o un sensore li digiti via USB dal tuo computer, per esempio nella [console seriale](/firmware/console/) di questo sito. Con l'app MeshCore li invii attraverso la mesh. La [guida al ripetitore](/repeater-guide/#config) mostra entrambi i modi.

Dalla versione 1.18 anche il companion ha una riga di comando. Il companion è il nodo da cui invii i messaggi, abbinato al tuo telefono o laptop, oppure dotato di uno schermo proprio. Apri Command Line nelle impostazioni dell'app MeshCore, versione 1.50 o successiva. Un contatto con il permesso Remote CLI può inviare gli stessi comandi al tuo companion tramite la mesh. Tra questi ci sono anche i comandi Wi-Fi e PIN.

Il valore iniziale di un comando è quello del ripetitore. Un room server, un sensore o un companion possono avere un altro valore iniziale. Un comando presente solo sul companion mostra il suo valore iniziale.

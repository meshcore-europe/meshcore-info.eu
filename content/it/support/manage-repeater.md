---
title: Gestire un ripetitore
lead: Accedi come admin dall'app e modifica le impostazioni del tuo ripetitore via radio, senza doverci salire. Per alcuni comandi serve il cavo USB.
description: 'Configurare un ripetitore MeshCore a distanza: accedi come admin dall''app, modifica le impostazioni tramite la mesh, regola l''orologio e scopri cosa richiede USB. Verificato con il firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Questa pagina si basa sul firmware MeshCore 1.19.0. I nomi dei menu possono variare
leggermente tra le versioni dell'app.

Un nuovo ripetitore lo configuri prima via USB: preset, nome e password. Nella
[guida al ripetitore](/repeater-guide/#config) trovi come fare. Quando è nella mesh,
lo gestisci da qualunque punto raggiunto dalla mesh.

## Accedere come admin {#login}

1. Cerca il ripetitore tra i tuoi contatti e aprilo.
2. Accedi con la password di admin. Se non risponde, consulta
   [raggiungere un ripetitore](/support/reach-repeater/).
3. Apri le sue impostazioni, oppure la riga di comando per digitare i comandi.

Su Android e iOS l'app ti fa aspettare tra una richiesta e l'altra, a meno che
tu non sblocchi la gestione remota con un acquisto in-app. Nelle app per Windows e macOS
è già sbloccata. Vedi [app MeshCore](/apps/#cost).

## Cosa puoi modificare {#settings}

Via radio usi gli stessi comandi che usi via USB. Questi sono quelli che ti servono
più spesso:

| Cosa | Comando |
| --- | --- |
| Il nome | `set name <name>` |
| La posizione | `set lat <degrees>` e `set lon <degrees>` |
| L'orologio, dall'ora del tuo telefono | `clock sync` |
| Ore tra un annuncio flood e l'altro | `set flood.advert.interval <hours>` |
| Annunciarlo subito | `advert` |
| Riavviare | `reboot` |

**Usa i valori della tua zona.** La tua zona potrebbe aver cambiato alcuni valori
predefiniti, come le ore tra gli annunci. In [Impostazioni consigliate](/guides/settings/)
li trovi per zona, con i comandi da copiare. La sezione
[ridurre il traffico](/guides/settings/#traffic) vale per ogni zona.

**Regola l'orologio ogni tanto.** Senza un modulo orologio, il ripetitore perde
l'ora a ogni interruzione di corrente. `clock sync` la imposta dal tuo telefono.

**Aggiornalo via radio.** Con `start ota` avvii un aggiornamento del firmware sulle
schede che lo supportano. Nella [guida al ripetitore](/repeater-guide/#update)
trovi i passaggi.

## Cosa richiede la USB {#usb}

Alcuni comandi funzionano solo via USB, come `set freq` e il ripristino di fabbrica
`erase`. Anche un cambio di preset via radio può tagliarti fuori: a quel punto il ripetitore
non sente più il tuo companion. Cambia il preset via USB.

Tutti i comandi, con cosa fanno e il loro valore iniziale, sono in
[comandi CLI](/guides/cli/).

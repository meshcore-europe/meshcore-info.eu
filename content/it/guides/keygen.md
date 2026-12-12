---
title: Genera una chiave
layout: keygen
lead: Dai al tuo ripetitore un prefisso che nessun ripetitore vicino a te usa. Trova un prefisso libero, crea una chiave che inizia con quel prefisso e impostala.
description: Crea nel tuo browser una chiave MeshCore con il prefisso che scegli tu, così nessun ripetitore vicino al tuo ha lo stesso prefisso in un percorso.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6377a717'
  seeded: '2026-12-12'
  fields: {title: 'e798fa1b', lead: 'a855fdb1', description: 'e2c1d5de'}
  sections: ['6377a717']
  blocks: ['843e44ff', '3fd0fb04']
---

Un ripetitore inoltra i messaggi per tutti quelli che ha intorno. In un percorso, MeshCore
identifica ogni ripetitore con i primi byte della sua chiave pubblica:
il suo prefisso. Se un ripetitore vicino a te ha lo stesso prefisso, il percorso non mostra
quale dei due ha inoltrato un messaggio. MeshCore sceglie la chiave a caso. Qui
ne crei una con il prefisso che vuoi tu.

Scegli un prefisso di 2 byte. Il 13 ottobre 2026 il [MeshCore Analyzer](https://meshcore-analyzer.eu/)
ha rilevato che in Europa tutti i prefissi di 1 byte erano condivisi. La dimensione dell'hash del percorso, un'impostazione
del mittente, stabilisce quanti byte di ogni prefisso finiscono in un percorso; vedi [comandi CLI](/guides/cli/).

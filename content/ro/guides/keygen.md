---
title: Generează o cheie
layout: keygen
lead: Dă-i repetorului tău un prefix pe care nu-l folosește niciun repetor din apropiere. Găsește un prefix liber, creează o cheie care începe cu el și seteaz-o.
description: Creează în browser o cheie MeshCore cu un prefix ales de tine, ca niciun repetor din apropiere să nu aibă același prefix într-o rută.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6377a717'
  seeded: '2026-12-13'
  fields: {title: 'e798fa1b', lead: 'a855fdb1', description: 'e2c1d5de'}
  sections: ['6377a717']
  blocks: ['843e44ff', '3fd0fb04']
---

Un repetor transmite mai departe mesajele pentru toți cei din jurul lui. Într-o rută,
MeshCore numește fiecare repetor după primii octeți ai cheii lui publice:
prefixul lui. Dacă un repetor din apropierea ta are același prefix, ruta nu arată
care dintre cele două a transmis mesajul. MeshCore alege cheia la întâmplare. Aici
îți creezi tu o cheie cu prefixul pe care îl vrei.

Alege un prefix de 2 octeți. Pe 13 octombrie 2026, [MeshCore Analyzer](https://meshcore-analyzer.eu/)
a constatat că fiecare prefix de 1 octet era folosit de mai multe noduri în Europa. Dimensiunea hash-ului de rută, o setare
a expeditorului, stabilește câți octeți din fiecare prefix intră într-o rută. Vezi [comenzile CLI](/guides/cli/).

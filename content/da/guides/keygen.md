---
title: Generér en nøgle
layout: keygen
lead: Giv din repeater et præfiks, som ingen repeater i nærheden bruger. Find et ledigt præfiks, lav en nøgle, der starter med det, og indstil den.
description: Lav en MeshCore-nøgle med et præfiks, du selv vælger, i din browser, så ingen repeater i nærheden har samme præfiks i en sti.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6377a717'
  seeded: '2026-12-12'
  fields: {title: 'e798fa1b', lead: 'a855fdb1', description: 'e2c1d5de'}
  sections: ['6377a717']
  blocks: ['843e44ff', '3fd0fb04']
---

En repeater sender beskeder videre for alle omkring sig. I en sti angiver MeshCore
hver repeater med de første bytes af dens offentlige nøgle:
dens præfiks. Har en repeater i nærheden samme præfiks, kan du ikke se i stien,
hvilken af de to der sendte en besked videre. MeshCore vælger nøglen tilfældigt. Her
laver du en med det præfiks, du vil have.

Vælg et præfiks på 2 bytes. Den 13. oktober 2026 fandt [MeshCore Analyzer](https://meshcore-analyzer.eu/)
ud af, at alle præfikser på 1 byte var delt i Europa. Path hash size er en indstilling hos
afsenderen. Den bestemmer, hvor mange bytes af hvert præfiks der kommer med i en sti. Se [CLI-kommandoer](/guides/cli/).

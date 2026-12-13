---
title: Cambia a túa chave
lead: A túa chave pública é a identidade do teu nodo. Dálle a un repetidor unha chave cun prefixo libre, ou pasa a chave do teu companion a unha placa nova.
description: 'Cambia a chave pública dun nodo MeshCore: pon unha chave nova nun repetidor por USB, ou importa unha chave no teu companion desde a app, e que cambia para os teus contactos. Comprobado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Os nomes dos menús poden variar
un pouco dunha versión da app a outra.

Cada nodo ten unha chave privada e unha chave pública. O nodo xéraas ao chou
a primeira vez que o flasheas. A chave pública é a súa identidade: os contactos
recoñéceno por esa chave. Unha ruta nomea cada repetidor polos primeiros bytes
da súa chave, o *prefixo*.

**Para todos os demais, unha chave nova é un nodo novo.** Os contactos que
coñecían a chave vella xa non dan contigo. Despois envía un anuncio por
inundación, para que poidan engadirte de novo.

## Crea unha chave {#make}

Con [Xerar unha chave](/guides/keygen/) creas unha chave no teu navegador, co
prefixo que ti elixas. Escolle un que non use ningún repetidor próximo.

## Nun repetidor ou servidor de sala {#repeater}

Por USB, na [consola serie](/firmware/console/):

1. `get prv.key` amosa a chave privada actual. Gárdaa nun lugar seguro.
2. `set prv.key <key>` establece a nova.
3. `reboot` fai efectiva a chave nova.

## No teu companion {#companion}

Na app, exporta a chave privada do teu companion antes de cambiar nada.
Despois importa a chave nova na configuración da app.

Cos mesmos pasos levas a túa identidade a unha placa nova: exporta a chave do
companion vello e impórtaa no novo. Así os teus contactos dan contigo coma
antes.

## Garda ben a túa chave {#safe}

Quen teña a túa chave privada pode enviar mensaxes no teu nome. Non a
compartas nin a poñas nunha captura de pantalla.

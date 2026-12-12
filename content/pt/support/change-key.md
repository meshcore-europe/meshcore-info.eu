---
title: Mudar a tua chave
lead: A tua chave pública é a identidade do teu nó. Dá a um repetidor uma chave com um prefixo livre, ou passa a chave do teu companion para uma placa nova.
description: 'Mudar a chave pública de um nó MeshCore: define uma chave nova num repetidor por USB, ou importa uma chave para o teu companion a partir da app, e vê o que muda para os teus contactos. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Esta página tem por base o firmware 1.19.0 do MeshCore. Os nomes dos menus podem
variar um pouco de uma versão da app para outra.

Cada nó tem uma chave privada e uma chave pública. O nó gera-as ao acaso
quando o flashas pela primeira vez. A chave pública é a identidade do nó: os
contactos reconhecem-no por essa chave. Um caminho identifica um repetidor
pelos primeiros bytes da chave, o *prefixo*.

**Para os outros, uma chave nova é um nó novo.** Os contactos que conheciam a
chave antiga deixam de te conseguir contactar. Depois, envia um anúncio em
flood, para que te possam adicionar outra vez.

## Gerar uma chave {#make}

Com [Gerar uma chave](/guides/keygen/), crias uma chave no teu browser, com o
prefixo que escolheres. Escolhe um que nenhum repetidor perto de ti use.

## Num repetidor ou room server {#repeater}

Por USB, na [consola série](/firmware/console/):

1. Com `get prv.key`, vês a chave privada atual. Guarda-a num sítio seguro.
2. Com `set prv.key <key>`, defines a chave nova.
3. Com `reboot`, a alteração entra em vigor.

## No teu companion {#companion}

Na app, exporta a chave privada do teu companion antes de mudares alguma coisa.
Depois, importa a chave nova nas definições da app.

Com os mesmos passos, passas a tua identidade para uma placa nova: exporta a
chave do companion antigo e importa-a no novo. Assim, os teus contactos
continuam a conseguir contactar-te como antes.

## Guarda a tua chave em segurança {#safe}

Quem tiver a tua chave privada pode enviar mensagens em teu nome. Não a
partilhes e não a mostres numa captura de ecrã.

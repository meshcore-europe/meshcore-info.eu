---
title: Enviar uma mensagem privada
lead: 'Abre um contacto e escreve. Só essa pessoa consegue ler a mensagem: está cifrada de ponta a ponta, e a app mostra quando chegou.'
description: 'Envia uma mensagem privada (direta) no MeshCore: abre um contacto e escreve, vê quando chegou e o que fazer quando não chega. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

Esta página segue o firmware 1.19.0 do MeshCore. Os nomes dos menus podem
variar um pouco entre versões da app.

Uma mensagem privada, ou mensagem direta, vai para um só contacto. Uma
mensagem de canal chega a todos os que têm esse canal.

## Enviar {#send}

1. Tu e a outra pessoa precisam de ter o outro como contacto. Vê
   [adicionar um contacto](/support/add-contact/).
2. Abre o contacto na app e escreve a tua mensagem.
3. Envia-a. A app assinala-a quando o outro lado confirma que a recebeu.

Só esse contacto consegue lê-la: está cifrada de ponta a ponta. Os repetidores
pelo caminho reencaminham-na sem a ler.

## Como encontra o caminho {#route}

A tua primeira mensagem para um contacto vai em flood: cada repetidor que a
ouve reencaminha-a. A confirmação traz de volta o caminho que a mensagem
percorreu. As mensagens seguintes usam esse caminho, e só os repetidores
desse caminho transmitem.

Quando o caminho falha, a app volta a enviar a mensagem e, por predefinição,
envia a última tentativa em flood. Depois, um novo caminho substitui o antigo.
Também podes repor tu mesmo o caminho para esse contacto na app.

## A mensagem não chega {#fails}

Uma mensagem sem confirmação não chegou ao outro lado, ou então a confirmação
perdeu-se no regresso. Vê [as mensagens não chegam](/support/messages/#direct)
para conhecer as causas, começando pelas mais prováveis.

A seguir: [chegar a um repetidor](/support/reach-repeater/).

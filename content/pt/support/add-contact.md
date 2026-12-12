---
title: Adicionar um contacto
lead: Alguém aparece nos teus contactos quando o anúncio dessa pessoa te chega, ou quando lês o código QR dela. Envia o teu próprio anúncio para que ela também te possa adicionar.
description: 'Adicionar um contacto no MeshCore: a partir de um anúncio, com um código QR ou partilhando o teu. Porque é que um contacto não aparece e o que deves verificar. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Esta página segue o firmware 1.19.0 do MeshCore. Os nomes dos menus podem variar
um pouco entre versões da app.

Um contacto é um nó que o teu companion conhece: uma pessoa, um repetidor ou um
room server. Para trocarem mensagens diretas, cada um tem de ter o outro como contacto.

## A partir de um anúncio {#advert}

Um *anúncio* é o pacote curto com que um nó divulga o seu nome e a sua chave.

1. Pede à outra pessoa que envie um anúncio flood a partir da app dela.
2. O nome dela aparece nos teus contactos assim que o anúncio te chega.
3. Envia tu também um anúncio flood, para que ela também fique com o teu contacto.

Um anúncio flood passa pelos repetidores. Um anúncio de zero saltos só chega
aos rádios que te ouvem diretamente.

**O teu companion adiciona novos nós automaticamente**, a não ser que tenhas desligado essa opção.
Nas definições da app vês que tipos de nós ele adiciona: pessoas, repetidores, room servers,
sensores. Com a opção desligada, és tu que adicionas um nó a partir da lista de anúncios recebidos.

## Com um código QR {#qr}

Abre o teu próprio contacto na app e mostra o código QR. A outra pessoa lê-o
e ficas nos contactos dela. Isto funciona sem o rádio, por exemplo
num [encontro](/meetings/).

## O contacto não aparece {#missing}

- **O anúncio da outra pessoa não te chegou.** Sem um repetidor ao alcance, só
  ouves os rádios que estão perto. Consulta [sem nós nem contactos](/support/no-nodes/).
- **A tua lista de contactos está cheia.** A app pode substituir o contacto mais antigo
  que não seja favorito. Remove os contactos que já não usas.

A seguir: [enviar uma mensagem privada](/support/private-message/).

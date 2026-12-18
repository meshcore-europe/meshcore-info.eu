---
title: Criar um canal privado
lead: Um canal privado é um chat de grupo para as pessoas que escolhes. Cria-o na app, partilha a chave com elas, e só elas o conseguem ler.
description: 'Criar um canal privado no MeshCore: cria-o na app, partilha a chave como código QR, adiciona um que alguém partilhou contigo e vê o que os outros continuam a ver dele. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Esta página segue o firmware 1.19.0 do MeshCore. Os nomes dos menus podem
variar um pouco entre versões da app.

Um canal é um nome e uma chave. O canal Public e os canais com hashtag, como
`#utrecht`, têm uma chave que qualquer pessoa pode conhecer. Um canal privado
recebe uma chave aleatória, e só as pessoas a quem a dás conseguem acompanhar
a conversa.

## Criar o canal {#make}

1. Abre os canais na app e toca no botão para adicionar um.
2. Escolhe criar um canal privado e dá-lhe um nome.
3. A app gera uma chave aleatória para o canal. Podes enviar mensagens logo.

O nome é só uma etiqueta no teu próprio nó. É a chave que decide quem lê o
canal. Por isso, dois canais privados com o mesmo nome continuam a ser dois
canais.

## Partilhar a chave {#share}

Abre o canal e partilha-o. A app mostra um código QR com o nome e a chave.

- **Mostra o código QR** às pessoas que queres no canal, por exemplo num
  [encontro](/meetings/).
- **Envia a chave** só por um chat em que confies, ou numa mensagem privada
  pela mesh. Nunca a publiques num canal, num chat de grupo ou num fórum.

Quem tem a chave pode ler o canal e escrever nele, e pode passar a chave a
outros. Não a podes retirar. Para excluíres alguém, cria um canal novo e
partilha a chave só com os restantes.

## Adicionar um canal que alguém partilhou {#add}

1. Abre os canais na app e toca no botão para adicionar um.
2. Digitaliza o código QR, ou escolhe entrar num canal privado e escreve o nome
   e a chave.
3. A partir de agora, as mensagens do canal aparecem. Não recebes as que foram
   enviadas antes.

Um nó tem um número fixo de espaços para canais, de 8 a 40 na maioria das
placas. Quando estiverem cheios, remove um canal que já não uses.

## Quem o pode ler {#who}

Só os nós com a chave conseguem ler uma mensagem. Os repetidores
retransmitem-na sem a ler, tal como uma [mensagem privada](/support/private-message/).

O que os outros continuam a ver, e o que os [observadores](/network/) enviam
para os mapas:

- que saiu uma mensagem no canal, quando e por que repetidores passou;
- uma pista de 1 byte da chave, curta demais para descobrir a chave.

Não veem o nome do canal, o texto nem quem o escreveu.

Dentro do canal, um nome não é prova. Quem tem a chave pode escrever com
qualquer nome. Para algo que só uma pessoa possa dizer, usa uma
[mensagem privada](/support/private-message/).

Uma mensagem de canal vai sempre em flood, por isso ocupa tempo de antena em
toda a zona. Escreve mensagens curtas.

A seguir: [chegar a um repetidor](/support/reach-repeater/).

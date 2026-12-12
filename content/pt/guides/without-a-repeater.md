---
title: Mensagens em grupo sem repetidor
lead: Numa caminhada, num barco ou no recinto de um festival, pode não haver nenhum repetidor ao teu alcance. Os teus nós continuam a ouvir-se uns aos outros em alcance direto, e um repetidor que leves contigo leva-te mais longe.
description: 'Usa o MeshCore em grupo onde nenhum repetidor chega: envia mensagens em alcance direto, leva o teu próprio repetidor ou usa o Repeat Mode em 869.495 MHz. Verificado com o firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Esta página segue o firmware 1.19.0 do MeshCore.

## Ao alcance direto {#direct}

Os companions são os nós a partir dos quais envias mensagens. Ouvem-se uns aos
outros sem repetidor quando estão ao alcance direto. Não precisas de mais nada.

- Põe toda a gente na mesma predefinição.
- Para mensagens diretas, ambos precisam de ter o outro como contacto.
  Envia um anúncio; ao alcance, um anúncio de zero saltos chega.
- Para o grupo todo, usa um canal privado com uma chave partilhada, ou um
  canal hashtag.

Paredes, colinas e o corpo das pessoas reduzem o alcance.

## Leva um repetidor {#repeater}

Um repetidor é um nó que reencaminha mensagens. Um que leves tu próprio é a
melhor forma de chegar mais longe. Instala o firmware de repetidor numa placa
com o [flasher](/firmware/flasher/). Depois dá-lhe a tua predefinição, um nome
e uma nova palavra-passe de administrador. O [guia do repetidor](/repeater-guide/#config)
explica os passos.

Coloca-o o mais alto que puderes: num pau de tenda, num mastro ou numa colina.
Alimentas o repetidor com um power bank ou uma bateria.

Os teus próprios nós mantêm as definições normais. Voltas a estar na mesh
assim que um dos repetidores dela estiver perto.

- **Região.** Um repetidor novo reencaminha mensagens sem região. A app de
  alguém envia com uma região, como região predefinida ou no canal? Adiciona
  essa região ao repetidor, ou apaga-a na app.
- **Tempo de emissão.** Escreve `set dutycycle 10`. Um repetidor começa nos 50%,
  e o limite europeu nesta banda é de 10%.

Se o repetidor muda de sítio, as rotas que os teus nós aprenderam deixam de
funcionar. Repõe o caminho para um contacto na app, ou usa um canal.

Um [room server](/guides/room-server/) guarda as últimas 32 publicações para
quem esteve fora de alcance. Por predefinição, não repete mensagens.

## Repeat Mode {#repeat-mode}

Com o Repeat Mode ligado, um companion também reencaminha mensagens. Existe
desde o firmware 1.13 e só funciona em 3 frequências: 433.000, 869.495 e
918.000 MHz. Na Europa, só 869.495 MHz serve. 433.000 fica logo abaixo da
banda isenta de licença, e 918 tem um limite muito apertado em grande parte
da Europa.

Usa-o como último recurso, por causa dos seus limites:

- **Sais da mesh.** Nenhuma predefinição europeia usa 869.495 MHz. Todo o
  grupo muda para os mesmos 4 valores de rádio, e no fim volta aos de antes.
- **Usa uma largura de banda de 62.5 ou 125 kHz.** Com 250 kHz passas o limite
  da banda, que vai de 869.4 a 869.65 MHz.
- **Pelo menos um nó tem o Repeat Mode ligado.**
- **Mantém o grupo pequeno.** O firmware não limita até onde uma mensagem é
  reencaminhada.
- **Envia pouco.** O limite legal é de 10% do tempo, e um companion só te trava
  aos 50%.

## Testa em casa {#test}

Configura tudo antes de partires. Afasta-te dos outros a pé e vê onde as
mensagens deixam de chegar. Carrega todos os nós e leva uma bateria de
reserva.

## Emergências {#emergencies}

Não contes com o MeshCore para pedir ajuda: pode não haver ninguém ao alcance,
e ninguém é obrigado a estar à escuta. Na montanha, leva um localizador pessoal
de emergência (PLB). No mar, leva um PLB e um rádio VHF.

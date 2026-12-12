---
title: Não aparecem nós nem contactos
lead: O teu companion está ligado, a app está ligada a ele e a lista de contactos continua vazia. Verifica estas 4 coisas, a mais provável primeiro.
description: O MeshCore não mostra nós nem contactos? Verifica a predefinição de rádio, envia um anúncio flood, procura um repetidor ao teu alcance e verifica o relógio. Verificado com o firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Esta página baseia-se no firmware 1.19.0 do MeshCore.

## 1. A tua predefinição corresponde à tua zona {#preset}

Dois nós só se ouvem quando usam a mesma frequência, largura de banda,
fator de espalhamento e taxa de codificação. Em conjunto, estes valores formam a
predefinição de rádio. Se um deles for diferente, o teu nó não ouve nada,
por muito perto que os outros estejam.

Procura a predefinição usada na tua zona nas [definições para a tua zona](/guides/settings/)
e configura a mesma na app. O nome da predefinição não chega: confirma os
4 valores.

## 2. Enviaste um anúncio {#advert}

Com um anúncio, um nó dá a conhecer à mesh o seu nome e a sua chave. Um companion,
o nó a partir do qual envias mensagens, só envia um quando carregas no botão de anúncio da app.
Escolhe o anúncio flood: os repetidores reencaminham-no. Assim, os nós mais distantes ficam
a conhecer-te e as respostas deles chegam até ti.

Os repetidores enviam um anúncio flood por si próprios, mas por defeito só a cada 47 horas.
Uma mesh com pouca atividade pode parecer vazia durante um dia depois de entrares. Para veres um repetidor mais cedo,
pede ao dono dele, ou ao teu [grupo local](/community/), que envie um anúncio.

## 3. Há um repetidor ao teu alcance {#reach}

O teu companion não reencaminha mensagens. Sem um repetidor ao alcance, só
ouves os rádios perto de ti. Dentro de casa, as paredes reduzem o alcance.

- Leva o nó para a rua ou para uma janela alta e envia de novo um anúncio flood.
- Procura repetidores perto de ti nos [mapas](/map/), ou pergunta ao teu
  [grupo local](/community/) onde fica o repetidor mais próximo.
- Confirma que a antena está enroscada. Um rádio que transmite sem antena pode
  avariar.

## 4. A app adiciona novos contactos {#auto-add}

A app tem uma definição para adicionar novos contactos automaticamente. Com ela desligada, os nós que
ouves não entram na tua lista. Além disso, a app só adiciona nós dentro do seu limite de saltos.
Verifica as duas coisas nas definições da app.

## Verifica também {#also}

**Um contacto aparece como "visto pela última vez" há dias, embora esteja ativo.** Um dos 2
nós tem a hora errada. Um companion vai buscar a hora ao teu telemóvel. Um
repetidor ou room server recebe a hora do seu dono: `clock sync` através de um
login remoto, ou `time` por USB.

**Continua sem aparecer nada?** Pergunta ao teu [grupo local](/community/), ou consulta os outros
[problemas](/support/).

---
title: O teu repetidor não ouve nada
lead: O teu repetidor está ligado e a funcionar, mas nenhum nó próximo aparece na lista dele. Verifica a predefinição, o ganho de receção, a antena, o ruído de fundo e as interferências, por esta ordem.
description: O teu repetidor MeshCore não ouve nada? Verifica a predefinição de rádio, o ganho de receção reforçado, a antena, o ruído de fundo e as interferências perto da frequência, com os comandos para cada passo. Verificado com o firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Esta página segue o firmware MeshCore 1.19.0. Escreve os comandos na
[consola série](/firmware/console/) por USB, ou numa sessão remota a partir do teu
companion. A página [Comandos CLI](/guides/cli/) explica cada um deles.

## 1. Vê o que o repetidor ouve {#check}

O `neighbors` mostra os repetidores que ele ouviu diretamente, com base nos últimos 8 anúncios.
O `stats-radio`, só por USB, mostra o ruído de fundo, a última intensidade de sinal
e os erros de receção.

## 2. A predefinição corresponde à tua zona {#preset}

```
get radio
```

Os 4 valores (frequência, largura de banda, spreading factor e coding rate) têm de
coincidir com a predefinição nas [definições para a tua zona](/guides/settings/). Se um
deles for diferente, o repetidor não ouve nada.

## 3. O ganho de receção reforçado está ligado {#rxgain}

```
get radio.rxgain
```

A resposta deve ser `on`. Se atualizaste um repetidor para a 1.14.1 ou posterior sem apagar
a flash, o valor pode estar `off`. Liga-o com `set radio.rxgain on`.

## 4. A antena {#antenna}

Confirma que a antena está bem apertada e que serve para 868 MHz. Vê também se o cabo
não está esmagado nem molhado. O [guia de antenas](/guides/antenna/) trata dos conectores e
da perda no cabo.

## 5. Lê o ruído de fundo {#noise}

O `stats-radio` mostra o ruído de fundo em dBm: o ruído de rádio que o teu repetidor
ouve quando ninguém está a transmitir. Quanto mais baixo, mais silencioso. A 2 de dezembro de 2026, metade
dos 1543 observadores no [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
registava -109 dBm ou menos. O quarto mais silencioso registava -115 ou menos; o décimo mais ruidoso,
-91 ou mais.

- **-110 ou menos:** um local silencioso. Se mesmo assim o repetidor não ouve nada, a
  causa está nos passos 2 a 4.
- **Acima de -100:** o teu repetidor está meio surdo. Por cada dB acima de -110, um
  nó precisa de mais um dB de sinal para chegar até ele. Por isso, perde os nós fracos que um
  repetidor num local silencioso ouve. Procura um emissor forte perto da
  antena, como um mastro de rede móvel no mesmo telhado. Depois experimenta o passo 6,
  e um filtro se isso não resolver.

**Escolhe o filtro.** Um filtro entre o rádio e a antena deixa passar a tua
banda e bloqueia o resto. Um pequeno filtro SAW chega para um nó de baixa
potência. Num mastro com antenas de rede móvel, ou acima da potência nominal do filtro SAW,
usa um filtro de cavidade: tem menos perdas e aguenta vários watts.
O [guia de antenas](/guides/antenna/#filters) compara os dois e diz
o que deves verificar na ficha técnica.

Se o teu repetidor também for um observador, a página dele no MeshCore Analyzer
mostra num gráfico o ruído de fundo por hora. Um ruído de fundo que sobe a horas fixas aponta para
um emissor que está ligado a essas horas.

## 6. As interferências ensurdecem o rádio {#agc}

Um emissor forte perto da frequência do teu repetidor pode deixar o rádio surdo a
sinais fracos. Repor o controlo de ganho do rádio a cada poucos segundos ajuda:

```
set agc.reset.interval 4
```

O valor é em segundos, arredondado para baixo a um múltiplo de 4. O `0` desliga a função,
e é esse o valor predefinido.

**Continuas sem solução?** Pergunta ao teu [grupo local](/community/), ou consulta os outros
[problemas](/support/).

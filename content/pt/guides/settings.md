---
title: Definições recomendadas
layout: settings
lead: O preset de rádio que a tua zona usa e as definições que os teus vizinhos alteraram. Escolhe o teu país, define o preset e copia os comandos.
description: A predefinição de rádio MeshCore por zona da Europa, as suas regiões e as definições de repetidor e companion que os grupos locais alteraram, com os comandos.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Cada área abaixo usa a sua própria predefinição de rádio, ou altera alguns
valores por omissão do MeshCore. Tudo o que não está na lista mantém o valor
por omissão, por isso só alteras o que a tua área alterou. Um repetidor
reencaminha as mensagens de toda a gente. Um companion é o nó a partir do qual
envias mensagens: emparelhado com o teu telemóvel ou portátil por Bluetooth ou
USB, ou com ecrã próprio.

O [guia do repetidor](/repeater-guide/#config) mostra como aceder à linha de
comandos do teu repetidor. A [consola série](/firmware/console/) deste site é
onde escreves tu os comandos. Em cada área também podes enviar as respetivas
definições por USB e consultar os [limites legais](/repeater-guide/#legal) nos
868 MHz.

**Só tens um companion?** Então precisas de 2 coisas desta página: a predefinição da tua zona, e a região dela se usar uma. O resto é para quem gere um repetidor.

## Reduz o tráfego {#traffic}

Estas definições aplicam-se a todas as áreas. Cada repetidor reencaminha todas
as mensagens flood que ouve. Uma mensagem tua custa uma transmissão, mais uma
por cada repetidor que a ouve. Com o duty cycle de 10%, um repetidor pode
transmitir durante 360 segundos por hora. Uma mensagem curta num canal demora
cerca de 0,5 segundos na predefinição EU/UK (Narrow) e 0,23 segundos numa
predefinição SF7, como a dos Países Baixos. Assim, um repetidor consegue
reencaminhar cerca de 650 ou 1500 destas mensagens por hora. Toda a gente à
sua volta partilha esse número. Uma mensagem que vai mais longe do que precisa
gasta parte dele.

**Envia para a região mais pequena que alcança as pessoas a quem escreves.**
As regiões encaixam umas nas outras: um país, uma província, um grupo local.
Cada uma tem o seu código, como `nl`, `nl-ov` e `nl-ov-zwo`. Uma mensagem para
`nl-ov-zwo` fica nos repetidores desse grupo. Um repetidor só reencaminha as
regiões que ele próprio tem: ter `nl` não faz com que reencaminhe `nl-ov`.
Coloca cada repetidor em todas as regiões que serve, e só nessas. O teu
[grupo local](/community/) sabe quais são.

**Perto de uma fronteira, combina as regiões com os teus vizinhos.** Um repetidor
perto de outro país pode ter também a região desse país, como `fr` do lado
alemão do Reno. Nesse caso, reencaminha as mensagens dessa região para o outro
lado da fronteira. Combina isto primeiro com o grupo do outro lado.

**Limita o que o teu repetidor reencaminha.** Estas definições mantêm perto de
casa o tráfego que não precisa de ir longe:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: os anúncios, que apresentam um nó à mesh, percorrem
  no máximo 3 saltos.
- `flood.max.unscoped 1`: uma mensagem sem região passa no máximo por um
  repetidor.

**Vê quanto custam os anúncios.** Na mesh de Montreal, mais de 1 em cada 6
pacotes era um anúncio: 188 927 de 1 051 112 em 30 dias, contados a 20 de
setembro de 2026. Os operadores dessa mesh aconselham agora
[menos anúncios e um limite de saltos mais baixo](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Esses valores aplicam-se a Montreal. Se a tua área alterou estas definições, os
valores próprios dela estão na lista abaixo.

## Predefinição mais rápida ou menos tráfego? {#faster}

Numa mesh com muito tráfego, os pacotes colidem e perdem-se mensagens. Alguns grupos
mudam então para uma predefinição mais rápida. Um spreading factor (SF) mais
baixo envia cada pacote em menos tempo, mas não chega tão longe.

A comunidade neerlandesa mediu isto de 6 a 8 de março de 2026, com 138 pares
de nós de 24 operadores. O seu
[relatório do teste de SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) concluiu:

- Nos mesmos pares, 33,5% dos traces chegaram à outra ponta em SF8, 59,6% em
  SF7 e 51,5% em SF6.
- Segundo a estimativa do relatório, o SF7 ouve menos 3 dB do que o SF8.
- O congestionamento foi a principal causa dos traces falhados. O spreading
  factor ficou em segundo lugar.

Nessa mesh, os pacotes mais curtos compensaram os 3 dB. Os Países Baixos usam
agora o SF7, e o [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) explica
as definições passo a passo.

Portugal escolheu o SF7 para os 868 MHz em outubro de 2025. O
[estudo](https://www.meshcore.pt/en/docs/articles/estudo868) português calcula o
tempo que cada pacote demora. O
[artigo seguinte](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
mostra porque é que um canal estreito em 869.618 MHz se mantém afastado do
LoRaWAN, uma rede que muitos sensores usam.

Grupos de Hamburgo e de Kiel testaram o SF7 a 14 de novembro de 2026, e o
MeshCore Analyzer mediu-o. Os observadores que mudaram para o SF7 passaram menos
tempo a receber. A percentagem de ligações que se mantiveram ficou dentro da
variação dos dias normais. Os [resultados](https://meshcore-analyzer.eu/#sf7-hamburg-results)
estão em alemão. Os operadores de repetidores da HanseMesh votaram depois 16 contra 2
a favor do SF7. Hamburgo e arredores
[usam-no desde 6 de dezembro de 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Experimenta primeiro reduzir o tráfego.** As definições em
[manter o tráfego baixo](#traffic) não te fazem perder alcance. Muda para uma nova predefinição
com todos os nós da área ao mesmo tempo: um nó só ouve nós com a mesma
predefinição. Combina a mudança com o teu [grupo local](/community/).

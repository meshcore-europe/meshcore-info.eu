---
title: Axustes recomendados
layout: settings
lead: O preset de radio que usa a túa zona e os axustes que cambiaron os teus veciños. Escolle o teu país, configura o preset e copia os comandos.
description: O preset de radio de MeshCore para cada zona de Europa, as súas rexións e os axustes de repetidor e companion que cambiaron os grupos locais, cos comandos.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Cada zona que aparece a continuación usa o seu propio preset de radio, ou cambia algúns valores predeterminados de MeshCore. Todo o que non figura aquí mantén o valor predeterminado, así que só cambias o que cambiou a túa zona. Un repetidor reenvía as mensaxes de todos. Un companion é o nodo desde o que envías mensaxes: vai emparellado co teu móbil ou portátil por Bluetooth ou USB, ou ten pantalla propia.

A [guía do repetidor](/repeater-guide/#config) explica como acceder á liña de
comandos do teu repetidor. Na [consola serie](/firmware/console/) deste sitio
escribes ti mesmo os comandos. En cada apartado tamén podes enviar os seus
axustes por USB e consultar os [límites legais](/repeater-guide/#legal)
en 868 MHz.

**Só tes un companion?** Entón desta páxina necesitas 2 cousas: o preset da túa zona e a súa rexión, se usa unha. O resto é para a xente que leva un repetidor.

## Reduce o tráfico {#traffic}

Estes axustes aplícanse a todas as zonas. Cada repetidor reenvía toda mensaxe de inundación que oe. Unha mensaxe túa custa unha transmisión, máis unha por cada repetidor que a oe. Co ciclo de traballo do 10%, un repetidor pode transmitir 360 segundos por hora. Unha mensaxe curta de canle dura uns 0,5 segundos no preset EU/UK (Narrow). Nun preset SF7, como Netherlands, dura 0,23 segundos. Así, un repetidor pode reenviar unhas 650 ou 1.500 por hora, e todos os que están ao seu redor repártense esa cifra. Unha mensaxe que viaxa máis lonxe do necesario consome parte dela.

**Envía á rexión máis pequena que chegue ás persoas ás que escribes.**
As rexións van unhas dentro doutras: un país, unha provincia, un grupo local,
cada un co seu código, como `nl`, `nl-ov` e `nl-ov-zwo`. Unha mensaxe para
`nl-ov-zwo` queda nos repetidores dese grupo. Un repetidor só reenvía as rexións
que ten configuradas: ter `nl` non fai que reenvíe `nl-ov`. Pon cada repetidor
en todas as rexións ás que dá servizo, e só nesas; o teu
[grupo local](/community/) sabe cales son.

**Preto dunha fronteira, acorda as rexións cos teus veciños.** Un repetidor
preto doutro país pode ter tamén a rexión dese país, como `fr` no lado alemán
do Rin. Así leva as mensaxes desa rexión ao outro lado da fronteira. Antes,
acórdao co grupo do outro lado.

**Limita o que reenvía o teu repetidor.** Estes axustes manteñen preto da casa
o tráfico que non precisa viaxar lonxe:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: os anuncios, que presentan un nodo á rede mesh, fan
  como máximo 3 saltos.
- `flood.max.unscoped 1`: unha mensaxe sen rexión pasa como máximo por un
  repetidor.

**Mira canto custan os anuncios.** Na malla de Montreal, máis de 1 de cada 6
paquetes era un anuncio: 188.927 de 1.051.112 en 30 días, contados o 20 de
setembro de 2026. Os seus operadores aconsellan agora
[menos anuncios e un límite de saltos máis baixo](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Eses valores son os de Montreal. Se a túa zona cambiou estes axustes, os seus
valores propios están na lista seguinte.

## Preset máis rápido ou menos tráfico? {#faster}

Nunha malla con moito tráfico, os paquetes colisionan e pérdense mensaxes. Nese caso, algúns grupos pasan a un preset máis rápido. Un spreading factor (SF) máis baixo envía cada paquete en menos tempo, pero non chega tan lonxe.

A comunidade neerlandesa mediuno do 6 ao 8 de marzo de 2026, con 138 parellas de nodos
de 24 operadores. O seu
[informe da proba de SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) concluíu:

- Nos mesmos pares, o 33,5% das trazas chegou ao outro extremo en SF8, o 59,6% en
  SF7 e o 51,5% en SF6.
- Segundo a estimación do informe, SF7 oe 3 dB menos ca SF8.
- A conxestión foi a causa principal das trazas fallidas. O spreading factor quedou
  en segundo lugar.

Nesa malla, os paquetes máis curtos compensaron os 3 dB. Os Países Baixos usan agora SF7, e [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) explica a súa configuración paso a paso.

Portugal escolleu SF7 para 868 MHz en outubro de 2025. O seu
[estudo](https://www.meshcore.pt/en/docs/articles/estudo868) calcula o
tempo que tarda cada paquete. O
[artigo seguinte](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
mostra por que unha canle estreita en 869.618 MHz se mantén lonxe de LoRaWAN,
unha rede que usan moitos sensores.

Grupos de Hamburgo e Kiel probaron SF7 o 14 de novembro de 2026, e o MeshCore
Analyzer mediuno. Os observadores que cambiaron a SF7 pasaron menos tempo recibindo.
A proporción de conexións que se mantiveron quedou dentro da variación dos días habituais.
Os [resultados](https://meshcore-analyzer.eu/#sf7-hamburg-results) están en alemán.
Despois, os operadores de repetidores de HanseMesh votaron 16 a 2 a favor de SF7.
Hamburgo e os seus arredores
[úsano desde o 6 de decembro de 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Proba primeiro con menos tráfico.** Os axustes de
[reducir o tráfico](#traffic) non che quitan alcance. Cambia a un preset novo
con todos os nodos da zona á vez: un nodo só oe os nodos que usan o seu mesmo preset.
Acórdao co teu [grupo local](/community/).

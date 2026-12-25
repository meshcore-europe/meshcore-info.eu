---
title: Ajustes recomendados
layout: settings
lead: El preset de radio que usa tu zona y los ajustes que cambiaron tus vecinos. Elige tu país, configura el preset y copia los comandos.
description: El preajuste de radio de MeshCore por zona en Europa, sus regiones y los ajustes de repetidor y companion que cambiaron los grupos locales, con los comandos.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Cada una de las zonas siguientes usa su propio preajuste de radio, o cambia algunos valores por defecto de MeshCore. Todo lo que no aparece mantiene el valor por defecto, así que solo cambias lo que se cambió en tu zona. Un repetidor reenvía los mensajes para todos. Un companion es el nodo desde el que envías mensajes: emparejado con tu móvil o portátil por Bluetooth o USB, o con su propia pantalla.

La [guía del repetidor](/repeater-guide/#config) explica cómo acceder a la línea de comandos de tu repetidor. En la [consola serie](/firmware/console/) de este sitio escribes tú mismo los comandos. En cada apartado también puedes enviar sus ajustes por USB y consultar los [límites legales](/repeater-guide/#legal) en 868 MHz.

**¿Solo tienes un companion?** Entonces necesitas 2 cosas de esta página: el preajuste de tu zona, y su región si usa una. El resto es para quien lleva un repetidor.

## Reduce el tráfico {#traffic}

Estos ajustes valen para todas las zonas. Cada repetidor reenvía todos los mensajes de inundación que oye. Un mensaje tuyo cuesta una transmisión, más una por cada repetidor que lo oiga. Con el ciclo de trabajo del 10%, un repetidor puede transmitir 360 segundos por hora. Un mensaje corto en un canal tarda unos 0,5 segundos con el preajuste EU/UK (Narrow). Con un preajuste SF7 como Netherlands tarda 0,23 segundos. Así, un repetidor puede reenviar unos 650 o 1500 mensajes por hora, y todos los que están a su alrededor se reparten esa cifra. Un mensaje que llega más lejos de lo necesario gasta parte de ella.

**Envía a la región más pequeña que llegue a las personas a las que escribes.**
Las regiones van unas dentro de otras: un país, una provincia, un grupo local.
Cada una tiene su propio código, como `nl`, `nl-ov` y `nl-ov-zwo`. Un mensaje
para `nl-ov-zwo` se queda en los repetidores de ese grupo. Un repetidor solo
reenvía las regiones que tiene asignadas: si tiene `nl`, no reenvía por ello
`nl-ov`. Pon cada repetidor en todas las regiones a las que da servicio, y solo
en esas. Tu [grupo local](/community/) sabe cuáles son.

**Cerca de una frontera, ponte de acuerdo con tus vecinos sobre las regiones.** Un
repetidor cerca de otro país puede incluir también la región de ese país, como
`fr` en el lado alemán del Rin. Así reenvía los mensajes de esa región al otro
lado de la frontera. Antes, ponte de acuerdo con el grupo del otro lado.

**Limita lo que reenvía tu repetidor.** Estos ajustes mantienen cerca de casa
el tráfico que no necesita llegar lejos:

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3`: los anuncios, que dan a conocer un nodo en la malla,
  viajan como máximo 3 saltos.
- `flood.max.unscoped 1`: un mensaje sin región pasa como máximo por un
  repetidor.

**Mira lo que cuestan los anuncios.** En la malla de Montreal, más de 1 de cada 6 paquetes
fue un anuncio: 188.927 de 1.051.112 en 30 días, según el recuento del 20 de septiembre de 2026.
Sus operadores recomiendan ahora
[menos anuncios y un límite de saltos más bajo](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Esos valores son los de Montreal. Si tu zona ha cambiado estos ajustes, tienes sus
valores en la lista de abajo.

## ¿Preajuste más rápido o menos tráfico? {#faster}

En una malla con mucho tráfico, los paquetes colisionan y se pierden mensajes. Algunos grupos pasan entonces a un preajuste más rápido. Un factor de dispersión (SF) más bajo envía cada paquete en menos tiempo, pero no llega tan lejos.

La comunidad neerlandesa lo midió del 6 al 8 de marzo de 2026, con 138 pares
de nodos de 24 operadores. Su
[informe de la prueba de SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) concluyó:

- En los mismos pares, el 33,5% de las trazas llegó al otro extremo con SF8, el 59,6% con
  SF7 y el 51,5% con SF6.
- Según la estimación del informe, SF7 tiene 3 dB menos de sensibilidad que SF8.
- La congestión fue la causa principal de las trazas fallidas. El factor de dispersión
  quedó en segundo lugar.

En esa malla, los paquetes más cortos compensaron los 3 dB. Los Países Bajos usan ahora
SF7 y [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) explica su
configuración paso a paso.

Portugal eligió SF7 para 868 MHz en octubre de 2025. Su
[estudio](https://www.meshcore.pt/en/docs/articles/estudo868) calcula el
tiempo que tarda cada paquete. La
[continuación](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
muestra por qué un canal estrecho en 869.618 MHz no interfiere con LoRaWAN, una red
que usan muchos sensores.

Grupos de Hamburgo y Kiel probaron SF7 el 14 de noviembre de 2026, y el MeshCore
Analyzer lo midió. Los observadores que pasaron a SF7 dedicaron menos tiempo a recibir.
La proporción de conexiones que se mantuvieron quedó dentro de la variación de los días normales.
Los [resultados](https://meshcore-analyzer.eu/#sf7-hamburg-results) están en alemán.
Después, los operadores de repetidores de HanseMesh votaron 16 a 2 a favor de SF7. Hamburgo y sus
alrededores
[lo usan desde el 6 de diciembre de 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Prueba primero con menos tráfico.** Los ajustes de
[reducir el tráfico](#traffic) no te cuestan alcance. Cambia a un preajuste nuevo
con todos los nodos de la zona a la vez: un nodo solo oye a los nodos que usan
su mismo preajuste. Ponte de acuerdo en tu [grupo local](/community/).

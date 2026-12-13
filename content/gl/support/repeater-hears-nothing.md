---
title: O teu repetidor non escoita nada
lead: O teu repetidor está en marcha, pero non aparece ningún nodo próximo na súa lista. Revisa o preset, a ganancia de recepción, a antena, o ruído de fondo e as interferencias, nesa orde.
description: O teu repetidor MeshCore non escoita nada? Revisa o seu preset de radio, a ganancia de recepción reforzada, a antena, o ruído de fondo e as interferencias preto da súa frecuencia, cos comandos para cada cousa. Revisado co firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-13'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Escribe os comandos na
[consola serie](/firmware/console/) por USB, ou nun acceso remoto desde o teu
companion. Na páxina de [comandos CLI](/guides/cli/) tes a explicación de cada un.

## 1. Comproba o que escoita {#check}

`neighbors` amosa os repetidores que escoitou directamente, a partir dos seus últimos 8 anuncios.
`stats-radio`, só por USB, amosa o ruído de fondo, a última intensidade de sinal
e os erros de recepción.

## 2. O preset corresponde á túa zona {#preset}

```
get radio
```

Os 4 valores (frecuencia, largura de banda, factor de espallamento e taxa de codificación) teñen que
coincidir co preset dos [axustes para a túa zona](/guides/settings/). Se un deles
é distinto, o repetidor non escoita nada.

## 3. A ganancia de recepción reforzada está activada {#rxgain}

```
get radio.rxgain
```

Debería amosar `on`. Se actualizaches un repetidor á 1.14.1 ou posterior sen borrar a
flash, pode estar en `off`. Actívaa con `set radio.rxgain on`.

## 4. A antena {#antenna}

Comproba que a antena está ben aparafusada e que vale para 868 MHz. Mira tamén que o cable
non estea esmagado nin mollado. A [guía de antenas](/guides/antenna/) trata os conectores e
a perda no cable.

## 5. Le o ruído de fondo {#noise}

`stats-radio` amosa o ruído de fondo en dBm: o ruído de radio que escoita o teu repetidor
cando ninguén transmite. Canto máis baixo, máis tranquilo. O 2 de decembro de 2026, a metade
dos 1543 observadores do [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
lían -109 dBm ou menos. O cuarto máis tranquilo lía -115 ou menos, a décima parte máis ruidosa
-91 ou máis.

- **-110 ou menos:** un lugar tranquilo. Se aínda así non escoita nada, a
  causa está nos pasos 2 a 4.
- **Por riba de -100:** o teu repetidor está medio xordo. Cada dB por riba de -110 significa que
  un nodo precisa un dB máis de sinal para chegar a el. Por iso perde os nodos febles que escoita
  un repetidor nun lugar tranquilo. Busca un transmisor forte preto da
  antena, como unha antena de telefonía móbil no mesmo tellado. Despois proba o paso 6,
  e logo un filtro se iso non axuda.

**Escolle o filtro.** Un filtro entre a radio e a antena deixa pasar a túa
banda e bloquea o resto. Para un nodo de baixa potencia abonda cun pequeno filtro SAW.
Nun mastro con antenas de telefonía móbil, ou por riba da potencia nominal do filtro SAW,
usa un filtro de cavidade: perde menos e aguanta varios vatios.
A [guía de antenas](/guides/antenna/#filters) compara os dous e indica
que tes que comprobar na folla de datos.

Se o teu repetidor tamén é un observador, a súa páxina no MeshCore Analyzer
amosa nun gráfico o seu ruído de fondo por hora. Se o ruído sobe a horas fixas, hai
un transmisor que está acendido a esas horas.

## 6. As interferencias deixan xorda a radio {#agc}

Un transmisor forte preto da frecuencia do teu repetidor pode deixar a súa radio xorda aos
sinais febles. Axuda restablecer o control de ganancia da radio cada poucos segundos:

```
set agc.reset.interval 4
```

O valor vai en segundos, arredondado cara abaixo a un múltiplo de 4. Con `0` desactívalo,
e ese é o valor predeterminado.

**Segues atascado?** Pregunta ao teu [grupo local](/community/) ou consulta os outros
[problemas](/support/).

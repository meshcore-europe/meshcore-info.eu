---
title: Tu repetidor no oye nada
lead: Tu repetidor está encendido y funciona, pero en su lista no aparece ningún nodo cercano. Revisa el preajuste, la ganancia de recepción, la antena, el ruido de fondo y las interferencias, en ese orden.
description: ¿Tu repetidor MeshCore no oye nada? Revisa su preajuste de radio, la ganancia de recepción reforzada, la antena, el ruido de fondo y las interferencias cerca de su frecuencia, con los comandos para cada paso. Comprobado con el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Esta página se basa en el firmware 1.19.0 de MeshCore. Escribe los comandos en la
[consola serie](/firmware/console/) por USB, o mediante un inicio de sesión remoto desde tu
companion. En la página de [comandos CLI](/guides/cli/) encontrarás la explicación de cada uno.

## 1. Comprueba qué oye {#check}

`neighbors` muestra los repetidores que tu repetidor oyó directamente, a partir de sus últimos 8 anuncios.
`stats-radio`, solo por USB, muestra el ruido de fondo, la última intensidad de señal
y los errores de recepción.

## 2. El preajuste coincide con tu zona {#preset}

```
get radio
```

Los 4 valores (frecuencia, ancho de banda, factor de dispersión y tasa de codificación) deben
coincidir con el preajuste de los [ajustes para tu zona](/guides/settings/). Si uno
es distinto, el repetidor no oye nada.

## 3. La ganancia de recepción reforzada está activada {#rxgain}

```
get radio.rxgain
```

Debe indicar `on`. Si actualizaste un repetidor a 1.14.1 o posterior sin borrar la
flash, puede tenerla en `off`. Actívala con `set radio.rxgain on`.

## 4. La antena {#antenna}

Comprueba que la antena esté bien enroscada y sea para 868 MHz. Comprueba también que su cable
no esté aplastado ni mojado. La [guía de antenas](/guides/antenna/) trata los conectores y
las pérdidas del cable.

## 5. Lee el ruido de fondo {#noise}

`stats-radio` muestra el ruido de fondo en dBm: el ruido de radio que oye tu repetidor
cuando nadie transmite. Cuanto más bajo, más silencioso. El 2 de diciembre de 2026, la mitad de
los 1543 observadores del [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
marcaba -109 dBm o menos. El cuarto más silencioso marcaba -115 o menos, y la décima parte más ruidosa,
-91 o más.

- **-110 o menos:** un emplazamiento silencioso. Si aun así no oye nada, la
  causa está en los pasos 2 a 4.
- **Por encima de -100:** tu repetidor está medio sordo. Cada dB por encima de -110 significa que
  un nodo necesita un dB más de señal para alcanzarlo. Por eso pierde los nodos débiles que
  oye un repetidor en un lugar silencioso. Busca un transmisor potente cerca de la
  antena, como una torre de telefonía móvil en el mismo tejado. Después prueba el paso 6
  y, si eso no ayuda, un filtro.

**Elige el filtro.** Un filtro entre la radio y la antena deja pasar tu
banda y bloquea el resto. Para un nodo de baja potencia basta un filtro SAW pequeño.
En un mástil con antenas de telefonía móvil, o por encima de la potencia nominal del filtro SAW,
usa un filtro de cavidad: tiene menos pérdidas y soporta varios vatios.
La [guía de antenas](/guides/antenna/#filters) compara los dos y explica
qué mirar en la hoja de datos.

Si tu repetidor también es observador, su página en el MeshCore Analyzer
muestra un gráfico de su ruido de fondo por hora. Un ruido de fondo que salta a horas fijas
apunta a un transmisor que está encendido a esas horas.

## 6. Las interferencias ensordecen la radio {#agc}

Un transmisor potente cerca de la frecuencia de tu repetidor puede dejar su radio sorda a
las señales débiles. Ayuda reiniciar el control de ganancia de la radio cada pocos segundos:

```
set agc.reset.interval 4
```

El valor va en segundos, redondeado hacia abajo a un múltiplo de 4. `0` lo desactiva,
que es el valor por defecto.

**¿Sigues atascado?** Pregunta a tu [grupo local](/community/) o consulta los otros
[problemas](/support/).

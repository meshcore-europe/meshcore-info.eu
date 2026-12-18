---
title: 'Hub and spoke: ¿una red troncal para la malla?'
lead: Unos pocos repetidores en sitios altos forman una red troncal, con pequeñas celdas de companions a su alrededor. Aquí verás qué resolvería, por qué MeshCore no puede hacerlo hoy y qué te acerca bastante ya ahora.
description: 'Hub and spoke para MeshCore: una red troncal en su propia frecuencia o en 2.4 GHz, con celdas locales. Qué resolvería, qué lo impide en el firmware 1.19.0 y qué funciona hoy.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

La idea aparece cada vez que una malla local se llena. MeshCore no
puede hacerlo hoy. Con regiones, menos repetidores y más companions consigues
casi todo lo que promete, con el firmware que ya usas. Esta página se basa en
el firmware 1.19.0 de MeshCore.

## La idea {#idea}

Hub and spoke divide la malla en dos capas, como los puntos de acceso Wi-Fi de
una oficina:

- **La red troncal.** Unos pocos repetidores en sitios altos llevan el tráfico
  de una zona a otra, en una frecuencia propia o en 2.4 GHz.
- **Las celdas.** Alrededor de cada sitio de la red troncal hay una celda de
  unos 10 km con 1 a 3 repetidores. Las celdas vecinas usan frecuencias
  distintas, así no se quitan tiempo de emisión entre sí.

Un repetidor reenvía los mensajes de todos. Un companion es el nodo desde el
que envías tus mensajes, emparejado con tu teléfono. Dentro de una celda, los
companions se comunican a través de sus propios repetidores. Solo el tráfico
para destinos más lejanos pasa por la red troncal.

## Por qué resulta atractiva {#why}

Todos los nodos que se oyen entre sí comparten un canal. Solo uno de ellos
puede emitir a la vez. Cada repetidor emite como máximo 360 segundos por hora:
es el [ciclo de trabajo](/repeater-guide/#duty-cycle) del 10%. Con un
preajuste SF7 como Netherlands, un mensaje corto de canal tarda unos 0,23
segundos. Así, un repetidor reenvía unos 1500 por hora.

Cada inundación cuesta una transmisión por cada repetidor que la oye. Con 5
repetidores que se oyen entre sí, un mensaje sale 6 veces. Imagina un pueblo
donde 10 000 personas envían un mensaje cada una. A 1500 por hora, cada
repetidor necesita más de 6 horas de emisión.

Hub and spoke actúa sobre las dos cifras. Cada celda tiene su propio canal. Un
mensaje se queda en su celda, salvo que vaya dirigido más lejos.

## Por qué MeshCore no puede hacerlo hoy {#why-not}

**Un nodo tiene una sola radio en una sola frecuencia.** Un repetidor escucha y
emite en la frecuencia que tú configuras. Para pasar tráfico entre una celda y
una red troncal en otra frecuencia, necesitas 2 placas unidas por un puente.
MeshCore lo ofrece: por un cable serie o por ESP-NOW, el enlace Wi-Fi de
Espressif entre placas ESP32 (`get bridge.type`).

**Un puente lo reenvía todo.** El puente pasa al otro lado lo que emite su
repetidor. El otro lado lo vuelve a reenviar por inundación. Sin
[regiones](/guides/settings/#traffic), cada inundación de cada celda llega a
todas las demás celdas, y la red troncal no ahorra nada. Aquí el trabajo lo
hacen las regiones, no la frecuencia separada.

**Los companions no cambian de celda.** Un companion usa la única frecuencia
que configuras en la app. MeshCore no tiene forma de asignar un companion a una
celda, ni de pasarlo a la celda siguiente cuando viajas. Ambas cosas
requerirían firmware nuevo en cada companion y una app que participe.

**La banda tiene sitio para 4 canales.** Los preajustes europeos de MeshCore
están entre 869.40 y 869.65 MHz, con 250 kHz de ancho. Ahí caben 4 canales de
62.5 kHz. Cada nodo de cada canal respeta el ciclo de trabajo del 10%. Además,
dos radios en la misma caja, en canales vecinos, se ensordecen entre sí:
mientras una emite, la otra apenas oye.

**2.4 GHz llega menos lejos.** En la banda de 2.4 GHz, un nodo puede radiar
como máximo 100 mW e.i.r.p., incluida la ganancia de la antena. En 869 MHz, un
repetidor puede radiar 500 mW e.r.p., en una frecuencia que llega más lejos. A
10 km, un enlace de 2.4 GHz necesita visión directa y una antena parabólica en
cada extremo. Es un enlace fijo entre 2 mástiles, no una red que cambia por sí
sola.

**Nadie gestiona la malla.** Cualquiera puede montar un repetidor, en cualquier
tejado, con cualquier configuración. Una red troncal solo funciona si los
dueños de los sitios altos se ponen de acuerdo en frecuencias, regiones y quién
enlaza con quién. Eso requiere un grupo local, no una función del firmware.

## Qué funciona hoy {#today}

Con el firmware 1.19.0, estos pasos te dan casi todo lo que promete hub and
spoke:

- **Menos repetidores, más companions.** Donde la malla ya te alcanza, un
  companion junto a una ventana del desván no añade tráfico. Un repetidor en
  ese mismo sitio añade una transmisión a cada inundación. Consulta
  [¿necesitas uno?](/repeater-guide/#need)
- **Regiones como celdas.** Asigna cada repetidor solo a las regiones que
  atiende. Así, un mensaje para `nl-ov-zwo` se queda con los repetidores de ese
  grupo. Esa es la celda, sin frecuencia propia.
- **Límites de saltos.** `set flood.max.unscoped 1` y
  `set flood.max.advert 3` mantienen cerca de casa el tráfico sin región. La
  [configuración recomendada](/guides/settings/#traffic) los indica por zona.
- **Sitios altos, de común acuerdo.** Planifica con tu
  [grupo local](/community/) los pocos repetidores que unen zonas: dónde se
  colocan, qué regiones cubren y con cuánta potencia emiten.
- **Frena las inundaciones.** En [Haz la malla resistente](/guides/resilient/)
  verás cómo detectar una inundación y qué ajuste la detiene.

## Fuentes {#sources}

- Referencia de comandos de MeshCore 1.19.0:
  [puente, regiones y límites de saltos](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 a 869.65 MHz: [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845),
  anexo 1, banda h1.7. Consulta los [límites legales](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  cláusula 4.3.2.2: como máximo 20 dBm (100 mW) e.i.r.p. Comprobado el 15 de diciembre de 2026.

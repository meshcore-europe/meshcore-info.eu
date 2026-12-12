---
title: Mensajes en grupo sin repetidor
lead: En una excursión, un barco o el recinto de un festival, puede que ningún repetidor te alcance. Tus nodos se siguen oyendo en alcance directo, y un repetidor que lleves tú te permite llegar más lejos.
description: 'Usa MeshCore en grupo donde no te alcanza ningún repetidor: envía mensajes en alcance directo, lleva tu propio repetidor o usa Repeat Mode en 869.495 MHz. Comprobado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Esta página se basa en el firmware 1.19.0 de MeshCore.

## En alcance directo {#direct}

Los companions, los nodos desde los que envías mensajes, se oyen entre sí sin repetidor
cuando están en alcance directo. No necesitas nada más.

- Pon a todos en el mismo preajuste.
- Para los mensajes directos, cada uno necesita tener al otro como contacto. Envía un
  anuncio. Dentro del alcance, basta con un anuncio de cero saltos.
- Para todo el grupo, usa un canal privado con clave compartida o un canal
  con hashtag.

Las paredes, las colinas y los cuerpos de la gente reducen el alcance.

## Lleva un repetidor {#repeater}

Un repetidor es un nodo que retransmite los mensajes. Llevar uno propio es la
mejor forma de llegar más lejos. Flashea una placa como repetidor en el
[flasher](/firmware/flasher/). Después ponle tu preajuste, un nombre y una nueva
contraseña de administrador. En la [guía del repetidor](/repeater-guide/#config) tienes los pasos.

Colócalo lo más alto que puedas: en el palo de una tienda, un mástil o una colina.
Lo alimentas con una batería externa o una batería.

Tus propios nodos mantienen su configuración normal. Vuelves a estar en la malla en
cuanto tienes cerca uno de sus repetidores.

- **Región.** Un repetidor recién flasheado retransmite los mensajes sin región. ¿La
  app de alguien envía con una, como región por defecto o en el canal? Añade
  esa región al repetidor, o bórrala en la app.
- **Tiempo de emisión.** Escribe `set dutycycle 10`. Un repetidor empieza en el 50%, y
  el límite en Europa para esta banda es el 10%.

Si el repetidor se mueve, se rompen las rutas que han aprendido tus nodos. Restablece en la app la ruta
hacia un contacto, o usa un canal.

Un [room server](/guides/room-server/) guarda los últimos 32 mensajes para quienes
estaban fuera de alcance. Por defecto no retransmite.

## Repeat Mode {#repeat-mode}

Con Repeat Mode activado, un companion también retransmite los mensajes. Existe desde
el firmware 1.13 y solo funciona en 3 frecuencias: 433.000, 869.495 y
918.000 MHz. En Europa solo sirve 869.495 MHz. 433.000 queda justo por debajo de la
banda libre de licencia, y 918 tiene un límite muy estricto en gran parte de Europa.

Úsalo como último recurso, por sus limitaciones:

- **Sales de la malla.** Ningún preajuste europeo usa 869.495 MHz. Todo el
  grupo cambia a los mismos 4 valores de radio, y después vuelve a los anteriores.
- **Usa un ancho de banda de 62.5 o 125 kHz.** 250 kHz se sale del borde de la banda,
  que va de 869.4 a 869.65 MHz.
- **Al menos un nodo tiene Repeat Mode activado.**
- **Mantén el grupo pequeño.** El firmware no limita hasta dónde se retransmite
  un mensaje.
- **Envía poco.** El límite legal es el 10% del tiempo, y un companion no
  te frena antes del 50%.

## Prueba en casa {#test}

Configúralo todo antes de salir. Aléjate de los demás y mira dónde dejan de llegar los mensajes.
Carga todos los nodos y lleva una batería de repuesto.

## Emergencias {#emergencies}

No cuentes con MeshCore para pedir ayuda: puede que nadie esté en alcance, y nadie
tiene por qué estar escuchando. En la montaña, lleva una radiobaliza personal (PLB).
En el mar, lleva una PLB y una radio VHF.

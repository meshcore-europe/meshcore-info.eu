---
title: Lista de comprobación del repetidor
lead: Revisa tu repetidor antes de subirlo. Cada línea indica qué comprobar, qué comando lo muestra y qué guía lo explica.
description: 'Una lista de comprobación para un repetidor MeshCore antes de instalarlo en un tejado o un mástil: qué comprobar por USB, cómo montarlo y la prueba antes de irte.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Un repetidor en un tejado es difícil de alcanzar, así que revísalo mientras aún está en tu
mesa. La [guía del repetidor](/repeater-guide/) explica cada paso. Los valores,
como el preajuste y los límites de saltos, salen de los
[ajustes para tu zona](/guides/settings/). Introduce los comandos por USB, por
ejemplo en la [consola serie](/firmware/console/). Esta lista se basa en el
firmware 1.19.0 de MeshCore.

## Antes de empezar {#start}

- [ ] Los [mapas de cobertura](/map/) o tu [grupo local](/community/) indican que
      la zona necesita un repetidor. Consulta [¿Necesitas uno?](/repeater-guide/#need)
- [ ] El propietario del lugar está de acuerdo y puedes acceder al repetidor para
      su mantenimiento. Consulta [Un repetidor en tu edificio](/guides/host-a-repeater/).
- [ ] La batería y el panel están dimensionados para el peor mes de invierno. Consulta
      [Alimentación y dimensionado solar](/repeater-guide/#power).

## En tu mesa, por USB {#usb}

- [ ] La placa ejecuta el firmware **Repeater**: `ver` muestra su versión. Consulta
      [Configúralo](/repeater-guide/#config).
- [ ] En una placa nRF52, la respuesta a `get bootloader.ver` incluye `OTAFIX`.
      Consulta [Actualízalo por aire](/repeater-guide/#update).
- [ ] `get radio` muestra el preajuste de tu zona.
- [ ] `get dutycycle` muestra 10. Consulta [Ciclo de trabajo](/repeater-guide/#duty-cycle).
- [ ] `get tx` sumado a la ganancia de tu antena no pasa de 500 mW e.r.p. Consulta
      [Potencia: e.r.p. y tu antena](/repeater-guide/#erp).
- [ ] La contraseña de administrador ya no es `password`.
- [ ] `get guest.password` muestra una contraseña.
- [ ] `get name` muestra el nombre que tu grupo local usa para sus repetidores.
- [ ] `get lat` y `get lon` muestran la ubicación del emplazamiento.
- [ ] `get owner.info` muestra cómo pueden contactarte otros operadores.
- [ ] `region` muestra las regiones de tu zona. `get flood.max.advert` y
      `get flood.max.unscoped` muestran sus límites de saltos. Consulta
      [Reduce el tráfico](/guides/settings/#traffic).
- [ ] Has guardado en un lugar seguro la clave privada que da `get prv.key`.
- [ ] `clock` muestra la hora actual, en UTC.
- [ ] Si funciona con energía solar, `powersaving` muestra `on`.

## En el tejado {#roof}

- [ ] La antena está conectada antes de que el repetidor reciba alimentación.
- [ ] La antena está en vertical en lo alto del mástil, lejos del metal. Consulta
      [Montaje](/guides/antenna/#mounting).
- [ ] Cada conector exterior está sellado y el cable tiene un bucle de goteo.
- [ ] La caja está cerrada, con un respiradero o un orificio de drenaje. Consulta
      [Hardware](/repeater-guide/#hardware).
- [ ] Una etiqueta en la caja indica cómo contactarte, con el enlace
      `meshcore-info.eu/found`. Explica a quien la encuentre
      [qué es la caja](/found-a-repeater/).

## Antes de irte {#leave}

- [ ] Desde lejos, tu companion llega al repetidor en la app.
- [ ] Has enviado `advert` para que los nodos de toda la malla conozcan el repetidor.
- [ ] Tu [grupo local](/community/) sabe que ya está funcionando.

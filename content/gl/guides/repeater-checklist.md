---
title: Lista de comprobación do repetidor
lead: Comproba o teu repetidor antes de subilo. Cada liña indica que comprobar, o comando que o mostra e a guía que o explica.
description: 'Unha lista de comprobación para un repetidor MeshCore antes de levalo a un tellado ou a un mastro: que comprobar por USB, como montalo e a proba antes de marchar.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Un repetidor nun tellado é de difícil acceso, así que compróbao mentres aínda o tes na mesa. A [guía do repetidor](/repeater-guide/) explica cada paso. Os valores, como o preset e os límites de saltos, saen dos [axustes para a túa zona](/guides/settings/). Escribe os comandos por USB, por exemplo na [consola serie](/firmware/console/). Esta lista baséase no firmware MeshCore 1.19.0.

## Antes de comezar {#start}

- [ ] Os [mapas de cobertura](/map/) ou o teu [grupo local](/community/) indican que a
      zona precisa un repetidor. Consulta [Precisas un?](/repeater-guide/#need)
- [ ] O propietario do sitio está de acordo e podes acceder ao repetidor para
      o mantemento. Consulta [Un repetidor no teu edificio](/guides/host-a-repeater/).
- [ ] A batería e o panel están dimensionados para o peor mes de inverno. Consulta
      [Enerxía e dimensionamento solar](/repeater-guide/#power).

## Na mesa, por USB {#usb}

- [ ] A placa leva o firmware **Repeater**: `ver` mostra a súa versión. Consulta
      [Configúrao](/repeater-guide/#config).
- [ ] Nunha placa nRF52, a resposta a `get bootloader.ver` contén `OTAFIX`.
      Consulta [Actualízao polo aire](/repeater-guide/#update).
- [ ] `get radio` mostra o preset da túa zona.
- [ ] `get dutycycle` mostra 10. Consulta [Ciclo de traballo](/repeater-guide/#duty-cycle).
- [ ] `get tx` máis a ganancia da túa antena non pasa de 500 mW e.r.p. Consulta
      [Potencia: e.r.p. e a túa antena](/repeater-guide/#erp).
- [ ] O contrasinal de administración xa non é `password`.
- [ ] `get guest.password` mostra un contrasinal.
- [ ] `get name` mostra o nome que o teu grupo local usa para os seus repetidores.
- [ ] `get lat` e `get lon` mostran a posición do emprazamento.
- [ ] `get owner.info` mostra como te contactan outros operadores.
- [ ] `region` mostra as rexións da túa zona. `get flood.max.advert` e
      `get flood.max.unscoped` mostran os seus límites de saltos. Consulta
      [Reduce o tráfico](/guides/settings/#traffic).
- [ ] Gardaches nun lugar seguro a chave privada que dá `get prv.key`.
- [ ] `clock` mostra a hora actual, en UTC.
- [ ] Con enerxía solar, `powersaving` mostra `on`.

## No tellado {#roof}

- [ ] A antena está conectada antes de que o repetidor reciba corrente.
- [ ] A antena está en vertical no alto do mastro, lonxe do metal. Consulta
      [Montaxe](/guides/antenna/#mounting).
- [ ] Todos os conectores exteriores están selados e o cable ten un bucle de goteo.
- [ ] A caixa está pechada, cun respiradoiro ou un burato de drenaxe. Consulta
      [Hardware](/repeater-guide/#hardware).
- [ ] Unha etiqueta na caixa indica como contactar contigo, coa ligazón
      `meshcore-info.eu/found`. Explícalle a quen a atope
      [que é a caixa](/found-a-repeater/).

## Antes de marchar {#leave}

- [ ] Desde lonxe, o teu companion alcanza o repetidor na app.
- [ ] Enviaches `advert`, e así os nodos de toda a malla coñecen o repetidor.
- [ ] O teu [grupo local](/community/) sabe que xa está en marcha.

---
title: Llista de comprovació del repetidor
lead: Revisa el repetidor abans d'instal·lar-lo a dalt. Cada línia indica què has de revisar, l'ordre que ho mostra i la guia que ho explica.
description: 'Una llista de comprovació per a un repetidor MeshCore abans de pujar-lo a un terrat o a un pal: què revises per USB, com el muntes i la prova que fas abans de marxar.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Un repetidor dalt d'una teulada és de difícil accés, així que comprova'l mentre encara el tens a la taula. La [guia del repetidor](/repeater-guide/) explica cada pas. Els valors, com el preset i els límits de salts, surten de la [configuració per a la teva zona](/guides/settings/). Escriu les ordres per USB, per exemple a la [consola sèrie](/firmware/console/). Aquesta llista es basa en el firmware 1.19.0 de MeshCore.

## Abans de començar {#start}

- [ ] Els [mapes de cobertura](/map/) o el teu [grup local](/community/) diuen que
      la zona necessita un repetidor. Mira [Et cal un repetidor?](/repeater-guide/#need)
- [ ] El propietari del lloc hi està d'acord, i pots accedir al repetidor per
      fer-ne el manteniment. Mira [Un repetidor al teu edifici](/guides/host-a-repeater/).
- [ ] La bateria i el panell estan dimensionats per al pitjor mes d'hivern. Mira
      [Dimensionament de l'energia i el panell solar](/repeater-guide/#power).

## A la taula, per USB {#usb}

- [ ] La placa executa el firmware **Repeater**: `ver` en mostra la versió. Mira
      [Configura'l](/repeater-guide/#config).
- [ ] En una placa nRF52, la resposta a `get bootloader.ver` conté `OTAFIX`.
      Mira [Actualitza'l per ràdio](/repeater-guide/#update).
- [ ] `get radio` mostra el preset de la teva zona.
- [ ] `get dutycycle` mostra 10. Mira [Cicle de treball](/repeater-guide/#duty-cycle).
- [ ] El valor de `get tx` més el guany de l'antena no supera 500 mW e.r.p. Mira
      [Potència: e.r.p. i la teva antena](/repeater-guide/#erp).
- [ ] La contrasenya d'administrador ja no és `password`.
- [ ] `get guest.password` mostra una contrasenya.
- [ ] `get name` mostra el nom que el teu grup local fa servir per als repetidors.
- [ ] `get lat` i `get lon` mostren la posició de l'emplaçament.
- [ ] `get owner.info` mostra com et poden contactar altres operadors.
- [ ] `region` mostra les regions de la teva zona. `get flood.max.advert` i
      `get flood.max.unscoped` en mostren els límits de salts. Mira
      [Redueix el trànsit](/guides/settings/#traffic).
- [ ] Has desat la clau privada de `get prv.key` en un lloc segur.
- [ ] `clock` mostra l'hora actual, en UTC.
- [ ] Amb energia solar, `powersaving` mostra `on`.

## Al terrat {#roof}

- [ ] L'antena està connectada abans que el repetidor rebi corrent.
- [ ] L'antena està dreta a dalt de tot del pal, lluny del metall. Consulta
      [Muntatge](/guides/antenna/#mounting).
- [ ] Tots els connectors exteriors estan segellats, i el cable fa un bucle de goteig.
- [ ] La caixa està tancada, amb un forat de ventilació o de drenatge. Consulta
      [Maquinari](/repeater-guide/#hardware).
- [ ] Una etiqueta a la caixa diu com contactar amb tu, amb l'enllaç
      `meshcore-info.eu/found`. Explica a qui la trobi
      [què és la caixa](/found-a-repeater/).

## Abans de marxar {#leave}

- [ ] Des de lluny, el teu companion arriba al repetidor a l'app.
- [ ] Has enviat `advert`, perquè els nodes de tota la malla descobreixin el repetidor.
- [ ] El teu [grup local](/community/) sap que ja funciona.

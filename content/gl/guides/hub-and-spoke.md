---
title: 'Centro e radios: unha columna vertebral para a malla?'
lead: Uns poucos repetidores altos como columna vertebral, con pequenas celas de companions arredor deles. Aquí tes o que iso resolvería, por que MeshCore non pode facelo hoxe e que che leva hoxe a maior parte do camiño.
description: 'Hub and spoke para MeshCore: unha columna vertebral na súa propia frecuencia ou en 2.4 GHz, con celas locais. Que resolvería, que o impide no firmware 1.19.0 e que funciona hoxe.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

A idea xorde cada vez que unha malla local se enche. Hoxe MeshCore non
pode facelo. Con rexións, menos repetidores e máis companions consegues
a maior parte do que promete, co firmware que xa usas. Esta páxina
corresponde ao firmware 1.19.0 de MeshCore.

## A idea {#idea}

O modelo hub and spoke divide a malla en dúas capas, como os puntos de acceso Wi-Fi dunha oficina:

- **A columna vertebral.** Uns poucos repetidores en puntos altos pasan o tráfico
  entre zonas, nunha frecuencia propia ou en 2.4 GHz.
- **As celas.** Arredor de cada punto da columna vertebral hai unha cela duns
  10 km con 1 a 3 repetidores. As celas veciñas usan frecuencias distintas, polo
  que non se quitan tempo de emisión unhas a outras.

Un repetidor reenvía as mensaxes para todo o mundo. Un companion é o nodo
desde o que envías mensaxes, emparellado co teu teléfono. Nunha cela, os
companions comunícanse a través dos seus propios repetidores, e só o tráfico
cara a lugares máis afastados vai pola rede troncal.

## Por que resulta atractivo {#why}

Todos os nodos que se oen entre si comparten unha canle. Só un deles pode
emitir de cada vez. Cada repetidor emite como máximo 360 segundos por hora: o
[ciclo de traballo](/repeater-guide/#duty-cycle) do 10 %. Nun preset SF7 como
Netherlands, unha mensaxe curta de canle dura uns 0,23 segundos, así que un
repetidor reenvía unhas 1.500 por hora.

Cada inundación custa unha emisión por cada repetidor que a oe. Con 5
repetidores ao alcance uns dos outros, unha mensaxe emítese 6 veces. Imaxina
unha vila onde 10.000 persoas envían unha mensaxe cada unha. A 1.500 por hora,
iso son máis de 6 horas de emisión para cada repetidor.

O modelo hub and spoke actúa sobre as dúas cifras. Cada cela ten unha canle propia, e
unha mensaxe non sae da súa cela, agás que vaia dirixida máis lonxe.

## Por que MeshCore non pode facelo hoxe {#why-not}

**Un nodo ten unha radio nunha frecuencia.** Un repetidor escoita e emite na
frecuencia que ti configures. Para levar tráfico entre unha cela e unha rede
troncal noutra frecuencia, precisas 2 placas unidas por unha ponte. MeshCore
ofrece iso: cun cable serie ou con ESP-NOW, a ligazón Wi-Fi de Espressif entre
placas ESP32 (`get bridge.type`).

**Unha ponte reenvíao todo.** A ponte envía ao outro lado o que emite o seu
repetidor. O outro lado volve inundalo. Sen
[rexións](/guides/settings/#traffic), cada inundación de cada cela chega a
todas as demais celas, e a rede troncal non aforra nada. Aquí o traballo
fano as rexións, non a frecuencia separada.

**Os companions non cambian de cela.** Un companion usa a única frecuencia
que configuras na app. MeshCore non ten xeito de poñer un companion nunha
cela, nin de pasalo á cela seguinte cando viaxas. As dúas cousas
precisarían firmware novo en cada companion e unha app que participe.

**A banda ten sitio para 4 canles.** Os presets europeos de MeshCore están
entre 869.40 e 869.65 MHz, cunha largura de 250 kHz. Aí caben 4 canles de 62.5 kHz.
Cada nodo de cada canle respecta o ciclo de traballo do 10%. Dúas radios nunha
mesma caixa, en canles veciñas, tamén se ensordecen unha á outra: mentres unha
emite, a outra case non oe nada.

**2.4 GHz chega menos lonxe.** Na banda de 2.4 GHz un nodo pode radiar como
máximo 100 mW e.i.r.p., coa ganancia da antena incluída. En 869 MHz un
repetidor pode radiar 500 mW e.r.p., nunha frecuencia que chega máis lonxe.
A máis de 10 km, unha ligazón en 2.4 GHz precisa visión directa sen obstáculos
e unha antena parabólica nos dous extremos: unha ligazón fixa entre 2 mastros,
non unha rede que cambia por si soa.

**Ninguén xestiona a malla.** Calquera pode poñer un repetidor, en calquera
tellado, con calquera configuración. Unha rede troncal só funciona se os donos dos
puntos altos se poñen de acordo en frecuencias, rexións e quen enlaza con quen. Para
iso fai falta un grupo local, non unha función do firmware.

## O que funciona hoxe {#today}

Estes pasos danche a maior parte do que promete o modelo hub and spoke, co firmware
1.19.0:

- **Menos repetidores, máis companions.** Onde a malla xa chega ata ti,
  un companion nunha fiestra do faiado non engade tráfico. Un repetidor aí
  engade unha emisión a cada inundación. Mira [precisas un?](/repeater-guide/#need)
- **Rexións como celas.** Pon cada repetidor só nas rexións ás que dá servizo.
  Así unha mensaxe para `nl-ov-zwo` queda nos repetidores dese grupo.
  Esta é a cela, sen frecuencia propia.
- **Límites de saltos.** `set flood.max.unscoped 1` e `set flood.max.advert 3`
  manteñen preto da casa o tráfico sen rexión. A
  [configuración recomendada](/guides/settings/#traffic) indícaos por zona.
- **Puntos altos, de común acordo.** Planifica co teu [grupo local](/community/)
  os poucos repetidores que unen zonas: onde están, que rexións teñen
  e con canta potencia emiten.
- **Mantén fóra as inundacións.** [Fai a malla resistente](/guides/resilient/) amosa
  como detectar unha inundación e que axuste a detén.

## Fontes {#sources}

- Referencia de comandos de MeshCore 1.19.0:
  [ponte, rexións e límites de saltos](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- De 869.40 a 869.65 MHz: [Recomendación CEPT ERC 70-03](https://docdb.cept.org/document/845),
  anexo 1, banda h1.7. Consulta os [límites legais](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  apartado 4.3.2.2: como máximo 20 dBm (100 mW) e.i.r.p. Comprobado o 15 de decembro de 2026.

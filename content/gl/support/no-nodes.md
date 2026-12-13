---
title: Non aparecen nodos nin contactos
lead: O teu companion está aceso, a app está conectada e a lista de contactos segue baleira. Revisa estas 4 cousas, empezando pola máis probable.
description: MeshCore non amosa nodos nin contactos? Revisa o preset de radio, envía un anuncio por inundación, busca un repetidor ao teu alcance e comproba o reloxo. Revisado co firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-13'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Esta páxina segue o firmware 1.19.0 de MeshCore.

## 1. O teu preset coincide co da túa zona {#preset}

Dous nodos só se oen se usan a mesma frecuencia, ancho de banda,
factor de espallamento e taxa de codificación. Xuntos, estes valores forman o preset de radio.
Se un deles é distinto, o teu nodo non oe nada de nada, por moi preto que estean os outros.

Busca o preset da túa zona na [configuración para a túa zona](/guides/settings/)
e pon o mesmo na app. Co nome do preset non chega: comproba
os 4 valores.

## 2. Enviaches un anuncio {#advert}

Cun anuncio, un nodo dálle a coñecer á malla o seu nome e a súa chave. Un companion
(o nodo desde o que envías mensaxes) só envía un cando premes o botón de anuncio na app.
Escolle o anuncio por inundación: os repetidores reenvíano, así que os nodos máis afastados
saben de ti, e as súas respostas chéganche.

Os repetidores envían un anuncio por inundación pola súa conta, pero por defecto só cada 47 horas.
Unha malla tranquila pode parecer baleira durante un día despois de entrares.
Para ver un repetidor antes, pídelle ao seu dono, ou ao teu [grupo local](/community/), que envíe un anuncio.

## 3. Tes un repetidor ao teu alcance {#reach}

O teu companion non reenvía mensaxes. Sen un repetidor ao teu alcance, só
oes as radios que tes preto. En interiores, as paredes reducen o alcance.

- Saca o nodo fóra ou lévao a unha xanela alta, e envía outra vez un anuncio por inundación.
- Mira nos [mapas](/map/) se hai repetidores preto de ti, ou pregunta ao teu
  [grupo local](/community/) onde está o repetidor máis próximo.
- Comproba que a antena está ben aparafusada. Unha radio que transmite sen antena pode
  estragarse.

## 4. A app engade os contactos novos {#auto-add}

A app ten unha opción para engadir contactos novos pola súa conta. Se a tes desactivada,
os nodos que oes non chegan á túa lista. Ademais, só engade nodos dentro do seu límite de saltos.
Revisa as dúas cousas na configuración da app.

## Revisa tamén {#also}

**Un contacto amosa "visto por última vez" hai días aínda que está activo.** Un dos 2
nodos ten mal a hora. Un companion colle a hora do teu teléfono. Un
repetidor ou un servidor de sala recibe a hora do seu dono: con `clock sync` mediante un
acceso remoto, ou con `time` por USB.

**Segue sen aparecer nada?** Pregunta ao teu [grupo local](/community/), ou consulta os outros
[problemas](/support/).

---
title: No aparece ningún nodo ni contacto
lead: Tu companion está encendido, la app está conectada y la lista de contactos sigue vacía. Revisa estos 4 puntos, empezando por el más probable.
description: ¿MeshCore no muestra nodos ni contactos? Revisa el preajuste de radio, envía un anuncio por inundación, busca un repetidor a tu alcance y comprueba la hora. Comprobado con el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'df4a3078'
  seeded: '2026-12-12'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'b9e83500', '6685312e', 'e5022857', '6c90aa03', 'eb515a45']
  blocks: ['83a99ea7', 'b94e1928', '581cdc25', 'b48d4393', 'ffb1cdc7', '2b8e3c89', '2290e84b', 'b762c6c1', '51486804', 'c545c4d1', '13154768', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Esta página se basa en el firmware 1.19.0 de MeshCore.

## 1. Tu preajuste coincide con el de tu zona {#preset}

Dos nodos solo se oyen si usan la misma frecuencia, el mismo ancho de banda,
el mismo factor de dispersión y la misma tasa de codificación. Juntos forman
el preajuste de radio. Si uno de estos valores es distinto, tu nodo no oye nada,
por muy cerca que estén los demás.

Consulta qué preajuste se usa en tu zona en los [ajustes de tu zona](/guides/settings/)
y configura el mismo en la app. No basta con el nombre del preajuste: comprueba
los 4 valores.

## 2. Has enviado un anuncio {#advert}

Con un anuncio, un nodo da a conocer su nombre y su clave a la malla. Un companion,
el nodo desde el que envías mensajes, solo envía un anuncio cuando pulsas el
botón de anuncio en la app. Elige el anuncio por inundación: los repetidores lo
reenvían y así los nodos más lejanos se enteran de que existes. Sus respuestas
te llegan de vuelta.

Los repetidores envían un anuncio por inundación por su cuenta, pero por defecto
solo cada 47 horas. Una malla tranquila puede parecer vacía durante un día
tras unirte. Para ver antes un repetidor, pide a su dueño o a tu
[grupo local](/community/) que envíe un anuncio.

## 3. Hay un repetidor a tu alcance {#reach}

Tu companion no reenvía mensajes. Sin un repetidor a tu alcance, solo oyes las
radios que tienes cerca. En interiores, las paredes reducen el alcance.

- Saca el nodo al exterior o ponlo junto a una ventana alta, y vuelve a enviar
  un anuncio por inundación.
- Busca repetidores cerca de ti en los [mapas](/map/), o pregunta a tu
  [grupo local](/community/) dónde está el repetidor más cercano.
- Comprueba que la antena está enroscada. Una radio que transmite sin antena
  puede estropearse.

## 4. La app añade contactos nuevos {#auto-add}

La app tiene un ajuste para añadir contactos nuevos de forma automática. Si lo
tienes desactivado, los nodos que oyes no aparecen en tu lista. Además, la app
solo añade nodos dentro de su límite de saltos. Revisa ambas cosas en los
ajustes de la app.

## Revisa también {#also}

**Un contacto aparece como «visto por última vez» hace días, aunque está activo.**
Uno de los 2 nodos tiene mal la hora. Un companion toma la hora de tu teléfono.
Un repetidor o un room server recibe la hora de su dueño: con `clock sync` mediante
un inicio de sesión remoto, o con `time` por USB.

**¿Sigue sin aparecer nada?** Pregunta a tu [grupo local](/community/), o consulta
los demás [problemas](/support/).

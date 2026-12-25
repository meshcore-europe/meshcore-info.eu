---
title: Los mensajes no llegan
lead: Envías un mensaje y la otra persona nunca lo recibe. Averigua si es un mensaje directo o un mensaje de canal, y luego revisa las causas de ese tipo.
description: ¿Tus mensajes de MeshCore no llegan? Revisa los contactos en ambos lados, las regiones de los repetidores, el nombre y la clave del canal y el alcance de tu nodo. Comprobado con el firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

Esta página se basa en el firmware 1.19.0 de MeshCore. Primero comprueba que tu
nodo ve otros nodos. Si no los ve, empieza por
[no hay nodos ni contactos](/support/no-nodes/).

## Un mensaje directo no llega {#direct}

**Cada uno tiene que tener al otro como contacto.** Un nodo descarta los mensajes de
alguien que no conoce, y no avisa al remitente. Envía un anuncio por inundación
y pide a la otra persona que envíe uno también. Así cada uno aparece en la
lista del otro.

**Los contactos antiguos funcionan, los nuevos nunca.** El primer mensaje se
envía por inundación. Si lleva una región, un repetidor solo lo reenvía cuando
tiene esa región. Un mensaje sin región pasa, salvo que el repetidor bloquee
esos mensajes. Los mensajes siguientes van por una ruta aprendida, y ningún
control de región los detiene. Pregunta a tu [grupo local](/community/) qué
regiones tienen los repetidores de tu zona, y revisa
[los ajustes para tu zona](/guides/settings/#traffic).

**El mensaje llega, pero la confirmación no.** La otra persona ha leído tu
mensaje, y tu app sigue esperando. El camino de vuelta puede ser más débil que
el de ida. En un primer mensaje, la app del receptor envía la confirmación por
inundación en su propia región. Si tu región y la suya son distintas y ningún
repetidor tiene ambas, la confirmación nunca te llega. Acuerda una sola región
con tu contacto, o pregunta a tu [grupo local](/community/) cuál usar.

**Antes funcionaba y ha dejado de funcionar.** Un mensaje a un contacto conocido
sigue la ruta que aprendió. Si desaparece un repetidor de esa ruta, el mensaje
se pierde por el camino. Restablece la ruta de ese contacto en la app. Así el
siguiente mensaje va por inundación y encuentra una ruta nueva.

## Un mensaje de canal no llega {#channel}

**Comprueba que el canal es el mismo en los dos nodos.** Un canal es un nombre y una clave. En un canal de hashtag como `#nl`, la clave se deriva del nombre, así que el mismo nombre da el mismo canal. Comprueba la ortografía, con el `#`. En un canal privado, cada uno de los dos necesita la misma clave. [Encuentra canales](/guides/channels/) muestra los canales que se oyen en tu país, con sus claves.

**Comprueba la región del canal.** Un mensaje de canal siempre va por inundación. Cuando lleva una región, un repetidor que no tiene esa región no lo reenvía, igual que con un primer mensaje directo de arriba. Sin región pasa, salvo que el repetidor bloquee esos mensajes.

## Tu mensaje no sale {#reach}

Lees lo que escriben los demás, y nadie te responde. Así que tu preajuste es
correcto: con uno equivocado no oirías nada.

**Mira si un repetidor te ha oído.** En la app puedes ver cuántas veces tu nodo
oyó a un repetidor reenviar tu mensaje. Si lo oyó, un repetidor cercano tiene
tu mensaje. Eso no dice nada sobre el receptor. Un mensaje directo recibe una
confirmación del receptor; un mensaje de canal nunca la recibe.

**Un repetidor te llega a ti, pero tú no le llegas a él.** Un repetidor en alto
con una buena antena llega a un nodo pequeño. En cambio, la señal de ese nodo es
demasiado débil para oírse entre el ruido de allí. Un repetidor de tu lista de
contactos no siempre está a tu alcance: los repetidores reenvían anuncios,
hasta 8 saltos por defecto. En los [mapas](/map/) ves dónde están los
repetidores. Saca el nodo al exterior o llévalo a una ventana alta, y comprueba
que la antena está bien enroscada. Hay montadores que cuentan que algunas antenas
vendidas para 868 MHz están hechas para 915 MHz. Consulta la
[guía de antenas](/guides/antenna/).
[Traza la ruta](/support/reach-repeater/#ping) para ver qué salto es débil.

**Comprueba que tus mensajes llevan una región.** Un companion nuevo no tiene ninguna región puesta. En muchas zonas los repetidores descartan un mensaje sin región, enseguida o tras varios saltos. Tu nodo no filtra por región lo que recibe, así que sigues leyendo a los demás. Pregunta a tu [grupo local](/community/) qué región poner.

**Comprueba el tamaño del hash de ruta.** Los repetidores con firmware 1.13 o anterior descartan mensajes con un hash de ruta de 2 o 3 bytes. Vuelve a ponerlo en 1 byte en los ajustes experimentales de la app y envía de nuevo.

**La app muestra 10 dBm en un Heltec V4.** Es correcto, así que no lo subas: el
amplificador de la placa lo convierte en unos 22 dBm.

**¿Sigues atascado?** Pregunta a tu [grupo local](/community/), o consulta los
otros [problemas](/support/).

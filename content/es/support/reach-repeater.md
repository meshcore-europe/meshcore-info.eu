---
title: Conectarte a un repetidor
lead: 'A un repetidor llegas por la malla, desde tu companion: inicias sesión con su contraseña y lees su estado. El Bluetooth no se conecta a un repetidor.'
description: 'Conéctate a un repetidor MeshCore: inicia sesión por la malla desde la app como invitado o administrador, comprueba que responde y traza la ruta hasta él. Revisado con el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Esta página sigue el firmware 1.19.0 de MeshCore. Los nombres de los menús
pueden variar un poco según la versión de la app.

Un repetidor no tiene Bluetooth. Accedes a él por la malla o por cable:

- **Por la malla**, desde la app de tu companion. Funciona desde cualquier
  lugar al que llegue la malla.
- **Por USB**, con un cable, en la [consola serie](/firmware/console/).

## Iniciar sesión por la malla {#login}

1. Busca el repetidor en tus contactos. Aparece cuando te ha llegado su
   anuncio. Los repetidores envían uno cada 47 horas.
2. Ábrelo e inicia sesión.
   - Como **invitado**, con la contraseña de invitado, o sin ninguna si no
     la tiene. Puedes leer su estado y sus vecinos.
   - Con la **contraseña de solo lectura**, si su dueño ha puesto una.
     Además lees sus sensores. Los repetidores tienen esta contraseña desde
     la 1.19.
   - Como **administrador**, con la contraseña de administrador. Además
     puedes cambiar sus ajustes. Consulta
     [gestionar un repetidor](/support/manage-repeater/).
3. Una vez dentro, pídele su estado: la batería, cuánto tiempo lleva
   encendido y cuántos paquetes ha enviado y recibido.

Cada petición genera tráfico en la malla. Inicia sesión cuando lo
necesites, no de forma periódica.

## Comprobar que responde {#ping}

La respuesta a tu inicio de sesión es la comprobación: el repetidor te ha
oído y tú lo has oído a él. Si no hay respuesta, uno de los dos no ha
llegado. Vuelve a intentarlo desde un sitio más alto o revisa la ruta como
se explica abajo.

**Traza la ruta.** Desde la app puedes enviar una traza por la ruta hasta un
contacto. Cada repetidor del camino añade con qué calidad oyó al anterior.
Así ves qué salto es débil.

## No responde {#fails}

- **La contraseña es incorrecta.** Un repetidor no responde en absoluto a una
  contraseña incorrecta. Por eso parece que está fuera de alcance.
- **Está fuera de alcance.** En
  [no veo nodos ni contactos](/support/no-nodes/#reach) ves cómo encontrar
  un repetidor a tu alcance.
- **La ruta hasta él se ha roto.** Restablece la ruta al repetidor en la app.
  Así el siguiente inicio de sesión se envía por inundación.

Siguiente: [gestionar un repetidor](/support/manage-repeater/).

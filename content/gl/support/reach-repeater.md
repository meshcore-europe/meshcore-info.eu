---
title: Chegar a un repetidor
lead: 'Chegas a un repetidor a través da malla, desde o teu companion: inicias sesión co seu contrasinal e les o seu estado. O Bluetooth non conecta cun repetidor.'
description: 'Conéctate a un repetidor de MeshCore: inicia sesión a través da malla desde a app como convidado ou administrador, comproba que responde e traza a ruta ata el. Revisado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-13'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Esta páxina segue o firmware 1.19.0 de MeshCore. Os nomes dos menús poden
variar un pouco dunha versión da app a outra.

Un repetidor non ten Bluetooth. Chegas a el a través da malla ou cun cable:

- **A través da malla**, desde a app do teu companion. Isto funciona desde
  calquera lugar ao que chegue a malla.
- **Por USB**, cun cable, na [consola serie](/firmware/console/).

## Iniciar sesión a través da malla {#login}

1. Busca o repetidor nos teus contactos. Aparece despois de que che chegue o
   seu anuncio. Os repetidores envían un cada 47 horas.
2. Ábreo e inicia sesión.
   - Como **convidado**, co contrasinal de convidado, ou sen ningún se non o
     ten. Les o seu estado e os seus veciños.
   - Co **contrasinal de só lectura**, se o seu dono definiu un. Tamén les os
     seus sensores. Os repetidores teñen este contrasinal desde a 1.19.
   - Como **administrador**, co contrasinal de administrador. Tamén cambias a
     súa configuración. Consulta [xestionar un repetidor](/support/manage-repeater/).
3. Unha vez dentro, pídelle o seu estado: a batería, canto tempo leva
   acendido e cantos paquetes enviou e escoitou.

Cada petición xera tráfico na malla. Inicia sesión cando o necesites, non
cada certo tempo de forma automática.

## Comprobar que responde {#ping}

A resposta ao teu inicio de sesión é a comprobación: o repetidor escoitoute e
ti escoitáchelo a el. Se non hai resposta, un dos dous non chegou. Proba de
novo desde un lugar máis alto ou revisa a ruta como se explica embaixo.

**Traza a ruta.** Desde a app podes enviar un rastrexo pola ruta ata un
contacto. Cada repetidor do camiño engade como de ben escoitou o anterior.
Así ves que salto é débil.

## Non responde {#fails}

- **O contrasinal é incorrecto.** Un repetidor non responde en absoluto a un
  contrasinal incorrecto. Por iso parece que está fóra de alcance.
- **Está fóra de alcance.** Consulta
  [sen nodos nin contactos](/support/no-nodes/#reach) para saber como atopar
  un repetidor ao teu alcance.
- **A ruta ata el rompeuse.** Restablece na app a ruta ata o repetidor, para que
  o seguinte inicio de sesión vaia por inundación.

Seguinte: [xestionar un repetidor](/support/manage-repeater/).

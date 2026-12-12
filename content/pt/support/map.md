---
title: O teu nó não aparece no mapa
lead: O teu nó funciona, mas um mapa não o mostra. Cada mapa fica a saber dos nós à sua maneira. Por isso, começa por ver que mapa estás a consultar.
description: O teu nó MeshCore não aparece no mapa? No mapa MeshCore, tens de adicionar o nó tu mesmo. No MeshCore Analyzer, um observador tem de ouvir o anúncio. Os dois mapas precisam de uma localização. Verificado com o firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'c9c05714'
  seeded: '2026-12-12'
  fields: {title: '82a9559b', lead: '21111f71', description: '403b2306'}
  sections: ['84436a3b', '1b596df3', '4bcffc69', '91dcd131']
  blocks: ['84436a3b', '0a632d4a', '87f5b97e', '583db2d1', '45866ade', '4aabb7e2', '89091c1d', '34fff39f', 'a13b20c9', 'd4541e59', 'ee0db989', '60cf70ad', '9f6efd17']
---

Esta página segue o firmware MeshCore 1.19.0. A [página dos mapas](/map/) indica
os mapas da Europa e de cada país.

## O mapa MeshCore {#meshcore-map}

O [mapa MeshCore](https://map.meshcore.io) só mostra os nós que o dono adicionou.
Nenhum nó aparece sozinho.

- **O teu companion:** na app, abre o menu no canto superior direito, depois
  `Internet Map`, e escolhe `Add me to the Map`.
- **O teu repetidor ou room server:** na lista de contactos, abre o menu ao lado
  dele, depois `Share`, e escolhe `Upload to Internet Map`.

Para os retirar do mapa, usa o mesmo companion.

## O MeshCore Analyzer e outros mapas em direto {#live}

Um mapa em direto mostra um nó assim que um observador ouve o anúncio dele. Um
observador é um repetidor que comunica por MQTT o que ouve.

- **Envia um anúncio.** Por predefinição, um repetidor só envia um anúncio flood
  a cada 47 horas. Depois de instalares um, envia `advert` uma vez, por login
  remoto ou por USB. Assim, o mapa fica a saber dele de imediato.
- **Um observador tem de o ouvir.** Sem um observador perto de ti, os teus
  anúncios nunca chegam ao mapa. Na página da [rede](/network/) vês onde há
  observadores. Em [MQTT no teu observador](/guides/mqtt/) vês como transformar
  o teu repetidor num observador.

## Todos os mapas precisam de uma localização {#location}

Um nó sem localização não tem lugar em nenhum mapa. Num companion, define-a na
app. Num repetidor ou room server, define-a com:

```
set lat 52.0907
set lon 5.1214
```

Usa a latitude e a longitude do local do repetidor, e não as da tua casa.

**Continuas com dúvidas?** Pergunta ao teu [grupo local](/community/) ou consulta
os outros [problemas](/support/).

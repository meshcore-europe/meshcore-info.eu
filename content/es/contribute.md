---
title: Colabora
lead: Voluntarios escriben, revisan y traducen este sitio. Así puedes ayudar, con o sin cuenta de GitHub.
description: Añade tu comunidad, un dispositivo o un proyecto, revisa una traducción o mejora una guía en meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Todo el contenido de este sitio está en un
[repositorio público de GitHub](https://github.com/meshcore-europe/meshcore-info.eu). Los cambios pequeños
se envían con un formulario de GitHub (una incidencia o «issue»). Los cambios más grandes se envían como pull
request: una propuesta de cambio en los archivos que revisa una persona responsable del sitio. Una persona responsable
comprueba cada cambio antes de que se publique.

¿No tienes cuenta de GitHub? Cuéntanoslo en [Discord](https://discord.meshcore-info.eu/): un
grupo que falta, un dato erróneo o una traducción que suena rara. Un voluntario
se encarga del resto.

## Por qué hacemos esto {#why}

Hacemos meshcore-info.eu y [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) porque nos gusta la técnica: la radio, las antenas y una red que construyes por tu cuenta. Y porque una malla que funciona bien ayuda a todos los que están en ella. Donde hay muchos repetidores cerca unos de otros, la malla sigue funcionando cuando uno de ellos cae. Para eso hace falta gente que sepa qué ajustes usan sus vecinos y que pueda ver qué hace su nodo. Este sitio lo explica, y el analizador lo muestra. Los dos son gratuitos, sin anuncios, enlaces a tiendas ni rastreo.

## Añade tu comunidad {#community}

¿Llevas un grupo local de MeshCore abierto a cualquiera? Rellena el
[formulario de comunidad](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
con el nombre, la zona y los enlaces públicos. Una vez añadido, tu grupo aparece
en la página [Grupos locales](/community/) en todos los idiomas.

## Propón un dispositivo o un proyecto {#device-project}

La [página de dispositivos](/devices/) recoge especificaciones de la documentación del fabricante
y nunca enlaza a tiendas. Propón hardware con el
[formulario de dispositivo](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
¿Has creado una app, una herramienta, un puente o un diseño de hardware para MeshCore con código fuente
público? Añádelo con el
[formulario de proyecto](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Revisa una traducción {#translate}

Las páginas en otros idiomas empiezan como traducciones automáticas y lo indican
arriba. Las traducciones están en su propio repositorio,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), así que
nunca tienes que tocar el código del sitio. Si dominas uno de los idiomas,
puedes mejorarla:

1. Abre la página y pulsa «Ayuda a mejorar esta traducción». Se abre el
   archivo en GitHub, donde puedes editarlo en el navegador.
2. Corrige la redacción. Deja los enlaces, el código, los números y los nombres como MeshCore
   tal como están.
3. En el bloque `translation` de arriba, cambia `status: ai` por
   `status: human` y propón el cambio.

Los textos cortos, como la descripción de una comunidad o de un proyecto, están en
`data/i18n/<language>.json`. Sustituye una entrada automática por tu propia redacción,
escrita como texto plano entre comillas.

¿Trabajas con un agente de IA? Deja que trabaje en el
[repositorio de traducciones](https://github.com/meshcore-europe/meshcore-i18n),
que contiene los pasos para agentes. El agente traduce lo que falta y te muestra
el resto para que lo compruebes. Solo cuenta como revisado lo que has leído tú.

¿Has encontrado una palabra incorrecta pero no tienes tiempo de corregirla? Avísanos con el
[formulario de traducción](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Mejora una guía {#guides}

Las guías se escriben primero en inglés y después se traducen. Aceptamos correcciones
y temas nuevos a través del
[formulario de contenido](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
o de una pull request. Los datos necesitan una fuente: el firmware o la documentación de MeshCore, un
organismo regulador, un fabricante o un mantenedor. Escribe con tus propias palabras. Puedes incluir
una cita breve con su fuente.

La [guía para colaboradores](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
explica cómo trabajar en el sitio desde tu propio ordenador.

## Estado de las traducciones {#coverage}

«Revisada» significa que una persona la ha revisado;
«Automática» significa traducida por máquina y aún sin revisar;
«Desactualizada» significa que el texto en inglés cambió después de hacer la traducción;
«Falta» significa que la página aún no tiene traducción.

{{< coverage >}}

## Créditos {#credits}

El sitio está hecho con [Astro](https://astro.build/). Usa las tipografías
IBM Plex Sans e IBM Plex Mono, bajo la licencia SIL Open Font License. Las traducciones
siguen las
convenciones de [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) y
comparten sus glosarios de MeshCore. El desarrollo de MeshCore se hace en
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Los textos y las traducciones tienen licencia CC BY 4.0, y el código, licencia MIT.

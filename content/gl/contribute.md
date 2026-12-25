---
title: Colabora
lead: Persoas voluntarias escriben, revisan e traducen este sitio. Así podes axudar, con ou sen conta de GitHub.
description: Engade a túa comunidade, un dispositivo ou un proxecto, revisa unha tradución ou mellora unha guía en meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

Todo o contido deste sitio está nun
[repositorio público de GitHub](https://github.com/meshcore-europe/meshcore-info.eu). Os cambios pequenos
envíanse cun formulario en GitHub (unha issue). Os máis grandes van nunha pull
request: unha proposta de cambio nos ficheiros, que revisa un mantedor. Un
mantedor comproba cada cambio antes de que se publique.

Non tes conta de GitHub? Cóntanolo en [Discord](https://discord.meshcore-info.eu/): un
grupo que falta, un dato incorrecto ou unha tradución que soa rara. Un voluntario
encárgase do resto.

## Por que facemos isto {#why}

Facemos meshcore-info.eu e [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) porque nos gusta a técnica: a radio, as antenas e unha rede que constrúes coas túas mans. E porque unha malla que funciona ben axuda a todos os que a usan. Onde hai moitos repetidores preto uns dos outros, a rede segue funcionando cando un cae. Para iso fan falta persoas que saiban que axustes usan os seus veciños e que poidan ver que fai o seu nodo. Este sitio explícao e o analizador amósao. Os dous son de balde, sen anuncios, ligazóns a tendas nin rastrexo.

## Engade a túa comunidade {#community}

Levas un grupo local de MeshCore aberto a calquera persoa? Enche o
[formulario de comunidade](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
co nome, a zona e as ligazóns públicas. Cando o engadimos, o teu grupo aparece
na páxina de [Grupos locais](/community/) en todos os idiomas.

## Propón un dispositivo ou un proxecto {#device-project}

A [páxina de dispositivos](/devices/) recolle especificacións da documentación dos fabricantes
e nunca enlaza con tendas. Para propoñer hardware, usa o
[formulario de dispositivos](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
Creaches unha aplicación, unha ferramenta, unha ponte ou un deseño de hardware para MeshCore con código fonte
público? Engádeo co
[formulario de proxectos](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## Revisa unha tradución {#translate}

As páxinas noutros idiomas nacen como traducións automáticas e indícano na parte
superior. As traducións teñen o seu propio repositorio,
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n), así que
nunca tes que tocar o código do sitio. Se falas ben algún dos idiomas,
podes mellorar a súa tradución:

1. Abre a páxina e segue a ligazón "Axuda a mellorar esta tradución". Así abres o
   ficheiro en GitHub, onde podes editalo no navegador.
2. Corrixe a redacción. Deixa as ligazóns, o código, os números e os nomes como MeshCore
   tal como están.
3. No bloque `translation` da parte superior, cambia `status: ai` por
   `status: human` e propón o cambio.

Os textos curtos, como a descrición dunha comunidade ou dun proxecto, están en
`data/i18n/<language>.json`. Substitúe unha entrada automática por un texto teu,
escrito como texto simple entre comiñas.

Traballas cun axente de IA? Déixao traballar no
[repositorio de traducións](https://github.com/meshcore-europe/meshcore-i18n),
que contén os pasos para axentes. O axente traduce o que falta e
amósache o resto para que o revises. Só conta como revisado o que ti liches.

Atopaches unha palabra incorrecta pero non tes tempo de corrixila? Avísanos co
[formulario de tradución](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## Mellora unha guía {#guides}

As guías escríbense primeiro en inglés e tradúcense a partir de aí. As correccións
e os temas novos son benvidos a través do
[formulario de contido](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
ou dunha pull request. Os datos precisan unha fonte: o firmware ou a documentación de MeshCore, un
regulador, un fabricante ou un mantedor. Escribe coas túas propias palabras. Unha
cita breve coa súa fonte está ben.

A [guía para colaboradores](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
explica como traballar no sitio desde o teu propio ordenador.

## Estado das traducións {#coverage}

"Revisada" significa que a comprobou
unha persoa; "Automática" significa que é unha tradución automática aínda sen revisar;
"Desactualizada" significa que o texto en inglés cambiou despois de facer a tradución;
"Falta" significa que a páxina aínda non ten tradución.

{{< coverage >}}

## Créditos {#credits}

O sitio está feito con [Astro](https://astro.build/). Usa as tipografías
IBM Plex Sans e IBM Plex Mono, coa licenza SIL Open Font License. As traducións
seguen as
convencións de [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n) e
comparten os seus glosarios de MeshCore. O propio MeshCore desenvólvese en
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

Os textos e as traducións teñen licenza CC BY 4.0, e o código, licenza
MIT.

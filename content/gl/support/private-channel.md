---
title: Crea unha canle privada
lead: Unha canle privada é un chat de grupo para as persoas que ti elixes. Créaa na app, comparte a súa chave con elas e só elas poderán lela.
description: 'Crea unha canle privada de MeshCore: créaa na app, comparte a chave como código QR, engade unha que alguén compartiu contigo e mira o que outras persoas aínda ven dela. Comprobado co firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Esta páxina describe o firmware 1.19.0 de MeshCore. Os nomes dos menús poden variar un pouco
dunha versión da app a outra.

Unha canle é un nome e unha chave. Public e as canles con cancelo, como
`#utrecht`, teñen unha chave que calquera pode coñecer. Unha canle privada ten unha
chave aleatoria, e só as persoas ás que lla dás poden ler a conversa.

## Crea a canle {#make}

1. Abre as canles na app e toca o botón para engadir unha.
2. Escolle crear unha canle privada e ponlle un nome.
3. A app xera unha chave aleatoria para ela. Xa podes enviar mensaxes nela.

O nome é só unha etiqueta no teu propio nodo. A chave decide quen le a
canle, así que dúas canles privadas co mesmo nome seguen sendo dúas canles.

## Comparte a chave {#share}

Abre a canle e compártea. A aplicación amosa un código QR co nome e a
chave.

- **Amosa o código QR** ás persoas que queiras incluír, por exemplo nunha
  [quedada](/meetings/).
- **Envía a chave** só por un chat no que confíes, ou como mensaxe privada
  pola malla. Nunca a publiques nunha canle, nun chat de grupo nin nun foro.

Calquera que teña a chave pode ler a canle e escribir nela, e pode pasarlla a outras persoas.
Non podes retirala. Para deixar fóra a alguén, crea unha canle nova
e comparte a súa chave só cos demais.

## Engade unha canle que alguén compartiu {#add}

1. Abre as canles na app e toca o botón para engadir unha.
2. Escanea o código QR, ou escolle unirte a unha canle privada e escribe o nome e
   a chave.
3. A partir de agora verás as mensaxes da canle. Non recibes as que se enviaron
   antes.

Un nodo ten un número fixo de espazos para canles, de 8 a 40 na maioría das placas. Cando
estean cheos, elimina unha canle que xa non uses.

## Quen pode lela {#who}

Só os nodos que teñen a chave poden ler unha mensaxe. Os repetidores reenvíana sen
lela, como unha [mensaxe privada](/support/private-message/).

O que aínda ven os demais e o que os [observadores](/network/) envían aos mapas:

- que saíu unha mensaxe de canle, cando e por que repetidores pasou;
- unha pista de 1 byte da chave, demasiado curta para deducila.

Non ven o nome da canle, o texto nin quen o escribiu.

Dentro da canle, un nome non proba nada. Calquera que teña a chave pode escribir con
calquera nome. Así que, para algo que só pode dicir unha persoa concreta, usa unha
[mensaxe privada](/support/private-message/).

Unha mensaxe de canle envíase sempre por inundación, así que ocupa tempo de emisión en toda a zona.
Escribe mensaxes curtas.

Seguinte: [chegar a un repetidor](/support/reach-repeater/).

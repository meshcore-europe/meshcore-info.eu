---
title: Accedir a un repetidor
lead: 'Accedeixes a un repetidor per la malla, des del teu companion: hi inicies sessió amb la seva contrasenya i en llegeixes l''estat. El Bluetooth no es connecta a un repetidor.'
description: 'Connecta''t a un repetidor de MeshCore: inicia sessió per la malla des de l''app com a convidat o administrador, comprova que respon i traça la ruta fins a ell. Comprovat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Aquesta pàgina segueix el firmware 1.19.0 de MeshCore. Els noms dels menús
poden variar una mica entre versions de l'app.

Un repetidor no té Bluetooth. Hi accedeixes per la malla o amb un cable:

- **Per la malla**, des de l'app del teu companion. Funciona des de qualsevol
  lloc on arribi la malla.
- **Per USB**, amb un cable, a la [consola sèrie](/firmware/console/).

## Inicia sessió per la malla {#login}

1. Busca el repetidor entre els teus contactes. Hi apareix quan t'ha arribat
   el seu anunci. Els repetidors n'envien un cada 47 hores.
2. Obre'l i inicia sessió.
   - Com a **convidat**, amb la contrasenya de convidat, o sense cap si no en
     té. Veus el seu estat i els seus veïns.
   - Amb la **contrasenya de només lectura**, si el propietari n'ha definit una.
     També en veus els sensors. Els repetidors tenen aquesta contrasenya
     des de la 1.19.
   - Com a **administrador**, amb la contrasenya d'administrador. També en
     canvies la configuració. Consulta [gestionar un repetidor](/support/manage-repeater/).
3. Un cop dins, demana'n l'estat: la bateria, quant de temps fa que funciona
   i quants paquets ha enviat i rebut.

Cada petició genera trànsit a la malla. Inicia sessió quan ho necessitis, no
de manera periòdica.

## Comprova que respon {#ping}

La resposta al teu inici de sessió ja és la comprovació: el repetidor t'ha
sentit, i tu l'has sentit a ell. Si no respon, un dels dos missatges no ha
arribat. Torna-ho a provar des d'un lloc més alt, o comprova la ruta tal com
s'explica a sota.

**Traça la ruta.** Des de l'app pots enviar una traça per la ruta fins a un
contacte. Cada repetidor del camí hi afegeix amb quina qualitat ha sentit
l'anterior. Així veus quin salt és feble.

## No respon {#fails}

- **La contrasenya és incorrecta.** Un repetidor no respon mai a una
  contrasenya incorrecta, així que sembla que estigui fora d'abast.
- **És fora d'abast.** Consulta
  [no hi ha nodes ni contactes](/support/no-nodes/#reach) per saber com trobar
  un repetidor a l'abast.
- **La ruta fins a ell s'ha trencat.** Restableix a l'app la ruta cap al repetidor,
  perquè el pròxim inici de sessió vagi per inundació.

Següent: [gestionar un repetidor](/support/manage-repeater/).

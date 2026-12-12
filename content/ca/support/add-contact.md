---
title: Afegir un contacte
lead: Algú apareix als teus contactes quan t'arriba el seu anunci o quan escanejes el seu codi QR. Envia el teu propi anunci perquè també et pugui afegir.
description: 'Afegeix un contacte de MeshCore: a partir d''un anunci, amb un codi QR o compartint el teu. Per què un contacte no apareix i què has de comprovar. Revisat amb el firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a6680321'
  seeded: '2026-12-12'
  fields: {title: '19897b38', lead: 'b431f4ef', description: '638a823a'}
  sections: ['90c1a352', '8635be24', '8995ae97', '4bdc06a8']
  blocks: ['587fe5be', '14b64bee', '7a1ae2af', 'b16cb6c3', '7c4ea8c6', '81626d1e', '5be82a10', '45f62a9d', '26a1a8d1', 'ba0b41c3', 'df418aff', '1f643418']
---

Aquesta pàgina es basa en el firmware 1.19.0 de MeshCore. Els noms dels menús
poden variar una mica d'una versió de l'app a una altra.

Un contacte és un node que el teu companion coneix: una persona, un repetidor
o un room server. Per enviar-vos missatges directes, us heu de tenir com a
contactes l'un a l'altre.

## A partir d'un anunci {#advert}

Un *anunci* és el paquet curt amb què un node dona a conèixer el seu nom i la seva clau.

1. Demana a l'altra persona que enviï un anunci per inundació des de la seva app.
2. El seu nom apareix als teus contactes quan t'arriba l'anunci.
3. Envia tu també un anunci per inundació, perquè l'altra persona et rebi a tu.

Un anunci per inundació viatja a través dels repetidors. Un anunci de zero
salts només arriba a les ràdios que et senten directament.

**El teu companion afegeix automàticament els nodes nous**, tret que ho hagis
desactivat. A la configuració de l'app hi veus quins tipus afegeix: persones,
repetidors, room servers i sensors. Si està desactivat, afegeixes tu mateix
un node des de la llista d'anuncis rebuts.

## Amb un codi QR {#qr}

Obre el teu propi contacte a l'app i mostra'n el codi QR. L'altra persona
l'escaneja i ja ets als seus contactes. Funciona sense la ràdio, per
exemple en una [trobada](/meetings/).

## No apareix {#missing}

- **El seu anunci no t'ha arribat.** Sense cap repetidor a l'abast, només
  sents les ràdios properes. Consulta [no hi ha nodes ni contactes](/support/no-nodes/).
- **La teva llista de contactes està plena.** L'app pot substituir el contacte
  més antic que no sigui favorit. Elimina els contactes que ja no facis servir.

Següent: [enviar un missatge privat](/support/private-message/).

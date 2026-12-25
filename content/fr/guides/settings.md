---
title: Réglages recommandés
layout: settings
lead: Le préréglage radio de ta zone, et les réglages que tes voisins ont modifiés. Choisis ton pays, applique le préréglage et copie les commandes.
description: Le préréglage radio MeshCore par zone en Europe, ses régions, et les réglages de répéteur et de companion modifiés par les groupes locaux, avec les commandes.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'f36679de'
  seeded: '2026-12-25'
  fields: {title: 'cfb32983', lead: 'f3f16725', description: '7ccc6b06'}
  sections: ['c2f5f2aa', '415afa89', 'd85c203d']
  blocks: ['d685f78e', '5e3f50d7', '6b30cb6e', '85c2203d', '5347723e', 'bdf5fa4e', '7d5318e9', '8179033d', '28f83120', 'fe27027b', '1fd51907', '9b361ec0', '5ff7aa12', 'cb46c7f4', 'ae556876', '59589364', '763f1750', '7aa118b2', '9b66e506']
---

Chaque zone ci-dessous utilise son propre préréglage radio, ou modifie quelques
réglages par défaut de MeshCore. Tout ce qui n'est pas indiqué garde sa valeur par
défaut. Tu ne changes donc que ce que ta zone a modifié. Un répéteur relaie les
messages pour tout le monde. Un companion est le nœud depuis lequel tu envoies tes
messages : appairé à ton téléphone ou ton ordinateur portable par Bluetooth ou
USB, ou avec son propre écran.

Le [guide du répéteur](/repeater-guide/#config) explique comment accéder à la ligne
de commande de ton répéteur. Sur ce site, tu tapes toi-même tes commandes dans la
[console série](/firmware/console/). Sous chaque zone, tu peux aussi envoyer ses
réglages par USB et voir les [limites légales](/repeater-guide/#legal)
sur 868 MHz.

**Tu n'as qu'un companion ?** Alors il te faut 2 choses de cette page : le préréglage de ta zone, et sa région si elle en utilise une. Le reste est pour ceux qui font tourner un répéteur.

## Limiter le trafic {#traffic}

Ces réglages s'appliquent à toutes les zones. Chaque répéteur relaie chaque message
en diffusion qu'il entend. Un message de ta part coûte une émission, plus une pour
chaque répéteur qui l'entend. Dans la limite d'un cycle de service de 10 %, un répéteur peut
émettre 360 secondes par heure. Un court message de canal prend environ 0,5
seconde avec le préréglage EU/UK (Narrow). Il prend 0,23 seconde avec un
préréglage SF7 comme Netherlands. Un répéteur peut alors en relayer environ 650 ou
1 500 par heure, et tout le monde autour de lui se partage ce nombre. Un message
qui va plus loin que nécessaire en consomme une partie.

**Envoie ton message à la plus petite région qui atteint tes destinataires.**
Les régions s'emboîtent : un pays, une province, un groupe local, chacun avec
son propre code, comme `nl`, `nl-ov` et `nl-ov-zwo`. Un message destiné à
`nl-ov-zwo` reste chez les répéteurs de ce groupe. Un répéteur ne relaie que les
régions qu'il a lui-même : s'il a `nl`, il ne relaie pas pour autant `nl-ov`.
Place chaque répéteur dans toutes les régions qu'il dessert, et seulement
celles-là. Ton [groupe local](/community/) sait lesquelles.

**Près d'une frontière, mets-toi d'accord sur les régions avec tes voisins.**
Un répéteur proche d'un autre pays peut aussi porter la région de ce pays, par
exemple `fr` du côté allemand du Rhin. Il relaie alors les messages de cette
région par-delà la frontière. Mets-toi d'abord d'accord avec le groupe de
l'autre côté.

**Limite ce que ton répéteur relaie.** Ces réglages gardent près de chez toi
le trafic qui n'a pas besoin d'aller loin :

```text
set flood.max.advert 3
set flood.max.unscoped 1
```

- `flood.max.advert 3` : les annonces, qui présentent un nœud au maillage,
  parcourent 3 sauts au maximum.
- `flood.max.unscoped 1` : un message sans région passe par un seul répéteur au
  maximum.

**Regarde ce que coûtent les annonces.** Dans le maillage de Montréal, plus de 1 paquet sur 6 était une annonce : 188 927 sur 1 051 112 en 30 jours, comptés le
20 septembre 2026. Ses opérateurs conseillent désormais
[moins d'annonces et une limite de sauts plus basse](https://lora.reseaulibre.ca/news/2026/09/25/please-limit-adverts-loops-and-floods/).
Ces valeurs concernent Montréal. Si ta zone a modifié ces réglages, ses propres
valeurs figurent dans la liste ci-dessous.

## Préréglage plus rapide ou moins de trafic ? {#faster}

Sur un maillage chargé, les paquets entrent en collision et des messages se
perdent. Certains groupes passent alors à un préréglage plus rapide. Avec un spreading
factor (SF) plus bas, chaque paquet part en moins de temps, mais porte un peu
moins loin.

La communauté néerlandaise l'a mesuré du 6 au 8 mars 2026, sur 138 paires
de nœuds de 24 opérateurs. Son
[rapport de test SF](https://assets.woodwar.com/meshcore_sf_test_report.pdf)
(PDF) arrive aux résultats suivants :

- Sur les mêmes paires, 33,5 % des traces ont atteint l'autre extrémité en SF8, 59,6 % en
  SF7 et 51,5 % en SF6.
- D'après l'estimation du rapport, SF7 est 3 dB moins sensible que SF8.
- La congestion était la principale cause d'échec des traces. Le spreading
  factor arrivait en deuxième position.

Dans ce maillage, les paquets plus courts ont compensé les 3 dB. Les Pays-Bas utilisent désormais SF7, et [Dutch MeshCore](https://settings.dutchmeshcore.nl/en/) en donne les réglages étape par étape.

Le Portugal a choisi SF7 pour 868 MHz en octobre 2025. Son
[étude](https://www.meshcore.pt/en/docs/articles/estudo868) calcule le temps
que prend chaque paquet. La
[suite](https://www.meshcore.pt/en/docs/articles/lora-mesh-fundamentals)
montre pourquoi un canal étroit à 869.618 MHz n'interfère pas avec LoRaWAN, un
réseau qu'utilisent de nombreux capteurs.

Des groupes de Hambourg et de Kiel ont testé SF7 le 14 novembre 2026, et le
MeshCore Analyzer a mesuré l'essai. Les observateurs passés à SF7 sont restés
moins longtemps en réception. La part des connexions maintenues est restée dans la
fourchette des jours ordinaires. Les [résultats](https://meshcore-analyzer.eu/#sf7-hamburg-results)
sont en allemand. Les opérateurs de répéteurs de HanseMesh ont ensuite voté à 16
contre 2 pour SF7. Hambourg et ses environs
[l'utilisent depuis le 6 décembre 2026](https://hansemesh.de/neues/sf7-umstellung-hamburg-6-dezember/).

**Essaie d'abord de réduire le trafic.** Les réglages de la partie
[Limiter le trafic](#traffic) ne réduisent pas la portée. Passe à un nouveau
préréglage en même temps que tous les nœuds de la zone : un nœud n'entend que
les nœuds réglés sur son propre préréglage. Mets-toi d'accord avec ton
[groupe local](/community/).

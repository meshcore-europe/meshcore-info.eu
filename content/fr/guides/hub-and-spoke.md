---
title: 'Hub and spoke : une dorsale pour le maillage ?'
lead: Quelques répéteurs en hauteur comme épine dorsale, entourés de petites cellules de companions. Voici ce que cela résoudrait, pourquoi MeshCore ne peut pas le faire aujourd'hui, et ce qui t'en rapproche le plus dès maintenant.
description: 'Hub and spoke pour MeshCore : un réseau principal sur sa propre fréquence ou sur 2.4 GHz, avec des cellules locales. Ce que ça résoudrait, ce qui le bloque dans le micrologiciel 1.19.0, et ce qui fonctionne aujourd''hui.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

L'idée revient dès qu'un maillage local se remplit. MeshCore ne sait pas le faire aujourd'hui. Les régions, moins de répéteurs et plus de companions t'apportent l'essentiel de ce qu'elle promet, avec le micrologiciel que tu utilises déjà. Cette page se base sur le micrologiciel MeshCore 1.19.0.

## L'idée {#idea}

Le modèle « hub and spoke » divise le maillage en deux couches, comme les points d'accès Wi-Fi d'un bureau :

- **La dorsale.** Quelques répéteurs sur des points hauts relaient le trafic entre les zones. Ils utilisent leur propre fréquence ou le 2.4 GHz.
- **Les cellules.** Autour de chaque site de la dorsale, une cellule d'environ 10 km compte 1 à 3 répéteurs. Les cellules voisines utilisent des fréquences différentes. Elles ne se volent donc pas de temps d'émission.

Un répéteur relaie les messages pour tout le monde. Un companion est le nœud depuis lequel tu envoies tes messages, appairé avec ton téléphone. Dans une cellule, les companions passent par leurs propres répéteurs. Seul le trafic à destination plus lointaine passe par la dorsale.

## Pourquoi l'idée séduit {#why}

Tous les nœuds qui s'entendent partagent un même canal. Un seul d'entre eux peut émettre à la fois. Chaque répéteur émet au plus 360 secondes par heure : c'est le
[rapport cyclique](/repeater-guide/#duty-cycle) de 10 %. Sur un préréglage SF7 comme
Netherlands, un message court sur un canal dure environ 0,23 seconde. Un répéteur en relaie donc environ 1 500 par heure.

Chaque diffusion coûte une émission par répéteur qui l'entend. Avec 5
répéteurs à portée les uns des autres, un message part 6 fois. Imagine une
ville où 10 000 personnes envoient chacune un message. À 1 500 par heure, cela fait
plus de 6 heures d'émission pour chaque répéteur.

Le modèle « hub and spoke » agit sur ces deux chiffres. Chaque cellule reçoit son propre canal. Un message reste dans sa cellule, sauf s'il est destiné plus loin.

## Pourquoi MeshCore ne sait pas le faire aujourd'hui {#why-not}

**Un nœud a une seule radio sur une seule fréquence.** Un répéteur écoute et émet sur
la fréquence que tu règles. Pour faire passer le trafic entre une cellule et une dorsale
sur une autre fréquence, il te faut 2 cartes reliées par un pont. MeshCore le propose :
par un câble série ou par ESP-NOW, la liaison Wi-Fi d'Espressif entre cartes ESP32
(`get bridge.type`).

**Un pont transmet tout.** Le pont fait passer ce que son répéteur
émet. L'autre côté le diffuse à nouveau. Sans
[régions](/guides/settings/#traffic), chaque diffusion de chaque cellule atteint
toutes les autres cellules, et la dorsale n'économise rien. Ici, ce sont les régions qui font le travail,
pas la fréquence séparée.

**Les companions ne changent pas de cellule.** Un companion utilise la seule fréquence que tu
règles dans l'application. MeshCore n'a aucun moyen de placer un companion dans une cellule, ni de le faire passer
à la cellule suivante quand tu te déplaces. Les deux demanderaient un nouveau micrologiciel sur chaque
companion, et une application qui y prend part.

**La bande a de la place pour 4 canaux.** Les préréglages européens de MeshCore se situent entre
869.40 et 869.65 MHz, sur 250 kHz de large. Cela laisse la place à 4 canaux de 62.5 kHz.
Chaque nœud sur chaque canal respecte le rapport cyclique de 10 %. Deux radios dans un même boîtier,
sur des canaux voisins, s'assourdissent aussi l'une l'autre : pendant que l'une émet,
l'autre n'entend presque rien.

**Le 2.4 GHz porte moins loin.** Dans la bande 2.4 GHz, un nœud peut rayonner au plus
100 mW p.i.r.e., gain d'antenne compris. Sur 869 MHz, un répéteur peut rayonner
500 mW p.a.r., sur une fréquence qui porte plus loin. Sur 10 km, une liaison 2.4 GHz
exige une ligne de vue dégagée et une parabole à chaque bout : une liaison fixe
entre 2 mâts, pas un réseau qui se réorganise tout seul.

**Personne ne gère le maillage.** N'importe qui peut installer un répéteur, sur n'importe quel toit, avec
n'importe quel réglage. Une dorsale ne fonctionne que si les propriétaires des points hauts s'accordent sur
les fréquences, les régions et qui se relie à qui. Il faut pour cela un groupe local, pas une
fonction du micrologiciel.

## Ce qui marche aujourd'hui {#today}

Ces étapes t'apportent l'essentiel de ce que promet le modèle « hub and spoke », avec le micrologiciel
1.19.0 :

- **Moins de répéteurs, plus de companions.** Là où le maillage t'atteint déjà,
  un companion à une fenêtre de grenier n'ajoute aucun trafic. Un répéteur au même endroit ajoute
  une émission à chaque diffusion. Voir [en as-tu besoin ?](/repeater-guide/#need)
- **Les régions comme cellules.** Place chaque répéteur seulement dans les régions qu'il dessert.
  Un message pour `nl-ov-zwo` reste alors chez les répéteurs de ce groupe.
  C'est la cellule, sans fréquence propre.
- **Limites de sauts.** `set flood.max.unscoped 1` et `set flood.max.advert 3`
  gardent près de chez toi le trafic sans région. Les
  [réglages recommandés](/guides/settings/#traffic) les donnent par zone.
- **Des points hauts concertés.** Planifie avec ton [groupe local](/community/) les quelques répéteurs
  qui relient les zones entre elles : où ils se trouvent, quelles régions ils
  gèrent, quelle puissance ils émettent.
- **Tiens les diffusions à l'écart.** [Rendre le maillage résilient](/guides/resilient/) montre
  comment repérer une diffusion et quel réglage l'arrête.

## Sources {#sources}

- Référence des commandes de MeshCore 1.19.0 :
  [pont, régions et limites de sauts](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 à 869.65 MHz : [Recommandation CEPT ERC 70-03](https://docdb.cept.org/document/845),
  annexe 1, bande h1.7. Voir les [limites légales](/repeater-guide/#legal).
- 2.4 GHz : [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clause 4.3.2.2 : au plus 20 dBm (100 mW) p.i.r.e. Vérifié le 15 décembre 2026.

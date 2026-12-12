---
title: Communiquer en groupe sans répéteur
lead: En randonnée, sur un bateau ou sur le terrain d'un festival, aucun répéteur ne t'atteint peut-être. Tes nœuds s'entendent quand même à portée directe, et un répéteur que tu apportes te mène plus loin.
description: 'Utilise MeshCore en groupe là où aucun répéteur ne t''atteint : échange à portée directe, apporte ton propre répéteur ou utilise Repeat Mode sur 869.495 MHz. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98fce9df'
  seeded: '2026-12-12'
  fields: {title: '9db1edcb', lead: 'e37c99a4', description: '5354baf0'}
  sections: ['83a99ea7', '9d88c890', 'bdf833f5', 'd6287d7f', '0ed5b4e6', 'afb3fb49']
  blocks: ['83a99ea7', '7754cace', '6396abb7', 'a0d40b72', 'beee24f8', '0340df18', '0641d7ce', '3fdff967', '67493a4a', '1ba75ebf', 'c7c8df09', 'c16a3f68', '8adcfe41', 'a8e1f162', 'b976e6e0', '90980aa5', '3e8bc57b', '95e8ed3c', '96826bad', 'f35c188c']
---

Cette page suit le micrologiciel MeshCore 1.19.0.

## À portée directe {#direct}

Les companions sont les nœuds depuis lesquels tu envoies tes messages. Ils
s'entendent sans répéteur quand ils sont à portée directe. Tu n'as besoin de
rien d'autre.

- Mets tout le monde sur le même préréglage.
- Pour les messages directs, toi et ton correspondant devez chacun avoir l'autre en contact. Envoie une annonce. À portée, une annonce à zéro saut suffit.
- Pour tout le groupe, utilise un canal privé avec une clé partagée, ou un
  canal hashtag.

Les murs, les collines et le corps des gens réduisent la portée.

## Apporter un répéteur {#repeater}

Un répéteur est un nœud qui relaie les messages. En apporter un toi-même est
le meilleur moyen d'aller plus loin. Flashe une carte en répéteur dans le
[flasheur](/firmware/flasher/). Donne-lui ensuite ton préréglage, un nom et un
nouveau mot de passe admin. Le [guide du répéteur](/repeater-guide/#config)
détaille les étapes.

Place-le aussi haut que possible : sur un mât de tente, un mât ou une colline.
Une batterie externe ou une batterie suffit à l'alimenter.

Tes propres nœuds gardent leurs réglages habituels. Tu retrouves le maillage
dès qu'un de ses répéteurs est proche.

- **Région.** Un répéteur neuf relaie les messages sans région. L'appli de
  quelqu'un envoie-t-elle avec une région, par défaut ou sur le canal ? Ajoute
  cette région au répéteur, ou supprime-la dans l'appli.
- **Temps d'émission.** Tape `set dutycycle 10`. Un répéteur démarre à 50%,
  et la limite européenne dans cette bande est de 10%.

Un répéteur qui se déplace casse les routes que tes nœuds ont apprises.
Réinitialise le chemin vers un contact dans l'appli, ou utilise un canal.

Un [room server](/guides/room-server/) garde les 32 derniers messages pour les
personnes qui étaient hors de portée. Par défaut, il ne relaie pas.

## Repeat Mode {#repeat-mode}

Quand tu actives Repeat Mode, un companion relaie aussi les messages. Ce mode
existe depuis le micrologiciel 1.13. Il ne fonctionne que sur 3 fréquences :
433.000, 869.495 et 918.000 MHz. En Europe, seule 869.495 MHz convient.
433.000 se situe juste sous la bande sans licence. Dans une grande partie
de l'Europe, 918 a une limite très stricte.

Utilise-le en dernier recours, à cause de ses limites :

- **Tu quittes le maillage.** Aucun préréglage européen n'utilise
  869.495 MHz. Tout le groupe passe aux mêmes 4 valeurs radio, puis revient
  aux anciennes.
- **Utilise une largeur de bande de 62.5 ou 125 kHz.** Avec 250 kHz, tu
  dépasses le bord de la bande, qui va de 869.4 à 869.65 MHz.
- **Au moins un nœud a Repeat Mode activé.**
- **Garde un petit groupe.** Le micrologiciel ne limite pas jusqu'où un
  message est relayé.
- **Envoie peu.** La limite légale est de 10% du temps, et un companion ne
  t'arrête pas avant 50%.

## Tester chez soi {#test}

Configure tout avant de partir. Éloigne-toi des autres et regarde où les
messages s'arrêtent. Charge chaque nœud et emporte une batterie de rechange.

## Urgences {#emergencies}

Ne compte pas sur MeshCore pour appeler à l'aide : il se peut que personne ne
soit à portée, et personne n'est tenu d'écouter. En montagne, emporte une
balise de détresse personnelle (PLB). En mer, emporte une PLB et une radio VHF.

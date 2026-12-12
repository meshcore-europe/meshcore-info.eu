---
title: Ton répéteur n'entend rien
lead: Ton répéteur est allumé et fonctionne, mais aucun nœud proche n'apparaît dans sa liste. Vérifie le préréglage, le gain de réception, l'antenne, le bruit de fond et les interférences, dans cet ordre.
description: Ton répéteur MeshCore n'entend rien ? Vérifie son préréglage radio, le gain de réception renforcé, l'antenne, le bruit de fond et les interférences près de sa fréquence, avec les commandes pour chaque étape. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'db8158e0'
  seeded: '2026-12-12'
  fields: {title: 'fb5c94ff', lead: 'c9cbb376', description: '065e601b'}
  sections: ['bb8abe7f', '63488a30', '4ea9cf9b', '5121cbf7', '90cf5c96', '04bbd63a', '1df42cea']
  blocks: ['bb8abe7f', 'b059639c', '7221f495', '3089378a', '7f02adf7', 'f4377a77', '9fcab4c5', '466cc305', '81a0f139', 'ad883ef6', 'fabef60d', '68282811', '6aaa953f', '8196fcf2', '4b65086c', 'f3918896', '9d51a541', '668f55be', '0fb9cad8', '150064a3', '9f6efd17']
---

Cette page porte sur le micrologiciel MeshCore 1.19.0. Tape les commandes dans la
[console série](/firmware/console/) en USB, ou via une connexion à distance depuis ton
companion. La page [Commandes CLI](/guides/cli/) explique chacune d'elles.

## 1. Vérifie ce qu'il entend {#check}

`neighbors` liste les répéteurs qu'il a entendus en direct, d'après leurs 8 dernières annonces.
`stats-radio`, en USB uniquement, affiche le bruit de fond, l'intensité du dernier signal
et les erreurs de réception.

## 2. Le préréglage correspond à ta zone {#preset}

```
get radio
```

Les 4 valeurs (fréquence, largeur de bande, facteur d'étalement et taux de codage) doivent
correspondre au préréglage indiqué dans les [réglages pour ta zone](/guides/settings/). Si une
seule diffère, le répéteur n'entend rien.

## 3. Le gain de réception renforcé est activé {#rxgain}

```
get radio.rxgain
```

La réponse doit être `on`. Sur un répéteur mis à jour en 1.14.1 ou plus récent sans effacer
la mémoire flash, il peut être à `off`. Active-le avec `set radio.rxgain on`.

## 4. L'antenne {#antenna}

Vérifie que l'antenne est bien vissée et qu'elle convient au 868 MHz. Vérifie aussi que
son câble n'est ni écrasé ni mouillé. Le [guide des antennes](/guides/antenna/) traite des
connecteurs et des pertes dans le câble.

## 5. Lis le bruit de fond {#noise}

`stats-radio` affiche le bruit de fond en dBm : le bruit radio que ton répéteur
entend quand personne n'émet. Plus la valeur est basse, plus le site est calme. Le 2 décembre 2026, la moitié
des 1 543 observateurs du [MeshCore Analyzer](https://meshcore-analyzer.eu/#observers)
mesuraient -109 dBm ou moins. Le quart le plus calme mesurait -115 ou moins, le dixième
le plus bruyant -91 ou plus.

- **-110 ou moins :** un site calme. Si le répéteur n'entend toujours rien, la
  cause se trouve dans les étapes 2 à 4.
- **Au-dessus de -100 :** ton répéteur est à moitié sourd. Chaque dB au-dessus de -110
  signifie qu'un nœud a besoin d'un dB de signal en plus pour l'atteindre. Ton répéteur rate donc
  les nœuds faibles qu'un répéteur au calme entend. Cherche un émetteur puissant près de
  l'antenne, par exemple une antenne-relais de téléphonie mobile sur le même toit. Essaie ensuite l'étape 6,
  puis un filtre si ça ne suffit pas.

**Choisis le filtre.** Un filtre placé entre la radio et l'antenne laisse passer ta
bande et bloque le reste. Un petit filtre SAW suffit pour un nœud à faible
puissance. Sur un mât équipé d'antennes de téléphonie mobile, ou au-delà de la puissance
nominale du filtre SAW, prends un filtre à cavité : ses pertes sont plus faibles et il supporte plusieurs watts.
Le [guide des antennes](/guides/antenna/#filters) compare les deux et indique
ce qu'il faut vérifier dans la fiche technique.

Si ton répéteur est aussi un observateur, sa page sur le MeshCore Analyzer
trace son bruit de fond heure par heure. Un bruit de fond qui grimpe à heures fixes
indique un émetteur actif à ces heures-là.

## 6. Les interférences rendent la radio sourde {#agc}

Un émetteur puissant proche de la fréquence de ton répéteur peut rendre sa radio sourde
aux signaux faibles. Ça aide de réinitialiser le contrôle de gain de la radio à intervalles de quelques secondes :

```
set agc.reset.interval 4
```

La valeur est en secondes, arrondie au multiple de 4 inférieur. `0` désactive la fonction,
c'est la valeur par défaut.

**Toujours bloqué ?** Demande à ton [groupe local](/community/), ou consulte les autres
[problèmes](/support/).

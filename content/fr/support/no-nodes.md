---
title: Aucun nœud ni contact n'apparaît
lead: Ton companion est allumé, l'app est connectée, mais ta liste de contacts reste vide. Vérifie ces 4 points, du plus probable au moins probable.
description: MeshCore n'affiche aucun nœud ni contact ? Vérifie le préréglage radio, envoie une annonce en diffusion, trouve un répéteur à portée et contrôle l'horloge. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Cette page porte sur le micrologiciel MeshCore 1.19.0.

## 1. Vérifie ton préréglage {#preset}

Deux nœuds ne s'entendent que s'ils utilisent la même fréquence, la même bande passante,
le même facteur d'étalement et le même taux de codage. Ensemble, ces valeurs forment le préréglage radio.
Si une seule diffère, ton nœud n'entend rien, aussi proches que soient les autres.

Cherche le préréglage de ta zone dans les [réglages pour ta zone](/guides/settings/)
et règle le même dans l'app. Le nom du préréglage ne suffit pas : vérifie
les 4 valeurs.

## 2. Envoie une annonce {#advert}

Une annonce permet à un nœud de donner son nom et sa clé au maillage. Un companion
est le nœud depuis lequel tu envoies tes messages. Il n'envoie une annonce que si tu appuies
sur le bouton d'annonce dans l'app. Choisis l'annonce en diffusion : les répéteurs la relaient.
Ainsi, des nœuds plus éloignés te découvrent, et leurs réponses te reviennent.

Les répéteurs envoient d'eux-mêmes une annonce en diffusion, mais seulement toutes les 47 heures par défaut, et certains propriétaires la désactivent. Ta liste peut rester vide pendant 2 jours après ton arrivée. Pour voir un répéteur plus tôt, demande à son propriétaire, ou à ton [groupe local](/community/), d'envoyer une annonce.

## 3. Trouve un répéteur à portée {#reach}

Ton companion ne relaie pas les messages. Sans répéteur à portée, tu n'entends que
les radios proches de toi. En intérieur, les murs réduisent la portée.

- Emporte le nœud dehors ou place-le près d'une fenêtre en hauteur, puis renvoie une annonce en diffusion.
- Consulte les [cartes](/map/) pour trouver des répéteurs près de chez toi, ou demande à ton
  [groupe local](/community/) où se trouve le répéteur le plus proche.
- Vérifie que l'antenne est bien vissée. Une radio qui émet sans antenne peut
  s'abîmer.

## 4. Laisse l'app ajouter les nouveaux contacts {#auto-add}

L'app a un réglage qui ajoute automatiquement les nouveaux contacts. S'il est désactivé, les nœuds
que tu entends n'apparaissent pas dans ta liste. L'app n'ajoute aussi que les nœuds situés dans sa limite de sauts.
Vérifie les deux dans les réglages de l'app.

## À vérifier aussi {#also}

**Un contact affiche « vu pour la dernière fois » il y a plusieurs jours alors qu'il est actif.** L'un des 2
nœuds n'est pas à l'heure. Un companion prend l'heure de ton téléphone. Pour un
répéteur ou un room server, c'est son propriétaire qui règle l'heure : `clock sync` via une
connexion à distance, ou `time` via USB.

**Toujours rien ?** Demande à ton [groupe local](/community/), ou consulte les autres
[problèmes](/support/).

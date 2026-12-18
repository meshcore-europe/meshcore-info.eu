---
title: Quand le courant est coupé pendant des jours
lead: MeshCore fonctionne sans internet et sans courant secteur, à condition que tu le prépares avant la coupure. Voici ce qu'il faut organiser dès maintenant, et comment utiliser le maillage pendant la panne.
description: 'Prépare MeshCore pour une longue coupure de courant : charge et teste ton companion, connais le canal de ton groupe local, fais tourner ton répéteur sur batterie ou à l''énergie solaire, et envoie moins de messages pendant la panne.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Avec un companion et un répéteur sur batterie, les messages continuent de
circuler sans courant ni internet. Pour cela, tu dois tout préparer à
l'avance. Pendant une coupure, tu ne peux pas télécharger d'application.
Tu ne peux pas non plus chercher un canal ni acheter une carte. Cette page
suit la version 1.19.0 du micrologiciel MeshCore.

{{< callout type="warning" >}}
MeshCore n'est pas un service d'urgence. En cas de danger, appelle le 112.
Personne ne sait si le maillage près de chez toi transmettra un message en
cas de crise : cela dépend des répéteurs autour de toi, de leurs batteries
et du trafic.
{{< /callout >}}

## Avant la coupure {#before}

- **Configure ton companion dès maintenant.** Le companion est le nœud
  depuis lequel tu envoies tes messages, appairé à ton téléphone.
  L'application MeshCore communique avec lui en Bluetooth, sans internet.
  Flashe-le, fais l'appairage et choisis dès aujourd'hui le
  [préréglage](/guides/settings/) de ta zone.
- **Enregistre tes contacts et tes canaux.** Ajoute en contacts les
  personnes que tu veux joindre, et rejoins tes canaux locaux. Pendant la
  coupure, aucun site web ne te permettra de les retrouver.
- **Mets-toi d'accord avec ton foyer sur un canal.** Choisis un canal et
  une heure pour le consulter, par exemple à chaque heure pile. Note-les
  sur papier.
- **Connais ton groupe local.** Ton [groupe local](/community/) sait quels
  répéteurs ont des batteries. Il gère peut-être un canal prévu pour ça.
  Renseigne-toi dès maintenant.
- **Charge et garde tout chargé.** Garde une batterie externe pour ton
  téléphone et ton companion, et recharge les deux chaque mois. Vérifie
  combien de temps ton companion tient sur une charge.
- **Fais un test.** Une fois par mois, envoie un message à quelqu'un qui
  habite à quelques rues de chez toi. Ainsi, tu sais que ça marche avant
  d'en avoir besoin.

## Ton répéteur {#repeater}

Un répéteur retransmet les messages pour tout le monde. Sur le secteur, il
s'arrête quand le courant s'arrête. Pour qu'il continue de fonctionner :

- **Donne-lui une batterie.** Prévois au moins 5 à 7 jours sans soleil. Le
  [guide du répéteur](/repeater-guide/#power) t'explique comment mesurer la
  consommation et dimensionner la batterie et le panneau.
- **Active l'économie d'énergie.** Avec `powersaving on`, le répéteur se
  met en veille entre les paquets.
- **Prévois de remettre l'heure.** Sans module d'horloge, le répéteur perd
  l'heure à chaque coupure. Avec `clock sync`, tu la règles de nouveau
  depuis ton téléphone.

## Pendant la coupure {#during}

- **Envoie moins.** Chaque répéteur qui capte ton message le réémet, et
  tous se partagent le temps d'antenne. Écris des messages courts. Ne
  renvoie pas un message qui n'a pas encore reçu de réponse.
- **Reste dans ta région.** Envoie vers la plus petite
  [région](/guides/settings/#traffic) qui couvre les personnes à qui tu
  écris.
- **Économise tes batteries.** Baisse la luminosité de l'écran de ton
  téléphone. Consulte le maillage aux heures convenues plutôt que toute la
  journée.
- **Attends-toi à des trous.** Les [cartes de couverture](/map/) et les
  outils d'analyse ont besoin d'internet, donc ils s'arrêtent. Quand la
  batterie d'un répéteur est vide, il sort du maillage. Les messages
  peuvent alors prendre un autre chemin, ou ne pas arriver.

## Ce qu'il te faut d'autre {#else}

MeshCore transmet de courts messages texte. Il ne remplace ni une radio
pour les informations, ni une ligne téléphonique vers les services
d'urgence. Ton gouvernement indique ce qu'il faut garder d'autre chez toi,
par exemple [Denk vooruit](https://www.denkvooruit.nl) aux Pays-Bas et le
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
en Allemagne.

Les [lignes directrices sur la préparation de la population](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
de la Commission européenne, publiées en novembre 2026, recommandent que
le plan du foyer indique comment joindre ta famille et tes amis quand les
réseaux mobiles sont coupés. Le maillage peut être une solution, une fois
que tu l'as testé depuis chez toi. Les lignes directrices ne citent aucune
radio maillée.

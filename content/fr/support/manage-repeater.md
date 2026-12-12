---
title: Gérer un répéteur
lead: Connecte-toi en admin depuis l'appli et modifie les réglages de ton répéteur par radio, sans grimper jusqu'à lui. Quelques commandes demandent le câble USB.
description: 'Configurer un répéteur MeshCore à distance : connecte-toi en admin depuis l''appli, modifie ses réglages via le maillage, règle son horloge, et vois ce qui demande l''USB. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Cette page suit le micrologiciel MeshCore 1.19.0. Les noms des menus peuvent
varier un peu d'une version de l'appli à l'autre.

Tu configures d'abord un nouveau répéteur par USB : son préréglage, son nom et
ses mots de passe. Le [guide du répéteur](/repeater-guide/#config) explique
comment faire. Une fois qu'il est sur le maillage, tu le gères de partout où
porte le maillage.

## Se connecter en admin {#login}

1. Cherche le répéteur dans tes contacts et ouvre-le.
2. Connecte-toi avec le mot de passe admin. Consulte
   [joindre un répéteur](/support/reach-repeater/) s'il ne répond pas.
3. Ouvre ses réglages, ou sa ligne de commande pour taper des commandes.

Sur Android et iOS, l'appli t'impose une attente entre deux requêtes, sauf si
tu débloques la gestion à distance par un achat intégré. Dans les applis
Windows et macOS, elle est déjà débloquée. Consulte
[les applis MeshCore](/apps/#cost).

## Ce que tu peux modifier {#settings}

Par radio, tu utilises les mêmes commandes que par USB. Voici celles dont tu as
le plus besoin :

| Quoi | Commande |
| --- | --- |
| Son nom | `set name <name>` |
| Sa position | `set lat <degrees>` et `set lon <degrees>` |
| Son horloge, à l'heure de ton téléphone | `clock sync` |
| Heures entre deux annonces en diffusion | `set flood.advert.interval <hours>` |
| L'annoncer tout de suite | `advert` |
| Redémarrer | `reboot` |

**Utilise les valeurs de ta zone.** Ta zone a peut-être modifié certaines
valeurs par défaut, comme le nombre d'heures entre deux annonces. La page
[Réglages recommandés](/guides/settings/) les liste par zone, avec les
commandes à copier. Sa section [limiter le trafic](/guides/settings/#traffic)
vaut pour toutes les zones.

**Remets l'horloge à l'heure de temps en temps.** Sans module d'horloge, un
répéteur perd l'heure à chaque coupure de courant. Avec `clock sync`, tu la
règles depuis ton téléphone.

**Mets-le à jour par radio.** Avec `start ota`, tu lances une mise à jour du
micrologiciel sur les cartes qui la prennent en charge. Le
[guide du répéteur](/repeater-guide/#update) détaille les étapes.

## Ce qui demande l'USB {#usb}

Certaines commandes ne marchent que par USB, comme `set freq` et la
réinitialisation d'usine `erase`. Changer de préréglage par radio peut aussi te
couper du répéteur : il n'entend alors plus ton companion. Change le préréglage
par USB.

Toutes les commandes, avec leur rôle et leur valeur de départ, sont dans
[Commandes CLI](/guides/cli/).

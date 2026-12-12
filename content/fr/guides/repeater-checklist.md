---
title: Liste de contrôle du répéteur
lead: Vérifie ton répéteur avant de l'installer en hauteur. Chaque ligne indique ce que tu vérifies, la commande qui l'affiche et le guide qui l'explique.
description: 'Une liste de contrôle pour un répéteur MeshCore avant sa pose sur un toit ou un mât : ce que tu vérifies en USB, comment tu le fixes et le test avant de partir.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Un répéteur sur un toit est difficile d'accès, alors vérifie-le tant qu'il est
encore sur ton bureau. Le [guide du répéteur](/repeater-guide/) explique chaque
étape. Les valeurs, comme le préréglage et les limites de sauts, proviennent des
[réglages de ta zone](/guides/settings/). Saisis les commandes via USB, par
exemple dans la [console série](/firmware/console/). Cette liste correspond au
micrologiciel MeshCore 1.19.0.

## Avant de commencer {#start}

- [ ] Les [cartes de couverture](/map/) ou ton [groupe local](/community/) indiquent
      que la zone a besoin d'un répéteur. Voir [En as-tu besoin ?](/repeater-guide/#need)
- [ ] Le propriétaire du site a donné son accord et tu peux accéder au répéteur
      pour l'entretien. Voir [Un répéteur sur ton bâtiment](/guides/host-a-repeater/).
- [ ] La batterie et le panneau sont dimensionnés pour le pire mois d'hiver. Voir
      [Dimensionnement de l'alimentation et du solaire](/repeater-guide/#power).

## À ton bureau, en USB {#usb}

- [ ] La carte fait tourner le micrologiciel **Repeater** : `ver` affiche sa version. Voir
      [Le configurer](/repeater-guide/#config).
- [ ] Sur une carte nRF52, la réponse à `get bootloader.ver` contient `OTAFIX`.
      Voir [Le mettre à jour par radio](/repeater-guide/#update).
- [ ] `get radio` affiche le préréglage de ta zone.
- [ ] `get dutycycle` affiche 10. Voir [Rapport cyclique](/repeater-guide/#duty-cycle).
- [ ] La valeur de `get tx`, augmentée du gain de ton antenne, ne dépasse pas 500 mW e.r.p. Voir
      [Puissance : e.r.p. et ton antenne](/repeater-guide/#erp).
- [ ] Le mot de passe admin n'est plus `password`.
- [ ] `get guest.password` affiche un mot de passe.
- [ ] `get name` affiche le nom que ton groupe local donne à ses répéteurs.
- [ ] `get lat` et `get lon` affichent la position du site.
- [ ] `get owner.info` indique comment les autres opérateurs peuvent te joindre.
- [ ] `region` affiche les régions de ta zone. `get flood.max.advert` et
      `get flood.max.unscoped` affichent ses limites de sauts. Voir
      [Limiter le trafic](/guides/settings/#traffic).
- [ ] Tu as mis en lieu sûr la clé privée donnée par `get prv.key`.
- [ ] `clock` affiche l'heure actuelle, en UTC.
- [ ] Sur une installation solaire, `powersaving` affiche `on`.

## Sur le toit {#roof}

- [ ] L'antenne est branchée avant la mise sous tension du répéteur.
- [ ] L'antenne se dresse à la verticale au sommet du mât, loin du métal. Voir
      [Montage](/guides/antenna/#mounting).
- [ ] Chaque connecteur extérieur est étanchéifié et le câble forme une boucle d'égouttement.
- [ ] Le boîtier est fermé, avec un évent ou un trou d'évacuation. Voir
      [Matériel](/repeater-guide/#hardware).
- [ ] Une étiquette sur le boîtier indique comment te joindre, avec le lien
      `meshcore-info.eu/found`. Elle explique à la personne qui le trouve
      [ce qu'est ce boîtier](/found-a-repeater/).

## Avant de partir {#leave}

- [ ] À distance, ton companion atteint le répéteur dans l'application.
- [ ] Tu as envoyé `advert`, pour que les nœuds de tout le maillage découvrent le répéteur.
- [ ] Ton [groupe local](/community/) sait qu'il est en service.

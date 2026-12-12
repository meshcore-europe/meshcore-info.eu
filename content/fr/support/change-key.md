---
title: Changer ta clé
lead: Ta clé publique est l'identité de ton nœud. Donne à un répéteur une clé avec un préfixe libre, ou transfère la clé de ton companion sur une nouvelle carte.
description: 'Changer la clé publique d’un nœud MeshCore : définir une nouvelle clé sur un répéteur par USB, ou importer une clé dans ton companion depuis l’application, et ce qui change pour tes contacts. Vérifié avec le micrologiciel 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Cette page suit le micrologiciel MeshCore 1.19.0. Les noms des menus peuvent
varier un peu d'une version de l'application à l'autre.

Chaque nœud a une clé privée et une clé publique. Elles sont créées au hasard
quand tu le flashes pour la première fois. La clé publique est son identité :
tes contacts le reconnaissent par cette clé. Un chemin désigne un répéteur par
les premiers octets de cette clé, le *préfixe*.

**Avec une nouvelle clé, tu es un nouveau nœud pour tous les autres.** Les
contacts qui connaissaient l'ancienne clé ne te joignent plus. Envoie ensuite
une annonce en diffusion, pour qu'ils puissent t'ajouter à nouveau.

## Créer une clé {#make}

Avec [Générer une clé](/guides/keygen/), tu crées une clé dans ton navigateur,
avec le préfixe de ton choix. Choisis-en un qu'aucun répéteur proche de toi
n'utilise.

## Sur un répéteur ou un room server {#repeater}

Par USB, dans la [console série](/firmware/console/) :

1. `get prv.key` affiche la clé privée actuelle. Garde-la en lieu sûr.
2. `set prv.key <key>` définit la nouvelle clé.
3. `reboot` applique le changement.

## Sur ton companion {#companion}

Dans l'application, exporte la clé privée de ton companion avant de modifier
quoi que ce soit. Importe ensuite la nouvelle clé dans les réglages de
l'application.

Les mêmes étapes te permettent de transférer ton identité sur une nouvelle
carte. Exporte la clé de l'ancien companion et importe-la sur le nouveau. Tes
contacts te joignent alors comme avant.

## Protéger ta clé {#safe}

Toute personne qui a ta clé privée peut envoyer des messages en ton nom. Ne la
partage pas, et ne la montre pas sur une capture d'écran.

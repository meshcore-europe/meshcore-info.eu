---
title: Les apps MeshCore
lead: Trouve l'app MeshCore pour ton téléphone ou ton ordinateur. L'app officielle fonctionne sur Android, iOS, Windows, macOS et Linux, ainsi que dans le navigateur.
description: Quelle app MeshCore fonctionne sur ton téléphone ou ton ordinateur. L'app officielle pour Android, iOS, Windows, macOS, Linux et le web, son prix, et d'autres apps comme KiekR. Vérifié avec l'app 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Cette page correspond à l'app officielle MeshCore 1.52.0, vérifiée le 2 décembre
2026, et au micrologiciel MeshCore 1.19.0.

L'app communique avec ta propre radio, le *companion* : le nœud depuis lequel
tu envoies tes messages. Sans companion, l'app n'a aucun moyen d'émettre. Choisis
une carte indiquée comme companion sur la [page des appareils](/devices/).

## L'app officielle {#official}

Liam Cottle développe l'app officielle MeshCore. La même app fonctionne sur
toutes les plateformes. Tu trouves le lien vers chaque version sur
[meshcore.io](https://meshcore.io).

| Plateforme | Où la télécharger |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android), ou l'APK sur [la page de téléchargement](https://files.liamcottle.net/MeshCore/) |
| iPhone et iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 ou plus récent |
| Windows, macOS, Linux | [La page de téléchargement](https://files.liamcottle.net/MeshCore/) |
| Navigateur | [app.meshcore.nz](https://app.meshcore.nz) dans Chrome ou Edge, rien à installer |

Ton téléphone se connecte à ton companion en Bluetooth. L'app web se connecte
par un câble USB. Flashe le micrologiciel companion qui correspond : le
[flasheur](/firmware/flasher/) en propose un pour le Bluetooth et un pour l'USB.
La page [Bien démarrer](/get-started/) t'accompagne de la carte neuve
jusqu'à ton premier message.

## Combien ça coûte {#cost}

L'app est gratuite, et envoyer des messages ne demande aucun achat. Sur
Android et iOS, un achat intégré supprime le temps d'attente quand tu gères
un répéteur ou un room server par radio. Sur Windows et macOS, cette option
est débloquée gratuitement.

L'app officielle n'est pas open source. Le micrologiciel l'est, sous licence
MIT.

## Autres apps {#others}

D'autres développeurs créent ces apps. Chacune a sa propre page avec les
téléchargements et l'assistance. Toutes communiquent avec un companion
MeshCore.

### Pour envoyer des messages {#messaging}

- [KiekR](https://kiekr.app/) est une app mobile de messagerie. Elle
  cartographie aussi la couverture et peut envoyer ce qu'elle capte à des
  outils d'analyse. Elle est en bêta : Android sur Google Play, iPhone via
  TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) est une app open
  source pour Android, iOS, Windows, macOS et Linux. Sa version web
  fonctionne uniquement en USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) est une app native
  pour iPhone, iPad et Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) est une app de
  bureau pour macOS, Linux et Windows. Elle communique aussi avec les radios
  Meshtastic et Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) ajoute une interface web
  à meshcore-cli. Tu envoies ainsi tes messages depuis un navigateur.

### Pour une tâche précise {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) enregistre chaque paquet que capte
  ton companion, avec ta position GPS. Tu te rapproches ensuite à pied ou en
  voiture de la source du trafic indésirable.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  cartographie la couverture sur Android pendant que tu marches ou roules.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) est une app hors ligne
  pour les équipes de recherche et de sauvetage. Elle gère messages, voix,
  images, cartes et partage de positions.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) envoie et lit
  des messages en ligne de commande, en Bluetooth, en USB ou en TCP.
- L'[intégration Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  relie ton companion à Home Assistant, en USB, en Bluetooth ou en TCP.

La page [Projets](/projects/) liste d'autres outils basés sur MeshCore.

## Quelque chose ne marche pas ? {#help}

L'app ne trouve pas ton nœud, ou l'appairage échoue : consulte
[l'app ne trouve pas ou ne garde pas ton nœud](/support/bluetooth/).

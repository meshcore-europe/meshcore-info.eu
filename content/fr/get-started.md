---
title: Bien démarrer
lead: D'une radio neuve à ton premier message sur le maillage. Il te faut une petite radio LoRa, un ordinateur pour y installer MeshCore, et un téléphone ou un ordinateur portable pour l'app.
description: Installe MeshCore sur ta radio depuis ton navigateur, appaire l'app, règle le préréglage radio et la région de ta zone, et envoie ton premier message.
eyebrow: 6 étapes · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '63690798'
  seeded: '2026-12-29'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['3d3ab557', '3e861e21', '16cebe08', '2d9e6ca1', 'e58586cd', 'bc9e042e', '78cd72a2', '69b10ed3']
  blocks: ['98595c21', '84202c3f', 'b3fff104', 'd68ded87', '9b5bf5ec', '2c8f36ea', '2d546178', '081db416', '1168f00e', 'd61cfc12', 'bbfea73e', '47def86b', 'de50125c', '8d974a9d', '62295909', 'abd42710', 'c08a865a', '7d1eb0b9', '15090f80', 'de69e109', 'f3ce3be8', '5cdc20cf', '94bf80f4', 'b88076ed', 'a474cc55', '22ecfaf8', '1a854187', '7cf73f06', '4640f4ab', 'f25b16fa', 'fc9798ef']
---

Ces étapes suivent le micrologiciel MeshCore 1.19.0. Les noms des menus dans l'app peuvent varier un peu d'une version à l'autre.

Ces mots reviennent à chaque étape :

- Une **carte** est la petite radio LoRa que tu achètes. LoRa porte de courts messages sur une longue distance avec peu d'énergie.
- Le **micrologiciel** (firmware) est le logiciel de la carte. **Flasher**, c'est l'y installer.
- Un **nœud** est une carte qui fait tourner MeshCore. Le tien devient un **companion** : le nœud depuis lequel tu écris.
- Un **répéteur** est un nœud qui relaie les messages des autres.

## 1. Choisis une carte {#device}

Choisis sur la [page des appareils](/devices/) une carte qui indique companion. Tu l'appaires avec ton téléphone ou ton ordinateur portable par Bluetooth ou USB. Certaines cartes ont leur propre écran et clavier, et fonctionnent sans téléphone.

Prends la version 868 MHz. L'antenne fournie dans la boîte suffit.

Ta carte tourne sous Meshtastic en ce moment ? MeshCore le remplace, et les 2 ne peuvent pas se parler.

{{< callout type="warning" >}}
Branche l'antenne avant d'allumer la radio. Une radio LoRa qui émet sans
antenne peut endommager sa propre puce.
{{< /callout >}}

## 2. Installe MeshCore dessus {#flash}

1. Relie la carte à ton ordinateur avec un câble USB de données. Certains câbles ne font que charger, et l'ordinateur ne voit alors pas la carte.
2. Ouvre le [flasher](/firmware/flasher/) dans Chrome, Edge ou Opera.
3. Choisis ta carte, et **Compagnon, Bluetooth** comme rôle. Choisis **Compagnon, USB** si tu ne l'utilises qu'avec un câble.
4. Choisis **Installation neuve** pour une carte neuve et clique sur **Connecter et flasher**. Pour certaines cartes, tu copies plutôt un fichier sur la carte ; le flasher montre comment.

Choisis **Mise à jour** quand tu installes une version plus récente par la suite. Cela garde tes contacts et ta clé, grâce à laquelle les autres reconnaissent ton nœud. Une nouvelle installation efface les deux.

Ça s'arrête en cours de route ? Vois [le flasher web ne fonctionne pas](/support/flasher/).

## 3. Installe l'application {#app}

L'app officielle MeshCore tourne sur Android, iOS, Windows, macOS et Linux. [Les apps MeshCore](/apps/) mène à chaque version et dit ce qu'elle coûte. Sur un ordinateur, tu peux aussi utiliser [app.meshcore.nz](https://app.meshcore.nz) dans Chrome ou Edge, avec un câble USB.

Nous aimons aussi [KiekR](https://kiekr.app/), une app pour téléphone qui envoie des messages et cartographie aussi la couverture. Elle est en bêta. Les étapes suivantes suivent l'app officielle.

## 4. Appaire ton nœud {#pair}

Allume ton nœud, ouvre l'application et connecte-toi à lui en Bluetooth. Quand
l'application te demande un code PIN :

- un nœud **avec** écran affiche un code PIN : saisis celui-là ;
- un nœud **sans** écran utilise `123456`.

Donne ensuite un nom à ton nœud. Tout le monde sur le maillage peut le voir, donc laisse de côté ton nom complet et ton adresse, sauf si tu veux les partager.

## 5. Règle le préréglage et la région de ta zone {#preset}

**Le préréglage est indispensable.** Il fixe la fréquence et 3 autres valeurs radio. Avec d'autres valeurs que les nœuds autour de toi, tu n'entends rien. Dans les réglages radio de l'app, choisis le préréglage que ta zone utilise :

{{< presets >}}

Ton pays n'est pas dans la liste ? Prends alors **EU/UK (Narrow)**. Ton préréglage n'est pas dans l'app ? Tape ses valeurs à la main.

**Règle la région si ta zone en utilise une.** Une région est un code court pour la zone à laquelle un message est destiné, comme `nl` pour les Pays-Bas. Un companion neuf n'en a pas, et dans certaines zones les répéteurs écartent un message sans région. Tu lis alors les autres, alors que tes propres messages ne passent pas.

1. Cherche ta zone dans les [réglages recommandés](/guides/settings/), ou demande à ton [groupe local](/community/) quel code utiliser.
2. Saisis-le comme région par défaut, dans les réglages expérimentaux de l'app.

Ta zone n'utilise pas de régions ? Laisse le champ vide.

## 6. Dis bonjour {#hello}

1. **Annonce-toi.** Appuie sur le bouton d'annonce dans l'app et choisis *diffusion* (flood). Une *annonce* (advert) est un court message avec le nom de ton nœud. Les répéteurs relaient une annonce en diffusion, pour que des gens plus loin puissent t'ajouter.
2. **Écris dans Public.** Ce canal est déjà dans l'app, et tu n'as besoin d'aucun contact pour l'utiliser. Tous ceux qui reçoivent ton message peuvent le lire.
3. **Laisse du temps à ta liste de contacts.** Quelqu'un y apparaît dès que son annonce t'atteint. Par défaut, les répéteurs envoient une annonce en diffusion toutes les 47 heures, donc une liste vide le premier jour est normale.
4. **Ajoute quelqu'un à la main.** Tu n'as pas à attendre une annonce : scanne le code QR de son nœud avec l'app. [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes) en affiche un sur la page de chaque nœud qu'il a entendu.
5. **Envoie un message privé.** Ouvre un contact et écris. L'autre personne doit aussi t'avoir comme contact.
6. **Ajoute un canal.** Touche les 3 points en haut à droite de l'application, choisis *Add Channel* puis *Join a Hashtag Channel*, et tape le nom. Sers-toi de `#test` pour faire des essais. Ton [groupe local](/community/) sait quels canaux sont actifs près de chez toi, comme `#nl`.

Envie de rencontrer les autres en vrai ? Regarde les [rencontres](/meetings/) près de chez toi.

## Quand quelque chose ne marche pas {#troubleshooting}

- **L'app ne trouve pas ton nœud, ou l'appairage échoue.** La carte fait peut-être tourner la version USB. Vois [Bluetooth et appairage](/support/bluetooth/).
- **Ta liste de contacts reste vide après 2 jours.** Vois [aucun nœud ni contact](/support/no-nodes/).
- **Tu lis les autres, et personne ne répond.** Ta région est la première chose à vérifier. Vois [les messages n'arrivent pas](/support/messages/#reach).
- **Autre chose.** [Aide](/support/) a une page par problème, et ton [groupe local](/community/) connaît le maillage autour de toi.

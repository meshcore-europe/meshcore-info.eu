---
title: Bien démarrer
lead: D'une radio neuve à ton premier message sur le maillage. Il te faut une petite radio LoRa, un ordinateur pour y installer MeshCore, et un téléphone ou un ordinateur portable pour l'app.
description: Installe MeshCore sur ta radio depuis ton navigateur, appaire l'app, règle le préréglage radio et la région de ta zone, et envoie ton premier message.
eyebrow: 6 étapes · MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '19ed8c4b'
  seeded: '2026-12-30'
  fields: {title: '61e8d44a', lead: 'e7718f68', description: '5fb23651', eyebrow: '5e491269'}
  sections: ['eadb6927', '829dd900', '73a89ebb', '3698e49e', 'd85f8b39', '6efe7cd2', '626da1bd', '9dfff64d']
  blocks: ['d26a4ebe', '84202c3f', 'f1d7855f', 'd68ded87', '36611a44', '53e81044', 'ca3511a4', '9b05aa4b', '1168f00e', '26d52ee1', 'c1f4fe16', 'c40e5874', 'de50125c', 'e2df71d7', 'a58c668a', 'abd42710', '62ee9683', '5549f4c0', '64499853', '4345c646', '5cdc20cf', '105ef257', '53ddaf3c', '4e6e21c7', '590f6182', '1a854187', '028862f2', '3447194c', 'f25b16fa', 'ccaf25ad']
---

Ces étapes sont écrites pour le micrologiciel MeshCore 1.19.0. Dans ta version de l'app, les menus peuvent porter un nom un peu différent.

Ces mots reviennent à chaque étape :

- Une **carte** est le petit appareil LoRa que tu achètes. LoRa est une technique radio qui envoie de courts messages sur une longue distance et consomme peu.
- Le **micrologiciel** (firmware) est le logiciel qui tourne sur la carte. L'y installer s'appelle **flasher**.
- Un **nœud** est une carte avec MeshCore dessus. Le nœud avec lequel tu envoies tes propres messages s'appelle un **companion**.
- Un **répéteur** est un nœud qui relaie les messages des autres.

## 1. Choisis une carte {#device}

La [page des appareils](/devices/) indique pour chaque carte à quoi elle convient. Prends-en une qui indique companion. Tu l'appaires avec ton téléphone ou ton ordinateur portable par Bluetooth ou USB. Il existe aussi des cartes avec leur propre écran et leur propre clavier, et là tu n'as pas besoin de téléphone.

Prends la version pour 868 MHz. L'antenne fournie suffit très bien pour commencer.

Ta carte est sous Meshtastic en ce moment ? Tu le remplaces alors par MeshCore. Ensuite, tu ne peux plus parler avec les nœuds Meshtastic.

{{< callout type="warning" >}}
Branche toujours l'antenne d'abord, et allume la carte seulement après. Quand une radio LoRa émet sans antenne, sa puce peut griller.
{{< /callout >}}

## 2. Installe MeshCore dessus {#flash}

1. Relie la carte à ton ordinateur avec un câble USB. Si ton ordinateur ne voit pas la carte, essaie un autre câble. Certains câbles ne servent qu'à charger.
2. Ouvre le [flasher](/firmware/flasher/) dans Chrome, Edge ou Opera.
3. Choisis ta carte, puis le rôle **Compagnon, Bluetooth**. Si tu ne vas l'utiliser qu'avec un câble, prends **Compagnon, USB**.
4. Pour une carte neuve, choisis **Installation neuve** et clique sur **Connecter et flasher**. Pour certaines cartes, tu copies toi-même un fichier sur la carte. Le flasher te montre alors comment faire.

Si tu veux plus tard une version plus récente, choisis **Mise à jour**. Tu gardes alors tes contacts, et aussi la clé à laquelle les autres reconnaissent ton nœud. Avec une installation neuve, tu perds les deux.

Si ça ne marche pas, regarde [le flasher web ne fonctionne pas](/support/flasher/).

## 3. Installe l'application {#app}

L'app officielle MeshCore existe pour Android, iOS, Windows, macOS et Linux. [Les apps MeshCore](/apps/) présente toutes les versions et leur prix. Sur un ordinateur, tu n'as rien à installer : ouvre [app.meshcore.nz](https://app.meshcore.nz) dans Chrome ou Edge et branche ton nœud avec un câble USB.

Nous aimons aussi [KiekR](https://kiekr.app/). Avec cette app, tu envoies des messages et tu vois sur une carte où tu as de la couverture. KiekR est encore en bêta et seulement pour ton téléphone. Les étapes suivantes parlent de l'app officielle.

## 4. Appaire ton nœud {#pair}

Allume ton nœud, ouvre l'app et connecte-toi en Bluetooth. Si l'app demande un code PIN, tu le trouves sur l'écran de ton nœud. Si ton nœud n'a pas d'écran, c'est `123456`.

Donne ensuite un nom à ton nœud. Tout le monde sur le maillage voit ce nom, donc évite d'y mettre ton nom complet ou ton adresse.

## 5. Règle ton préréglage et ta région {#preset}

Ta radio doit avoir les mêmes valeurs que les nœuds autour de toi, sinon tu n'entends rien. Les **préréglages** servent à ça : 1 choix règle toutes les valeurs comme il faut. Dans les réglages radio de l'app, choisis le préréglage qu'on utilise près de chez toi.

{{< presets >}}

Si ton pays n'est pas dans la liste, prends **EU/UK (Narrow)**. Si ton préréglage manque dans l'app, tu peux aussi saisir les valeurs toi-même.

Dans certaines zones, il te faut aussi une **région**. C'est un code court pour la zone où ton message doit aller, comme `nl` pour les Pays-Bas. Un companion neuf n'en a pas encore. Tu peux alors lire ce que les autres écrivent, mais les répéteurs qui regardent la région ne relaient pas tes messages.

1. Cherche ta zone dans les [réglages recommandés](/guides/settings/), ou demande à ton [groupe local](/community/) quel code il te faut.
2. Saisis ce code dans l'app comme région par défaut. Le champ se trouve dans les réglages expérimentaux.

Si personne n'utilise de région près de chez toi, laisse le champ vide.

## 6. Dis bonjour {#hello}

1. **Fais savoir que tu es là.** Appuie sur le bouton d'annonce dans l'app et choisis *diffusion* (flood). Une *annonce* (advert) est un court message avec le nom de ton nœud. Les répéteurs la relaient, pour que des gens plus loin puissent aussi t'ajouter.
2. **Écris quelque chose dans Public.** Ce canal est déjà dans ton app. Tu n'as pas besoin de contacts pour ça, et tous ceux qui reçoivent ton message peuvent le lire.
3. **Laisse un peu de temps à ta liste de contacts.** Tu ne vois quelqu'un qu'après avoir reçu une annonce de son nœud. Par défaut, les répéteurs en envoient une toutes les 47 heures, donc ta liste peut encore être vide le premier jour.
4. **Ajoute quelqu'un toi-même.** Ça marche aussi sans annonce : scanne avec l'app le code QR de son nœud. Sur [meshcore-analyzer.eu](https://meshcore-analyzer.eu/#nodes), tu le trouves sur la page de chaque nœud entendu là-bas.
5. **Envoie un message privé.** Ouvre un contact et tape ton message. L'autre personne doit aussi t'avoir comme contact.
6. **Ajoute un canal.** Touche les 3 points en haut à droite, choisis *Ajouter un canal* puis *Rejoindre un canal Hashtag*, et tape le nom. Pour un essai, prends `#test`. Ton [groupe local](/community/) sait quels canaux il y a près de chez toi, comme `#nl`.

Envie de rencontrer les autres en vrai ? Regarde s'il y a une [rencontre](/meetings/) près de chez toi.

## Quand quelque chose ne marche pas {#troubleshooting}

- **L'app ne trouve pas ton nœud, ou l'appairage échoue.** Tu as peut-être mis la version USB sur ta carte. La suite est dans [Bluetooth et appairage](/support/bluetooth/).
- **Ta liste de contacts est encore vide après 2 jours.** La suite est dans [aucun nœud ni contact](/support/no-nodes/).
- **Tu lis les autres, mais personne ne répond.** Vérifie d'abord que ta région est la bonne. La suite est dans [les messages n'arrivent pas](/support/messages/#reach).
- **Autre chose.** Dans [Aide](/support/), il y a une page pour chaque problème, et ton [groupe local](/community/) connaît le maillage autour de toi.

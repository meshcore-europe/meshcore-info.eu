---
title: Les messages n'arrivent pas
lead: Tu envoies un message et ton correspondant ne le reçoit jamais. Détermine s'il s'agit d'un message direct ou d'un canal, puis vérifie les causes propres à ce cas.
description: Tes messages MeshCore n'arrivent pas ? Vérifie les contacts des deux côtés, les régions des répéteurs, le nom et la clé du canal, et la portée de ton nœud. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Cette page correspond au micrologiciel MeshCore 1.19.0. Vérifie d'abord que ton nœud
voit bien d'autres nœuds. Si ce n'est pas le cas, commence par
[aucun nœud ni contact](/support/no-nodes/).

## Un message direct n'arrive pas {#direct}

**Toi et ton correspondant devez être chacun dans les contacts de l'autre.** Un nœud rejette le
message d'un inconnu, sans prévenir l'expéditeur. Envoie une annonce en
diffusion, et demande à ton correspondant d'en envoyer une aussi. Chacun apparaît alors dans la liste de l'autre.

**Les anciens contacts fonctionnent, les nouveaux jamais.** Un premier message
part en diffusion. S'il porte une région, un répéteur ne le relaie que s'il
gère cette région. Un message sans région passe, sauf si le répéteur bloque ce
type de message. Les messages suivants empruntent un itinéraire appris, qu'aucun
contrôle de région n'arrête. Demande à ton [groupe local](/community/) quelles
régions gèrent les répéteurs autour de toi, et consulte
[les réglages pour ta zone](/guides/settings/#traffic).

**Le message arrive, mais pas la confirmation.** Ton correspondant a lu ton
message, et ton appli attend toujours. Le trajet retour peut être plus faible
que l'aller. Pour un premier message, l'appli du destinataire envoie la
confirmation en diffusion dans sa propre région. Si ta région et celle de ton correspondant diffèrent et
qu'aucun répéteur ne gère les deux, la confirmation ne t'atteint jamais.
Conviens d'une région avec ton correspondant, ou demande à ton
[groupe local](/community/) laquelle utiliser.

**Ça marchait avant, puis plus rien.** Un message vers un contact connu suit
l'itinéraire appris. Si un répéteur de cet itinéraire disparaît, le message se
perd en route. Réinitialise le chemin vers ce contact dans l'appli. Le message
suivant part alors en diffusion et trouve un nouvel itinéraire.

## Un message de canal n'arrive pas {#channel}

**Toi et ton correspondant utilisez le même canal.** Un canal, c'est un nom et une clé. Pour un
canal hashtag comme `#nl`, la clé découle du nom : un même nom donne donc le
même canal. Vérifie l'orthographe, `#` compris. Pour un canal privé, il faut la même clé des deux côtés. La page [Trouver des canaux](/guides/channels/) liste les
canaux entendus dans ton pays, avec leurs clés.

**Les répéteurs autour de toi gèrent la région du canal.** Un message de canal
part toujours en diffusion. S'il porte une région, un répéteur qui ne gère pas
cette région ne le relaie pas, comme pour un premier message direct plus haut.
Sans région, il passe, sauf si le répéteur bloque ce type de message.

## Ton message ne sort pas {#reach}

Tu lis ce que les autres écrivent, et personne ne te répond. Ton préréglage est
donc correct : avec un mauvais, tu n'entendrais rien du tout.

**Vérifie si un répéteur t'a entendu.** L'appli peut compter combien de fois ton
nœud a entendu un répéteur relayer ton message. Si c'est le cas, un répéteur
proche a ton message, mais cela ne dit rien du destinataire. Un message direct
reçoit une confirmation du destinataire. Un message de canal n'en reçoit jamais.

**Un répéteur t'atteint, mais toi tu ne l'atteins pas.** Un répéteur placé en
hauteur avec une bonne antenne atteint un petit nœud. Le signal de ce nœud, lui,
est trop faible pour être entendu au-dessus du bruit là-haut. Un répéteur dans
ta liste de contacts n'est pas toujours à portée : les répéteurs relaient les
annonces, jusqu'à 8 sauts par défaut. Les [cartes](/map/) montrent où se
trouvent les répéteurs. Emmène ton nœud dehors ou place-le à une fenêtre en
hauteur, et vérifie que l'antenne est bien vissée. Des bricoleurs signalent des
antennes vendues pour 868 MHz mais conçues pour 915 MHz. Consulte le
[guide des antennes](/guides/antenna/).
[Trace l'itinéraire](/support/reach-repeater/#ping) pour voir quel saut est
faible.

**Tes messages ne portent aucune région.** Un nouveau companion n'a pas de
région définie. Dans beaucoup de zones, les répéteurs sont réglés pour rejeter
un message sans région, immédiatement ou après un certain nombre de sauts. Ton
nœud ne filtre pas par région ce qu'il reçoit : tu continues donc à lire les
autres. Demande à ton [groupe local](/community/) quelle région définir.

**Tu as choisi des hachages de chemin plus longs.** Les répéteurs sous micrologiciel
1.13 ou antérieur rejettent les messages avec un hachage de chemin de 2 ou
3 octets. Remets-le à 1 octet dans les réglages expérimentaux de l'appli, puis
renvoie ton message.

**L'appli affiche 10 dBm sur un Heltec V4.** C'est correct, ne l'augmente donc
pas : l'amplificateur de la carte porte ce niveau à environ 22 dBm.

**Toujours bloqué ?** Demande à ton [groupe local](/community/), ou consulte les
autres [problèmes](/support/).

---
title: Les messages n'arrivent pas
lead: Tu envoies un message et ton correspondant ne le reçoit jamais. Détermine s'il s'agit d'un message direct ou d'un canal, puis vérifie les causes propres à ce cas.
description: Tes messages MeshCore n'arrivent pas ? Vérifie les contacts des deux côtés, les régions des répéteurs, le nom et la clé du canal, et la portée de ton nœud. Vérifié avec le micrologiciel 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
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

**Vérifie que le canal est le même sur les deux nœuds.** Un canal est un nom et une clé. Pour un canal hashtag comme `#nl`, la clé découle du nom, donc le même nom donne le même canal. Vérifie l'orthographe, avec le `#`. Pour un canal privé, chacun des deux a besoin de la même clé. [Trouver des canaux](/guides/channels/) montre les canaux entendus dans ton pays, avec leurs clés.

**Vérifie la région du canal.** Un message de canal part toujours en diffusion. Quand il porte une région, un répéteur qui n'a pas cette région ne le relaie pas, comme pour un premier message direct ci-dessus. Sans région il passe, sauf si le répéteur bloque ces messages.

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

**Vérifie que tes messages portent une région.** Un companion neuf n'a aucune région réglée. Dans beaucoup de zones, les répéteurs écartent un message sans région, tout de suite ou après un certain nombre de sauts. Ton nœud ne filtre pas par région ce qu'il reçoit, donc tu continues de lire les autres. Demande à ton [groupe local](/community/) quelle région régler.

**Vérifie la taille du hash de chemin.** Les répéteurs en micrologiciel 1.13 ou plus ancien écartent les messages avec un hash de chemin de 2 ou 3 octets. Remets-le à 1 octet dans les réglages expérimentaux de l'app et renvoie.

**L'appli affiche 10 dBm sur un Heltec V4.** C'est correct, ne l'augmente donc
pas : l'amplificateur de la carte porte ce niveau à environ 22 dBm.

**Toujours bloqué ?** Demande à ton [groupe local](/community/), ou consulte les
autres [problèmes](/support/).

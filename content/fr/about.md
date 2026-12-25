---
title: Qu'est-ce que MeshCore ?
lead: MeshCore envoie des messages texte par radio, de nœud en nœud. Pas besoin d'internet ni d'abonnement.
description: MeshCore envoie des messages texte par radio LoRa, de nœud à nœud, sans internet ni abonnement. Types de nœuds, routage, chiffrement et bande des 868 MHz.
eyebrow: MeshCore 1.19.0
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '12801d33'
  seeded: '2026-12-25'
  fields: {title: '06eda66b', lead: 'c0174569', description: '545865a8', eyebrow: '559ddc16'}
  sections: ['665d8e7c', '9e1e2d85', '0a55792c', '8bcb0f35', 'efbcc998', 'ed7ee065', '99466d49', '179c1163', 'e6b1bf13']
  blocks: ['b44e13e7', '55e4248c', 'c0324d05', 'b20e61c3', 'b7b981e6', '68ed3005', 'cabeb32d', 'b2ca68ba', '29800589', '62e5cecb', '0d0e2a8b', '0596f602', 'eec63bed', '183a79e4', '47910535', '1decc88c', '4c1e2720', 'da56063f', 'fad1588e', '52e0859f', '446e9527', 'aabff6fd', '10998bc8', 'ba7c6c43', 'a51c9c99', '431021a0', '83c03732', 'e908ca85', '8f79fbf9', 'd4b49252', '3323d83e', '857c37dc', '10d44ee6', 'bd238f09', '794792be', 'd0a691ed', '1a490368', '8bfa5fee', '053d85bc']
---

MeshCore est un logiciel libre pour de petites radios LoRa. LoRa est une technique radio qui transmet de petites quantités de données sur de longues distances, avec très peu d'énergie. Une radio équipée de MeshCore s'appelle un *nœud*. Appairé à l'appli de ton téléphone ou de ton ordinateur portable, ou avec son propre écran et son clavier, il envoie du texte à des personnes situées à des kilomètres. Il n'y a ni antenne-relais, ni routeur, ni opérateur entre les deux.

Le logiciel est open source. Son développement se fait sur [meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore), sous licence MIT.

## Ce que MeshCore n'est pas {#not}

Tu débutes en radio ? Voici ce que les gens attendent le plus souvent de MeshCore, et qu'il ne fait pas.

- **Ce n'est ni Internet ni un téléphone.** MeshCore envoie de courts messages texte,
  à peu près de la longueur d'un SMS sur ton téléphone. Pas de voix, de photos, de vidéos
  ni de sites web, et tu ne peux pas joindre un numéro de téléphone normal.
- **Ce n'est pas un service d'urgence.** Aucun service d'urgence ne s'engage à écouter
  le maillage. Nous savons que le maillage peut fonctionner. Personne ne sait
  s'il fonctionne lors d'une urgence.
- **Ce n'est ni instantané, ni disponible partout.** Un message saute de radio en
  radio et peut prendre quelques secondes, ou ne jamais arriver. Son acheminement dépend
  des répéteurs autour de toi, de la hauteur, des bâtiments et de ton antenne.
  Une petite radio à l'intérieur n'atteint souvent personne. Un répéteur sur un toit
  porte à des kilomètres.
- **Ce n'est pas un service que quelqu'un gère pour toi.** Il n'y a ni opérateur,
  ni assistance, ni promesse de couverture. Le maillage existe là où des membres
  de la communauté ont installé des répéteurs.
- **Tout n'y est pas privé.** Les messages directs sont chiffrés. Mais tout le monde
  peut lire Public et les canaux hashtag, et toute personne à portée voit le nom de
  ton nœud et la position que tu partages.
  Les [observateurs](/network/) transmettent ce qu'ils entendent à des cartes publiques.
  La [section sur le chiffrement](#encryption) explique ce qui reste privé.
- **Ce n'est pas illimité.** Dans une zone, tout le monde partage un seul canal radio,
  et les règles de la [bande 868 MHz](#band) limitent la durée d'émission de chaque radio.
  Chaque message prend du temps d'antenne à tous les autres. Les bots, les annonces fréquentes
  et les messages de test ralentissent donc le maillage pour tous.
- **Ce n'est pas Meshtastic.** Meshtastic est un autre système qui tourne en grande partie sur
  les mêmes cartes. Les deux ne peuvent pas communiquer entre eux.

## Le maillage en une minute {#mesh}

En ville, une radio LoRa porte à quelques kilomètres, et bien plus loin depuis une colline ou un toit. Pour aller plus loin, les radios se relaient les messages : c'est un *maillage*. Dans MeshCore, ce sont des radios appelées *répéteurs* qui relaient. Quand un répéteur capte un message, il le réémet. Le message peut ainsi traverser toute une région.

Le maillage n'appartient à personne. Chaque nœud et chaque répéteur appartient à un membre de la communauté. Le maillage porte aussi loin que leurs répéteurs.

## Les types de nœud {#roles}

Tu choisis le type de nœud au moment où tu installes MeshCore dessus. Ton premier nœud est un companion. En plus des 3 ci-dessous, il existe un nœud capteur, qui mesure des choses : vois [à quoi les gens s'en servent](#uses).

**Compagnon.** Ta propre radio. Tu l'appaires à l'application MeshCore sur ton téléphone ou ton ordinateur, en Bluetooth ou en USB. Certains ont leur propre écran et leur clavier. Tu lis et tu écris dans l'application. Le compagnon garde tes contacts et tes canaux. Il garde aussi les messages arrivés pendant que l'application n'était pas connectée. Un compagnon ne relaie pas les messages des autres.

**Répéteur.** Une radio placée en hauteur qui relaie les messages de tout le monde. La plupart fonctionnent à l'énergie solaire. Tu n'as besoin du tien que là où le maillage n'arrive pas encore. Il n'a pas d'application à lui. Tu le configures en USB, ou tu te connectes avec un mot de passe et tu le gères par radio. Le [guide du répéteur](/repeater-guide/) explique comment faire.

**Serveur de salon.** Un petit tableau d'affichage sur le maillage. Quand tu te connectes, tu reçois les messages manqués pendant que tu étais hors de portée, jusqu'aux 32 derniers. Il les garde uniquement en mémoire : un redémarrage ou une coupure de courant les efface. Un groupe local s'en sert pour ses annonces.

## Comment un message trouve son chemin {#routing}

Chaque nœud possède une clé secrète et une clé publique. La clé publique est son identité. Un nœud se fait connaître par une *annonce* : un paquet signé avec son nom et, si tu le souhaites, sa position. Quelqu'un apparaît dans tes contacts dès qu'une de ses annonces t'a atteint, ou quand tu scannes son QR code. L'application a un bouton pour envoyer ta propre annonce.

Ton premier message à un contact part en *diffusion*. Chaque répéteur qui
le capte le relaie une fois et y ajoute son propre identifiant court au passage.
La réponse rapporte cette liste d'identifiants. Ensuite, tes messages à ce contact
suivent le chemin enregistré, et seuls les répéteurs de ce chemin émettent. Quand le
chemin est coupé, l'application repasse en diffusion. Chaque sens a son propre chemin.
Tes messages et les réponses peuvent donc passer par des répéteurs différents.

Le destinataire confirme chaque message direct, et ton app le marque alors comme arrivé. Parfois, seule la confirmation se perd sur le chemin du retour. L'autre personne a alors lu ton message alors que ton app attend encore.

Les messages envoyés sur un canal n'ont pas d'adresse unique, donc ils partent toujours en diffusion. Personne
ne les confirme : tu ne vois pas qui en a reçu un, et un nœud hors de portée le rate
pour de bon. Seul un [room server](#roles) garde les messages pour plus tard.

Les répéteurs retiennent ce qu'ils ont relayé récemment et rejettent les copies qui arrivent
à nouveau par une autre route. Un message peut traverser jusqu'à 64 répéteurs, ou 32 si le préréglage utilise des identifiants
de 2 octets.

## Jusqu'où va un message {#reach}

Les observateurs sont des nœuds qui signalent ce qu'ils entendent à [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Leurs rapports montrent jusqu'où les messages vont en pratique. Ces chiffres datent du 25 décembre 2026.

Les observateurs ont entendu environ 590 000 paquets différents en 24 heures, venant de 38 pays. Rien que dans le canal Public, les gens ont écrit 7 500 à 9 500 messages par jour la semaine précédente.

La plupart des liens sont courts. Plus de la moitié des liens entre 2 nœuds font moins de 20 km, et 9 sur 10 font moins de 100 km. Le plus long lien depuis les Pays-Bas qui fonctionne dans les deux sens atteint 149 km, jusqu'en Allemagne.

La plupart des paquets arrivent après quelques sauts. Un saut est un pas d'un répéteur au suivant. La moitié des annonces sont entendues en 4 sauts au plus, et 9 sur 10 en 8 au plus.

Tu atteins donc ta ville et ta région, et parfois le pays voisin. Tu ne discutes pas avec l'autre bout de l'Europe, et c'est voulu : les [régions](/guides/settings/) gardent les messages en local, ce qui laisse du temps d'antenne aux gens d'à côté.

## Chiffrement et vie privée {#encryption}

Tes messages directs sont chiffrés de bout en bout : seuls toi et ton correspondant pouvez les lire. Un répéteur ne voit le destinataire d'un paquet que sous forme d'un indice de 1 octet.

Les canaux sont chiffrés avec une clé partagée. Qui peut les lire dépend donc de qui possède cette clé :

- **Public** est configuré sur chaque compagnon. Sa clé est publiée, donc tout le monde peut le lire.
- **Les canaux hashtag**, comme `#utrecht`, tirent leur clé de leur nom. Toute personne qui connaît le nom peut les rejoindre. Considère-les donc aussi comme publics.
- **Les canaux privés** utilisent une clé aléatoire que tu partages toi-même, par exemple sous forme de QR code.

Dans un message de canal, le nom de l'expéditeur est un simple texte. Rien ne le vérifie : toute personne qui possède la clé peut écrire sous n'importe quel nom. Un message direct est signé avec la clé de l'expéditeur. Dans ce cas, tu sais qui l'a écrit.

Les annonces sont signées mais pas chiffrées. Le nom de ton nœud, et sa position si tu la partages, sont visibles de tous ceux qui sont à portée. Choisis un nom qui n'en dit pas plus que tu ne le veux.

## La bande 868 MHz en Europe {#band}

En Europe, MeshCore utilise une petite partie de la bande 868 MHz que tout le monde peut utiliser sans licence. Un *préréglage* est un jeu de valeurs radio tout prêt. Le préréglage européen, EU/UK (Narrow), utilise 869.618 MHz avec un canal de 62.5 kHz. C'est dans la sous-bande 869.40-869.65 MHz, qui autorise jusqu'à 500 mW e.r.p. Un appareil peut y émettre au plus 10% du temps. La [partie juridique du guide du répéteur](/repeater-guide/#legal) donne les détails et les limites par pays.

Dans une zone, tout le monde utilise le même préréglage, sinon les radios ne s'entendent pas. Certains pays et certaines régions utilisent une variante : ton [groupe local](/community/) sait laquelle.

## À quoi les gens l'utilisent {#uses}

- Rester en contact en randonnée, en mer et dans les festivals où le réseau mobile
  est saturé ou absent. Cela fonctionne aussi
  [sans répéteur](/guides/without-a-repeater/).
- Un canal de secours pour la famille ou les voisins quand le courant ou les réseaux
  mobiles tombent en panne. Le 28 avril 2025, l'Espagne et le Portugal ont subi une coupure de courant, par endroits
  jusqu'à 20 heures. [Quand le courant est coupé pendant des jours](/guides/power-cut/)
  explique ce qu'il faut préparer à l'avance.
- Une solution de secours pour les autorités locales quand leurs réseaux habituels tombent en panne. À
  Amsterdam, [Waag et la ville](https://waag.org/en/project/nodenet/)
  l'ont testée de décembre 2025 à mai 2026, avec 30 nœuds MeshCore que
  des habitants gardaient chez eux.
  En Drenthe, la [région de sécurité et 2 entreprises](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/) ont installé un
  répéteur sur la tour de télévision de Hoogersmilde pour la tester.
- Discuter en local sur des radios dont les gens sont eux-mêmes propriétaires.
- Garder une équipe de recherche et de sauvetage en contact là où il n'y a pas de réseau mobile.
  MeshCore SAR, une appli communautaire présentée dans [Projets](/projects/), ajoute des cartes et
  des positions partagées.
- Contrôler un site isolé depuis chez toi. Les répéteurs et les nœuds capteurs indiquent
  la tension de leur batterie et d'autres mesures quand tu le demandes.
- Surveiller un capteur. Un nœud capteur fait tourner le micrologiciel de MeshCore dédié aux
  mesures. Il garde un historique de la tension de sa batterie. Connecte-toi en admin et il
  t'alerte quand la batterie est faible. Tu ajoutes des alertes pour d'autres mesures
  avec ton propre code.
- Commander quelque chose à distance, comme une pompe. Tu l'ajoutes au micrologiciel
  du capteur avec ton propre code.
- Expérimenter avec la radio, les antennes, l'énergie solaire et les logiciels open source.

Certaines autorités mettent en place ou testent une solution de secours basée sur MeshCore. Nous avons vérifié
ces exemples en novembre 2026.

- Le cyclone Gabrielle a coupé toutes les communications à Tairāwhiti, en Nouvelle-Zélande. En
  septembre 2025, les services de gestion des urgences de la région ont cité MeshCore parmi
  [au moins 6 moyens de secours pour communiquer](https://www.scoop.co.nz/stories/AK2509/S00669.htm).
  Ils construisaient aussi des répéteurs solaires pour former l'ossature du réseau.
- Le district allemand de Bad Kissingen
  [construit un réseau de messagerie texte sur MeshCore](https://www.landkreis-badkissingen.de/wirtschaft/digitalisierung/kommunikationsnetze/index.html)
  pour les autorités, les services d'urgence et les sites critiques. Les casernes de pompiers
  se connectent en premier.
- Le conseil municipal de Hilversum, aux Pays-Bas,
  [a voté à 34 voix contre 1 pour un essai](https://hilversum.nl/nieuwsoverzicht/gemeenteraad-buigt-zich-over-financien)
  avec un répéteur sur la tour de l'hôtel de ville. La municipalité
  [l'évaluera à l'automne 2027](https://www.spreekbuis.nl/hilversum-start-proef-met-onafhankelijk-noodcommunicatienetwerk-meshcore/).
- 2 régions de sécurité néerlandaises, qui organisent la réponse aux crises,
  expérimentent MeshCore :
  [le Limbourg du Sud](https://nos.nl/nieuwsuur/artikel/2607176-communicatie-hulpdiensten-valt-uit-bij-lange-stroomstoring-oplossing-niet-in-zicht)
  et [la Drenthe](https://www.rtvdrenthe.nl/nieuws/18438486/hackerspace-drenthe-werkt-aan-een-noodnetwerk-voor-de-provincie).
  Selon la Drenthe, il est trop tôt pour dire comment ou quand elle pourrait s'en servir.
- À Dalfsen, également aux Pays-Bas, des bénévoles
  [mènent un projet pilote aux côtés des communes](https://noodnetoverijssel.nl/).
  Ils misent d'abord sur la radio en phonie, puis sur MeshCore comme seconde couche pour le texte.

Personne ne sait si le maillage près de chez toi fonctionne en cas d'urgence.

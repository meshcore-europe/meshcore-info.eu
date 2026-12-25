---
title: Guide du répéteur
lead: Placé en hauteur, un répéteur relaie les messages pour tout le monde autour de lui, à l'échelle d'une ville ou d'une vallée. Choisis un site, alimente-le à l'énergie solaire, configure-le et respecte la loi.
description: 'Planifier, alimenter, configurer et exploiter légalement un répéteur MeshCore en Europe : choix du site, dimensionnement solaire, réglages CLI, limites de puissance et de rapport cyclique à 868 MHz.'
eyebrow: 868 MHz · jusqu'à 500 mW · sans licence
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'dc269d66'
  seeded: '2026-12-25'
  fields: {title: '4608abcd', lead: 'bc670c65', description: '9e483ce5', eyebrow: '9fd33416'}
  sections: ['a991144a', '53c838fd', 'ede40fa5', '29faa3e7', '53a826f0', 'b9991666', '6011f584', 'b6f31ccc', 'ec903c7d', '4476f476', '92beca03', '17634750', 'cadf6024', 'e9cc6834', '2e6e59ca', 'cc266810']
  blocks: ['154bfe2c', 'ed2b1adf', '432543ee', '4e140e98', '6256f960', 'd0f7543a', '9ef3580f', '945e5c87', 'f10f753e', 'd0ef4c21', '3476aef7', '1bab7bec', 'a0457619', '2b9fab3b', 'b13d1947', 'c2bad16f', '636edc86', 'c2d6bcd1', '1cea1a15', '7f12b175', '98874949', '96d1ebad', 'dbd9fa1f', '0d2b5202', 'ca7fb880', '9958aad3', '73642ab6', 'cca1bbdf', '64ef011d', '797cf601', '8265af24', 'b2b5e54d', 'e57141b3', 'fbe995bb', 'a116fdfc', 'dd084dc7', 'a3836de0', '410efb21', 'f5c0c0ac', 'e7f16724', 'd3af2600', 'efd2aa3c', '1665c889', '2b1d995b', '992bed82', 'e34f0968', '6555ea61', '62eb1543', '002619f6', '061fdd52', '40cff582', 'bdc66db0', 'b59f248c', '7184bd63', 'de5a24f9', '351f01e0', '48c7422f', '9d3c0836', '50af0550', 'dd7c556b', '240126df', 'bba068a3', '81a475b8', 'a53e42b5', '36ff1db4', 'e4ca8602', 'e4594afd', '3b24b8e9', '58330858', '68f2966e', 'd7418228', '23536e60', 'cbc5c2d1', '2ea02ba9', '92540256', '6e21f681', 'a8c12311', '3382ae7f', 'cdeafb0f', '7cf2bc81']
---

Les répéteurs portent le maillage. Les companions, les radios depuis lesquelles tu envoies tes messages, ne relaient pas les messages. Sans répéteurs, tu n'atteins que les personnes à portée directe. Un répéteur bien placé étend le maillage pour tout le monde autour de lui. Ce guide se base sur le micrologiciel MeshCore 1.19.0.

Avant de commencer, parle avec ton [groupe local](/community/). Ses membres savent où la couverture manque, [quel préréglage ta zone utilise](/guides/settings/) et comment nommer les répéteurs. Cherche les répéteurs proches de chez toi sur les [cartes de couverture](/map/), et passe dire bonjour sur les [canaux](/guides/channels/) publics ou locaux.

## As-tu besoin d'un répéteur ? {#need}

Un répéteur retransmet chaque message en diffusion qu'il capte. Tous les répéteurs à portée partagent le même temps d'antenne. Là où le maillage t'atteint déjà, un répéteur de plus ajoute du trafic, pas de la couverture. Un companion placé en hauteur, à une lucarne ou sur un balcon, peut te suffire.

Multiplier les répéteurs au même endroit ne répartit pas le travail. Chaque
répéteur qui capte un message le réémet, après une courte attente
aléatoire. Avec 5 répéteurs à portée les uns des autres, un message part
6 fois. Chaque répéteur y consomme son propre [cycle d'utilisation](#duty-cycle).
Un sixième répéteur à cet endroit ne fait passer aucun message de plus. Il
ne fait qu'ajouter une septième émission. Les répéteurs n'ajoutent de la
capacité que là où ils transportent des messages différents : là où ils ne
s'entendent pas, ou dans des [régions](/guides/settings/#traffic)
différentes. La page [hub and spoke](/guides/hub-and-spoke/) explique
pourquoi un réseau principal séparé, entouré de cellules, ne règle pas
encore ce problème.

Installe un répéteur là où la couverture manque :

- les [cartes de couverture](/map/) n'indiquent aucun répéteur près de chez toi, ou seulement des répéteurs que ton compagnon ne capte pas ;
- ton groupe local dit que la zone en a besoin.

Une carte montre où se trouvent les répéteurs, pas si ton companion les atteint.
Vérifie-le avant de te décider :

- **Découvre les nœuds proches.** Cet outil de l'app MeshCore demande aux répéteurs à portée directe de répondre, et indique à quel point chacun t'entend bien. Ton companion doit avoir le micrologiciel 1.10.0 ou plus récent.
- **Promène-toi.** Emporte ton companion dans la zone, envoie un ping aux répéteurs et envoie des messages de test. Là où ils ne passent plus, la couverture manque.
- **Suis un message de test.** Envoie un message sur un canal et retrouve-le sur un [analyseur](/map/). Il montre quels répéteurs l'ont relayé.

Dans une zone dense, ton répéteur en capte beaucoup d'autres. Une
[puissance d'émission](#erp) plus faible peut alors suffire, et elle empêche ton répéteur
d'ajouter du trafic loin de chez toi.

## Choisir un site {#site}

La hauteur compte plus que la puissance. À 868 MHz, LoRa se propage le mieux quand la ligne de vue est dégagée. Les collines, les bâtiments et les arbres denses font perdre bien plus de portée que quelques milliwatts de plus n'en font gagner.

- **Monte en hauteur.** Un toit, un mât, un grand bâtiment ou une colline couvre bien plus qu'un rebord de fenêtre. Même quelques mètres au-dessus des toits alentour, ça aide. Pour des exemples, regarde les [sites qu'utilise DTIS](https://www.dtis.io/locaties) aux Pays-Bas : 30 répéteurs, entre 10 et 208 m de haut. Dans la Drenthe, un répéteur est installé sur la [tour de télévision de Hoogersmilde](https://xsbyte.com/blog/meshcore-noodcommunicatie-bij-stroomuitval/).
- **Garde l'antenne dégagée.** Monte-la au-dessus des bords du toit, loin du métal, des gouttières et des autres antennes.
- **Vérifie la visibilité.** Des outils comme [HeyWhatsThat](https://www.heywhatsthat.com/) montrent ce qu'on voit depuis un endroit. L'app MeshCore [calcule ce qu'un répéteur placé là peut atteindre](#check-site).
- **Prévois du dégagement.** Un chemin radio a besoin d'espace libre autour de la ligne directe, pas seulement de la ligne elle-même. À 868 MHz, cet espace fait environ 20 m autour du milieu d'un chemin de 5 km. Sur 20 km, il fait environ 40 m.
- **Demande l'autorisation.** Obtiens l'accord du propriétaire du toit ou du mât. Mets-toi d'accord avec lui sur la façon d'accéder au répéteur pour l'entretien. Envoie-lui [Un répéteur sur ton bâtiment](/guides/host-a-repeater/). Ce guide répond à ses questions et contient un court accord à signer.

### Vérifier un site dans l'application {#check-site}

Depuis la version 1.33, l'application MeshCore propose ces outils dans son menu, sous **Tools**. Ils fonctionnent sans radio connectée.

- **Line of Sight** trace le relief entre 2 points, et l'espace dont le
  signal a besoin au-dessus. Appuie longuement sur 2 points de la carte, ou touche des répéteurs.
- **Antenna Coverage** montre sur la carte ce qu'une antenne placée en 1 point peut atteindre.
  Appuie longuement sur un point ou touche un répéteur. Ajoute d'autres points pour comparer des sites.

Sur un ordinateur, choisis **Add Point** dans le menu de l'outil et saisis les coordonnées.

Les deux outils partent d'une antenne à 5 m sur ton site, alors règle la hauteur
prévue dans les paramètres de l'outil. Antenna Coverage part d'une antenne de
réception à 1 m. Sans radio connectée, Line of Sight démarre à 915 MHz : règle
la fréquence de ton [préréglage](/guides/settings/) dans ses paramètres.

Les outils calculent à partir de données d'altitude et ne testent pas ta radio. Vérifie toi-même les arbres et les nouveaux bâtiments, puis emporte un companion sur place et regarde quels répéteurs il capte.

Une [campagne de mesures à Bonn](https://github.com/mclab-hbrs/lora-bonn) montre pourquoi.
Des capteurs installés sur des camions-poubelles ont envoyé des messages LoRa à 9 récepteurs
placés sur des toits pendant 230 jours. À distance égale, le signal variait souvent d'un
facteur dix d'une rue à l'autre. Un calcul fondé sur des données d'altitude détaillées
ne le prévoyait pas mieux qu'une formule simple. La plupart des messages venaient
d'environ 3 km, le plus lointain de 13 km, avec des paramètres LoRaWAN et non ceux
de MeshCore.

![Line of Sight dans l'application MeshCore : le relief entre 2 points et l'espace dont le signal a besoin au-dessus](/media/guides/line-of-sight.webp)

![Antenna Coverage dans l'application MeshCore : sur une carte, la zone que peut atteindre une antenne placée sur une colline](/media/guides/antenna-coverage.webp)

## Matériel {#hardware}

- **Carte.** Choisis une carte nRF52 basse consommation, comme la
  [Heltec T114](/devices/), une RAK WisBlock ou le SenseCAP Solar Node. Les cartes ESP32
  consomment davantage (la page des appareils les signale comme High). Avec elles, tenir sur un panneau solaire devient difficile.
- **Antenne.** Utilise une antenne conçue pour le 868 MHz, montée à la verticale. Le
  [guide des antennes](/guides/antenna/) présente les types, les connecteurs, le câble et
  le montage. Le gain de l'antenne compte dans la limite légale de puissance : consulte
  [Limites légales](#legal).
- **Câble.** Garde un câble coaxial court, ou prends un câble à faibles pertes. À 868 MHz, quelques
  mètres de câble fin peuvent te faire perdre la moitié de ta puissance.
- **Boîtier.** Prends un boîtier étanche (IP65 ou mieux) avec un presse-étoupe, un
  évent ou un trou d'évacuation contre la condensation, et une couleur claire ou un pare-soleil.
  Les batteries supportent mal la chaleur et ne se rechargent pas en dessous de zéro.
- **Foudre.** Une antenne sur un toit est une cible. Suis les règles locales de
  mise à la terre, ou installe-la là où la foudre n'atteindrait pas le câblage électrique
  du bâtiment.

**Découvre des montages complets.** La communauté tchèque recense des
[montages de répéteurs](https://meshcore.cz/en:hardware:stavby) avec leurs pièces,
leurs prix et une évaluation du risque d'incendie. Ce sont des exemples, et le wiki ne les a pas
vérifiés. Les batteries peuvent prendre feu : n'en monte un toi-même que si tu t'y connais en
électronique.

## Alimentation et dimensionnement solaire {#power}

Un répéteur solaire doit tenir pendant les semaines les plus sombres de l'hiver. Active d'abord l'économie d'énergie : après `powersaving on`, le répéteur se met en veille entre les paquets. Cela fonctionne sur les cartes nRF52, et sur les cartes ESP32 dont le micrologiciel n'intègre pas de pont. Dimensionne ensuite la batterie et le panneau :

1. **Mesure la consommation.** Branche le répéteur configuré sur un wattmètre USB et laisse-le tourner une journée. Relève l'énergie consommée en wattheures (Wh). Le trafic de ta zone influe sur ce chiffre, alors mesure sur place si tu peux.
2. **Prévois une réserve.** Calcule la capacité de la batterie pour au moins 5 à 7 jours sans soleil utile.
3. **Évalue ton ensoleillement d'hiver.** L'[outil PVGIS](https://re.jrc.ec.europa.eu/pvg_tools/en/), gratuit et proposé par l'UE, indique pour n'importe quel lieu l'énergie qu'un panneau produit chaque mois. Retiens le mois le moins ensoleillé.
4. **Dimensionne le panneau.** Le panneau doit compenser la consommation de chaque jour de ce mois le plus défavorable, avec une marge pour les pertes liées à la charge.

Voici un exemple chiffré, avec des valeurs supposées. Un répéteur qui consomme 1 Wh par jour a besoin d'une batterie d'au moins 7 Wh pour une semaine de réserve, soit environ 2 Ah de capacité utile à 3.7 V. Si PVGIS indique qu'un panneau de 1 W produit 0.5 Wh par jour en décembre sur ton site, il te faut au moins un panneau de 2 W. Avec 3 à 5 W, tu gardes une marge pour les nuages, la neige et le vieillissement.

### Incline le panneau {#panel}

Le soleil d'hiver reste bas, alors un panneau posé à plat capte peu. Oriente-le
au sud et incline-le de 60 à 70°. La neige en glisse aussi plus tôt.

Voici ce que produit chaque watt de panneau par une journée moyenne de décembre :

| Lieu | À plat | Incliné à 60° |
| --- | --- | --- |
| Rome | 1,34 Wh | 3,13 Wh |
| Munich | 0,71 Wh | 1,85 Wh |
| Amsterdam | 0,37 Wh | 1,08 Wh |
| Stockholm | 0,08 Wh | 0,54 Wh |
| Trondheim | 0,01 Wh | 0,08 Wh |
| Tromsø | 0 Wh | 0 Wh |

Calculé avec PVGIS 5.2 pour un panneau orienté au sud, avec 14 % de pertes. Les arbres,
les bâtiments et la neige font baisser ces chiffres. Dernière vérification : 3 décembre 2026.

**Dans le Grand Nord**, le soleil ne suffit pas à faire tourner un répéteur tout l'hiver. Près
de Tromsø, il ne fournit rien en décembre et en janvier, quel que soit l'angle. Choisis un emplacement
raccordé au secteur, ou attends-toi à ce que le répéteur s'arrête jusqu'au retour du soleil.

### Adapte le panneau à la carte {#panel-voltage}

Une tension trop élevée peut griller l'entrée solaire d'une carte. Vérifie la limite de ta carte
avant d'acheter un panneau :

- La carte de base RAK19007 accepte
  [5,5 V au maximum](https://docs.rakwireless.com/product-categories/wisblock/rak19007/datasheet/).
- Pour la Heltec T114, Heltec conseille
  [un panneau d'environ 5 V](https://heltec.org/project/mesh-node-t114/).
- La Heltec MeshSolar a besoin d'un panneau de
  [18 à 24 V](https://resource.heltec.cn/download/MeshSolar/datasheet/MeshSolar_V1.0.0.pdf).

Un panneau de 12 V demande un chargeur prévu pour lui, placé entre le panneau et la batterie.

## Le configurer {#config}

**Flasher.** Utilise le [flasher](/firmware/flasher/) et choisis **Répéteur** comme rôle de ta carte. Vois [Bien démarrer](/get-started/#flash) pour les étapes du flashage.

**Configurer par USB.** Avec le répéteur toujours relié à ton ordinateur, ouvre la [console série](/firmware/console/) de ce site, ou [config.meshcore.io](https://config.meshcore.io). Tu peux aussi utiliser n'importe quel terminal série à 115200 bauds. Les commandes les plus importantes :

| Quoi | Commande |
|---|---|
| Changer le mot de passe admin | `password <new password>` |
| Mot de passe des invités, qui peuvent lire son état | `set guest.password <password>` |
| Mot de passe pour lire aussi ses capteurs, depuis la version 1.19 | `set ro.password <password>` |
| Le nommer | `set name <name>` |
| Préréglage radio : fréquence, bande passante, SF, CR (redémarre pour l'appliquer) | `set radio <freq>,<bw>,<sf>,<cr>` |
| Limite du rapport cyclique, en pourcentage | `set dutycycle 10` |
| Puissance d'émission de la puce radio, en dBm | `set tx <dBm>` |
| Position, pour qu'il apparaisse sur les cartes | `set lat <degrees>` et `set lon <degrees>` |
| Coordonnées pour les autres opérateurs | `set owner.info <text>` |
| Heures entre deux annonces en diffusion, celles que tout le maillage entend | `set flood.advert.interval <hours>` |
| L'annoncer maintenant | `advert` |
| Redémarrer | `reboot` |

Le mot de passe administrateur par défaut est `password`, et toute personne qui se connecte avec ce mot de passe devient administrateur. Change-le avant de mettre le répéteur en service.

Le mot de passe invité est vide au départ. N'importe qui peut alors se connecter en invité sans mot de passe et consulter l'état du répéteur et ses voisins. Chaque requête crée du trafic sur le maillage. Définis un mot de passe invité et donne-le aux personnes qui en ont besoin.

Depuis la version 1.19, un répéteur peut aussi avoir un mot de passe en lecture seule. Qui se connecte avec ce mot de passe lit aussi les capteurs du répéteur, sans rien modifier. Au départ, il est vide, et personne ne peut alors s'en servir. Les 3 mots de passe doivent tous être différents.

**Limite les annonces.** Un répéteur route sans annonces. Ses annonces ne font que l'ajouter aux listes de contacts des autres. Une annonce en diffusion se propage comme un premier message : chaque répéteur qui la capte la renvoie, jusqu'à 8 sauts par défaut. Par défaut, un répéteur en envoie une toutes les 47 heures. Désactive-la avec `set flood.advert.interval 0`, sauf si ton [groupe local](/community/) la demande. Si tu la gardes, l'intervalle le plus long est de 168 heures. Une annonce à zéro saut n'atteint que les nœuds à portée directe et coûte une seule émission. Un nouveau répéteur en envoie une toutes les 2 minutes jusqu'à ce que tu enregistres un paramètre. Pour les garder, règle `advert.interval` entre 60 et 240 minutes.

**Choisis un nom.** Donne-lui un nom dans le style des répéteurs de ton groupe local.
Sans groupe, indiques-y le pays, le lieu et un nom court, par exemple
`DE-63477-MUF1`. Les autres opérateurs voient alors où se trouve le répéteur. Un nom
fait jusqu'à 31 octets, et 23 tiennent dans une annonce qui contient aussi une position.

**Utilise le préréglage de ta zone.** [Réglages recommandés](/guides/settings/) donne les valeurs de `set radio` par pays. Avec d'autres valeurs, ton répéteur n'entend pas le maillage. Pour EU/UK (Narrow), la commande est `set radio 869.618,62.5,8,8`.

**Règle l'horloge.** Sans module d'horloge (RTC), un répéteur perd l'heure à
chaque coupure de courant et repart de mai 2024. Pendant qu'il tourne, son horloge
dérive aussi : elle avance ou retarde de plus en plus. Remets donc l'horloge à l'heure de temps en temps :
connecte-toi à distance depuis l'app et utilise `clock sync`, ou règle l'heure par USB.
Avec un module RTC, tu en as rarement besoin : il garde l'heure pendant les coupures
et dérive bien moins. Le micrologiciel détecte de lui-même un module DS3231, RV3028,
PCF8563 ou RX8130.

**Une carte avec GPS** règle les deux pour toi. Après `gps on`, le répéteur reprend
l'heure du GPS toutes les 30 minutes, et `gps setloc` copie sa position dans
`lat` et `lon`. Le GPS consomme de l'énergie tant qu'il est allumé. Sur une installation solaire, lance
`gps setloc` une fois sur place, puis éteins le GPS avec `gps off`. L'horloge
demande alors un nouveau `clock sync`. Depuis la version 1.19, `gps period 1h` réveille le GPS une
fois par heure au lieu de le laisser allumé.

**Gère-le à distance.** Une fois le répéteur sur le maillage, connecte-toi depuis l'application MeshCore avec le mot de passe administrateur. Tu y consultes son état et tu y utilises les mêmes commandes par radio. Certaines commandes ne fonctionnent que par USB, comme `set freq` et la réinitialisation d'usine `erase`.

**Garde son identité.** Avant un effacement, tape `get prv.key` par USB et conserve en lieu sûr la clé privée affichée. Après l'effacement, `set prv.key <key>` suivi d'un `reboot` rend au répéteur son ancienne identité. Les nœuds qui le connaissent le retrouvent ainsi sous le même préfixe.

La liste complète des commandes se trouve dans la [référence CLI de MeshCore](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).

## Le mettre à jour à distance {#update}

Une fois le répéteur installé en hauteur, tu le mets à jour depuis le sol. Connecte-toi dans
l'application MeshCore avec le mot de passe administrateur, ouvre sa ligne de commande et tape
`start ota`. Les étapes pour les cartes nRF52 et ESP32 sont décrites plus bas. Toute autre carte répond `Error` :
mets-la à jour par USB.

**Cartes nRF52**, comme RAK, Heltec T114, Seeed XIAO et SenseCAP Solar :

1. Télécharge le **ZIP** du nouveau micrologiciel pour ta carte depuis le [flasheur web](https://flasher.meshcore.io).
2. Tape `start ota`. Le répéteur répond `OK` et apparaît en Bluetooth sous le nom `<board>_OTA`, par exemple `RAK4631_OTA`.
3. Ouvre l'application nRF Device Firmware Update sur ton téléphone, choisis le ZIP et le répéteur, puis lance l'envoi. L'opération prend quelques minutes.

Installe le [bootloader OTAFIX](https://github.com/oltaco/Adafruit_nRF52_Bootloader_OTAFIX)
sur une carte nRF52 avant de l'installer en hauteur. Avec le bootloader d'origine, tu ne
peux réparer une mise à jour ratée que par USB. Avec OTAFIX, la carte repasse en
mode mise à jour, et tu réessaies en Bluetooth. `get bootloader.ver` indique
quel bootloader une carte utilise : avec OTAFIX, la réponse contient `OTAFIX`.

Après une mise à jour, `ver` affiche la version du micrologiciel qui tourne maintenant.

**Cartes ESP32**, comme les Heltec V3 et V4 :

1. Télécharge sur le flasheur web le `.bin` **non fusionné** de ta carte :
   le fichier dont le nom ne contient pas « merged ».
2. Tape `start ota`. Le répéteur ouvre un réseau Wi-Fi nommé `MeshCore-OTA`
   et répond en indiquant l'adresse de sa page d'envoi.
3. À portée du Wi-Fi, connecte ton téléphone ou ton ordinateur à ce réseau, ouvre
   l'adresse et envoie le fichier.

## Limites légales {#legal}

{{< callout type="legal" verified="2026-10-02" >}}
Les préréglages européens de MeshCore se situent dans la sous-bande **869.40-869.65 MHz**. Dans l'UE, au Royaume-Uni, en Suisse et en Norvège, elle est ouverte sans licence aux appareils à courte portée, dans ces limites :

- au maximum **500 mW e.r.p.** de puissance rayonnée ;
- au maximum **10% de rapport cyclique** : pas plus de 360 secondes d'émission par heure, par appareil. Un appareil peut aussi utiliser l'écoute avant émission (listen-before-talk) avec agilité de fréquence adaptative, telle que définie dans ETSI EN 300 220-2 ;
- le signal entier, large de 250 kHz au maximum, doit rester dans la sous-bande.

La bande est partagée : tu ne dois pas perturber les services sous licence, et d'autres peuvent te perturber.
La radio doit porter le marquage CE (en Grande-Bretagne, CE ou UKCA).
{{< /callout >}}

Sources : [CEPT ERC Recommendation 70-03](https://docdb.cept.org/document/845), annexe 1, bande h1.7 ; [décision 2006/771/CE de la Commission](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006D0771(01)-20250123) et ses modifications ; [ETSI EN 300 220-2](https://www.etsi.org/deliver/etsi_en/300200_300299/30022002/03.03.01_60/en_30022002v030301p.pdf), bande O.

### Puissance : e.r.p. et ton antenne {#erp}

La limite s'applique à la puissance *rayonnée*, mesurée par rapport à une simple antenne dipôle (e.r.p.). Le gain de l'antenne s'ajoute, la perte du câble se soustrait. Les fabricants indiquent le gain d'antenne en dBi, soit 2.15 dB de plus que le même gain en dBd (par rapport à un dipôle). Garde cette somme à 27 dBm (500 mW) ou moins :

> puissance d'émission (dBm) + gain d'antenne (dBi) − perte du câble (dB) − 2.15 ≤ 27

- Une carte émet 22 dBm dans une antenne de 5 dBi, avec 1 dB de perte dans le câble : 22 + 5 − 1 − 2.15 = 23.85 dBm, environ 240 mW e.r.p. Limite respectée.
- Une carte avec un amplificateur de 30 dBm (1 W) émet dans une antenne de 3 dBi : 30 + 3 − 2.15 = 30.85 dBm, environ 1.2 W e.r.p. Limite dépassée : baisse la puissance d'émission.

`set tx` règle la puissance de sortie de la puce LoRa, en dBm. La puce SX1262 elle-même plafonne à 22 dBm, et le micrologiciel ne vérifie pas la valeur que tu saisis. Les cartes dotées d'un amplificateur supplémentaire, comme la Heltec V4 ou la Station G2, émettent bien plus que la valeur réglée. Consulte le tableau du fabricant avant de la régler, et commence par une valeur basse.

### Rapport cyclique {#duty-cycle}

Un répéteur émet pour tout le monde autour de lui, il épuise donc son temps d'antenne plus vite qu'un compagnon. Le limiteur de rapport cyclique de MeshCore est réglé par défaut sur 50%, soit plus que ce que cette bande autorise. Règle-le sur 10% sur chaque répéteur :

```text
set dutycycle 10
```

### Précision de la fréquence {#frequency}

Le canal EU/UK (Narrow), 869.618 MHz avec 62.5 kHz de largeur de bande, monte jusqu'à 869.649 MHz : moins de 1 kHz sous la limite haute de la sous-bande. Le signal doit rester dans la bande à toute température. Il faut pour cela un quartz compensé en température (TCXO). Presque toutes les cartes actuelles en ont un. Les anciennes cartes qui n'en ont pas, comme la Heltec V2, dérivent trop pour fonctionner de façon fiable à 62.5 kHz.

### Notes par pays {#countries}

- **Les États membres de l'UE** doivent mettre cette sous-bande à disposition à ces conditions (décision 2006/771/CE, article 3).
- **Royaume-Uni :** les mêmes limites, dans l'[IR 2030](https://www.ofcom.org.uk/spectrum/radio-equipment/short-range-devices) de l'Ofcom.
- **Suisse et Liechtenstein :** les mêmes limites, dans la [RIR1008-09](https://www.ofcomnet.ch/api/rir/1008/09) de l'OFCOM.
- **Norvège :** les mêmes limites, dans le [règlement sur les autorisations générales](https://lovdata.no/dokument/SF/forskrift/2012-01-19-77) (fribruksforskriften).

Ces notes ne constituent pas un avis juridique. Les règles changent : en cas de doute, renseigne-toi auprès de ton régulateur national.

## Liste de contrôle du déploiement {#checklist}

Avant d'installer le répéteur en hauteur, passe en revue la
[liste de contrôle du répéteur](/guides/repeater-checklist/). Elle indique chaque point à
vérifier, avec la commande qui l'affiche.

---
title: Filtre de paquets
lead: 'Empêche ton répéteur de relayer du bruit : des diffusions venues de loin, un bot qui ne s’arrête jamais, un canal trop bavard. Teste d’abord un réglage, puis active-le.'
description: 'Le filtre de paquets du micrologiciel de répéteur DMC : ce qu’il rejette, des réglages prêts à l’emploi pour un répéteur normal et un répéteur chargé, chaque commande de filtre avec sa valeur par défaut, et comment voir ce qu’il a rejeté.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '00000000'
  seeded: '2026-12-19'
  fields: {title: '20a3ef1f', lead: 'd948682d', description: 'a8c57a9f'}
  sections: ['fe2409ef', '70a2e770', '2dd3448d', '05a62d20', 'a3cb880e', '09b568f0', 'a1a4fb68', '2895401e', 'e4a21f52', '', '0e401ce5', '7a1ae9b4', '7808ed96']
  blocks: ['1731966e', 'e01bba5d', 'c0502fb4', 'fa699506', 'efb8021c', '3acbb97b', '5e55d14c', 'bd024580', '68c8a4b1', '9556c44f', '61804e40', '2fa7ebe8', '0610128b', 'a3cb880e', '0e6268be', 'e6d77222', 'f50be141', '2a1ae00c', '095e165f', 'd96efc68', 'b8a89bea', 'a29d0e87', 'c69ba7d1', '6684b55e', 'b0047a6f', '1a83fda3', 'b6f87585', '64e2bbfa', '27ce4437', '18957994', '90b74594', '61f2e253', 'fc0aacf7', 'ea1c2257', '5c3bb152', '', '9662f282', '', '95c6fbb5', '6ed9acff', '8a076465', 'd4a25061', '22092611', '9184f977', 'f70c9e55', 'b2f0d9cb', '0ac58cac', 'e8da9f3e', '902534f1', '55086c8e', 'affc1090', 'b082701f', 'ae920329', '7dd6f173', 'e1ca9ac7', 'a625650b', 'ec7913ae']
---

Un répéteur (un nœud qui relaie les messages) répète tout ce qu'il entend.
Sur un maillage chargé, cela comprend du trafic inutile. Un bot publie un message chaque minute. Un nœud renvoie
son annonce, le « bonjour » qui permet aux autres de le trouver, à quelques minutes d'intervalle.
Des messages arrivent après avoir traversé la moitié du pays. Chaque répétition prive
de temps d'antenne tous ceux qui t'entourent. Avec le filtre de paquets, ton répéteur peut rejeter
ce trafic au lieu de le relayer. Pour savoir d'abord ce qui sature ton maillage,
et ce qui aide en dehors du filtre, consulte
[Rendre le maillage résilient](/guides/resilient/).

{{< callout type="warning" >}}
Le filtre de paquets fait partie du **micrologiciel de répéteur DMC**, la variante répéteur
de [Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). La version
standard de MeshCore n'a pas de filtre de paquets. Elle propose `region denyf *` et
`set flood.max.unscoped`, présentés sur la page [Commandes CLI](/guides/cli/). Ce
guide s'appuie sur la version dev 1.19.0.1 du 5 décembre 2026 (`99e4f96`). La
version stable 1.19.0 n'a ni `filter snr`, ni `filter allow`, ni canaux
privés dans la liste de surveillance.
{{< /callout >}}

## Ce que fait le filtre {#what}

Le filtre examine seulement les paquets que ton répéteur relaie par diffusion
(il les envoie à tous les nœuds à portée). Il ne touche jamais ce que ton
répéteur envoie lui-même. Il ne touche pas non plus les paquets qui suivent une
route connue vers un seul nœud. Les messages directs et les requêtes échangés
avec tes propres contacts passent aussi. Le filtre peut rejeter :

- les paquets qui ont déjà traversé autant de répéteurs (sauts) que tu l'autorises,
  par type de paquet ;
- plus de paquets d'un même type par minute que tu ne l'autorises ;
- une annonce d'un nœud qui en a déjà envoyé une dans les dernières heures ;
- les diffusions qu'il a captées trop faiblement pour compter ;
- les messages sur un canal que tu bloques ;
- tout ce qui est passé par un répéteur que tu bloques ;
- les messages de groupe d'un expéditeur précis ou contenant un mot ou un motif
  précis, ou seulement une partie d'entre eux ;
- les messages de groupe corrompus, ou datés plus loin dans le passé ou dans
  l'avenir que tu ne l'autorises.

Le filtre est **désactivé** tant que tu ne l’actives pas. Tu le règles avec des
commandes. Tape-les via USB dans la [console série](/firmware/console/) de ce
site. Tu peux aussi les envoyer depuis l’app MeshCore, comme dans le
[guide du répéteur](/repeater-guide/#config).

## Obtenir le micrologiciel {#firmware}

Flashe **DutchMeshCore Repeater** avec l’outil de flashage de la
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/). Le micrologiciel
d’observateur de [MQTT sur ton observateur](/guides/mqtt/) a le même filtre.

## Teste d’abord {#dryrun}

En mode dry-run, le filtre compte chaque paquet qu'il rejetterait, mais le laisse quand même passer. Teste un réglage de cette façon avant qu'il ne rejette quoi que ce soit :

```text
filter on
filter dryrun on
```

Tant que le dry-run est actif, la ligne d’état de `filter` se termine par
`(dry-run)`. Les compteurs indiquent ce que le filtre aurait rejeté. Laisse-le
tourner une journée, puis regarde-les (voir [Ce qu’il a rejeté](#stats)). Quand
les chiffres te semblent corrects, applique le filtre pour de bon :

```text
filter dryrun off
```

## Configurations recommandées {#configs}

### Un répéteur normal {#typical}

```text
filter on
filter malformed on
filter rate 05 20 60
filter rate 02 5 60
filter hops 05 32
```

Les messages de groupe passent jusqu’à 20 par minute, les messages directs
jusqu’à 5 par minute. Les messages de groupe corrompus sont rejetés. La
configuration normale du micrologiciel autorise 20 messages directs par minute.
Cette page retient les 5 que le micrologiciel conseille depuis une diffusion
massive de messages directs en juillet 2026.

### Un répéteur chargé {#busy}

Pour un répéteur sur un point haut qui entend toute une région, ou un répéteur
inondé :

```text
filter on
filter malformed on
filter rate 05 10 60
filter rate 02 5 60
filter rate 04 5 60
filter advert 24
filter hops 05 16
filter hops 02 16
filter hops 04 8
```

Cette configuration divise par deux les messages de groupe et les annonces. Elle
laisse passer l’annonce de chaque nœud une fois par jour. Elle rejette les
messages qui ont déjà traversé 16 répéteurs. Après un redémarrage, chaque nœud
fait passer une annonce. La documentation du micrologiciel ajoute aussi
`filter hash 2` ici. Cette page l’omet (voir [Tous les réglages](#settings)
pour la raison).

### Bloquer un canal bavard {#channel}

```text
filter channel add #bot
```

Ton répéteur entend toujours le canal. Il ne le relaie plus aux autres
répéteurs ni aux companions (les nœuds depuis lesquels on envoie des messages).
Jusqu’à 16 canaux. Un nom de canal commence par `#`, sinon c’est `Public`.

Les canaux partagent un hash de 1 octet, donc environ 1 canal sur 256 a le même que
`#bot`. Le filtre vérifie aussi la clé du canal, donc ces autres canaux
passent quand même. `filter channel add hash #bot` bloque sur le hash seul, et
rejette donc aussi les autres canaux.

### Ralentir un expéditeur {#sender}

Un bot publie trop souvent sur un canal que tu veux garder :

```text
filter watch add #test
filter sender add Bob 60
```

Les messages de Bob sur le canal Public et `#test` passent désormais une fois par minute.
Le reste est rejeté. Le filtre se base sur le nom inscrit dans le message : un expéditeur
qui change de nom passe donc à travers.

Une règle qui couvre trop, comme `filter sender add *` pour tout le monde,
peut exempter un expéditeur :

```text
filter allow add PA1XYZ Public
```

PA1XYZ franchit désormais toutes les règles sur l'expéditeur et le texte sur Public. Jusqu'à 8 exceptions.
Omets le canal pour couvrir tous les canaux que lisent les règles.

### Un expéditeur qui change de nom {#changing-name}

Certains spams arrivent sous un nouveau nom à chaque message. Repère ce qui ne change pas,
et écris ta règle sur cet élément.

Le nom garde le même début et seul le nombre change, par exemple `Spammer278`
puis `Spammer540`. Filtre sur le début :

```text
filter sender add Spammer*
```

Le nom a l'air identique à chaque fois, mais il s’écrit avec des lettres
sosies venues d’autres alphabets. Ton app affiche un seul nom ; le filtre en
voit des dizaines. Quand le texte reste le même, cible un mot du texte :

```text
filter text add #SpamSlogan
```

Choisis un mot que les messages ordinaires n'utilisent pas, et teste d'abord la règle avec
`filter dryrun on`. Une règle sur un mot courant rejette aussi de vrais messages.

### Bloquer un répéteur en amont {#path}

Quand le trafic indésirable passe par un seul répéteur, bloque son préfixe : le début
de son ID, en hexadécimal (hex).

```text
filter path add a1b2
filter path list
filter stats path
```

`filter path list` affiche les préfixes que tu bloques, `filter stats path` ce
que chacun a rejeté. `filter path remove a1b2` le débloque.
Un préfixe court comme `a1` bloque aussi tous les autres répéteurs dont
l’identifiant commence par `a1`. Utilise le préfixe le plus long possible.
Jusqu’à 8 préfixes.

## Tous les réglages {#settings}

Les types de paquets se désignent par un numéro. Sur le répéteur,
`filter types` affiche les mêmes numéros avec les noms du micrologiciel, comme
`TXT_MSG` et `GRP_TXT` :

| Numéro | Type | Numéro | Type |
| --- | --- | --- | --- |
| `00` | requête | `06` | données de groupe |
| `01` | réponse | `07` | requête anonyme |
| `02` | message direct | `08` | chemin |
| `03` | accusé de réception | `09` | trace |
| `04` | annonce | `10` | multipart |
| `05` | message de groupe | `11` | contrôle |

| Commande | Ce qu'elle fait | Valeur de départ |
| --- | --- | --- |
| `filter on` / `filter off` | Active ou désactive le filtre. | désactivé |
| `filter dryrun on` / `off` | Compte les rejets mais laisse quand même tout passer. | désactivé |
| `filter hops <type> <max>` | Rejette un type qui a déjà traversé ce nombre de répéteurs, de 0 à 64. | 32 pour les messages de groupe, 8 pour le reste |
| `filter rate <type> <limit> <secs> [soft]` | Laisse passer au plus `limit` paquets d'un type par `secs`. Avec `soft`, le passage diminue progressivement de `soft` à `limit`. `0` désactive la limite. | 20 par 60 s pour les messages directs et de groupe, 10 pour les annonces, 5 pour le reste |
| `filter advert <hours>` | Laisse passer l'annonce de chaque nœud une fois par ce nombre d'heures, jusqu'à 720. `filter advert clear` oublie quels nœuds sont déjà passés. | 0 (désactivé) |
| `filter snr <dB>` / `off` | Ne relaie pas une diffusion captée sous ce rapport signal/bruit, de -30 à 20. | désactivé |
| `filter channel add <#name>` | Arrête de relayer un canal. `filter channel add hash <#name>` bloque tous les canaux qui ont le même hash. | aucun |
| `filter path add <hex>` | Rejette tout ce qui est passé par un répéteur avec ce préfixe, de 2 à 8 chiffres hex. | aucun |
| `filter sender add <name> [secs] [prob]` | Rejette les messages de groupe d'un expéditeur, sur Public et les canaux surveillés. `Bot*` correspond à tous les noms qui commencent par Bot. | aucun |
| `filter text add <word> [secs] [prob]` | Rejette les messages de groupe qui contiennent un mot, sur Public et les canaux surveillés. `^word` correspond seulement au début, `word$` seulement à la fin. | aucun |
| `filter allow add <sender> [channel]` | Fait franchir à un expéditeur toutes les règles sur l'expéditeur et le texte, jusqu'à 8. | aucun |
| `filter watch add <#name>` | Fait lire aussi ce canal aux règles sur l'expéditeur et le texte, jusqu'à 4. Public est toujours lu. `filter watch add <name> <key>` ajoute un canal privé par sa clé, en hex. | Public |
| `filter malformed on` / `off` | Rejette les messages Public vides, corrompus ou datés à plus d'une semaine d'écart (la vérification de date attend que l'horloge soit réglée). | désactivé |
| `filter age <minutes>` / `off` | Rejette les messages de groupe datés plus loin dans le passé ou dans l'avenir que cette valeur, sur Public et les canaux surveillés, de 1 à 10080. | désactivé |
| `filter hash <bytes>` | Rejette les paquets dont l'ID de chemin est plus court que cette valeur, de 1 à 3. | 1 |
| `filter reset` | Remet chaque réglage à sa valeur par défaut. | |

Chaque `add` a un `remove` et un `list`, par exemple `filter channel remove #bot`.
Dans les règles d’expéditeur et de texte, `secs` laisse passer un message par
période de ce nombre de secondes. `prob` applique la règle à cette part seulement des
correspondances, de 1 à 100. Jusqu’à 8 règles d’expéditeur et 8 règles de
texte. Les noms et les mots sont sensibles à la casse. Un nom compte au plus
15 caractères, un mot au plus 23.

Un nom ou un mot peut être un motif. `[0-9]` correspond à un chiffre. `{2,4}` répète ce qui le précède 2 à 4 fois, et `a|b` correspond à l'un ou l'autre. `.{0,6}` correspond à jusqu'à 6 caractères quelconques. Ainsi, `Bot[0-9]{2,4}` capture Bot12, Bot123 et Bot1234. Un motif ne peut pas contenir d'espace : le répéteur découpe une commande à chaque espace. Pour un espace, utilise `.{1}`, comme dans `buy.{1}now`.

Ces réglages rejettent plus que tu ne le penses peut-être :

- `filter hash 2` rejette presque tout le trafic. Par défaut, les nœuds envoient des ID de chemin de 1 octet.
- `filter age` se fie à l'horloge de ton répéteur. Règle-la avec `clock sync` depuis l'app, vérifie-la avec `clock` et commence large : `filter age 60`. Un répéteur que tu ne peux pas atteindre peut prendre l'heure des annonces qu'il entend, avec `clock mesh on`.

Chaque réglage est conservé après un redémarrage.

## Ce qu’il a rejeté {#stats}

`filter` affiche les totaux par motif :

```text
> Filter on: Blocked [ Hops: 3 | Rate: 12 | Channel: 1 | Hash: 0 | Malformed: 2 ]
```

`filter stats <topic>` affiche le détail d’un réglage. Les sujets possibles sont
`hops`, `rate`, `channel`, `hash`, `malformed`, `advert`, `snr`, `path`,
`sender`, `text`, `allow` et `age`. `filter stats top` affiche le premier octet des ID de nœud
à l’origine du plus grand nombre de rejets. Beaucoup de nœuds partagent cet octet.
`filter stats air` affiche le temps d’antenne que ton répéteur a économisé en ne relayant pas
ces paquets.

Les compteurs repartent de 0 après un redémarrage et après `clear stats`.

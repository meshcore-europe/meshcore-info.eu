---
title: Fes més resistent la xarxa
lead: La xarxa del teu voltant va lenta o és plena de brossa? Descobreix què ho causa, activa l'opció del repetidor que ho atura i avisa el teu grup local.
description: 'Inundacions i spam en una xarxa MeshCore: com reconèixer cada tipus, quina opció del repetidor ajuda, com veure una inundació i com trobar-ne l''origen.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '24d9791e'
  seeded: '2026-12-18'
  fields: {title: '33ec7ac8', lead: '780da19b', description: '1826e5e8'}
  sections: ['68ca5d36', 'c4df52b3', 'e6451420', 'f4cc9cad', '85eed9f2', 'e9193e3e', 'a3cc1a5d', '3e3554f1', '036abbc7', 'f348e208']
  blocks: ['68ca5d36', 'c9cfbe6c', 'bcb31992', 'de7f60e4', '1fa88772', '3f7df4cf', '25f34d1d', 'c3c3ea52', 'ade4303a', 'ca345747', '2bcea703', '871a7661', '2690aacf', 'a4aec3a1', 'd6da27c6', 'e8405458', 'f9150ee6', '0a314e18', '4b03ccd5', 'ff5fffa6', '695adde7', 'eba5a5b5', '836e0bac', '3497c5e8', '71c78fa1', 'a56b38b3', '6a315252', '7c84dc56', '682e08e6', '258d7a27', '67ef8637', '53af1400', '0dbebf97', 'ac0dca3c', '2d049f37', '9f055f50', 'ae90facc']
---

Els missatges arriben tard o no arriben? El canal Public s'omple de brossa? Això
és una inundació: més trànsit del que la xarxa pot suportar, enviat per error
o expressament. Busca el que veus a les taules següents. Cada fila indica
l'opció que ho atura. Activa-la al teu repetidor, el node que retransmet els
missatges. Després avisa el teu [grup local](/community/), perquè els repetidors
del teu voltant facin el mateix. Cada repetidor que descarta una inundació deixa
temps d'emissió per a tots els altres.

## Inundacions per error {#mistake}

Una inundació per error surt d'un node amb un propietari que no sap que la
provoca. S'atura quan ho descobreix. A les taules següents, un anunci és la
salutació que envia un node perquè els altres el puguin trobar.

Les opcions de les taules es basen en el que fa el firmware. No totes han aturat
encara una inundació en una xarxa real.

{{< callout type="warning" >}}
Algunes opcions d'aquesta pàgina necessiten el firmware DMC. El **MeshCore** 1.19.0
estàndard té regions, els límits de salts `flood.max.*`, la detecció de bucles i el
cicle de treball. El filtre de paquets, les regles que permeten al teu repetidor
descartar la brossa, s'inclou al **firmware DMC** de
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore). També hi trobes la
limitació per cicle de treball i el filtre del companion. Aquesta pàgina segueix la versió
de desenvolupament DMC 1.19.0.1 del 5 de desembre de 2026 (`99e4f96`). La pàgina
del [filtre de paquets](/guides/filter/#firmware) explica on trobar-la.
{{< /callout >}}

| El que veus | Què és | Què hi ajuda |
| --- | --- | --- |
| Peticions d'un sol node als repetidors, dia i nit, i una malla que va lenta durant dies | Una instal·lació de domòtica o un bot que demana l'estat als repetidors massa sovint | `filter on`. Aleshores el filtre de paquets deixa passar 5 peticions per minut. Avisa el propietari. |
| El mateix tipus de missatge en un canal, cada minut | Un bot que publica massa sovint | [Bloqueja el canal](/guides/filter/#channel) o [alenteix el remitent](/guides/filter/#sender). Avisa el propietari. |
| Missatges il·legibles a Public i a altres canals | Un node amb el firmware malmès o una configuració de ràdio incorrecta | `filter malformed on` els descarta a Public. Avisa el propietari. |
| L'anunci d'un mateix node cada pocs minuts | Un node configurat per enviar anuncis massa sovint | `filter advert 24` deixa passar l'anunci de cada node un cop al dia. `set flood.max.advert 3` limita els anuncis a 3 salts. |
| Missatges de molt lluny, amb regions que no són d'aquí | Un pont que connecta malles per internet | `set flood.max.unscoped 1`, i posa el teu repetidor només a les [regions que cobreix](/guides/settings/#traffic). |
| El mateix missatge passa una vegada i una altra, amb l'ID del teu repetidor més d'un cop a la ruta | Un repetidor que modifica paquets i els retransmet, de manera que entren en bucle | La detecció de bucles està a `minimal` per defecte. `set loop.detect moderate` descarta un bucle abans. |

## Inundacions intencionades {#purpose}

Algunes inundacions són spam: brossa enviada expressament per col·lapsar la
xarxa. El remitent canvia de nom, de clau i de camí, de manera que cap regla
sola atura la inundació.

| El que veus | Què és | Què hi ajuda |
| --- | --- | --- |
| Molts nodes nous amb noms aleatoris, cadascun amb una clau nova | Anuncis falsos | `filter rate 04 5 60` deixa passar 5 anuncis per minut. `filter advert` no hi ajuda: cada anunci ve d'una [clau nova](#forged). |
| Missatges amb text il·legible de remitents inventats, sovint amb una data de fa més d'un any | Spam de canal | `filter malformed on` els descarta a Public. `filter age 60` descarta els de data antiga a Public i als [canals vigilats](/guides/filter/#settings), i també els que tenen una data futura. |
| Fins a 200 missatges directes per minut a nodes que no existeixen, sense cap confirmació de tornada | Una inundació de missatges directes | `filter rate 02 5 60`. La teva app no mostra aquests missatges, però un observador sí. |
| Ràfegues de peticions d'un sol node a desenes d'altres | Spam de peticions | Amb `filter on`, el filtre de paquets deixa passar 5 peticions per minut. |
| Un missatge torna entre 10 i 20 minuts després, amb gairebé la mateixa ruta | Repetició: una còpia enviada de nou | Un repetidor recorda els últims 160 paquets que ha vist, així que en una malla amb molt trànsit una còpia posterior torna a passar. `filter age` descarta un missatge de grup més antic del que permets. |
| Missatges de Public enviats de nou amb un remitent inventat, de vegades amb una data antiga | Spam d'eco | `filter age 60`. `filter malformed on` també descarta una data desfasada més d'una setmana. |
| Un missatge cada pocs segons a diversos canals, cada cop d'un nom nou, amb preguntes normals | Una onada de bots | `filter rate 05 10 60`, i [bloqueja els canals](/guides/filter/#channel) que la teva zona no fa servir. Cada nom és nou, així que les [regles de remitent](#forged) no l'aturen. |

Al companion, el node des d'on escrius, no hi configures res contra el spam: la configuració d'aquesta guia és per a repetidors. No responguis al spam, perquè cada resposta gasta temps d'emissió de tothom qui tens al voltant. La pàgina Canals del [MeshCore Analyzer](https://meshcore-analyzer.eu/) marca el spam i té un botó per amagar-lo.

## Què ha funcionat {#worked}

Els grups locals han aturat inundacions amb aquests passos:

1. **Avisa el propietari.** Una inundació per error s'atura quan el propietari ho
   sap. Envia-li un missatge amable.
2. **No reaccionis a la xarxa.** Una resposta mostra a qui envia l'spam que funciona.
3. **Demana observadors.** Un observador és un node que informa per MQTT de cada
   paquet que sent. Com més observadors tinguis a prop, abans veuràs per on entra
   una inundació. Converteix el teu repetidor en un observador amb
   [MQTT al teu observador](/guides/mqtt/).
4. **Troba l'origen.** Els observadors situen el remitent en una zona. L'últim
   quilòmetre el fa la gent a peu amb una ràdio. Consulta
   [Troba l'origen](#source).
5. **Mobilitza el teu grup local.** Un repetidor amb les opcions correctes ajuda.
   Tots els repetidors de la zona junts aturen una inundació. El teu
   [grup local](/community/) aconsegueix que cada propietari activi l'opció.

## Remitents i camins inventats {#forged}

El remitent escriu aquestes parts d'un paquet, i res no les comprova:

- **El nom del remitent.** En un missatge de canal, el nom forma part del text.
  Qualsevol persona amb la clau del canal pot escriure-hi qualsevol nom.
- **L'inici del camí.** Cada repetidor afegeix el seu ID al final del camí. Res no
  comprova els ID que ja hi havia, així que un remitent pot començar el camí amb
  ID inventats. El final del camí és real.

{{< forged-path >}}

Per això `filter sender` i `filter path` només aturen un remitent fins que canvia
de nom o de ruta. Si una part del nom o del text no canvia, una regla
sobre aquesta part continua vigent: consulta
[Un remitent que canvia de nom](/guides/filter/#changing-name). Un [bloqueig de ruta](/guides/filter/#path) també descarta el
trànsit real del repetidor que hi té l'ID. Els límits de ritme, els límits de salts,
les comprovacions d'antiguitat i de paquets malformats, els bloquejos de canal, les regions i el cicle de treball
continuen funcionant.

## Opcions per a qualsevol inundació {#always}

Aquestes opcions ajuden tot el que s'envia per inundació a la malla:

- **Cicle de treball al 10%.** Així el teu repetidor mai no transmet més del que
  permet la llei, arribi el que arribi. La
  [guia del repetidor](/repeater-guide/#duty-cycle) ho explica.
- **Regions i límits de salts.** Una regió és la zona on es queda un missatge. Un
  repetidor només retransmet missatges de les regions que té, i `flood.max.*`
  manté el trànsit a prop. Trobaràs totes dues coses a
  [Redueix el trànsit](/guides/settings/#traffic).
- **El filtre de paquets per a un repetidor molt actiu.** Les
  [opcions predefinides](/guides/filter/#busy) redueixen a la meitat els missatges
  de grup i els anuncis. Prova-les primer en [dry-run](/guides/filter/#dryrun):
  aquest mode només compta el que descartaria.
- **El filtre del companion, al firmware DMC.** El teu companion, el node des del
  qual envies missatges, evita que la brossa arribi a la teva aplicació. Amaga els
  missatges malmesos i antics, i els que bloquegis per repetidor, remitent o
  paraula. Una regla de remitent o de paraula només t'amaga el missatge a
  tu; els altres el continuen rebent.

### Limitació per cicle de treball {#gate}

Al firmware DMC, pots fer que el teu repetidor doni prioritat a la seva regió
quan està molt ocupat. Quan ha transmès durant més del 35% de l'últim minut, deixa
de retransmetre missatges sense regió. Si continua ocupat, després descarta la
regió més àmplia, nivell a nivell. La seva regió sempre passa. Això només funciona
si has configurat regions al teu repetidor. Activa-ho i comprova-ho:

```text
set dc.gate on
get dc.gate.status
```

{{< dc-gate >}}

El que descarta no apareix a `filter stats`. Quan el repetidor torna a estar
tranquil, les regions tornen, primer la més interna. Això comença per
sota del 25%: el llindar del 35% menys un marge de 10. Canvia'ls amb
`set dc.gate.thresh` i `set dc.gate.hyst`. Mantén el marge per sota del llindar,
o les regions no tornaran mai. En una subbanda de l'1%, un llindar de 10 a 15
va millor.

## Veure una inundació {#see}

La teva aplicació només mostra el que t'arriba. Només un observador sent una
inundació de missatges directes a nodes que no existeixen. Cada observador informa
al [MeshCore Analyzer](https://meshcore-analyzer.eu/), on tothom ho pot veure.
Converteix el teu repetidor en un observador amb
[MQTT al teu observador](/guides/mqtt/).

A l'Analyzer, mira cada còpia d'un paquet. El seu camí sol mostrar d'on ve. Qui
provoca la inundació pot començar el camí amb [ID inventats](#forged), així que
els primers ID no t'indiquen res. Però cada còpia porta el mateix inici inventat.
La còpia amb el camí més curt ha passat per menys repetidors reals, així que s'ha
sentit més a prop del remitent.

{{< copies >}}

Als Països Baixos, [MC Spam Detector](https://mc-spamdetector.nl/) mostra
si ara mateix hi ha una inundació en curs i en llista les anteriors.

Al teu repetidor, `filter stats` mostra el que ha descartat el filtre de paquets.
`filter stats top` mostra el primer byte dels ID de node responsables de la majoria
de descarts. Molts nodes comparteixen aquest byte, així que redueix la cerca però
no identifica el remitent.

## Troba l'origen {#source}

Quan una inundació torna una vegada i una altra:

1. **Segueix els camins.** Llegeix un camí des del final: els últims ID són els
   repetidors per on ha passat la inundació. El primer ID real és a prop de l'origen;
   els anteriors poden ser [inventats](#forged).
2. **Delimita la zona.** Diversos observadors que senten el mateix paquet situen el
   remitent en una zona. El
   [Localizer](https://meshcore-analyzer.eu/#localizer) la calcula a partir
   dels repetidors que l'han sentit.
3. **Fes l'últim quilòmetre a peu.** Els repetidors només senten l'origen al límit
   del seu abast, així que l'últim tram el fa la gent a peu.
   [Mesh-Hunter](https://mesh-hunter.eu/) s'aparella amb el teu companion i registra
   cada paquet que sent amb la teva posició GPS. Diverses persones que caminen
   alhora el troben abans.
4. **Avisa el teu [grup local](/community/).** Els seus membres veuen una part més
   gran de la xarxa, decideixen què es fa després i contacten amb qui inunda
   expressament.

## Afegeix el que has vist {#add}

T'ha afectat una inundació que no surt en aquestes taules? Alguna opció n'ha aturat
una? Explica'ns-ho a [Discord](https://discord.meshcore-info.eu/): què has vist i què
has activat. Ho afegim a la pàgina.

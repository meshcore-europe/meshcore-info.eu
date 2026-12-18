---
title: Quan no hi ha electricitat durant dies
lead: MeshCore no necessita internet ni corrent de la xarxa, però només si el configures abans que se'n vagi la llum. Què has de preparar ara, i com fer servir la malla mentre no hi ha corrent.
description: 'Prepara MeshCore per a un tall de corrent llarg: carrega i prova el teu companion, coneix el canal del teu grup local, mantén el teu repetidor en marxa amb bateria o amb energia solar i envia menys missatges mentre no hi hagi corrent.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Un companion i un repetidor amb bateria continuen transmetent missatges quan
no hi ha corrent ni internet. Això només funciona si ho prepares tot
abans. Durant un tall de corrent no pots descarregar una app, buscar un
canal ni comprar una placa. Aquesta pàgina es basa en el firmware 1.19.0
de MeshCore.

{{< callout type="warning" >}}
MeshCore no és un servei d'emergències. Si estàs en perill, truca al 112. Ningú
sap si la malla a prop teu transmetrà un missatge en cas de crisi: depèn dels
repetidors del teu voltant, de les seves bateries i del trànsit.
{{< /callout >}}

## Abans que marxi el corrent {#before}

- **Configura ara el teu companion.** Un companion és el node des d'on envies
  missatges, vinculat amb el teu mòbil. L'app de MeshCore s'hi connecta per
  Bluetooth, sense internet. Instal·la-hi el firmware, fes la vinculació i
  configura avui el [preset](/guides/settings/) de la teva zona.
- **Desa els teus contactes i canals.** Afegeix com a contactes les persones
  amb qui vols parlar, i uneix-te als canals locals. Durant el tall de corrent
  no hi ha cap web on buscar-los.
- **Posa't d'acord amb la gent de casa sobre un canal.** Tria un canal i una hora per
  consultar-lo, per exemple cada hora en punt. Apunta-ho en un paper.
- **Coneix el teu grup local.** El teu [grup local](/community/) sap quins
  repetidors tenen bateria, i potser té un canal per a això. Pregunta-ho ara.
- **Carrega-ho i mantén-ho carregat.** Tingues una bateria externa per al mòbil
  i el companion, i carrega'ls tots dos cada mes. Comprova quant de temps
  funciona el companion amb una càrrega.
- **Prova-ho.** Un cop al mes, envia un missatge a algú que viu a uns quants
  carrers d'aquí. Així saps que funciona abans de necessitar-ho.

## El teu repetidor {#repeater}

Un repetidor reenvia els missatges per a tothom. Si va connectat a la xarxa
elèctrica, s'atura quan marxa el corrent. Perquè continuï funcionant:

- **Posa-hi una bateria.** Preveu com a mínim de 5 a 7 dies sense sol. La
  [guia del repetidor](/repeater-guide/#power) explica com mesurar el consum
  i dimensionar la bateria i el panell.
- **Activa l'estalvi d'energia.** Amb `powersaving on`, el repetidor dorm
  entre paquets.
- **Fes que el rellotge aguanti.** Un repetidor sense mòdul de rellotge perd
  l'hora a cada tall de corrent. Amb `clock sync` des del mòbil, la tornes a
  ajustar.

## Mentre no hi ha corrent {#during}

- **Envia menys.** Cada repetidor que sent el teu missatge el torna a enviar,
  i tots comparteixen el temps d'emissió. Fes missatges curts i no repeteixis
  un missatge que encara no ha rebut resposta.
- **Queda't a la teva regió.** Envia a la
  [regió](/guides/settings/#traffic) més petita que arribi a les persones a qui
  escrius.
- **Estalvia les bateries.** Abaixa la brillantor de la pantalla del mòbil i
  consulta la malla a les hores acordades, no tot el dia.
- **Compta que hi haurà buits.** Els [mapes de cobertura](/map/) i els analitzadors
  necessiten internet, així que deixen de funcionar. Un repetidor que es queda
  sense bateria surt de la malla, i llavors els missatges poden agafar una altra
  ruta o no arribar.

## Què més necessites {#else}

MeshCore transmet missatges de text curts. No substitueix una ràdio per
seguir les notícies ni una línia telefònica amb els serveis d'emergència. El
teu govern et diu què més has de tenir a casa, com ara
[Denk vooruit](https://www.denkvooruit.nl) als Països Baixos i el
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html)
a Alemanya.

Les [directrius sobre la preparació de la població](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
de la Comissió Europea, de novembre de 2026, proposen que un pla familiar
expliqui com et poses en contacte amb la família i els amics quan les xarxes
mòbils no funcionen. La malla pot ser una manera de fer-ho, un cop l'hagis
provat des de casa. Les directrius no esmenten cap ràdio de malla.

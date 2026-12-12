---
title: Pakeisk savo raktą
lead: Viešasis raktas yra tavo mazgo tapatybė. Duok retransliatoriui raktą su laisvu prefiksu arba perkelk kompaniono raktą į naują plokštę.
description: 'Kaip pakeisti MeshCore mazgo viešąjį raktą: nustatyk naują raktą retransliatoriui per USB arba importuok raktą į kompanioną programėlėje. Taip pat sužinosi, kas pasikeičia tavo kontaktams. Patikrinta su programine įranga 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Šis puslapis aprašo MeshCore programinę įrangą 1.19.0. Skirtingose programėlės
versijose meniu pavadinimai gali šiek tiek skirtis.

Kiekvienas mazgas turi privatųjį ir viešąjį raktą. Jie sukuriami atsitiktinai,
kai pirmą kartą įrašai mazgo programinę įrangą. Viešasis raktas yra mazgo
tapatybė: kontaktai jį atpažįsta pagal šį raktą. Maršrute retransliatorius
nurodomas pirmaisiais rakto baitais, vadinamuoju *prefiksu*.

**Kitiems naujas raktas reiškia naują mazgą.** Kontaktai, kurie žinojo senąjį
raktą, tavęs nebepasieks. Po pakeitimo išsiųsk flood skelbimą, kad jie galėtų
tave vėl pridėti.

## Sukurk raktą {#make}

Puslapyje [Generuok raktą](/guides/keygen/) raktą sukursi savo naršyklėje, su
pasirinktu prefiksu. Pasirink tokį, kurio nenaudoja joks netoliese esantis
retransliatorius.

## Retransliatoriuje arba kambario serveryje {#repeater}

Prisijunk per USB ir atsidaryk [nuoseklųjį terminalą](/firmware/console/):

1. Komanda `get prv.key` parodo dabartinį privatųjį raktą. Išsisaugok jį saugioje vietoje.
2. Komanda `set prv.key <key>` nustato naują raktą.
3. Po komandos `reboot` naujas raktas pradeda veikti.

## Kompanione {#companion}

Prieš ką nors keisdamas, programėlėje eksportuok kompaniono privatųjį raktą.
Tada naują raktą importuok programėlės nustatymuose.

Tais pačiais žingsniais tapatybę perkelsi į naują plokštę: eksportuok raktą iš
senojo kompaniono ir importuok jį naujajame. Tada kontaktai tave pasieks kaip
anksčiau.

## Saugok savo raktą {#safe}

Kas turi tavo privatųjį raktą, gali siųsti žinutes tavo vardu. Niekam jo
neduok ir nerodyk jo ekrano nuotraukose.

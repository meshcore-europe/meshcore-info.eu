---
title: Zmeň svoj kľúč
lead: Tvoj verejný kľúč je identita tvojho uzla. Repeateru môžeš dať kľúč s voľným prefixom alebo presunúť kľúč svojho companionu na novú dosku.
description: 'Zmena verejného kľúča uzla MeshCore: nový kľúč na repeateri cez USB alebo import kľúča do companionu v aplikácii, a čo sa zmení pre tvoje kontakty. Overené na firmvéri 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-12'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Táto stránka vychádza z firmvéru MeshCore 1.19.0. Názvy menu sa môžu
medzi verziami aplikácie trochu líšiť.

Každý uzol má súkromný kľúč a verejný kľúč. Oba vzniknú náhodne, keď uzol
prvýkrát flashneš. Verejný kľúč je identita uzla: kontakty uzol poznajú podľa tohto kľúča.
Cesta označuje repeater podľa jeho prvých bajtov, teda podľa *prefixu*.

**Pre všetkých ostatných je nový kľúč nový uzol.** Kontakty, ktoré poznali starý kľúč,
ťa už nezastihnú. Potom pošli flood advert, aby si ťa mohli znova pridať.

## Vytvor kľúč {#make}

V nástroji [Vygeneruj kľúč](/guides/keygen/) si vytvoríš kľúč priamo v prehliadači,
s prefixom, ktorý si zvolíš. Vyber taký, ktorý nepoužíva žiadny repeater v tvojom okolí.

## Na repeateri alebo room serveri {#repeater}

Cez USB v [sériovej konzole](/firmware/console/):

1. Príkazom `get prv.key` zobrazíš aktuálny súkromný kľúč. Ulož si ho na bezpečné miesto.
2. Príkazom `set prv.key <key>` nastavíš nový kľúč.
3. Príkazom `reboot` zmenu aktivuješ.

## Na companione {#companion}

Skôr než čokoľvek zmeníš, exportuj v aplikácii súkromný kľúč svojho companionu.
Potom importuj nový kľúč v nastaveniach aplikácie.

Rovnakým postupom presunieš svoju identitu na novú dosku: exportuj kľúč zo
starého companionu a importuj ho do nového. Kontakty ťa potom zastihnú ako predtým.

## Chráň svoj kľúč {#safe}

Ktokoľvek s tvojím súkromným kľúčom môže posielať správy tvojím menom. Nikomu ho nedávaj
a neukazuj ho ani na snímke obrazovky.

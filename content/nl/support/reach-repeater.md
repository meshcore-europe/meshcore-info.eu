---
title: Een repeater bereiken
lead: 'Je bereikt een repeater via de mesh, vanaf je companion: je logt in met het wachtwoord en leest de status. Via Bluetooth maak je geen verbinding met een repeater.'
description: 'Verbinding maken met een MeshCore-repeater: log via de mesh in vanuit de app als gast of beheerder, controleer of hij antwoordt en volg de route ernaartoe. Gecontroleerd met firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '394d122b'
  seeded: '2026-12-28'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '9b5a2e98', '132ddc0b', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', 'a7f85cc4', '52d278f6', 'd47efac6', '2dd5c78f', 'df304104', '9e32cba7', '0dfff463', '4d146221']
---

Deze pagina gaat uit van MeshCore-firmware 1.19.0. Menunamen kunnen per appversie
iets verschillen.

Een repeater heeft geen Bluetooth. Je bereikt hem via de mesh of via een kabel:

- **Via de mesh**, vanuit de app op je companion. Dat werkt overal waar de
  mesh komt.
- **Via USB**, met een kabel, in de [seriële console](/firmware/console/).

## Inloggen via de mesh {#login}

1. Zoek de repeater in je contacten. Hij verschijnt zodra zijn advert je heeft
   bereikt. Repeaters sturen er elke 47 uur een.
2. Open hem en log in.
   - Als **gast**, met het gastwachtwoord, of zonder als er geen is. Je leest
     dan de status en de buren.
   - Met het **alleen-lezenwachtwoord**, als de eigenaar er een heeft ingesteld.
     Je leest dan ook de sensoren. Repeaters hebben dit wachtwoord sinds 1.19.
   - Als **beheerder**, met het beheerderswachtwoord. Je wijzigt dan ook de instellingen.
     Zie [een repeater beheren](/support/manage-repeater/).
3. Ben je ingelogd, vraag dan de status op: de accu, hoe lang hij al aanstaat
   en hoeveel pakketten hij heeft verstuurd en gehoord.

Elk verzoek is verkeer op de mesh. Log in als je het nodig hebt, niet volgens
een vast schema.

## Controleren of hij antwoordt {#ping}

Een antwoord op je login is de controle: de repeater heeft jou gehoord en jij
hem. Krijg je geen antwoord, dan kwam een van de twee niet door. Probeer het
opnieuw vanaf een hogere plek, of controleer de route hieronder.

**Volg de route.** Vanuit de app stuur je een trace langs de route naar een
contact. Elke repeater onderweg voegt toe hoe goed hij de vorige hoorde. Zo zie
je welke hop zwak is.

**Lees de getallen.** De waarde per hop is de SNR in dB: hoe ver het signaal boven of onder de ruis lag. LoRa leest een signaal onder de ruis nog. De firmware rekent met -10 dB als laagste SNR op SF8 en -7.5 dB op SF7, en beoordeelt een hop 10 dB boven die grens als zeker. Een hop op 0 dB of hoger op SF8 is dus goed. Een hop bij de grens laat berichten vallen.

## Van wie is hij? {#owner}

Een repeater is van de persoon die hem heeft neergezet. Je vindt die op 3 manieren:

- **Op de MeshCore Analyzer.** Zoek de repeater op naam op [meshcore-analyzer.eu](https://meshcore-analyzer.eu/). Op zijn pagina staat wanneer hij voor het laatst is gehoord. Een eigenaar die de repeater daar heeft geclaimd, staat op de pagina. Anders staat er dat hij niet geclaimd is.
- **Op de repeater.** Een eigenaar kan contacttekst op de repeater opslaan, en andere nodes kunnen die tekst via de mesh opvragen.
- **Via de lokale groep.** Vraag het de [lokale groep](/community/) van het gebied, en noem de repeater.

Beheer je zelf een repeater? Met `set owner.info <text>` sla je op hoe je te bereiken bent, in hoogstens 119 tekens. Claim je repeater ook op de Analyzer.

## Hij antwoordt niet {#fails}

- **Het wachtwoord klopt niet.** Op een fout wachtwoord antwoordt een repeater
  helemaal niet. Het lijkt dan alsof hij buiten bereik is.
- **Hij is buiten bereik.** Zie
  [geen nodes of contacten](/support/no-nodes/#reach) om een repeater binnen
  bereik te vinden.
- **De route ernaartoe is verbroken.** Reset in de app het pad naar de
  repeater. De volgende login gaat dan via flood.

Volgende stap: [een repeater beheren](/support/manage-repeater/).

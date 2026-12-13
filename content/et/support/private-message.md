---
title: Saada privaatsõnum
lead: 'Ava kontakt ja kirjuta. Sõnumit saab lugeda ainult see inimene: see on otsast lõpuni krüpteeritud ja rakendus näitab, millal see kohale jõudis.'
description: 'Saada privaatne MeshCore''i sõnum (otsesõnum): ava kontakt ja kirjuta, vaata, millal see kohale jõudis ja mida teha, kui ei jõudnud. Kontrollitud püsivara 1.19.0 põhjal.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '84f28bf0'
  seeded: '2026-12-12'
  fields: {title: '06d6ad69', lead: '9694b25d', description: 'e8dd93f7'}
  sections: ['4540cad4', 'd3d493b0', '8bcdfc98', 'c26b7b75']
  blocks: ['587fe5be', 'e469a54c', '793b71d0', 'cdc84c48', '954af594', '32fca9b3', 'ddd00071', '35ba6c14', '71af397b', '0bc49614', '0dcfcae6']
---

See leht põhineb MeshCore'i püsivaral 1.19.0. Menüüde nimed võivad
rakenduse versiooniti veidi erineda.

Privaatsõnum ehk otsesõnum läheb ühele kontaktile. Kanalisõnum läheb
kõigile, kellel see kanal on.

## Saada sõnum {#send}

1. Mõlemal peab teine olema kontaktide hulgas. Vaata lehte
   [kontakti lisamine](/support/add-contact/).
2. Ava rakenduses kontakt ja kirjuta oma sõnum.
3. Saada see. Rakendus märgib sõnumi, kui teine pool kinnitab, et see jõudis kohale.

Sõnumit saab lugeda ainult see kontakt: see on otspunktkrüpteeritud. Teel olevad
repiitrid edastavad selle lugemata.

## Kuidas sõnum tee leiab {#route}

Sinu esimene sõnum kontaktile läheb üleujutusena: iga repiiter, mis seda kuuleb, saadab
selle edasi. Kinnitus toob tagasi teekonna, mida mööda sõnum liikus. Sinu järgmised sõnumid
liiguvad sama teekonda mööda ja edasi saadavad neid ainult selle teekonna repiitrid.

Kui teekond katkeb, saadab rakendus sõnumi uuesti. Vaikimisi läheb viimane katse
üleujutusena. Seejärel asendab uus teekond vana. Selle kontakti teekonna saad
rakenduses ka ise lähtestada.

## Sõnum ei jõua kohale {#fails}

Kui sõnumil pole kinnitust, ei jõudnud see teise pooleni või kinnitus kadus tagasiteel.
Põhjused leiad tõenäosuse järjekorras lehelt
[sõnumid ei jõua kohale](/support/messages/#direct).

Edasi: [repiitrini jõudmine](/support/reach-repeater/).

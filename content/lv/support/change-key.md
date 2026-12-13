---
title: Nomaini savu atslēgu
lead: Tava publiskā atslēga ir tava mezgla identitāte. Piešķir retranslatoram atslēgu ar brīvu prefiksu vai pārnes sava companion atslēgu uz jaunu plati.
description: 'Kā nomainīt MeshCore mezgla publisko atslēgu: iestatīt retranslatoram jaunu atslēgu caur USB vai importēt atslēgu companion lietotnē, un kas mainās taviem kontaktiem. Pārbaudīts ar programmaparatūru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'de06bacd'
  seeded: '2026-12-13'
  fields: {title: 'c951bc88', lead: 'beb967e9', description: '01b306a0'}
  sections: ['a0f958c3', 'e0802be1', 'f4cc44b4', 'bb4fd7de', 'fbfa86b4']
  blocks: ['587fe5be', 'af3dd8bd', '5e371dde', '21f366d3', '04153a90', 'c90a360d', '952b62ac', '34c936b3', '148369f6', '1e5f3b9a', 'd749a9e1', '5c32bc99', '95bf86ce']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0. Dažādās lietotnes versijās
izvēlņu nosaukumi var nedaudz atšķirties.

Katram mezglam ir privātā atslēga un publiskā atslēga. Tās izveidojas nejauši,
kad tu pirmo reizi ieraksti mezglā programmaparatūru. Publiskā atslēga ir mezgla
identitāte: kontakti to atpazīst pēc šīs atslēgas. Ceļā retranslatoru apzīmē tā
atslēgas pirmie baiti, *prefikss*.

**Jauna atslēga visiem citiem nozīmē jaunu mezglu.** Kontakti, kas zināja veco
atslēgu, vairs nevar tevi sasniegt. Pēc tam nosūti flood advert, lai viņi varētu
tevi pievienot no jauna.

## Izveido atslēgu {#make}

Ar rīku [Ģenerēt atslēgu](/guides/keygen/) tu izveido atslēgu savā pārlūkā,
ar prefiksu, ko izvēlies pats. Izvēlies prefiksu, ko neizmanto neviens
retranslators tavā tuvumā.

## Retranslatorā vai room server {#repeater}

Pievienojies caur USB un atver [seriālo konsoli](/firmware/console/):

1. Ar `get prv.key` tu redzi pašreizējo privāto atslēgu. Saglabā to drošā vietā.
2. Ar `set prv.key <key>` tu iestati jauno atslēgu.
3. Ar `reboot` tu restartē mezglu, un jaunā atslēga stājas spēkā.

## Savā companion {#companion}

Pirms kaut ko maini, eksportē lietotnē sava companion privāto atslēgu.
Pēc tam importē jauno atslēgu lietotnes iestatījumos.

Ar tiem pašiem soļiem tu pārnes savu identitāti uz jaunu plati. Eksportē
atslēgu no vecā companion un importē to jaunajā. Tad tavi kontakti tevi sasniedz
tāpat kā līdz šim.

## Glabā savu atslēgu drošībā {#safe}

Ikviens, kam ir tava privātā atslēga, var sūtīt ziņas tavā vārdā. Nedalies ar
to un neiekļauj to ekrānuzņēmumā.

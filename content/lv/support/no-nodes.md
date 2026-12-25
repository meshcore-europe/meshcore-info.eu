---
title: Neredzu nevienu mezglu vai kontaktu
lead: Tavs companion ir ieslēgts, lietotne ir savienota, bet kontaktu saraksts paliek tukšs. Pārbaudi šīs 4 lietas, sākot ar ticamāko.
description: MeshCore nerāda nevienu mezglu vai kontaktu? Pārbaudi radio priekšiestatījumu, nosūti flood advert, atrodi retranslatoru sasniedzamības zonā un pārbaudi pulksteni. Pārbaudīts ar programmaparatūru 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '269e2e62'
  seeded: '2026-12-25'
  fields: {title: 'f2065b3e', lead: 'c6cf143e', description: '9a6d88cf'}
  sections: ['83a99ea7', 'c9471222', '2697fe93', 'e7d1fd3c', '0e4e6163', 'eb515a45']
  blocks: ['83a99ea7', '55d07a06', '581cdc25', 'b48d4393', '7b901d1b', '2b8e3c89', '7b43ed6d', 'cdf7970e', '51486804', 'c545c4d1', 'd8fb9e38', 'ec98b4ee', '7a403f9b', '198356de', 'ed578a03']
---

Šī lapa atbilst MeshCore programmaparatūrai 1.19.0.

## 1. Pārbaudi savu priekšiestatījumu {#preset}

Divi mezgli dzird viens otru tikai tad, ja tiem ir vienāda frekvence, joslas platums,
izkliedes koeficients un kodēšanas ātrums. Kopā tie veido radio priekšiestatījumu.
Ja kaut viens atšķiras, tavs mezgls nedzird neko, lai cik tuvu būtu pārējie.

Atrodi sava reģiona priekšiestatījumu sadaļā [iestatījumi tavam reģionam](/guides/settings/)
un iestati lietotnē to pašu. Ar priekšiestatījuma nosaukumu vien nepietiek: pārbaudi
visas 4 vērtības.

## 2. Nosūti advert {#advert}

Ar advert mezgls paziņo mesh tīklam savu nosaukumu un atslēgu. Companion ir mezgls,
no kura tu sūti ziņas. Tas nosūta advert tikai tad, kad tu lietotnē nospied advert pogu.
Izvēlies flood advert: retranslatori to pārsūta tālāk, tāpēc par tevi uzzina arī
attālāki mezgli, un to atbildes nonāk atpakaļ pie tevis.

Retranslatori paši sūta flood advert, bet pēc noklusējuma tikai ik pēc 47 stundām, un daži īpašnieki to izslēdz. Tavs saraksts var palikt tukšs 2 dienas pēc pievienošanās. Lai retranslatoru ieraudzītu ātrāk, palūdz īpašniekam vai savai [vietējai grupai](/community/) nosūtīt advert.

## 3. Atrodi retranslatoru sasniedzamības zonā {#reach}

Tavs companion ziņas tālāk nepārsūta. Ja darbības zonā nav retranslatora, tu dzirdi tikai
radio sev tuvumā. Telpās sienas samazina darbības attālumu.

- Iznes mezglu ārā vai pie augsta loga un vēlreiz nosūti flood advert.
- Apskati [kartes](/map/), lai atrastu retranslatorus sev tuvumā, vai pajautā savai
  [vietējai grupai](/community/), kur ir tuvākais retranslators.
- Pārbaudi, vai antena ir pieskrūvēta. Radio var sabojāties, ja tas raida bez antenas.

## 4. Ļauj lietotnei pievienot jaunus kontaktus {#auto-add}

Lietotnē ir iestatījums, ar kuru tā pati pievieno jaunus kontaktus. Ja tas ir izslēgts,
mezgli, kurus tu dzirdi, tavā sarakstā nenonāk. Turklāt lietotne pievieno tikai mezglus
savas lēcienu robežas ietvaros. Pārbaudi abus lietotnes iestatījumos.

## Pārbaudi arī {#also}

**Kontaktam norādīts "pēdējo reizi redzēts" pirms vairākām dienām, lai gan tas ir aktīvs.**
Vienam no 2 mezgliem ir nepareizs laiks. Companion ņem laiku no tava telefona.
Retranslatoram vai room server laiku iestata tā īpašnieks: ar `clock sync` attālinātās
pieteikšanās sesijā vai ar `time` caur USB.

**Joprojām nekas?** Pajautā savai [vietējai grupai](/community/) vai apskati citas
[problēmas](/support/).

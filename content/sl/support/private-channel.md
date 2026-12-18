---
title: Ustvari zasebni kanal
lead: Zasebni kanal je skupinski klepet za ljudi, ki jih izbereš. Ustvari ga v aplikaciji, deli njegov ključ z njimi in samo oni ga lahko berejo.
description: 'Ustvari zaseben kanal MeshCore: ustvari ga v aplikaciji, deli ključ kot kodo QR, dodaj kanal, ki ga je nekdo delil s tabo, in preveri, kaj drugi še vidijo od njega. Preverjeno z vdelano programsko opremo 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Ta stran temelji na vdelani programski opremi MeshCore 1.19.0. Imena menijev se lahko med različicami aplikacije nekoliko razlikujejo.

Kanal sestavljata ime in ključ. Javni kanal in kanali s ključnikom, kot je
`#utrecht`, imajo ključ, ki ga lahko pozna vsak. Zasebni kanal dobi naključni
ključ in sporočila lahko berejo le ljudje, ki jim ga daš.

## Ustvari kanal {#make}

1. V aplikaciji odpri kanale in tapni gumb za dodajanje kanala.
2. Izberi, da ustvariš zasebni kanal, in mu daj ime.
3. Aplikacija zanj ustvari naključni ključ. V njem lahko takoj pošiljaš sporočila.

Ime je le oznaka na tvojem lastnem vozlišču. Ključ določa, kdo bere kanal, zato sta dva zasebna kanala z enakim imenom še vedno dva kanala.

## Deli ključ {#share}

Odpri kanal in ga deli. Aplikacija pokaže kodo QR z imenom in
ključem.

- **Pokaži kodo QR** ljudem, ki jih želiš v kanalu, na primer na
  [srečanju](/meetings/).
- **Ključ pošlji** le prek klepeta, ki mu zaupaš, ali kot zasebno sporočilo
  po mreži. Nikoli ga ne objavi v kanalu, v skupinskem klepetu ali na forumu.

Vsak, ki ima ključ, lahko kanal bere in v njem piše ter ključ deli naprej.
Ključa ne moreš vzeti nazaj. Če želiš nekoga izključiti, ustvari nov kanal
in njegov ključ deli le z drugimi.

## Dodaj kanal, ki ga je nekdo delil {#add}

1. V aplikaciji odpri kanale in tapni gumb za dodajanje kanala.
2. Skeniraj kodo QR ali izberi pridružitev zasebnemu kanalu ter vpiši ime in
   ključ.
3. Sporočila v kanalu se prikazujejo od zdaj naprej. Tistih, ki so bila poslana prej, ne dobiš.

Vozlišče ima stalno število mest za kanale, na večini plošč od 8 do 40. Ko so vsa zasedena, odstrani kanal, ki ga ne uporabljaš več.

## Kdo ga lahko bere {#who}

Sporočilo lahko preberejo le vozlišča, ki imajo ključ. Repetitorji ga posredujejo, ne da bi ga prebrali, tako kot pri [zasebnem sporočilu](/support/private-message/).

Kaj drugi še vedno vidijo in kaj [opazovalci](/network/) sporočajo zemljevidom:

- da je bilo sporočilo v kanalu poslano, kdaj in prek katerih repetitorjev;
- 1-bajtni namig ključa, ki je veliko prekratek, da bi iz njega kdo ugotovil ključ.

Ne vidijo imena kanala, besedila niti tega, kdo ga je napisal.

V kanalu ime ni dokaz. Vsak, ki ima ključ, lahko piše pod katerim koli imenom.
Zato za vse, kar sme reči le ena oseba, uporabi
[zasebno sporočilo](/support/private-message/).

Sporočilo v kanalu se vedno širi s poplavljanjem, zato zaseda eter na celotnem območju.
Piši kratka sporočila.

Naprej: [dosezi repetitor](/support/reach-repeater/).

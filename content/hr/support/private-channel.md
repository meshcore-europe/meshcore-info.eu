---
title: Napravi privatni kanal
lead: Privatni kanal je grupni chat za ljude koje sam odabereš. Napraviš ga u aplikaciji, podijeliš njegov ključ s njima i samo ga oni mogu čitati.
description: 'Napravi privatni MeshCore kanal: stvori ga u aplikaciji, podijeli ključ kao QR kod, dodaj kanal koji ti je netko podijelio i saznaj što drugi ipak vide. Provjereno na firmwareu 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Ova stranica prati MeshCore firmware 1.19.0. Nazivi izbornika mogu se malo
razlikovati među verzijama aplikacije.

Kanal se sastoji od imena i ključa. Public i hashtag kanali, poput
`#utrecht`, imaju ključ koji svatko može znati. Privatni kanal dobiva nasumičan
ključ. Kanal mogu pratiti samo ljudi kojima daš taj ključ.

## Napravi kanal {#make}

1. U aplikaciji otvori kanale i dodirni gumb za dodavanje.
2. Odaberi izradu privatnog kanala i daj mu ime.
3. Aplikacija za njega stvara nasumičan ključ. Odmah možeš pisati u njemu.

Ime je samo oznaka na tvom čvoru. Ključ određuje tko čita kanal, pa su dva
privatna kanala s istim imenom i dalje dva kanala.

## Podijeli ključ {#share}

Otvori kanal i podijeli ga. Aplikacija prikazuje QR kod s imenom i
ključem.

- **Pokaži QR kod** ljudima koje želiš u kanalu, na primjer na
  [susretu](/meetings/).
- **Pošalji ključ** samo kroz chat kojem vjeruješ ili kao izravnu poruku
  preko mesha. Nikad ga ne objavljuj u kanalu, grupnom chatu ili na forumu.

Svatko tko ima ključ može čitati kanal i pisati u njemu. Može i dati ključ
dalje. Ključ ne možeš povući. Ako nekoga želiš isključiti, napravi novi kanal
i podijeli njegov ključ samo s ostalima.

## Dodaj kanal koji je netko podijelio s tobom {#add}

1. U aplikaciji otvori kanale i dodirni gumb za dodavanje.
2. Skeniraj QR kod ili odaberi pridruživanje privatnom kanalu pa upiši ime i
   ključ.
3. Od sada vidiš poruke u kanalu. Ranije poslane poruke ne dobivaš.

Čvor ima fiksan broj mjesta za kanale, na većini pločica od 8 do 40. Kad se
popune, ukloni kanal koji više ne koristiš.

## Tko ga može čitati {#who}

Poruku mogu pročitati samo čvorovi s ključem. Repetitori je prosljeđuju bez
čitanja, kao i [izravnu poruku](/support/private-message/).

Što drugi ipak vide i što [observeri](/network/) javljaju na karte:

- da je poruka u kanalu poslana, kada i preko kojih repetitora;
- naznaku ključa od 1 bajta, prekratku da bi se iz nje otkrio ključ.

Ne vide ime kanala, tekst ni tko ga je napisao.

Unutar kanala ime nije dokaz. Svatko s ključem može pisati pod bilo kojim
imenom. Za nešto što smije reći samo jedna osoba koristi
[izravnu poruku](/support/private-message/).

Poruka u kanalu uvijek ide kao flood, pa zauzima vrijeme emitiranja u cijelom
području. Piši kratke poruke.

Dalje: [dođi do repetitora](/support/reach-repeater/).

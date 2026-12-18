---
title: Napravi privatni kanal
lead: Privatni kanal je grupni čet za ljude koje ti izabereš. Napravi ga u aplikaciji, podeli njegov ključ s njima i samo oni mogu da ga čitaju.
description: 'Napravi privatni MeshCore kanal: kreiraj ga u aplikaciji, podeli ključ kao QR kod, dodaj kanal koji je neko podelio s tobom i vidi šta drugi i dalje vide od njega. Provereno na firmveru 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Ova stranica se odnosi na MeshCore firmver 1.19.0. Nazivi menija mogu se malo razlikovati
između verzija aplikacije.

Kanal je naziv i ključ. Public i hashtag kanali, kao što je `#utrecht`, imaju ključ
koji svako može da zna. Privatni kanal dobija nasumičan ključ, a poruke mogu da prate
samo ljudi kojima daš taj ključ.

## Napravi kanal {#make}

1. Otvori kanale u aplikaciji i dodirni dugme za dodavanje novog.
2. Izaberi da napraviš privatni kanal i daj mu ime.
3. Aplikacija za njega pravi nasumičan ključ. Odmah možeš da šalješ poruke u njemu.

Ime je samo oznaka na tvom čvoru. Ključ određuje ko čita kanal,
pa su dva privatna kanala istog imena i dalje dva kanala.

## Podeli ključ {#share}

Otvori kanal i podeli ga. Aplikacija prikazuje QR kod sa imenom i
ključem.

- **Pokaži QR kod** ljudima koje želiš u kanalu, na primer na
  [okupljanju](/meetings/).
- **Pošalji ključ** samo preko četa kojem veruješ ili kao privatnu poruku
  preko mesh mreže. Nikad ga ne objavljuj u kanalu, grupnom četu ili na forumu.

Svako ko ima ključ može da čita kanal i da piše u njemu, i može da prosledi
ključ dalje. Ne možeš da ga povučeš. Da nekoga isključiš, napravi novi kanal
i podeli njegov ključ samo sa ostalima.

## Dodaj kanal koji je neko podelio {#add}

1. Otvori kanale u aplikaciji i dodirni dugme da dodaš novi.
2. Skeniraj QR kod ili izaberi pridruživanje privatnom kanalu, pa upiši ime i
   ključ.
3. Od tog trenutka se pojavljuju poruke u kanalu. Ne dobijaš one poslate
   ranije.

Čvor ima fiksan broj mesta za kanale, od 8 do 40 na većini ploča. Kad
se popune, ukloni kanal koji više ne koristiš.

## Ko može da ga čita {#who}

Samo čvorovi koji imaju ključ mogu da pročitaju poruku. Repetitori je prosleđuju
ne čitajući je, kao i kod [privatne poruke](/support/private-message/).

Šta drugi i dalje vide i šta [observeri](/network/) šalju na mape:

- da je poruka otišla u kanal, kada i preko kojih repetitora;
- nagoveštaj ključa od 1 bajta, prekratak da bi se iz njega izračunao ključ.

Ne vide ni ime kanala, ni tekst, ni ko ga je napisao.

U kanalu ime nije dokaz. Svako ko ima ključ može da piše pod bilo kojim imenom.
Zato za nešto što sme da kaže samo jedna osoba koristi
[privatnu poruku](/support/private-message/).

Poruka u kanalu uvek ide kao flood, pa zauzima vreme emitovanja u celoj oblasti.
Piši kratke poruke.

Sledeće: [uspostavi vezu sa repetitorom](/support/reach-repeater/).

---
title: Creează un canal privat
lead: Un canal privat este un chat de grup pentru oamenii pe care îi alegi tu. Îl creezi în aplicație, le dai cheia lui și doar ei îl pot citi.
description: 'Creează un canal privat MeshCore: îl faci în aplicație, partajezi cheia ca cod QR, adaugi un canal primit de la altcineva și afli ce mai văd alții din el. Verificat cu firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '80089642'
  seeded: '2026-12-18'
  fields: {title: '27d3172f', lead: '593be167', description: '7ef445ed'}
  sections: ['f9c5a859', 'a9ae9c5d', '193dbeb7', '9216f733', 'd3100a03']
  blocks: ['587fe5be', '7ddf7c87', 'ccc2006b', '9f0f565b', '03a12842', 'abb2ee55', '1ee8d724', '828ca75b', '531d0f68', '0c0e598e', '092d9e7e', 'cc9a15dc', '1b5d9d77', 'ba483815', '4620754d', 'e1173402', '00e62ccd', '3a8ed65e', '608facbe', '0dcfcae6']
---

Pagina aceasta se bazează pe firmware-ul MeshCore 1.19.0. Numele meniurilor pot diferi puțin de la o versiune a aplicației la alta.

Un canal este un nume și o cheie. Canalul Public și canalele cu hashtag, cum ar fi `#utrecht`, au o cheie pe care o poate afla oricine. Un canal privat primește o cheie aleatorie. Doar oamenii cărora le-o dai pot citi ce se scrie în el.

## Creează canalul {#make}

1. Deschide canalele în aplicație și apasă butonul de adăugare.
2. Alege să creezi un canal privat și dă-i un nume.
3. Aplicația generează o cheie aleatorie pentru el. Poți trimite mesaje în el imediat.

Numele este doar o etichetă pe propriul tău nod. Cheia hotărăște cine citește canalul. Așadar, două canale private cu același nume rămân două canale diferite.

## Partajează cheia {#share}

Deschide canalul și partajează-l. Aplicația afișează un cod QR cu numele și cheia.

- **Arată codul QR** oamenilor pe care îi vrei în canal, de exemplu la o [întâlnire](/meetings/).
- **Trimite cheia** doar printr-un chat în care ai încredere sau ca mesaj privat prin mesh. Nu o publica niciodată într-un canal, într-un chat de grup sau pe un forum.

Oricine are cheia poate citi canalul și poate scrie în el. Poate și să dea cheia mai departe. Nu o mai poți retrage. Ca să excluzi pe cineva, creează un canal nou și dă-le cheia lui doar celorlalți.

## Adaugă un canal primit de la altcineva {#add}

1. Deschide canalele în aplicație și apasă butonul de adăugare.
2. Scanează codul QR sau alege să intri într-un canal privat și introdu numele și cheia.
3. De acum înainte vezi mesajele din canal. Pe cele trimise înainte nu le primești.

Un nod are un număr fix de locuri pentru canale, între 8 și 40 pe majoritatea plăcilor. Când sunt toate ocupate, șterge un canal pe care nu-l mai folosești.

## Cine îl poate citi {#who}

Doar nodurile care au cheia pot citi un mesaj. Repetoarele îl transmit mai departe fără să-l citească, la fel ca la un [mesaj privat](/support/private-message/).

Ce văd totuși ceilalți și ce raportează [observatorii](/network/) pe hărți:

- că a plecat un mesaj în canal, când și prin ce repetoare;
- un indiciu de 1 byte din cheie, mult prea scurt ca să se poată afla cheia din el.

Nu văd numele canalului, textul sau cine l-a scris.

În interiorul canalului, un nume nu dovedește nimic. Oricine are cheia poate scrie sub orice nume. Pentru ceva ce doar o anumită persoană are voie să spună, folosește un [mesaj privat](/support/private-message/).

Un mesaj în canal se trimite mereu prin flood, deci ocupă timp de emisie în toată zona. Scrie mesaje scurte.

Pasul următor: [contactează un repetor](/support/reach-repeater/).

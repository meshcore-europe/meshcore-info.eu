---
title: Dostop do repetitorja
lead: 'Do repetitorja dostopaš prek mreže, s svojega companiona: prijaviš se z njegovim geslom in prebereš njegovo stanje. Prek Bluetootha se z repetitorjem ne povežeš.'
description: 'Poveži se z MeshCore repetitorjem: v aplikaciji se prek mreže prijavi kot gost ali skrbnik, preveri, ali odgovarja, in sledi poti do njega. Preverjeno z vdelano programsko opremo 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '58a1365d'
  seeded: '2026-12-12'
  fields: {title: '7980bb59', lead: '2bc4333f', description: 'e5fa9e88'}
  sections: ['d9b70762', 'ece998c4', '37a97b1a', '3f79388d']
  blocks: ['587fe5be', 'a9e9c8cc', '4ef4fe74', 'ba15229a', '483d0679', '1b59dda7', 'bd79d551', '06261154', '141ee3ef', '9e32cba7', '0dfff463', '4d146221']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Imena menijev se
med različicami aplikacije lahko nekoliko razlikujejo.

Repetitor nima Bluetootha. Do njega dostopaš prek mreže ali prek kabla:

- **Prek mreže**, z aplikacijo na svojem companionu. To deluje od koderkoli,
  kamor seže mreža.
- **Prek USB-ja**, s kablom, v [serijski konzoli](/firmware/console/).

## Prijava prek mreže {#login}

1. Poišči repetitor med svojimi stiki. Pojavi se, ko te doseže njegova najava.
   Repetitorji jo pošljejo vsakih 47 ur.
2. Odpri ga in se prijavi.
   - Kot **gost** se prijaviš z gostujočim geslom ali brez gesla, če ga
     repetitor nima. Prebereš njegovo stanje in njegove sosede.
   - Z **geslom samo za branje** se prijaviš, če ga je lastnik nastavil.
     Prebereš tudi njegove senzorje. Repetitorji imajo to geslo od različice 1.19.
   - Kot **skrbnik** se prijaviš s skrbniškim geslom. Spreminjaš tudi njegove
     nastavitve. Glej [upravljanje repetitorja](/support/manage-repeater/).
3. Ko si prijavljen, zahtevaj njegovo stanje: baterijo, čas delovanja ter
   število poslanih in slišanih paketov.

Vsaka zahteva pomeni promet v mreži. Prijavi se, ko to potrebuješ, ne po
urniku.

## Preveri, ali odgovarja {#ping}

Preverjanje je odgovor na tvojo prijavo: repetitor te je slišal in ti si
slišal njega. Če odgovora ni, eden od vaju ni slišal drugega. Poskusi znova z
višje točke ali spodaj preveri pot.

**Sledi poti.** Z aplikacijo lahko pošlješ sledenje po poti do stika. Vsak
repetitor na poti doda, kako dobro je slišal prejšnjega. Tako vidiš, kateri
skok je šibek.

## Ne odgovarja {#fails}

- **Geslo je napačno.** Repetitor na napačno geslo sploh ne odgovori. Zato je
  videti, kot da je zunaj dosega.
- **Je zunaj dosega.** Kako najdeš repetitor v dosegu, preberi v
  [ni vozlišč ali stikov](/support/no-nodes/#reach).
- **Pot do njega se je pretrgala.** V aplikaciji ponastavi pot do repetitorja,
  da se naslednja prijava razširi s poplavljanjem.

Naprej: [upravljanje repetitorja](/support/manage-repeater/).

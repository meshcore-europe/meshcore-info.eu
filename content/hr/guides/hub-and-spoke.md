---
title: 'Hub and spoke: okosnica za mesh?'
lead: Nekoliko visoko postavljenih repetitora kao okosnica, a oko njih male ćelije s companionima. Ovdje saznaješ što bi to riješilo, zašto MeshCore to danas ne može i čime već sada postižeš većinu toga.
description: 'Hub and spoke za MeshCore: okosnica na vlastitoj frekvenciji ili na 2.4 GHz, s lokalnim ćelijama. Što bi riješila, što je koči u firmwareu 1.19.0 i što radi danas.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Ideja se pojavi kad god se lokalni mesh napuni. MeshCore to danas ne
može. Regije, manje repetitora i više companiona daju ti većinu onoga što
ideja obećava, s firmwareom koji već koristiš. Ova se stranica odnosi na
MeshCore firmware 1.19.0.

## Ideja {#idea}

Hub and spoke dijeli mesh u dva sloja, kao Wi-Fi pristupne točke u
uredu:

- **Okosnica.** Nekoliko repetitora na visokim lokacijama prenosi promet
  između područja, na vlastitoj frekvenciji ili na 2.4 GHz.
- **Ćelije.** Oko svake lokacije okosnice nalazi se ćelija od oko 10 km s 1
  do 3 repetitora. Susjedne ćelije koriste različite frekvencije, pa jedna
  drugoj ne oduzimaju vrijeme emitiranja.

Repetitor prosljeđuje poruke za sve. Companion je čvor s kojeg šalješ
poruke, uparen s tvojim mobitelom. U ćeliji companioni komuniciraju preko
vlastitih repetitora. Samo promet za udaljenija mjesta ide preko okosnice.

## Zašto je privlačna {#why}

Svi čvorovi koji se međusobno čuju dijele jedan kanal. Samo jedan od njih
može slati u isto vrijeme. Svaki repetitor šalje najviše 360 sekundi na
sat: to je [duty cycle](/repeater-guide/#duty-cycle) od 10%. Na SF7
presetu kao što je Netherlands kratka poruka na kanalu traje oko 0,23
sekunde. Jedan repetitor tako proslijedi oko 1500 takvih poruka na sat.

Svaki flood košta jedno slanje za svaki repetitor koji ga čuje. Ako je 5
repetitora međusobno u dometu, jedna poruka ode u eter 6 puta. Zamisli
grad u kojem 10 000 ljudi pošalje po jednu poruku. Uz 1500 na sat to je
više od 6 sati slanja za svaki repetitor.

Hub and spoke smanjuje oba broja. Svaka ćelija dobiva vlastiti kanal. Poruka
ostaje u svojoj ćeliji, osim ako je namijenjena udaljenijem mjestu.

## Zašto MeshCore to danas ne može {#why-not}

**Čvor ima jedan radio na jednoj frekvenciji.** Repetitor sluša i šalje na
frekvenciji koju postaviš. Za prijenos prometa između ćelije i okosnice
na drugoj frekvenciji trebaju ti 2 pločice spojene mostom. MeshCore to
ima: preko serijskog kabela ili preko ESP-NOW, Espressifove Wi-Fi veze
između ESP32 pločica (`get bridge.type`).

**Most prosljeđuje sve.** Most prenosi na drugu stranu sve što njegov
repetitor pošalje. Druga strana to ponovno šalje kao flood. Bez
[regija](/guides/settings/#traffic) svaki flood iz svake ćelije stiže u
svaku drugu ćeliju, a okosnica ništa ne štedi. Ovdje posao obavljaju
regije, ne odvojena frekvencija.

**Companioni ne mijenjaju ćelije.** Companion koristi jednu frekvenciju
koju postaviš u aplikaciji. MeshCore ne može companion smjestiti u ćeliju
niti ga prebaciti u sljedeću ćeliju kad putuješ. Za oboje bi trebao novi
firmware na svakom companionu i aplikacija koja u tome sudjeluje.

**U pojasu ima mjesta za 4 kanala.** Europski preseti MeshCorea nalaze se
u rasponu od 869.40 do 869.65 MHz, širine 250 kHz. U to stanu 4 kanala od
62.5 kHz. Svaki čvor na svakom kanalu mora poštovati duty cycle od 10%.
Dva radija u jednoj kutiji, na susjednim kanalima, usto jedan drugog
zaglušuju: dok jedan šalje, drugi slabo čuje.

**2.4 GHz ima manji domet.** U pojasu 2.4 GHz čvor smije zračiti najviše
100 mW e.i.r.p., uključujući dobitak antene. Na 869 MHz repetitor smije
zračiti 500 mW e.r.p., i to na frekvenciji koja seže dalje. Za 10 km
veza na 2.4 GHz treba čistu optičku vidljivost i paraboličnu antenu na
oba kraja. To je fiksna veza između 2 stupa, a ne mreža koja se sama
mijenja.

**Mesh nitko ne vodi.** Svatko može postaviti repetitor, na bilo koji
krov, s bilo kakvim postavkama. Okosnica radi samo ako se vlasnici visokih
lokacija dogovore o frekvencijama, regijama i tome tko se s kim povezuje.
Za to treba lokalna grupa, a ne funkcija u firmwareu.

## Što radi danas {#today}

Ovim koracima s firmwareom 1.19.0 postižeš većinu onoga što hub and spoke
obećava:

- **Manje repetitora, više companiona.** Gdje te mesh već doseže,
  companion na tavanskom prozoru ne dodaje promet. Repetitor na istom
  mjestu dodaje jedno slanje svakom floodu. Pogledaj [trebaš li ga?](/repeater-guide/#need)
- **Regije kao ćelije.** Svaki repetitor stavi samo u regije koje
  poslužuje. Poruka za `nl-ov-zwo` tada ostaje kod repetitora u toj grupi.
  To je ćelija, samo bez vlastite frekvencije.
- **Ograničenja skokova.** Naredbama `set flood.max.unscoped 1` i
  `set flood.max.advert 3` promet bez regije držiš blizu kuće.
  [Preporučene postavke](/guides/settings/#traffic) navode ih po
  područjima.
- **Dogovorene visoke lokacije.** S [lokalnom grupom](/community/)
  isplaniraj nekoliko repetitora koji povezuju područja: gdje stoje, koje
  regije drže i kojom snagom šalju.
- **Ne puštaj floodove.** Vodič [Učini mesh otpornim](/guides/resilient/)
  pokazuje kako prepoznaš flood i koja ga postavka zaustavlja.

## Izvori {#sources}

- Referenca naredbi za MeshCore 1.19.0:
  [most, regije i ograničenja skokova](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 do 869.65 MHz: [CEPT ERC preporuka 70-03](https://docdb.cept.org/document/845),
  Prilog 1, pojas h1.7. Pogledaj [zakonska ograničenja](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  točka 4.3.2.2: najviše 20 dBm (100 mW) e.i.r.p. Provjereno 15. prosinca 2026.

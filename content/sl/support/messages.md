---
title: Sporočila ne prispejo
lead: Pošlješ sporočilo, a druga stran ga nikoli ne dobi. Ugotovi, ali gre za neposredno sporočilo ali za kanal, nato preveri vzroke za to vrsto.
description: Sporočila v MeshCore ne prispejo? Preveri stike na obeh straneh, regije na repetitorjih, ime in ključ kanala ter doseg svojega vozlišča. Preverjeno z vdelano programsko opremo 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Ta stran velja za vdelano programsko opremo MeshCore 1.19.0. Najprej preveri,
ali tvoje vozlišče sploh vidi druga vozlišča. Če jih ne, začni pri strani
[ni vozlišč ali stikov](/support/no-nodes/).

## Neposredno sporočilo ne prispe {#direct}

**Drug drugega morata imeti med stiki.** Vozlišče zavrže sporočilo neznanega
pošiljatelja in mu tega ne sporoči. Pošlji najavo s poplavljanjem in prosi
sogovornika, naj stori enako. Nato bo vsak od vaju na seznamu drugega.

**Stari stiki delujejo, novi nikoli.** Prvo sporočilo potuje s poplavljanjem.
Če nosi regijo, ga repetitor posreduje le, če ima to regijo nastavljeno.
Sporočilo brez regije gre naprej, razen če repetitor takšna sporočila blokira.
Poznejša sporočila sledijo naučeni poti, ki je preverjanje regije ne ustavi.
Vprašaj svojo [lokalno skupino](/community/), katere regije imajo repetitorji
okoli tebe, in preveri [nastavitve za svoje območje](/guides/settings/#traffic).

**Sporočilo prispe, potrditev pa ne.** Sogovornik je tvoje sporočilo prebral,
tvoja aplikacija pa še čaka. Pot nazaj je lahko šibkejša od poti tja. Pri
prvem sporočilu prejemnikova aplikacija pošlje potrditev s poplavljanjem v
svoji regiji. Če se vajini regiji razlikujeta in noben repetitor nima obeh,
potrditev nikoli ne pride do tebe. S sogovornikom se dogovori za eno regijo
ali vprašaj svojo [lokalno skupino](/community/), katero uporabiti.

**Prej je delovalo, zdaj ne več.** Sporočilo znanemu stiku sledi naučeni poti.
Če repetitor na tej poti izgine, se sporočilo na poti izgubi. V aplikaciji
ponastavi pot do tega stika. Naslednje sporočilo se tako razširi s
poplavljanjem in najde novo pot.

## Sporočilo v kanalu ne prispe {#channel}

**Uporabljata isti kanal.** Kanal sestavljata ime in ključ. Pri kanalu s
ključnikom, na primer `#nl`, ključ izhaja iz imena. Isto ime torej da isti
kanal. Preveri črkovanje, skupaj z `#`. Pri zasebnem kanalu potrebujeta oba
isti ključ. Na strani [Poišči kanale](/guides/channels/) najdeš kanale, ki se
slišijo v tvoji državi, skupaj z njihovimi ključi.

**Repetitorji okoli tebe imajo regijo kanala.** Sporočilo v kanalu vedno
potuje s poplavljanjem. Če nosi regijo, ga repetitor brez te regije ne
posreduje, tako kot pri prvem neposrednem sporočilu zgoraj. Brez regije gre
naprej, razen če repetitor takšna sporočila blokira.

## Tvoje sporočilo ne pride ven {#reach}

Bereš, kar pišejo drugi, a nihče ti ne odgovori. Tvoja prednastavitev je
torej pravilna: z napačno ne bi slišal ničesar.

**Preveri, ali te je slišal repetitor.** Aplikacija lahko šteje, kolikokrat je
tvoje vozlišče slišalo, da je repetitor posredoval tvoje sporočilo. Če ga je
slišalo, ima repetitor blizu tebe tvoje sporočilo. O prejemniku to ne pove
ničesar. Za neposredno sporočilo dobiš potrditev od prejemnika, za sporočilo v
kanalu pa nikoli.

**Repetitor doseže tebe, ti pa njega ne.** Repetitor na visokem mestu z dobro
anteno doseže majhno vozlišče. Signal tega vozlišča pa je tam prešibak, da bi
se slišal skozi šum. Repetitor na tvojem seznamu stikov ni vedno v dosegu:
repetitorji posredujejo najave, privzeto do 8 skokov daleč. Na
[zemljevidih](/map/) vidiš, kje so repetitorji. Odnesi vozlišče ven ali k
visokemu oknu in preveri, ali je antena privita. Tisti, ki sestavljajo
vozlišča, poročajo o antenah, prodanih za 868 MHz, ki so narejene za 915 MHz.
Glej [vodnik o antenah](/guides/antenna/).
[Izsledi pot](/support/reach-repeater/#ping) in poglej, kateri skok je šibak.

**Tvoja sporočila ne nosijo regije.** Nov companion nima nastavljene regije.
Mnoga območja nastavijo svoje repetitorje tako, da sporočilo brez regije
zavržejo, takoj ali po določenem številu skokov. Tvoje vozlišče prejetih
sporočil ne filtrira po regiji, zato druge še vedno bereš. Vprašaj svojo
[lokalno skupino](/community/), katero regijo nastaviti.

**Nastavil si daljše zgoščene vrednosti poti.** Repetitorji z vdelano
programsko opremo 1.13 ali starejšo zavržejo sporočila z zgoščeno vrednostjo
poti, dolgo 2 ali 3 bajte. V eksperimentalnih nastavitvah aplikacije jo
vrni na 1 bajt in pošlji znova.

**Aplikacija na Heltec V4 kaže 10 dBm.** To je pravilno, zato vrednosti ne
zvišuj: ojačevalnik na plošči jo poveča na približno 22 dBm.

**Še vedno ne gre?** Vprašaj svojo [lokalno skupino](/community/) ali poglej
druge [težave](/support/).

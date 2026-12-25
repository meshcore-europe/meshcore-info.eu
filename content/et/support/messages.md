---
title: Sõnumid ei jõua kohale
lead: Saadad sõnumi, aga teine pool ei saa seda kunagi kätte. Selgita välja, kas tegu on otsesõnumi või kanaliga, ja kontrolli siis selle liigi põhjuseid.
description: MeshCore'i sõnumid ei jõua kohale? Kontrolli kontakte mõlemal poolel, repiiterite piirkondi, kanali nime ja võtit ning oma sõlme ulatust. Kontrollitud püsivara 1.19.0 järgi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '8c894a90'
  seeded: '2026-12-25'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '31284f58', '48dd029a']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', 'a94f9826', 'da9cd91a', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', '3bafa587', '13ac74c7', '203ae516', '9f6efd17']
---

See leht lähtub MeshCore'i püsivarast 1.19.0. Kõigepealt kontrolli, kas su sõlm
üldse näeb teisi sõlmi. Kui ei näe, alusta lehest
[pole sõlmi ega kontakte](/support/no-nodes/).

## Otsesõnum ei jõua kohale {#direct}

**Mõlemal peab teine olema kontaktide hulgas.** Sõlm viskab võõra saatja sõnumi ära
ega anna saatjale sellest teada. Saada üleujutusega kuulutus ja palu teisel
inimesel sama teha. Siis ilmuvad mõlemad teineteise loendisse.

**Vanad kontaktid töötavad, uued mitte kunagi.** Esimene sõnum levib
üleujutusega. Kui sõnumil on piirkond, edastab repiiter selle ainult siis, kui
tal on see piirkond olemas. Piirkonnata sõnum läheb läbi, kui repiiter selliseid
ei blokeeri. Hilisemad sõnumid liiguvad õpitud marsruuti mööda ja seda ei
peata ükski piirkonnakontroll. Küsi oma [kohalikult grupilt](/community/),
millised piirkonnad su ümbruse repiiteritel on, ja vaata
[oma piirkonna seadeid](/guides/settings/#traffic).

**Sõnum jõuab kohale, aga kinnitus mitte.** Teine inimene luges su sõnumit, aga
su äpp ootab ikka. Tagasitee võib olla nõrgem kui edasitee. Esimese sõnumi puhul
saadab vastuvõtja äpp kinnituse üleujutusega oma piirkonnas. Kui sinu ja kontakti
piirkonnad erinevad ja ühelgi repiiteril pole mõlemat, ei jõua kinnitus sinuni
kunagi. Lepi kontaktiga kokku üks piirkond või küsi oma
[kohalikult grupilt](/community/), millist kasutada.

**Varem töötas, nüüd enam mitte.** Teadaolevale kontaktile saadetud sõnum
liigub õpitud marsruuti mööda. Kui mõni repiiter sellel marsruudil kaob, läheb
sõnum teel kaduma. Lähtesta äpis selle kontakti teekond. Siis levib järgmine
sõnum üleujutusega ja leiab uue marsruudi.

## Kanalisõnum ei jõua kohale {#channel}

**Kontrolli, kas kanal on mõlemas sõlmes sama.** Kanal on nimi ja võti. Teemaviitega kanali puhul, nagu `#nl`, tuleb võti nimest, nii et sama nimi annab sama kanali. Kontrolli kirjapilti, koos märgiga `#`. Privaatse kanali puhul vajab kumbki sama võtit. [Leia kanalid](/guides/channels/) näitab sinu riigis kuuldud kanaleid koos võtmetega.

**Kontrolli kanali piirkonda.** Kanalisõnum läheb alati välja floodina. Kui see kannab piirkonda, ei edasta seda repiiter, millel seda piirkonda ei ole, täpselt nagu esimese otsesõnumi puhul eespool. Ilma piirkonnata läheb see läbi, kui repiiter selliseid sõnumeid ei blokeeri.

## Su sõnum ei pääse välja {#reach}

Sa loed, mida teised kirjutavad, aga keegi ei vasta sulle. Järelikult on su
eelseadistus õige: vale eelseadistusega ei kuuleks sa üldse midagi.

**Vaata, kas mõni repiiter sind kuulis.** Äpp oskab kokku lugeda, mitu korda su sõlm
kuulis, kuidas repiiter su sõnumit edasi saatis. Kui kuulis, on su sõnum mõnel
lähedasel repiiteril olemas. Vastuvõtja kohta ei ütle see midagi. Otsesõnumile
saadab vastuvõtja kinnituse, kanalisõnumile mitte kunagi.

**Repiiter jõuab sinuni, aga sina temani mitte.** Kõrgel asuv hea antenniga
repiiter jõuab väikese sõlmeni. Samas on selle sõlme signaal liiga nõrk, et
repiiter seda sealse müra seest kuuleks. Kontaktiloendis olev repiiter ei pruugi
olla levialas: repiiterid saadavad kuulutusi edasi, vaikimisi kuni 8 hüpet.
[Kaartidelt](/map/) näed, kus repiiterid asuvad. Vii sõlm õue või kõrge akna
juurde ja kontrolli, et antenn oleks kinni keeratud. Ehitajad on leidnud
868 MHz antennidena müüdavaid antenne, mis on tegelikult tehtud 915 MHz jaoks.
Vaata [antennijuhendit](/guides/antenna/).
[Jälgi marsruuti](/support/reach-repeater/#ping), et näha, milline hüpe on nõrk.

**Kontrolli, kas sinu sõnumid kannavad piirkonda.** Uuel companion-sõlmel ei ole piirkonda määratud. Paljudes kantides viskavad repiiterid piirkonnata sõnumi ära, kohe või mõne hüppe järel. Sinu sõlm ei filtreeri vastuvõetut piirkonna järgi, nii et loed teisi endiselt. Küsi oma [kohalikult grupilt](/community/), milline piirkond määrata.

**Kontrolli teekonna räsi suurust.** Repiiterid, mille püsivara on 1.13 või vanem, viskavad ära sõnumid, mille teekonna räsi on 2 või 3 baiti. Sea see rakenduse eksperimentaalsetes seadetes tagasi 1 baidile ja saada uuesti.

**Äpp näitab Heltec V4 puhul 10 dBm.** See on õige, nii et ära seda tõsta:
plaadil olev võimendi teeb sellest umbes 22 dBm.

**Ikka ei tööta?** Küsi oma [kohalikult grupilt](/community/) või vaata teisi
[probleeme](/support/).

---
title: Sõnumid ei jõua kohale
lead: Saadad sõnumi, aga teine pool ei saa seda kunagi kätte. Selgita välja, kas tegu on otsesõnumi või kanaliga, ja kontrolli siis selle liigi põhjuseid.
description: MeshCore'i sõnumid ei jõua kohale? Kontrolli kontakte mõlemal poolel, repiiterite piirkondi, kanali nime ja võtit ning oma sõlme ulatust. Kontrollitud püsivara 1.19.0 järgi.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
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

**Mõlemad kasutavad sama kanalit.** Kanal koosneb nimest ja võtmest. Räsimärgiga
kanali, näiteks `#nl`, võti tuleneb nimest, nii et sama nimi annab sama kanali.
Kontrolli kirjapilti koos märgiga `#`. Privaatse kanali puhul vajavad mõlemad
sama võtit. Lehel [Leia kanaleid](/guides/channels/) on näha sinu riigis
kuuldud kanalid koos võtmetega.

**Su ümbruse repiiteritel on kanali piirkond olemas.** Kanalisõnum levib alati
üleujutusega. Kui sõnumil on piirkond, ei edasta repiiter, millel seda
piirkonda pole, sõnumit edasi, nagu eespool esimese otsesõnumi puhul.
Piirkonnata sõnum läheb läbi, kui repiiter selliseid ei blokeeri.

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

**Su sõnumitel pole piirkonda.** Uuel companion-seadmel pole piirkonda
määratud. Paljudes kohtades on repiiterid seatud piirkonnata sõnumit ära
viskama, kas kohe või teatud arvu hüpete järel. Su sõlm ei filtreeri vastuvõetut
piirkonna järgi, nii et teiste sõnumeid loed sa edasi. Küsi oma
[kohalikult grupilt](/community/), millise piirkonna peaksid määrama.

**Sa määrasid pikemad teekonna räsid.** Püsivara 1.13 või vanemaga repiiterid
viskavad ära sõnumid, mille teekonna räsi on 2 või 3 baiti. Sea see äpi
eksperimentaalsetes seadetes tagasi 1 baidile ja saada uuesti.

**Äpp näitab Heltec V4 puhul 10 dBm.** See on õige, nii et ära seda tõsta:
plaadil olev võimendi teeb sellest umbes 22 dBm.

**Ikka ei tööta?** Küsi oma [kohalikult grupilt](/community/) või vaata teisi
[probleeme](/support/).

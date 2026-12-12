---
title: Berjochten komme net oan
lead: Do stjoerst in berjocht, en de oare kant krijt it nea. Gean nei oft it om in direkt berjocht of in kanaal giet, en kontrolearje dan de oarsaken foar dat soarte.
description: Komme MeshCore-berjochten net oan? Kontrolearje de kontakten oan beide kanten, de regio's op de repeaters, de kanaalnamme en de kaai, en it berik fan dyn node. Kontrolearre mei firmware 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b9c60bca'
  seeded: '2026-12-12'
  fields: {title: 'a82879be', lead: 'e94ebc95', description: 'b6bbc765'}
  sections: ['cd0bcdf1', 'c54bb6e1', '9557c96c', 'bf9df677']
  blocks: ['cd0bcdf1', '8e4a5c84', '1d944bf8', 'f1bad8b2', '0e556e9d', '9138640d', '214591ab', '5e02c996', '2aac749f', 'e8b10785', 'cff0e285', '60d95560', 'db40d51e', 'f9cb8da3', '3526eddc', '203ae516', '9f6efd17']
---

Dizze side giet út fan MeshCore-firmware 1.19.0. Sjoch earst oft dyn node
oare nodes wol sjocht. Docht er dat net, begjin dan by
[gjin nodes of kontakten](/support/no-nodes/).

## In direkt berjocht komt net oan {#direct}

**Do en de oare moatte inoar beide as kontakt hawwe.** In node smyt in berjocht fan
ien dy't er net ken fuort, sûnder dat de stjoerder dat te witten komt. Stjoer in
flood-advert, en freegje de oare om ek ien te stjoeren. Dan stean do en de oare
yn elkoars list.

**Âlde kontakten wurkje, nije nea.** In earste berjocht giet as flood. Hat it in
regio, dan stjoert in repeater it allinnich troch as er dy regio hat. In
berjocht sûnder regio giet troch, útsein as de repeater dy blokkearret. Lettere
berjochten folgje in leard paad, en dêr hâldt gjin regiokontrôle se tsjin.
Freegje dyn [lokale groep](/community/) hokker regio's de repeaters om dy hinne
hawwe, en sjoch nei [de ynstellingen foar dyn gebiet](/guides/settings/#traffic).

**It berjocht komt oan, de befêstiging net.** De oare hat dyn berjocht lêzen,
mar dyn app wachtet noch. De wei werom kin swakker wêze as de wei hinne. By in
earste berjocht stjoert de app fan de ûntfanger de befêstiging as flood yn syn
eigen regio. Ferskilt dyn regio fan dy fan de oare en hat gjin repeater se beide,
dan berikt de befêstiging dy nea. Sprek ien regio ôf mei dyn kontakt, of freegje dyn
[lokale groep](/community/) hokker'tsto brûke moatst.

**It wurke earst en no net mear.** In berjocht oan in bekend kontakt folget it
leard paad. Falt in repeater op dat paad wei, dan rekket it berjocht
ûnderweis kwyt. Set yn de app it paad nei dat kontakt werom. Dan giet it
folgjende berjocht as flood en fynt it in nij paad.

## In kanaalberjocht komt net oan {#channel}

**Do en de oare brûke itselde kanaal.** In kanaal is in namme mei in kaai. By in
hashtag-kanaal lykas `#nl` komt de kaai út de namme fuort. Deselde namme jout
dus itselde kanaal. Kontrolearje de stavering, mei de `#`. By in privee kanaal
moatte do en de oare deselde kaai hawwe. Op [Kanalen fine](/guides/channels/)
sjochst de kanalen dy't yn dyn lân heard wurde, mei harren kaaien.

**De repeaters om dy hinne hawwe de regio fan it kanaal.** In kanaalberjocht
giet altyd as flood. Hat it in regio, dan stjoert in repeater sûnder dy regio it
net troch, krekt as by in earste direkt berjocht hjirboppe. Sûnder regio giet it
troch, útsein as de repeater dy blokkearret.

## Dyn berjocht komt net fuort {#reach}

Do lêst wat oaren skriuwe, mar nimmen jout dy antwurd. Dyn preset is dus goed:
mei de ferkearde soest hielendal neat hearre.

**Sjoch oft in repeater dy heard hat.** De app kin telle hoe faak dyn node in
repeater dyn berjocht trochstjoeren hearde. Barde dat, dan hat in repeater by
dy yn de buert dyn berjocht. Oer de ûntfanger seit dat neat. Op in direkt
berjocht krijst in befêstiging fan de ûntfanger, op in kanaalberjocht nea.

**In repeater berikt dy, mar do berikst him net.** In repeater dy't heech stiet
mei in goede antenne, berikt in lytse node. It sinjaal fan dy node is dêr lykwols te
swak om boppe de ruis út heard te wurden. In repeater yn dyn kontaktlist is net
altyd binnen berik: repeaters stjoere adverts troch, standert oant 8 hops. Op
de [kaarten](/map/) sjochst wêr't repeaters steane. Nim de node mei nei bûten of
nei in heech finster, en kontrolearje oft de antenne fêstskroeve is. Bouwers
melde antennes dy't foar 868 MHz ferkocht wurde, mar foar 915 MHz makke binne;
sjoch de [antennegids](/guides/antenna/).
[Folgje it paad](/support/reach-repeater/#ping) om te sjen hokker hop swak is.

**Dyn berjochten hawwe gjin regio.** In nije companion hat gjin regio ynsteld.
Yn in protte gebieten smite de repeaters in berjocht sûnder regio fuort, daliks
of nei in tal hops. Dyn node filteret wat er ûntfangt net op regio. Dêrom lêst
do de oaren fierder. Freegje dyn [lokale groep](/community/) hokker regio
asto ynstelle moatst.

**Do hast langere path hashes ynsteld.** Repeaters mei firmware 1.13 of âlder
smite berjochten mei in path hash fan 2 of 3 bytes fuort. Set it yn de
eksperimintele ynstellingen fan de app werom op 1 byte en stjoer opnij.

**De app lit 10 dBm sjen op in Heltec V4.** Dat klopt, set it dus net heger: de
fersterker op it boerd makket der sawat 22 dBm fan.

**Kominsto der noch net út?** Freegje dyn [lokale groep](/community/), of sjoch
de oare [problemen](/support/).

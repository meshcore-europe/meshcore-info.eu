---
title: Hantera en repeater
lead: Logga in som admin i appen och ändra repeaterns inställningar via radio, utan att klättra upp till den. Några kommandon kräver USB-kabeln.
description: 'Konfigurera en MeshCore-repeater på distans: logga in som admin i appen, ändra inställningarna via meshen, ställ klockan och se vad som kräver USB. Kontrollerat mot firmware 1.19.0.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '98bdd854'
  seeded: '2026-12-12'
  fields: {title: '13f71bc0', lead: '43ad7811', description: 'c956e3e9'}
  sections: ['2566a355', 'f5da1529', '85de7254', '38a74c24']
  blocks: ['587fe5be', '95f9c072', 'fd91f707', '57327b64', 'cf9192df', '9744e69b', '6f55efa9', 'dc8badd4', '4eb1d056', 'e78bef8f', '59049c29', '8ae43c49', '3df4616e', '74b9da73']
---

Den här sidan utgår från MeshCore firmware 1.19.0. Menynamnen kan skilja sig
något mellan olika appversioner.

En ny repeater ställer du först in via USB: förinställning, namn och lösenord.
[Guiden för repeatrar](/repeater-guide/#config) visar hur. När den är ute i meshen
hanterar du den var som helst där meshen når fram.

## Logga in som admin {#login}

1. Leta upp repeatern bland dina kontakter och öppna den.
2. Logga in med admin-lösenordet. Läs
   [nå en repeater](/support/reach-repeater/) om den inte svarar.
3. Öppna inställningarna, eller kommandoraden om du vill skriva kommandon.

På Android och iOS låter appen dig vänta mellan förfrågningarna. Det slipper du
om du låser upp fjärrhantering med ett köp i appen. I apparna för Windows och
macOS är den redan upplåst. Läs mer i [MeshCore-appar](/apps/#cost).

## Det här kan du ändra {#settings}

Via radio använder du samma kommandon som via USB. Det här är de du behöver
oftast:

| Vad | Kommando |
| --- | --- |
| Namnet | `set name <name>` |
| Positionen | `set lat <degrees>` och `set lon <degrees>` |
| Klockan, efter telefonens tid | `clock sync` |
| Timmar mellan flood-adverts | `set flood.advert.interval <hours>` |
| Annonsera den nu | `advert` |
| Starta om | `reboot` |

**Använd värdena för ditt område.** I ditt område kan några av
standardvärdena vara ändrade, till exempel timmarna mellan adverts.
[Rekommenderade inställningar](/guides/settings/) listar dem per område, med
kommandona att kopiera. Avsnittet [håll nere trafiken](/guides/settings/#traffic)
gäller för alla områden.

**Ställ klockan då och då.** Utan klockmodul tappar en repeater tiden vid varje
strömavbrott. Med `clock sync` ställer du den efter din telefon.

**Uppdatera den trådlöst.** Med `start ota` startar du en firmware-uppdatering
på kort som stöder det. [Guiden för repeatrar](/repeater-guide/#update) visar
stegen.

## Det här kräver USB {#usb}

Vissa kommandon fungerar bara via USB, till exempel `set freq` och
fabriksåterställningen `erase`. Om du byter förinställning via radio kan du
också bli utelåst: repeatern hör då inte längre din companion. Byt
förinställning via USB.

Alla kommandon finns i [CLI-kommandon](/guides/cli/), med vad de gör och vilket
värde de har från början.

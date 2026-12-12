---
title: Sjekkliste for repeater
lead: Sjekk repeateren din før den kommer opp. Hver linje sier hva du skal sjekke, hvilken kommando som viser det og hvilken veiledning som forklarer det.
description: 'En sjekkliste for en MeshCore-repeater før den monteres på tak eller mast: hva du sjekker over USB, hvordan du monterer den og hvilken test du gjør før du går.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

En repeater på et tak er vanskelig å komme til, så sjekk den mens den ennå står på skrivebordet ditt. [Repeater-guiden](/repeater-guide/) forklarer hvert trinn. Verdiene, som forhåndsinnstillingen og hoppgrensene, henter du fra [innstillingene for området ditt](/guides/settings/). Skriv inn kommandoene via USB, for eksempel i [seriekonsollen](/firmware/console/). Denne listen følger MeshCore-firmware 1.19.0.

## Før du begynner {#start}

- [ ] [Dekningskartene](/map/) eller [den lokale gruppen din](/community/) viser
      at området trenger en repeater. Se [Trenger du en?](/repeater-guide/#need)
- [ ] Eieren av stedet har sagt ja, og du kan komme til repeateren for
      vedlikehold. Se [En repeater på bygningen din](/guides/host-a-repeater/).
- [ ] Batteriet og panelet er dimensjonert for den verste vintermåneden. Se
      [Strøm og dimensjonering av solcellepanel](/repeater-guide/#power).

## Ved pulten, over USB {#usb}

- [ ] Kortet kjører **Repeater**-firmwaren: `ver` viser versjonen. Se
      [Sett den opp](/repeater-guide/#config).
- [ ] På et nRF52-kort inneholder svaret på `get bootloader.ver` `OTAFIX`.
      Se [Oppdater den trådløst](/repeater-guide/#update).
- [ ] `get radio` viser forhåndsinnstillingen for området ditt.
- [ ] `get dutycycle` viser 10. Se [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` pluss antenneforsterkningen din holder seg innenfor 500 mW e.r.p.
      Se [Effekt: e.r.p. og antennen din](/repeater-guide/#erp).
- [ ] Admin-passordet er ikke lenger `password`.
- [ ] `get guest.password` viser et passord.
- [ ] `get name` viser navnet den lokale gruppen din bruker på repeaterne sine.
- [ ] `get lat` og `get lon` viser posisjonen til stedet.
- [ ] `get owner.info` viser hvordan andre operatører kan nå deg.
- [ ] `region` viser regionene for området ditt. `get flood.max.advert` og
      `get flood.max.unscoped` viser hoppgrensene. Se
      [Hold trafikken nede](/guides/settings/#traffic).
- [ ] Du har lagret den private nøkkelen fra `get prv.key` på et trygt sted.
- [ ] `clock` viser gjeldende tid i UTC.
- [ ] Ved solcelledrift viser `powersaving` verdien `on`.

## På taket {#roof}

- [ ] Antennen er koblet til før repeateren får strøm.
- [ ] Antennen står loddrett på toppen av masten, unna metall. Se
      [Montering](/guides/antenna/#mounting).
- [ ] Alle utendørs koblinger er tettet, og kabelen har en dryppsløyfe.
- [ ] Kapslingen er lukket, med en lufteventil eller et dreneringshull. Se
      [Maskinvare](/repeater-guide/#hardware).
- [ ] En etikett på boksen sier hvordan andre kan nå deg, med lenken
      `meshcore-info.eu/found`. Den forklarer for den som finner boksen,
      [hva den er](/found-a-repeater/).

## Før du går {#leave}

- [ ] Fra et stykke unna når companion-en din repeateren i appen.
- [ ] Du har sendt `advert`, så noder i hele meshet får vite om repeateren.
- [ ] Den [lokale gruppen din](/community/) vet at repeateren er i drift.

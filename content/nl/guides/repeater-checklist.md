---
title: Checklist voor je repeater
lead: Controleer je repeater voordat hij de hoogte in gaat. Elke regel noemt wat je controleert, met welk commando je het ziet en welke gids het uitlegt.
description: 'Een checklist voor een MeshCore-repeater voordat hij op een dak of mast komt: wat je via USB controleert, hoe je hem monteert en wat je test voordat je vertrekt.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Een repeater op een dak is lastig te bereiken, dus controleer hem terwijl hij nog op je bureau ligt. De [repeatergids](/repeater-guide/) legt elke stap uit. De waarden, zoals de preset en de hoplimieten, komen uit de [instellingen voor je omgeving](/guides/settings/). Typ de commando's via USB, bijvoorbeeld in de [seriële console](/firmware/console/). Deze lijst gaat uit van MeshCore-firmware 1.19.0.

## Voordat je begint {#start}

- [ ] De [dekkingskaarten](/map/) of je [lokale groep](/community/) geven aan
      dat het gebied een repeater nodig heeft. Zie [Heb je er een nodig?](/repeater-guide/#need)
- [ ] De eigenaar van de locatie heeft toestemming gegeven en je kunt bij de repeater
      komen voor onderhoud. Zie [Een repeater op je gebouw](/guides/host-a-repeater/).
- [ ] Accu en paneel zijn berekend op de slechtste wintermaand. Zie
      [Stroom en zonnepaneel berekenen](/repeater-guide/#power).

## Op je bureau, via USB {#usb}

- [ ] Het board draait de **Repeater**-firmware: `ver` toont de versie. Zie
      [Stel hem in](/repeater-guide/#config).
- [ ] Op een nRF52-board staat `OTAFIX` in het antwoord op
      `get bootloader.ver`. Zie [Update hem draadloos](/repeater-guide/#update).
- [ ] `get radio` toont de preset van jouw gebied.
- [ ] `get dutycycle` toont 10. Zie [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` plus de versterking van je antenne blijft binnen 500 mW e.r.p. Zie
      [Vermogen: e.r.p. en je antenne](/repeater-guide/#erp).
- [ ] Het beheerderswachtwoord is niet meer `password`.
- [ ] `get guest.password` toont een wachtwoord.
- [ ] `get name` toont de naam die je lokale groep voor haar repeaters gebruikt.
- [ ] `get lat` en `get lon` tonen de positie van de opstelplek.
- [ ] `get owner.info` toont hoe andere beheerders je kunnen bereiken.
- [ ] `region` toont de regio's van jouw gebied. `get flood.max.advert` en
      `get flood.max.unscoped` tonen de hoplimieten daarvan. Zie
      [Houd het verkeer laag](/guides/settings/#traffic).
- [ ] Je hebt de privésleutel uit `get prv.key` op een veilige plek bewaard.
- [ ] `clock` toont de huidige tijd, in UTC.
- [ ] Bij zonne-energie toont `powersaving` de waarde `on`.

## Op het dak {#roof}

- [ ] De antenne zit vast voordat de repeater stroom krijgt.
- [ ] De antenne staat rechtop boven op de mast, uit de buurt van metaal. Zie
      [Montage](/guides/antenna/#mounting).
- [ ] Elke connector buiten is afgedicht en de kabel heeft een druiplus.
- [ ] De behuizing is dicht en heeft een ventilatie- of afvoergat. Zie
      [Hardware](/repeater-guide/#hardware).
- [ ] Op de kast zit een label dat vertelt hoe iemand je bereikt, met de link
      `meshcore-info.eu/found`. Daar leest een vinder
      [wat de kast is](/found-a-repeater/).

## Voordat je vertrekt {#leave}

- [ ] Op afstand bereikt je companion de repeater in de app.
- [ ] Je hebt `advert` verstuurd, zodat nodes in de hele mesh de repeater leren kennen.
- [ ] Je [lokale groep](/community/) weet dat de repeater draait.

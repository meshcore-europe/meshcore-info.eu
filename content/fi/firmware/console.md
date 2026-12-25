---
title: Sarjakonsoli
layout: console
lead: Kirjoita komentoja toistimellesi selaimesta USB:n kautta.
description: Määritä MeshCore-toistin, room server tai sensori USB:n kautta Chromessa, Edgessä tai Operassa. Sarjakonsoli toimii selaimessa, eikä sinun tarvitse asentaa mitään.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6f9b21c4'
  seeded: '2026-12-25'
  fields: {title: '4e3c41fa', lead: 'f0d52063', description: '5d53ba06'}
  sections: ['6f9b21c4']
  blocks: ['dc8e6e10', '81b697e3']
---

Toistin välittää viestejä eteenpäin, room server tallentaa ryhmän julkaisuja ja anturi raportoi lukemia. Niillä ei ole sovellusta, joten määrität ne kirjoittamalla komentoja USB:n kautta. Liitä solmu tietokoneeseen, avaa tämä sivu tietokoneella selaimessa Chrome, Edge tai Opera ja valitse solmusi portti. Konsoli lähettää ensin komennot `get role` ja `ver`, jotta se tietää, mikä solmusi on. Kumpikin vain lukee. Sitten se näyttää, mitä solmusi sanoo; kirjoita komento, kuten `get name`, ja paina Enter. Kirjoittaessasi se ehdottaa komentoja, joita solmusi ymmärtää, ja Tab täyttää ensimmäisen.

Companion eli solmu, jolta lähetät viestejä, viestii sen sijaan sovelluksen kanssa USB:n kautta. Sen komentorivi on MeshCore-sovelluksessa, versiossa 1.50 tai uudemmassa.

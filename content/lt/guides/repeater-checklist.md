---
title: Retransliatoriaus kontrolinis sąrašas
lead: Patikrink retransliatorių, kol dar jo neiškėlei. Kiekvienoje eilutėje rasi, ką tikrinti, kokia komanda tai parodo ir kuris vadovas tai paaiškina.
description: 'MeshCore retransliatoriaus kontrolinis sąrašas prieš keliant jį ant stogo ar stiebo: ką patikrinti per USB, kaip jį pritvirtinti ir kaip išbandyti prieš išeinant.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-12'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Ant stogo esantį retransliatorių sunku pasiekti, todėl patikrink jį, kol jis dar ant tavo stalo. [Retransliatoriaus vadove](/repeater-guide/) paaiškintas kiekvienas žingsnis. Reikšmes, pavyzdžiui, profilį ir šuolių ribas, rasi [tavo vietovės nustatymuose](/guides/settings/). Komandas įvesk per USB, pavyzdžiui, [nuosekliojo prievado konsolėje](/firmware/console/). Šis sąrašas atitinka MeshCore programinės įrangos 1.19.0 versiją.

## Prieš pradėdamas {#start}

- [ ] [Aprėpties žemėlapiai](/map/) arba tavo [vietinė grupė](/community/) rodo,
      kad vietovei reikia retransliatoriaus. Žr. [Ar tau jo reikia?](/repeater-guide/#need)
- [ ] Objekto savininkas sutiko, o tu gali pasiekti retransliatorių
      priežiūros darbams. Žr. [Retransliatorius ant tavo pastato](/guides/host-a-repeater/).
- [ ] Akumuliatoriaus ir saulės skydelio dydis parinktas pagal blogiausią žiemos mėnesį. Žr.
      [Maitinimas ir saulės sistemos dydis](/repeater-guide/#power).

## Prie stalo, per USB {#usb}

- [ ] Plokštėje veikia **Repeater** programinė įranga: `ver` rodo jos versiją. Žr.
      [Nustatymas](/repeater-guide/#config).
- [ ] nRF52 plokštėje atsakyme į `get bootloader.ver` yra `OTAFIX`.
      Žr. [Atnaujinimas belaidžiu ryšiu](/repeater-guide/#update).
- [ ] `get radio` rodo tavo vietovės profilį.
- [ ] `get dutycycle` rodo 10. Žr. [Darbo ciklas](/repeater-guide/#duty-cycle).
- [ ] `get tx` kartu su tavo antenos stiprinimu neviršija 500 mW e.r.p. Žr.
      [Galia: e.r.p. ir tavo antena](/repeater-guide/#erp).
- [ ] Administratoriaus slaptažodis nebėra `password`.
- [ ] `get guest.password` rodo slaptažodį.
- [ ] `get name` rodo pavadinimą, kurį tavo vietinė grupė naudoja savo retransliatoriams.
- [ ] `get lat` ir `get lon` rodo įrengimo vietą.
- [ ] `get owner.info` rodo, kaip kiti operatoriai gali su tavimi susisiekti.
- [ ] `region` rodo tavo vietovės regionus. `get flood.max.advert` ir
      `get flood.max.unscoped` rodo jos šuolių ribas. Žr.
      [Mažink srautą](/guides/settings/#traffic).
- [ ] Privatųjį raktą iš `get prv.key` išsaugojai saugioje vietoje.
- [ ] `clock` rodo dabartinį laiką UTC.
- [ ] Jei maitinama saulės energija, `powersaving` rodo `on`.

## Ant stogo {#roof}

- [ ] Anteną prijungi prieš įjungdamas retransliatoriaus maitinimą.
- [ ] Antena stovi vertikaliai stiebo viršuje, atokiau nuo metalo. Žr.
      [Montavimas](/guides/antenna/#mounting).
- [ ] Kiekviena lauko jungtis užsandarinta, o kabelis turi nuvarvėjimo kilpą.
- [ ] Korpusas uždarytas, jame yra vėdinimo arba vandens nutekėjimo anga. Žr.
      [Aparatinė įranga](/repeater-guide/#hardware).
- [ ] Ant dėžutės yra etiketė, kurioje nurodyta, kaip su tavimi susisiekti, ir nuoroda
      `meshcore-info.eu/found`. Radusiam žmogui ji paaiškina,
      [kas yra ši dėžutė](/found-a-repeater/).

## Prieš išeidamas {#leave}

- [ ] Iš toliau tavo kompanionas programėlėje pasiekia retransliatorių.
- [ ] Išsiuntei `advert`, todėl mazgai visame mesh tinkle sužino apie retransliatorių.
- [ ] Tavo [vietinė grupė](/community/) žino, kad jis veikia.

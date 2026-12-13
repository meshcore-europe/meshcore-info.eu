---
title: Listă de verificare pentru repetor
lead: Verifică-ți repetorul înainte să-l montezi sus. Fiecare rând îți spune ce verifici, comanda care îți arată valoarea și ghidul care o explică.
description: 'O listă de verificare pentru un repetor MeshCore înainte să ajungă pe un acoperiș sau pe un catarg: ce verifici prin USB, cum îl montezi și testul de dinainte să pleci.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '75e42dba'
  seeded: '2026-12-13'
  fields: {title: 'e982ea2f', lead: '664a2839', description: '01f56863'}
  sections: ['916da04d', 'fa59a622', '4a833bd1', '21c7dea3', 'b0bca495']
  blocks: ['916da04d', 'a7ba4c46', '138f2416', '2f0a8827', '88fd1f4a', '589c7b4f', '24e580b9', 'e12f330e', 'f9d29fc2']
---

Un repetor de pe acoperiș e greu accesibil, așa că verifică-l cât timp e încă pe birou. [Ghidul pentru repetor](/repeater-guide/) explică fiecare pas. Valorile, cum ar fi presetarea și limitele de salturi, vin din [setările pentru zona ta](/guides/settings/). Tastează comenzile prin USB, de exemplu în [consola serială](/firmware/console/). Lista aceasta se bazează pe firmware-ul MeshCore 1.19.0.

## Înainte să începi {#start}

- [ ] [Hărțile de acoperire](/map/) sau [grupul tău local](/community/) arată
      că zona are nevoie de un repetor. Vezi [Ai nevoie de unul?](/repeater-guide/#need)
- [ ] Proprietarul locației a fost de acord, iar tu poți ajunge la repetor
      pentru întreținere. Vezi [Un repetor pe clădirea ta](/guides/host-a-repeater/).
- [ ] Bateria și panoul sunt dimensionate pentru cea mai grea lună de iarnă. Vezi
      [Alimentare și dimensionare solară](/repeater-guide/#power).

## La birou, prin USB {#usb}

- [ ] Placa rulează firmware-ul **Repeater**: `ver` arată versiunea lui. Vezi
      [Configurează-l](/repeater-guide/#config).
- [ ] La o placă nRF52, răspunsul la `get bootloader.ver` conține `OTAFIX`.
      Vezi [Actualizează-l prin aer](/repeater-guide/#update).
- [ ] `get radio` arată presetarea zonei tale.
- [ ] `get dutycycle` arată 10. Vezi [Duty cycle](/repeater-guide/#duty-cycle).
- [ ] `get tx` plus câștigul antenei tale rămâne în limita de 500 mW e.r.p. Vezi
      [Putere: e.r.p. și antena ta](/repeater-guide/#erp).
- [ ] Parola de admin nu mai este `password`.
- [ ] `get guest.password` arată o parolă.
- [ ] `get name` arată numele pe care grupul tău local îl folosește pentru repetoarele lui.
- [ ] `get lat` și `get lon` arată poziția amplasamentului.
- [ ] `get owner.info` arată cum te pot contacta alți operatori.
- [ ] `region` arată regiunile zonei tale. `get flood.max.advert` și
      `get flood.max.unscoped` arată limitele ei de salturi. Vezi
      [Redu traficul](/guides/settings/#traffic).
- [ ] Ai păstrat cheia privată din `get prv.key` într-un loc sigur.
- [ ] `clock` arată ora curentă, în UTC.
- [ ] La alimentarea solară, `powersaving` arată `on`.

## Pe acoperiș {#roof}

- [ ] Antena e montată înainte să alimentezi repetorul.
- [ ] Antena stă vertical, în vârful catargului, departe de metal. Vezi
      [Montare](/guides/antenna/#mounting).
- [ ] Fiecare conector din exterior e etanșat, iar cablul are o buclă de scurgere.
- [ ] Carcasa e închisă și are un orificiu de aerisire sau de scurgere. Vezi
      [Hardware](/repeater-guide/#hardware).
- [ ] O etichetă pe cutie arată cum te poate contacta cineva, cu linkul
      `meshcore-info.eu/found`. Eticheta îi explică celui care găsește cutia
      [ce este ea](/found-a-repeater/).

## Înainte să pleci {#leave}

- [ ] De la distanță, companionul tău ajunge la repetor din aplicație.
- [ ] Ai trimis `advert`, ca nodurile din toată rețeaua mesh să afle de repetor.
- [ ] [Grupul tău local](/community/) știe că repetorul funcționează.

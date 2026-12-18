---
title: 'Hub and spoke: o coloană vertebrală pentru mesh?'
lead: Câteva repetoare amplasate sus formează coloana vertebrală, iar în jurul lor stau celule mici de companioni. Afli ce ar rezolva asta, de ce MeshCore nu o poate face azi și ce te duce aproape de rezultat chiar acum.
description: 'Hub and spoke pentru MeshCore: o coloană vertebrală pe frecvența ei sau pe 2.4 GHz, cu celule locale. Ce ar rezolva, ce o blochează în firmware-ul 1.19.0 și ce funcționează azi.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '89d3fff4'
  seeded: '2026-12-18'
  fields: {title: 'c412a57b', lead: '227da96a', description: '56764e4a'}
  sections: ['90cd12ac', '0e0654af', '0b298fff', 'c12f568f', '6410a432', '785b33a6']
  blocks: ['90cd12ac', '9bd6e6b9', 'fe4ee02d', 'b20e5d48', '028cb981', '8abf520c', '4729249e', '0e219105', '28582321', 'e09d6078', '2ab309b6', 'ecfdf417', '7a3087d0', 'd4bb6180', '4fd75330', '27616583', 'e414c4c4', 'dd8979e8', '6a2ba881', '8e5e4975', 'd36db5ec']
---

Ideea apare de fiecare dată când un mesh local se aglomerează. MeshCore nu
poate face asta azi. Cu regiuni, mai puține repetoare și mai mulți companioni
obții mare parte din ce promite, cu firmware-ul pe care îl ai deja. Pagina
de față se bazează pe firmware-ul MeshCore 1.19.0.

## Ideea {#idea}

Hub and spoke împarte mesh-ul în două niveluri, ca punctele de acces Wi-Fi
dintr-un birou:

- **Coloana vertebrală.** Câteva repetoare pe locuri înalte duc traficul
  între zone, pe o frecvență proprie sau pe 2.4 GHz.
- **Celulele.** În jurul fiecărui punct al coloanei vertebrale e o celulă de
  circa 10 km, cu 1 până la 3 repetoare. Celulele vecine folosesc frecvențe
  diferite, așa că nu-și iau una alteia timp de emisie.

Un repetor retransmite mesajele pentru toată lumea. Un companion e nodul de
pe care trimiți mesaje, asociat cu telefonul tău. Într-o celulă, companionii
comunică prin repetoarele lor, iar pe coloana vertebrală trece doar traficul
pentru destinații mai îndepărtate.

## De ce e atrăgătoare {#why}

Toate nodurile care se aud între ele împart un singur canal. Doar unul dintre
ele poate emite la un moment dat. Fiecare repetor emite cel mult 360 de
secunde pe oră: acesta e [ciclul de funcționare](/repeater-guide/#duty-cycle)
de 10%. Pe o presetare SF7, cum e Netherlands, un mesaj scurt pe canal
durează circa 0,23 secunde, deci un repetor retransmite circa 1.500 de
astfel de mesaje pe oră.

Fiecare flood costă o transmisie pentru fiecare repetor care îl aude. Cu 5
repetoare în raza unul altuia, un mesaj pleacă de 6 ori. Imaginează-ți un
oraș în care 10.000 de oameni trimit fiecare câte un mesaj. La 1.500 pe oră,
asta înseamnă peste 6 ore de emisie pentru fiecare repetor.

Hub and spoke reduce ambele cifre. Fiecare celulă primește un canal propriu,
iar un mesaj rămâne în celula lui dacă nu e destinat mai departe.

## De ce MeshCore nu poate face asta azi {#why-not}

**Un nod are un singur radio, pe o singură frecvență.** Un repetor ascultă și
emite pe frecvența pe care o setezi tu. Ca să treacă traficul între o celulă
și o coloană vertebrală pe altă frecvență, ai nevoie de 2 plăci legate printr-o
punte. MeshCore are așa ceva: printr-un cablu serial sau prin ESP-NOW,
legătura Wi-Fi de la Espressif între plăci ESP32 (`get bridge.type`).

**O punte trece totul mai departe.** Puntea transmite dincolo tot ce emite
repetorul ei. Partea cealaltă face din nou flood cu el. Fără
[regiuni](/guides/settings/#traffic), fiecare flood din fiecare celulă ajunge
în toate celelalte celule, iar coloana vertebrală nu economisește nimic. Aici
regiunile fac treaba, nu frecvența separată.

**Companionii nu schimbă celula.** Un companion folosește singura frecvență
pe care o setezi în aplicație. MeshCore nu are cum să pună un companion într-o
celulă sau să-l mute în celula următoare când călătorești. Pentru ambele ar
trebui firmware nou pe fiecare companion și o aplicație care să participe.

**Banda are loc pentru 4 canale.** Presetările europene ale MeshCore stau între
869.40 și 869.65 MHz, pe o lățime de 250 kHz. Acolo încap 4 canale de 62.5 kHz.
Fiecare nod de pe fiecare canal respectă ciclul de funcționare de 10%. Două
radiouri în aceeași cutie, pe canale vecine, se și asurzesc reciproc: cât
timp unul emite, celălalt aude puțin.

**2.4 GHz ajunge mai puțin departe.** În banda de 2.4 GHz, un nod poate radia
cel mult 100 mW e.i.r.p., inclusiv câștigul antenei. Pe 869 MHz, un repetor
poate radia 500 mW e.r.p., pe o frecvență care ajunge mai departe. Pe 10 km, o
legătură pe 2.4 GHz cere vizibilitate directă și o antenă parabolică la ambele
capete: o legătură fixă între 2 piloni, nu o rețea care se schimbă singură.

**Nimeni nu conduce mesh-ul.** Oricine poate pune un repetor, pe orice
acoperiș, cu orice setări. O coloană vertebrală funcționează doar dacă
proprietarii locurilor înalte cad de acord asupra frecvențelor, a regiunilor
și a cine cu cine se leagă. Pentru asta e nevoie de un grup local, nu de o
funcție de firmware.

## Ce funcționează azi {#today}

Cu pașii de mai jos obții mare parte din ce promite hub and spoke, cu
firmware-ul 1.19.0:

- **Mai puține repetoare, mai mulți companioni.** Acolo unde mesh-ul ajunge
  deja la tine, un companion la fereastra mansardei nu adaugă trafic. Un
  repetor în același loc adaugă o transmisie la fiecare flood. Vezi
  [ai nevoie de unul?](/repeater-guide/#need)
- **Regiunile pe post de celule.** Pune fiecare repetor doar în regiunile pe
  care le deservește. Un mesaj pentru `nl-ov-zwo` rămâne atunci la
  repetoarele din grupul respectiv. Asta e celula, fără o frecvență proprie.
- **Limite de salturi.** Cu `set flood.max.unscoped 1` și
  `set flood.max.advert 3`, traficul fără regiune rămâne aproape de casă.
  [Setările recomandate](/guides/settings/#traffic) le enumeră pe zone.
- **Locuri înalte, stabilite de comun acord.** Planifică împreună cu
  [grupul tău local](/community/) puținele repetoare care leagă zonele între
  ele: unde stau, în ce regiuni sunt și cu ce putere emit.
- **Ține flood-urile departe.** În [Fă mesh-ul rezistent](/guides/resilient/)
  afli cum recunoști un flood și ce setare îl oprește.

## Surse {#sources}

- Referința de comenzi MeshCore 1.19.0:
  [punte, regiuni și limite de salturi](https://github.com/meshcore-dev/MeshCore/blob/main/docs/cli_commands.md).
- 869.40 până la 869.65 MHz: [Recomandarea CEPT ERC 70-03](https://docdb.cept.org/document/845),
  Anexa 1, banda h1.7. Vezi [limitele legale](/repeater-guide/#legal).
- 2.4 GHz: [ETSI EN 300 328 V2.2.2](https://www.etsi.org/deliver/etsi_en/300300_300399/300328/02.02.02_60/en_300328v020202p.pdf),
  clauza 4.3.2.2: cel mult 20 dBm (100 mW) e.i.r.p. Verificat pe 15 decembrie 2026.

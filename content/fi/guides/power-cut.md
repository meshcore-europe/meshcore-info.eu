---
title: Kun sähköt ovat poikki päiväkausia
lead: MeshCore toimii ilman internetiä ja verkkovirtaa, mutta vain jos valmistelet sen ennen sähkökatkoa. Tältä sivulta näet, mitä kannattaa järjestää nyt ja miten käytät meshiä sähkökatkon aikana.
description: 'Valmistele MeshCore pitkää sähkökatkoa varten: lataa ja testaa companion, selvitä paikallisen ryhmäsi kanava, pidä toistin käynnissä akulla tai aurinkovoimalla ja lähetä katkon aikana vähemmän.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Akkukäyttöiset companion ja toistin välittävät viestejä, vaikka sähköt ja
internet olisivat poikki. Tämä toimii vain, jos olet valmistellut kaiken
etukäteen. Sähkökatkon aikana et voi ladata sovellusta, etsiä kanavaa tai
ostaa laitetta. Sivu perustuu MeshCore-laiteohjelmiston versioon 1.19.0.

{{< callout type="warning" >}}
MeshCore ei ole hätäpalvelu. Vaaratilanteessa soita numeroon 112. Kukaan
ei tiedä, välittääkö lähialueesi mesh viestin kriisin aikana. Se riippuu
ympärilläsi olevista toistimista, niiden akuista ja liikenteen määrästä.
{{< /callout >}}

## Ennen sähkökatkoa {#before}

- **Ota companion käyttöön nyt.** Companion on solmu, jonka kautta lähetät
  viestejä. Se on pariliitetty puhelimeesi. MeshCore-sovellus on yhteydessä
  siihen Bluetoothilla ilman internetiä. Asenna laiteohjelmisto, tee
  pariliitos ja valitse alueesi [esiasetus](/guides/settings/) jo tänään.
- **Tallenna yhteystiedot ja kanavat.** Lisää yhteystiedoiksi ihmiset,
  jotka haluat tavoittaa, ja liity paikallisiin kanaviin. Sähkökatkon
  aikana et voi tarkistaa niitä miltään verkkosivulta.
- **Sovi kanavasta kotiväen kanssa.** Valitse yksi kanava ja aika, jolloin
  katsotte sitä, esimerkiksi joka tasatunti. Kirjoita tiedot paperille.
- **Tunne paikallinen ryhmäsi.** [Paikallinen ryhmäsi](/community/) tietää,
  missä toistimissa on akku. Ryhmällä voi myös olla kanava tätä varten.
  Kysy asiasta nyt.
- **Lataa ja pidä ladattuna.** Pidä varalla varavirtalähde puhelimelle ja
  companionille ja lataa molemmat kerran kuussa. Selvitä, kuinka kauan
  companionisi toimii yhdellä latauksella.
- **Testaa.** Lähetä kerran kuussa viesti jollekulle muutaman korttelin
  päähän. Silloin tiedät, että yhteys toimii, ennen kuin tarvitset sitä.

## Toistimesi {#repeater}

Toistin välittää viestejä eteenpäin kaikille. Verkkovirralla toimiva
toistin sammuu, kun sähköt katkeavat. Näin pidät sen käynnissä:

- **Anna sille akku.** Varaudu vähintään 5–7 päivään ilman aurinkoa.
  [Toistinoppaasta](/repeater-guide/#power) näet, miten mittaat kuorman
  ja mitoitat akun ja paneelin.
- **Ota virransäästö käyttöön.** Komennolla `powersaving on` toistin voi
  nukkua pakettien välillä.
- **Pidä kello ajassa.** Toistin, jossa ei ole kellomoduulia, menettää ajan
  jokaisessa sähkökatkossa. Asetat ajan uudelleen puhelimesta komennolla
  `clock sync`.

## Sähkökatkon aikana {#during}

- **Lähetä vähemmän.** Jokainen toistin, joka kuulee viestisi, lähettää sen
  uudelleen. Kaikki toistimet jakavat saman lähetysajan. Kirjoita lyhyitä
  viestejä äläkä toista viestiä, johon ei ole vielä vastattu.
- **Pysy omalla alueellasi.** Lähetä pienimmälle
  [alueelle](/guides/settings/#traffic), joka tavoittaa viestisi
  vastaanottajat.
- **Säästä akkuja.** Himmennä puhelimesi näyttöä. Katso meshiä sovittuina
  aikoina, älä koko päivää.
- **Varaudu katkoksiin.** [Peittokartat](/map/) ja analysointityökalut
  tarvitsevat internetin, joten ne lakkaavat toimimasta. Kun toistimen
  akku loppuu, toistin putoaa meshistä. Viestit voivat silloin kulkea
  toista reittiä tai jäädä perille pääsemättä.

## Mitä muuta tarvitset {#else}

MeshCore välittää lyhyitä tekstiviestejä. Se ei korvaa radiota uutisten
seuraamiseen eikä puhelinyhteyttä hätäpalveluihin. Maasi viranomaiset
kertovat, mitä muuta kotona kannattaa pitää. Esimerkiksi Alankomaissa ohjeet
antaa [Denk vooruit](https://www.denkvooruit.nl) ja Saksassa
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html).

Euroopan komissio julkaisi marraskuussa 2026
[väestön varautumista koskevat ohjeet](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness).
Niiden mukaan kotitalouden suunnitelmassa kannattaa kertoa, miten tavoitat
perheen ja ystävät, kun mobiiliverkot eivät toimi. Mesh voi olla yksi keino,
kun olet ensin testannut sen kotoa käsin. Ohjeissa ei mainita mesh-radioita.

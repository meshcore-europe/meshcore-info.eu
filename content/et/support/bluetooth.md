---
title: Rakendus ei leia sõlme või kaotab ühenduse
lead: 'MeshCore rakendus ei näe sinu sõlme üle Bluetoothi, sidumine ebaõnnestub või ühendus katkeb pidevalt. Kontrolli kõigepealt püsivara: see on kõige sagedasem põhjus.'
description: MeshCore rakendus ei leia sinu sõlme üle Bluetoothi? Kontrolli paigaldatud püsivara, sidumiskoodi, telefoni vana sidumist ja päästerežiimi. Kontrollitud püsivara 1.19.0 põhjal.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '5c5b3b76'
  seeded: '2026-12-25'
  fields: {title: 'd4a67b3e', lead: 'e3b6e452', description: '3c7b3fee'}
  sections: ['83a99ea7', 'abb2114c', 'afae18be', '880daa37', '72a053ed', 'b7f6a0b4']
  blocks: ['83a99ea7', 'ec5b7508', '58cca6fb', '61aff08f', '00fb3d46', '38b65f16', 'f4ea6602', '8123494f', 'd914bebd', '6c0ec11d', '1e4acc62', 'fbff0da3', 'c7922a2c', '66e8a73f', '9f6efd17']
---

See leht põhineb MeshCore püsivaral 1.19.0.

## 1. Kontrolli, kas plaadil on Bluetooth companion {#firmware}

Rakendusega suhtleb üle Bluetoothi ainult Bluetoothi companioni püsivara.

- **Companion USB** töötab ainult kaabli kaudu.
- **Repiitril ja room serveril** pole Bluetoothi üldse. Nendeni jõuad oma
  companionist üle võrgu või USB kaudu
  [jadakonsoolis](/firmware/console/).

Paigalda püsivara uuesti [flasheriga](/firmware/flasher/) ja vali Bluetoothi
companion.

## 2. Sidumiskood {#pin}

Rakendus küsib PIN-koodi. Ekraaniga plaat näitab seda ekraanil. Ilma ekraanita
on vaikekood `123456`.

## 3. Sidumine ebaõnnestub korduvalt {#pairing}

Sinu telefonis võib olla alles vana sidumine, näiteks pärast plaadi uuesti
flashimist. Eemalda sõlm telefoni Bluetoothi seadetest, lülita Bluetooth välja
ja uuesti sisse ning seo seade uuesti.

## 4. Ühendus katkeb pidevalt {#drops}

Hoia telefoni sõlme lähedal. Heltec V3 sisseehitatud Bluetoothi antenn on väike
ja ulatub vaid mõne meetri kaugusele.

## 5. Miski ei aita {#rescue}

**Mõnel plaadil on kasutajanupp**, näiteks mõnel RAK-i plaadil ja Heltec T114-l.
Hoia seda all esimese 8 sekundi jooksul pärast plaadi käivitumist. Siis avab
companion USB kaudu päästekonsooli. Konsoolis aadressil
[flasher.meshcore.io](https://flasher.meshcore.io) määrad käsuga `set pin <pin>`
uue Bluetoothi PIN-koodi ja käsuga `erase` tühjendad seadme.

**Alusta puhtalt lehelt.** Kustuta flasheris välkmälu ja paigalda Bluetoothi
companion uuesti. Sellega kustuvad ka sinu võti ja kontaktid. Kui rakendus veel
ühendub, ekspordi enne oma seaded ja impordi need hiljem tagasi.

**Ikka ei õnnestu?** Küsi abi oma [kohalikust grupist](/community/) või vaata
teisi [probleeme](/support/).

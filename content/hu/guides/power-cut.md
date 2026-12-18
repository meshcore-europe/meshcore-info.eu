---
title: Ha napokig nincs áram
lead: A MeshCore működik internet és hálózati áram nélkül, de csak akkor, ha még az áramszünet előtt beállítod. Mit intézz el most, és hogyan használd a mesh-t, amíg nincs áram.
description: 'Készítsd fel a MeshCore-t egy hosszú áramszünetre: töltsd fel és próbáld ki a companiont, ismerd a helyi csoportod csatornáját, működtesd az átjátszódat akkuról vagy napelemről, és küldj kevesebbet, amíg nincs áram.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'd4600a45'
  seeded: '2026-12-18'
  fields: {title: 'd0928dc1', lead: 'c2cd8f40', description: '69fbf406'}
  sections: ['1aeff80d', 'c0199dfb', '420b03c9', 'b1c1ebc7', 'ef224612']
  blocks: ['adb0f29e', 'bed6b0c8', 'c9437770', 'c958a61a', 'f25705d0', '390e3cb9', 'c181d419', 'bd673703', '1e1539fa', 'c0c80516', 'df5bb7e6', '5f9ed6c5']
---

Az akkumulátoros companion és átjátszó akkor is továbbítja az üzeneteket,
ha nincs áram és internet. Ehhez viszont mindent előre be kell állítanod.
Áramszünet alatt nem tudsz appot letölteni, csatornát keresni vagy panelt
venni. Ez az oldal a MeshCore 1.19.0-s firmware-jét követi.

{{< callout type="warning" >}}
A MeshCore nem segélyhívó szolgáltatás. Veszély esetén hívd a 112-t. Senki
sem tudja, hogy válság idején a közeli mesh továbbítja-e az üzenetedet. Ez a
környékeden lévő átjátszókon, azok akkumulátorán és a forgalmon múlik.
{{< /callout >}}

## Mielőtt elmegy az áram {#before}

- **Állítsd be most a companiont.** A companion az a csomópont, amelyről
  üzenetet küldesz, és a telefonoddal van párosítva. A MeshCore app
  Bluetooth-on kommunikál vele, internet nélkül. Még ma írd fel rá a
  firmware-t, végezd el a párosítást, és állítsd be a környéked
  [előbeállítását](/guides/settings/).
- **Mentsd el a kapcsolataidat és a csatornáidat.** Vedd fel kapcsolatként
  azokat, akiket el akarsz érni, és lépj be a helyi csatornákba. Áramszünet
  alatt nincs weboldal, ahol utánanézhetnél.
- **Egyezz meg egy csatornában a veled élőkkel.** Válasszatok egy csatornát és
  egy időpontot, amikor megnézitek, például minden egész órában. Írd fel
  papírra.
- **Ismerd meg a helyi csoportodat.** A [helyi csoportod](/community/) tudja,
  melyik átjátszónak van akkumulátora. Lehet, hogy erre a célra csatornát is
  működtet. Kérdezd meg most.
- **Töltsd fel, és tartsd feltöltve.** Tarts egy powerbankot a telefonodhoz
  és a companionhöz, és mindkettőt töltsd fel havonta. Nézd meg, meddig bírja
  a companion egy töltéssel.
- **Próbáld ki.** Havonta egyszer küldj üzenetet valakinek, aki pár utcányira
  lakik. Így tudod, hogy működik, mielőtt szükséged lenne rá.

## Az átjátszód {#repeater}

Az átjátszó mindenkinek továbbítja az üzeneteket. Hálózati áramról működve
leáll, amikor elmegy az áram. Hogy működjön tovább:

- **Adj neki akkumulátort.** Számolj legalább 5–7 napnyi, napsütés nélküli
  idővel. Az [átjátszó-útmutatóban](/repeater-guide/#power) megtalálod,
  hogyan mérd meg a terhelést, és hogyan méretezd az akkumulátort és a
  napelemet.
- **Kapcsold be az energiatakarékos módot.** A `powersaving on` parancs után
  az átjátszó alszik a csomagok között.
- **Gondoskodj az óráról.** Az óramodul nélküli átjátszó minden
  áramszünetnél elveszíti az időt. A telefonodról kiadott `clock sync`
  paranccsal újra beállítod.

## Amíg nincs áram {#during}

- **Küldj kevesebbet.** Minden átjátszó, amely hallja az üzenetedet, újra
  elküldi, és mindegyik ugyanazon az adási időn osztozik. Írj rövid üzeneteket,
  és ne küldd el újra azt, amelyre még nem jött válasz.
- **Maradj a régiódban.** A legkisebb olyan
  [régióba](/guides/settings/#traffic) küldj, amely még eléri azokat, akiknek
  írsz.
- **Kíméld az akkumulátorokat.** Vedd lejjebb a telefonod
  képernyőfényerejét, és ne egész nap figyeld a mesh-t, hanem a megbeszélt
  időpontokban nézz rá.
- **Számíts kiesésekre.** A [lefedettségi térképekhez](/map/) és az
  elemzőkhöz internet kell, ezért ezek leállnak. Ha egy átjátszó akkuja
  lemerül, kiesik a mesh-ből. Ilyenkor az üzenetek más útvonalon mehetnek,
  vagy nem érnek célba.

## Mire van még szükséged {#else}

A MeshCore rövid szöveges üzeneteket továbbít. Nem helyettesíti a rádiót,
amelyből a híreket hallod, és a segélyhívók felé vezető telefonvonalat sem.
A kormány megmondja, mit tarts még otthon: Hollandiában például a
[Denk vooruit](https://www.denkvooruit.nl), Németországban a
[BBK](https://www.bbk.bund.de/DE/Warnung-Vorsorge/Vorsorge/vorsorge_node.html).

Az Európai Bizottság 2026. novemberi
[iránymutatása a lakosság felkészültségéről](https://civil-protection-knowledge-network.europa.eu/preparedness-0/guidelines-population-preparedness)
azt javasolja, hogy a háztartási terv rögzítse, hogyan éred el a családot és
a barátokat, ha a mobilhálózat nem működik. A mesh lehet az egyik mód, ha
otthonról már kipróbáltad. Az iránymutatás nem említ mesh-rádiót.

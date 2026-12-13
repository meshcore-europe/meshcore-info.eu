---
title: CLI-parancsok
layout: cli
lead: Minden parancs az átjátszódhoz, a room serverhez, az érzékelődhöz vagy a companionödhöz, aszerint csoportosítva, mit szeretnél csinálni. Olvasd el, mit csinál, és milyen értékkel indul, add meg a sajátodat, és másold ki.
description: 'A MeshCore firmware 1.19.0 minden parancsa átjátszókhoz, room serverekhez, szenzorokhoz és companionökhöz, feladat szerint csoportosítva: mit csinál, milyen értékkel indul a firmware, és mely csomópontokon érhető el.'
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'b746e6d8'
  seeded: '2026-12-13'
  fields: {title: 'a13cc6cb', lead: 'ee254060', description: '5a6ce316'}
  sections: ['b746e6d8']
  blocks: ['0107ac0c', '66c83d82', '25f92f81', 'f28cf8b4']
---

Ezek a parancsok a MeshCore firmware 1.19.0 verzióját követik, a firmware forráskódja alapján. Ha egy parancs egy friss verzióban jelent meg, jelzi, melyik verzió kell hozzá. Az átjátszó továbbadja az üzeneteket, a room server egy csoport bejegyzéseit tárolja, a szenzor méréseket küld. A room serverek, a szenzorok és a companionok sok parancson osztoznak. Minden parancs jelzi, mely csomópontokon érhető el. A „Melyik csomópont?” csak a te csomópontod parancsait mutatja.

Átjátszón, room serveren vagy szenzoron USB-n keresztül írod be őket a számítógépedről, például az oldal [soros konzoljában](/firmware/console/). A MeshCore app a mesh hálózaton keresztül küldi el őket. Az [átjátszó-útmutató](/repeater-guide/#config) mindkét módot bemutatja.

Az 1.18 óta a companionnek is van parancssora. A companion az a csomópont, amelyről üzenetet küldesz: a telefonodhoz vagy a laptopodhoz párosítod, vagy saját képernyője van. Az 1.50-es vagy újabb MeshCore appban nyisd meg a beállításokban a Command Line menüpontot. A Remote CLI jogosultsággal rendelkező kapcsolat a mesh-en át ugyanezeket a parancsokat küldheti a companionödnek. Ezek közé tartoznak a Wi-Fi és a PIN parancsok is.

A parancsoknál megadott kezdőérték az átjátszó értéke. A room server, a szenzor vagy a companion más értékről is indulhat. A csak companionön elérhető parancsok a saját kezdőértéküket mutatják.

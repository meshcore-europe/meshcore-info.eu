---
title: Webový flasher nefunguje
lead: Prohlížeč tvou desku nevidí, nebo se flashování zastaví v půlce. Zkontroluj prohlížeč, kabel a režim desky.
description: Webový flasher pro MeshCore nefunguje? Použij Chrome, Edge nebo Operu, datový kabel, správný port, na desce s nRF52 režim DFU a na Linuxu přístup k sériovému portu. Ověřeno s firmwarem 1.19.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '18c721ad'
  seeded: '2026-12-18'
  fields: {title: 'f292794c', lead: '7b3f77ba', description: '7391c9fe'}
  sections: ['bf132b25', '07e60746', 'c372e7b8', '447b496e', 'b42fa3a6', '2dd4212b', '4607a624']
  blocks: ['bf132b25', '102d8b39', 'fa65f413', '32e1d9dc', 'bccadf4d', '4dab4f65', '2b76aaee', '489efc8a', '6ec1d0de', '663e6e3a', 'a6c4da1c', '639c01bb', '117fbcd9', 'af3b96ea', 'e4fb2b33', '2a804d39', '9f6efd17']
---

Tato stránka vychází z firmwaru MeshCore 1.19.0 a z flasheru na tomto webu.

## 1. Použij Chrome, Edge nebo Operu {#browser}

[Flasher](/firmware/flasher/) komunikuje s deskou přes podporu sériového portu
ve tvém prohlížeči. Otevři ho v Chrome, Edge nebo Opeře, a to na počítači.

## 2. Použij datový kabel {#cable}

Některé USB kabely umí jen nabíjet. S takovým kabelem dostane deska napájení,
ale prohlížeč ji nikdy neuvidí. Zkus jiný kabel a připoj desku přímo
k počítači, bez hubu.

## 3. Vyber správný port {#port}

Když se prohlížeč zeptá na port, odpoj desku a sleduj, která položka zmizí.
To je tvoje deska.

## 4. Přepni desku s nRF52 do režimu DFU {#dfu}

Desky s čipem nRF52, třeba RAK a Seeed T1000-E, přijímají nový firmware
v režimu DFU. Na [flasher.meshcore.io](https://flasher.meshcore.io) nejdřív
stiskni `Enter DFU mode` a pak flashuj. Soubor UF2 z [flasheru](/firmware/flasher/)
můžeš také zkopírovat na disk, který deska v režimu DFU zobrazí.

## 5. Na Linuxu si zajisti přístup k portu {#linux}

Na Linuxu může flasher selhat s chybou `Failed to open serial port`. Tvůj
uživatelský účet potřebuje přístup k portu:

```
sudo setfacl -m u:$USER:rw /dev/ttyUSB0
```

Desky, které se připojují přes USB přímo v čipu, třeba Heltec V4, se místo toho
zobrazí jako `/dev/ttyACM0`. V příkazu pak použij tento název. Ten svůj zjistíš
tak, že spustíš `ls /dev/ttyACM* /dev/ttyUSB*` jednou s připojenou deskou a jednou
bez ní. Název, který zmizí, patří tvé desce.

Nebo se přidej do skupiny `dialout` a znovu se přihlas.

## 6. Flashování proběhlo, ale deska nenaběhne {#erase}

Na [flasher.meshcore.io](https://flasher.meshcore.io) stiskni `Erase Flash`
a pak flashuj znovu. Tím smažeš i klíč uzlu a kontakty.

**Pořád nevíš kudy kam?** Zeptej se své [místní skupiny](/community/) nebo se
podívej na další [problémy](/support/).

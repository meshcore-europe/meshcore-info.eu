---
title: Приложения за MeshCore
lead: Намери приложението за MeshCore за телефона или компютъра си. Официалното приложение работи на Android, iOS, Windows, macOS и Linux, а също и в браузъра.
description: Кое приложение за MeshCore работи на телефона или компютъра ти. Официалното приложение за Android, iOS, Windows, macOS, Linux и уеб, колко струва, и други приложения като KiekR. Проверено с приложение 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-13'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Тази страница описва официалното приложение за MeshCore 1.52.0, проверено на 2
декември 2026 г., и фърмуер MeshCore 1.19.0.

Приложението работи с твоето собствено радио, *компаньона*: възела, от
който пишеш съобщения. Без компаньон приложението няма през какво да изпраща.
Избери платка от [страницата с устройства](/devices/), при която е посочен
компаньон.

## Официалното приложение {#official}

Официалното приложение за MeshCore е дело на Liam Cottle. Едно и също
приложение работи на всички платформи. На [meshcore.io](https://meshcore.io)
ще намериш връзки към всички версии.

| Платформа | Откъде да го изтеглиш |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) или APK файла от [страницата за изтегляне](https://files.liamcottle.net/MeshCore/) |
| iPhone и iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 или по-нова версия |
| Windows, macOS, Linux | [Страницата за изтегляне](https://files.liamcottle.net/MeshCore/) |
| Браузър | [app.meshcore.nz](https://app.meshcore.nz) в Chrome или Edge, без инсталиране |

Телефонът се свързва с компаньона ти през Bluetooth. Уеб приложението се
свързва през USB кабел. Качи на компаньона съответния фърмуер: във
[flasher](/firmware/flasher/) има един вариант за Bluetooth и един за USB.
[Първи стъпки](/get-started/) те води от новата платка до първото ти
съобщение.

## Колко струва {#cost}

Приложението е безплатно и за съобщенията не плащаш нищо. На Android и iOS
една покупка в приложението премахва изчакването, когато управляваш
ретранслатор или room server по радиото. Във версиите за Windows и macOS тази
функция е отключена безплатно.

Официалното приложение не е с отворен код. Фърмуерът е с отворен код, под
лиценза MIT.

## Други приложения {#others}

Тези приложения са дело на други разработчици. Всяко има своя страница с
изтеглянията и поддръжката. Всички работят с компаньон на MeshCore.

### За изпращане на съобщения {#messaging}

- [KiekR](https://kiekr.app/) е приложение за телефон за съобщения, което
  картографира и покритието и може да качва това, което чува, към анализатори.
  В бета версия е: за Android в Google Play, за iPhone през TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) е приложение с
  отворен код за Android, iOS, Windows, macOS и Linux. Уеб версията му работи
  само през USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) е нативно приложение
  за iPhone, iPad и Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) е настолно
  приложение за macOS, Linux и Windows. То работи и с радиа Meshtastic и
  Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) добавя уеб интерфейс върху
  meshcore-cli, така че пишеш съобщения от браузъра.

### За конкретна задача {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) записва всеки пакет, който компаньонът
  ти чува, заедно с GPS позицията ти. Вървиш пеша или караш към източника на
  нежелания трафик.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  картографира покритието на Android, докато вървиш или караш.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) е офлайн приложение за
  екипи за издирване и спасяване, със съобщения, глас, изображения, карти и
  споделени местоположения.
- С [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) изпращаш и
  четеш съобщения от командния ред, през Bluetooth, USB или TCP.
- [Интеграцията с Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  свързва компаньона ти с Home Assistant през USB, Bluetooth или TCP.

В [Проекти](/projects/) ще намериш още инструменти, изградени върху MeshCore.

## Нещо не работи? {#help}

Приложението не намира възела ти или сдвояването не успява: виж
[приложението не намира или не задържа възела ти](/support/bluetooth/).

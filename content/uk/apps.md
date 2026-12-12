---
title: Застосунки MeshCore
lead: Знайди застосунок MeshCore для свого телефона чи комп'ютера. Офіційний застосунок працює на Android, iOS, Windows, macOS і Linux, а також у браузері.
description: Який застосунок MeshCore працює на твоєму телефоні чи комп'ютері. Офіційний застосунок для Android, iOS, Windows, macOS, Linux і вебу, скільки він коштує, та інші застосунки, як-от KiekR. Перевірено на версії застосунку 1.52.0.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-12'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

Ця сторінка стосується офіційного застосунку MeshCore 1.52.0 (перевірено 2 грудня
2026 року) і прошивки MeshCore 1.19.0.

Застосунок зв'язується з твоїм власним радіо, *компаньйоном*: це вузол, з якого
ти пишеш повідомлення. Без компаньйона застосунку нема через що надсилати.
Обери на [сторінці пристроїв](/devices/) плату, у якої вказано компаньйон.

## Офіційний застосунок {#official}

Офіційний застосунок MeshCore робить Liam Cottle. На всіх платформах працює
той самий застосунок. На [meshcore.io](https://meshcore.io) є посилання на всі
версії.

| Платформа | Де взяти |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android) або APK зі [сторінки завантажень](https://files.liamcottle.net/MeshCore/) |
| iPhone та iPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151), iOS 15 або новіша |
| Windows, macOS, Linux | [Сторінка завантажень](https://files.liamcottle.net/MeshCore/) |
| Браузер | [app.meshcore.nz](https://app.meshcore.nz) у Chrome або Edge, нічого встановлювати не треба |

Телефон під'єднується до компаньйона через Bluetooth. Вебзастосунок
під'єднується через кабель USB. Встанови відповідну прошивку компаньйона:
у [прошивальнику](/firmware/flasher/) є одна для Bluetooth і одна для USB.
Розділ [Початок роботи](/get-started/) проведе тебе від нової плати до першого
повідомлення.

## Скільки це коштує {#cost}

Застосунок безкоштовний, і для листування нічого купувати не треба. На Android
та iOS одна покупка в застосунку прибирає час очікування, коли ти керуєш
ретранслятором або кімнатним сервером через радіо. У версіях для Windows і
macOS цю функцію розблоковано безкоштовно.

Офіційний застосунок не має відкритого коду. Прошивка має відкритий код за
ліцензією MIT.

## Інші застосунки {#others}

Ці застосунки створюють інші розробники. Кожен має власну сторінку із
завантаженнями та підтримкою. Усі вони працюють із компаньйоном MeshCore.

### Для листування {#messaging}

- [KiekR](https://kiekr.app/) є застосунком для листування на телефоні.
  Він також складає мапу покриття і може надсилати почуте до аналізаторів.
  Він зараз у бета-тестуванні: Android у Google Play, iPhone через TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) є застосунком із
  відкритим кодом для Android, iOS, Windows, macOS і Linux. Його вебверсія
  працює лише через USB.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) є нативним застосунком
  для iPhone, iPad і Mac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) є десктопним
  застосунком для macOS, Linux і Windows. Він також працює з радіо Meshtastic
  і Reticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) додає вебінтерфейс до
  meshcore-cli, тож ти пишеш повідомлення з браузера.

### Для окремого завдання {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) записує кожен пакет, який чує твій
  компаньйон, разом із твоєю позицією GPS. Ти йдеш або їдеш до джерела
  небажаного трафіку.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  складає мапу покриття на Android, поки ти йдеш або їдеш.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) є офлайн-застосунком
  для пошуково-рятувальних команд, з повідомленнями, голосом, зображеннями,
  мапами та спільними локаціями.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) надсилає й
  читає повідомлення з командного рядка через Bluetooth, USB або TCP.
- [Інтеграція з Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  під'єднує твій компаньйон до Home Assistant через USB, Bluetooth або TCP.

У розділі [Проєкти](/projects/) є більше інструментів на основі MeshCore.

## Щось не працює? {#help}

Застосунок не знаходить твій вузол або сполучення не вдається: дивись
[застосунок не знаходить або не втримує твій вузол](/support/bluetooth/).

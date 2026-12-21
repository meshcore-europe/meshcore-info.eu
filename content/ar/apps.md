---
title: تطبيقات MeshCore
lead: اعثر على تطبيق MeshCore المناسب لهاتفك أو حاسوبك. يعمل التطبيق الرسمي على Android وiOS وWindows وmacOS وLinux، وفي المتصفح أيضًا.
description: أي تطبيق MeshCore يعمل على هاتفك أو حاسوبك. التطبيق الرسمي لأنظمة Android وiOS وWindows وmacOS وLinux وللويب، وتكلفته، وتطبيقات أخرى مثل KiekR. راجعنا الصفحة على الإصدار 1.52.0 من التطبيق.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: 'a54cfc5d'
  seeded: '2026-12-21'
  fields: {title: '1fea7973', lead: 'caf881ef', description: '956e60dc'}
  sections: ['7fba86c7', '438d14e2', '3b5736c0', '147c61e4', '8f48ab31', '74b4770b', '65152505']
  blocks: ['d5acf5ef', '9a0773a3', 'e57ea43d', '416a92da', '0fc17130', 'c6bcf884', 'cbab7692', '860c7150', 'cde72649', '4425d23c', '29d77ff9', '5ada6fd9', '1e55896d', 'f8db1d5d', '3664b0e7', '2f2c3789', '85cd8d4c', 'b9147ee5']
---

تستند هذه الصفحة إلى الإصدار 1.52.0 من تطبيق MeshCore الرسمي، وقد راجعناه في 2 ديسمبر
2026، وإلى الإصدار 1.19.0 من البرنامج الثابت لـ MeshCore.

يتصل التطبيق بجهاز الراديو الخاص بك، أي *المرافق*: العقدة التي ترسل رسائلك منها.
من دون مرافق، لا يجد التطبيق ما يرسل عبره. اختر من
[صفحة الأجهزة](/devices/) لوحة يرد المرافق ضمن أدوارها.

## التطبيق الرسمي {#official}

يطوّر Liam Cottle تطبيق MeshCore الرسمي. وهو التطبيق نفسه على جميع
المنصات. تجد روابط جميع الإصدارات على [meshcore.io](https://meshcore.io).

| المنصة | من أين تحصل عليه |
| --- | --- |
| Android | [Google Play](https://play.google.com/store/apps/details?id=com.liamcottle.meshcore.android)، أو ملف APK من [صفحة التنزيل](https://files.liamcottle.net/MeshCore/) |
| iPhone وiPad | [App Store](https://apps.apple.com/app/meshcore/id6742354151)، ويتطلب iOS 15 أو أحدث |
| Windows وmacOS وLinux | [صفحة التنزيل](https://files.liamcottle.net/MeshCore/) |
| المتصفح | [app.meshcore.nz](https://app.meshcore.nz) في Chrome أو Edge، دون تثبيت أي شيء |

يتصل الهاتف بمرافقك عبر Bluetooth. أما تطبيق الويب فيتصل به عبر
كابل USB. ثبّت على المرافق البرنامج الثابت المناسب لطريقة الاتصال: تجد في
[أداة التثبيت](/firmware/flasher/) نسخة لـ Bluetooth وأخرى لـ USB.
تشرح لك صفحة [ابدأ الآن](/get-started/) الخطوات من لوحة جديدة إلى رسالتك الأولى.

## التكلفة {#cost}

التطبيق مجاني، ولا تحتاج إلى شراء أي شيء لتبادل الرسائل. على Android وiOS، تلغي عملية شراء
واحدة داخل التطبيق وقت الانتظار عندما تدير مكرّرًا أو خادم
غرفة عبر الراديو. أما في إصداري Windows وmacOS فهذه الميزة متاحة
مجانًا.

التطبيق الرسمي ليس مفتوح المصدر. أما البرنامج الثابت فمفتوح المصدر بموجب رخصة MIT.

## تطبيقات أخرى {#others}

يطوّر هذه التطبيقات مطورون آخرون. لكل تطبيق صفحته الخاصة، وفيها التنزيلات
والدعم. وتتصل كلها بمرافق MeshCore.

### لإرسال الرسائل {#messaging}

- [KiekR](https://kiekr.app/) تطبيق مراسلة للهاتف، يرسم أيضًا خريطة
  للتغطية ويمكنه رفع ما يلتقطه إلى أدوات التحليل. وهو في المرحلة التجريبية: لنظام Android
  على Google Play، ولأجهزة iPhone عبر TestFlight.
- [MeshCore Open](https://github.com/zjs81/meshcore-open) تطبيق مفتوح المصدر
  لأنظمة Android وiOS وWindows وmacOS وLinux. ويعمل إصدار الويب منه عبر
  USB فقط.
- [MeshCore One](https://github.com/Avi0n/MeshCoreOne) تطبيق أصلي لأجهزة
  iPhone وiPad وMac.
- [mesh-client](https://github.com/Colorado-Mesh/mesh-client) تطبيق لسطح
  المكتب على macOS وLinux وWindows. ويتصل أيضًا بأجهزة راديو Meshtastic
  وReticulum.
- [mc-webui](https://github.com/MarekWo/mc-webui) يضيف واجهة ويب إلى
  meshcore-cli، فتتبادل الرسائل من المتصفح.

### لمهمة محددة {#tasks}

- [Mesh-Hunter](https://mesh-hunter.eu/) يسجّل كل حزمة يلتقطها
  مرافقك مع موقعك حسب GPS. وتتجه سيرًا أو بالسيارة نحو مصدر
  الإرسال غير المرغوب فيه.
- [MeshCore Wardrive](https://github.com/mintylinux/Meshcore-Wardrive-Android)
  يرسم خريطة التغطية على Android أثناء سيرك أو قيادتك.
- [MeshCore SAR](https://github.com/dz0ny/meshcore-sar) تطبيق يعمل دون إنترنت
  لفرق البحث والإنقاذ، وفيه رسائل وصوت وصور وخرائط ومشاركة
  للمواقع.
- [meshcore-cli](https://github.com/meshcore-dev/meshcore-cli) يرسل الرسائل
  ويقرؤها من سطر الأوامر، عبر Bluetooth أو USB أو TCP.
- [تكامل Home Assistant](https://github.com/meshcore-dev/meshcore-ha)
  يربط مرافقك بنظام Home Assistant، عبر USB أو Bluetooth أو TCP.

تجد في صفحة [المشاريع](/projects/) أدوات أخرى مبنية على MeshCore.

## هل واجهتك مشكلة؟ {#help}

إذا لم يعثر التطبيق على عقدتك أو فشل الاقتران، فراجع صفحة
[التطبيق لا يعثر على عقدتك أو لا يبقى متصلًا بها](/support/bluetooth/).

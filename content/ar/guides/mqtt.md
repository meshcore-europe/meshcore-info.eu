---
title: MQTT على مراقبك
lead: اجعل مكرّرك يبلّغ MeshCore Analyzer بما يسمعه عبر Wi-Fi. ويستمر في تمرير الرسائل كما كان.
description: حوّل مكرّر ESP32 إلى مراقب MeshCore باستخدام البرنامج الثابت DMC observer. ثبّته، واضبط Wi-Fi ورمز مطارك، واختر الوسطاء، ثم تحقق من أنه يرسل تقاريره إلى MeshCore Analyzer.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '81677637'
  seeded: '2026-12-21'
  fields: {title: '62626d0f', lead: 'fe9653d4', description: '739edb74'}
  sections: ['962bdbc4', '178bccdd', 'fc57f65c', 'ef841ae5', '77d109c5', 'b3e4f8d2', '71c1c69d']
  blocks: ['75461763', '0e0db0ff', '231a92ad', 'df2ad48e', 'cb385f55', '01e79e69', '6f184c96', '75da543a', '966b1e87', '11f22f4c', '5f85ac9b', 'f74cb809', '1a70c3f5', '9cadc611', '5261e7e9', 'c998ea2d', '393339d9', '803a2dc4', 'cedf8d28', '7c222cec', '6bc50a6a', '59f2a96c', 'a8bd6037', '0d3b84ff', 'e43d5a74', '3bd6439c', '2ddd9432', 'd9df877b', '3283886d', '3e9dbdce', '99dc83fb']
---

المراقب عقدة تبلّغ أيضًا بما تسمعه عبر MQTT، من خلال
Wi-Fi. يُظهر كل مراقب جزءًا إضافيًا من الشبكة على
[MeshCore Analyzer](https://meshcore-analyzer.eu/) وعلى
[خرائط التغطية](/map/). بهذا الدليل تحوّل مكرّرًا (عقدة تمرّر
الرسائل) إلى مراقب. يواصل المكرّر تمرير الرسائل، وتسير التقارير في اتجاه واحد:
لا يعود أي شيء إلى الشبكة.

{{< callout type="warning" >}}
هذا الدليل مخصّص للبرنامج الثابت **DMC observer firmware**، وهو نسخة المراقب من
[Dutch-MeshCore](https://github.com/Dutch-MeshCore/MeshCore)، المبنية على
MeshCore 1.18.0. لا يتضمن MeshCore الأصلي MQTT. كل الأوامر أدناه مأخوذة من
الشيفرة المصدرية للبرنامج الثابت، من النسخة `32dd8ad` بتاريخ 19 أكتوبر 2026.
{{< /callout >}}

## ما تحتاج إليه {#need}

- لوحة ESP32 تدعم Wi-Fi، مثل Heltec V3 أو V4 أو LilyGo T3S3 أو
  Xiao S3. تجد كل اللوحات المدعومة في [صفحة الإصدار](https://github.com/Dutch-MeshCore/MeshCore/releases/tag/observer-mqtt-dev).
  لوحات nRF52 مثل RAK4631 ليس فيها Wi-Fi.
- شبكة Wi-Fi بتردد 2.4 GHz في مكان اللوحة.
- كابل USB لنقل البيانات، ومتصفح Chrome أو Edge أو Opera على حاسوبك.
- رمز أقرب مطار إلى عقدتك، وهو من 3 أحرف مثل `AMS` أو `BRU`.
  منه يعرف الوسطاء (الخوادم التي تستقبل تقاريرك) المنطقة الجغرافية
  التي يوجد فيها مراقبك. لا يغيّر الرمز الرسائل التي تمرّرها
  عقدتك. ما يحدد ذلك هو [المناطق](/guides/settings/#traffic).

ليس لديك Wi-Fi في مكان المكرّر، لكن بجانبه حاسوب؟
[أنشئ إعدادات جسر](/guides/mctomqtt/) بدلًا من ذلك.

## تثبيت البرنامج الثابت {#flash}

[أداة التثبيت](/firmware/flasher/) على هذا الموقع توفّر MeshCore الأصلي فقط.
أما البرنامج الثابت للمراقب فتجده في أداة التثبيت ضمن
[DutchMeshCore Toolbox](https://toolbox.dutchmeshcore.nl/):

1. اختر لوحتك، ثم **DutchMeshCore MQTT** (Repeater + Observer + MQTT).
2. اختر **Full flash** في المرة الأولى: يستبدل هذا الخيار كل ما على
   اللوحة، بما في ذلك جدول الأقسام. أما تحديث التطبيق فيُبقي ما هو موجود،
   وهو مخصّص للتحديثات اللاحقة.
3. اضبط مكرّرك كالمعتاد: الاسم والإعداد المسبق للراديو وكلمة مرور المشرف، كما
   في [دليل المكرّر](/repeater-guide/#config).

هذا البرنامج الثابت هو نسخة **dev**، ويحدّث نفسه من قناة dev
عندما تكتب `ota update`. ما زالت قناة stable توفّر الإصدار 1.17.1، لذا ابقَ
على dev لتتبع هذا الدليل.

## الإعدادات {#settings}

افتح [وحدة التحكم التسلسلية](/firmware/console/) على هذا الموقع ووصّل
لوحتك. ضع اسم شبكة Wi-Fi وكلمة المرور ورمز المطار الخاصة بك، ثم ألصق
هذه الأسطر واحدًا تلو الآخر:

```text
set wifi.ssid MyNetwork
set wifi.pwd MyPassword
set mqtt.iata AMS
reboot
```

بعد إعادة التشغيل، تتصل اللوحة بشبكة Wi-Fi وتضبط ساعتها من
الإنترنت. يحتاج الوسطاء إلى هذه الساعة للتحقق من هوية مراقبك. من دون
رمز مطار، لا يرسل المراقب أي تقارير.

تفضّل النقر على الكتابة؟ يفتح الأمر `start webconfig` صفحة إعدادات على
اللوحة، على العنوان الذي تعرضه وحدة التحكم. سجّل الدخول بكلمة مرور المشرف.

## خانات الوسطاء {#brokers}

تتسع كل خانة لوسيط واحد. في البرنامج الثابت تكون هذه الخانات معبّأة من البداية:

| الخانة | الوسيط | الجهة المشغّلة |
| --- | --- | --- |
| 1 | `dutchmeshcore-1` | Dutch-MeshCore |
| 2 | `dutchmeshcore-2` | Dutch-MeshCore |
| 3 | `meshcore-analyzer-eu` | MeshCore Analyzer |

اللوحة التي ليس فيها ذاكرة إضافية (PSRAM)، مثل Heltec V3، لها 3 خانات. وهي
تتصل بـ 2 منها في الوقت نفسه، لذلك لا يتصل Analyzer في الخانة 3 أبدًا.
انقله إلى الخانة 1:

```text
set mqtt3.preset none
set mqtt1.preset meshcore-analyzer-eu
```

اللوحة المزوّدة بـ PSRAM، مثل Heltec V4، لها 6 خانات وتتصل بـ 5 منها في
الوقت نفسه. ولا تحتاج إلى أي تغيير.

تسجّل عقدتك الدخول إلى كل وسيط بمفتاحها الخاص بها، فلا تحتاج إلى حساب.
يعرض الأمر `get mqtt.presets` وسطاء المجتمع الآخرين الذين يعرفهم البرنامج الثابت.

### وسيطك الخاص {#own}

ضع وسيطك الخاص في خانة فارغة. أدخل عنوانه والمنفذ واسم المستخدم
وكلمة المرور. في اللوحة المزوّدة بـ PSRAM، تكون الخانة 4 فارغة:

```text
set mqtt4.preset custom
set mqtt4.server mqtt.example.org
set mqtt4.port 1883
set mqtt4.username my_username
set mqtt4.password my_password
```

في اللوحة التي ليس فيها PSRAM، استخدم الخانة 2 بدلًا منها: ضع `mqtt2` مكان `mqtt4`.
عندها يحل وسيطك محل `dutchmeshcore-2`.

الاتصال عبر المنفذ `8883` مشفّر (TLS)، وعبر المنفذ `443` مشفّر من خلال اتصال
ويب (websocket)، وعبر أي منفذ آخر غير مشفّر. يمكنك أيضًا إدخال
العنوان الكامل، مثل `wss://mqtt.example.org:9002/mqtt`، وعندها لا تنطبق
قاعدة المنافذ.

## تحقق من أنه يعمل {#check}

اكتب `get mqtt.status`. تظهر لك حالة كل خانة:

```text
> msgs: on, 1: meshcore-analyzer-eu (ok), 2: dutchmeshcore-2 (ok), q:0
```

- `ok`: الخانة متصلة.
- `wait`: ينقص الخانة إعداد، مثل رمز المطار.
- `disc`: لم تتصل الخانة بعد. تحقق من Wi-Fi بالأمر `get wifi.status`.
- `fail`: فشلت الخانة 7 مرات متتالية، خلال نحو 20 دقيقة، وهي الآن
  تحاول مرة كل 30 دقيقة. تحقق من عنوان الوسيط وبيانات الدخول.
- `inactive`: لا تتسع اللوحة لهذه الخانة. راجع
  [خانات الوسطاء](#brokers).

ثم ابحث عن اسم مكرّرك في
[صفحة المراقبين على Analyzer](https://meshcore-analyzer.eu/#observers).
يظهر هناك خلال 5 دقائق، مع ما سمعه.

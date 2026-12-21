---
title: إعداد جسر إلى MQTT
lead: 'أرسل ما يسمعه مكرّرك إلى أي وسيط MQTT: وسيطك الخاص أو Analyzer. يتولى الإرسال حاسوب موصول بالمكرّر.'
description: شغّل meshcoretomqtt على Raspberry Pi أو حاسوب آخر لترسل ما يسمعه مكرّر MeshCore عبر USB إلى وسيط MQTT الخاص بك أو إلى MeshCore Analyzer أو إلى كليهما.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '6ea21cd5'
  seeded: '2026-12-21'
  fields: {title: 'fd2dd667', lead: 'fa0c29ce', description: 'ed719ece'}
  sections: ['b9f2aee4', 'dca6b13e', '24caa598', '61b943e5', '55d5754a']
  blocks: ['b9f2aee4', '231a92ad', 'b80540ea', '46961e94', '51a4e1da', 'b066c819', '0e9623a2', 'fb38b5f9', '7c1f4a97', '789a975f', 'a303d7b9', '04e0dbe0', '04087e05', 'cdaee24b', '2eaf18e9', '726148ad']
---

المكرّر عقدة تمرّر الرسائل إلى غيرها. تريد أن تصل حركة بياناته إلى وسيط MQTT:
وسيطك الخاص لتغذية لوحة متابعة أو قاعدة بيانات، أو وسيط
[MeshCore Analyzer](https://meshcore-analyzer.eu/). أو ليس في مكرّرك
Wi-Fi، لكن بجانبه Raspberry Pi أو خادم.
الجسر بينهما هو [meshcoretomqtt](https://github.com/Cisien/meshcoretomqtt)، وهو أداة من
تطوير المجتمع: يرسل حركة البيانات من ذلك الحاسوب. ويواصل مكرّرك تمرير الرسائل،
لأن الجسر يكتفي بقراءة ما يسجّله المكرّر عبر USB.

## ما تحتاج إليه {#need}

- مكرّر بُني برنامجه الثابت مع تفعيل تسجيل الحزم (التفاصيل أدناه).
- جهاز Raspberry Pi Zero أو 2 أو 3 أو 4، أو أي حاسوب يعمل بنظام Linux أو macOS،
  مع Python 3.11 أو أحدث.
- كابل USB ينقل البيانات، لتوصيل الجهازين.

البرنامج الثابت القياسي للمكرّر، الذي تحصل عليه من أداة التثبيت (flasher)، لا يسجّل الحزم.
ابنِ البرنامج الثابت للمكرّر بنفسك من
[الشيفرة المصدرية لـ MeshCore](https://github.com/meshcore-dev/MeshCore)، وأضف
هذا الخيار إلى إعدادات البناء الخاصة بلوحتك:

```text
-D MESH_PACKET_LOGGING=1
```

## التثبيت {#install}

صِل المكرّر بالحاسوب، ثم شغّل عليه سكربت التثبيت الخاص بـ meshcoretomqtt:

```text
curl -fsSL https://raw.githubusercontent.com/Cisien/meshcoretomqtt/main/install.sh | sudo bash
```

يثبّت السكربت الجسر كخدمة تبدأ مع تشغيل الحاسوب، ويسألك عن الوسطاء الذين تريد
الإرسال إليهم. لا يظهر Analyzer في تلك القائمة؛ أضفه بنفسك في ملف الإعدادات أدناه.
إعداداتك الخاصة محفوظة في `/etc/mctomqtt/config.d/99-user.toml`، ولا يستبدل أي
تحديث هذا الملف.

## الوسطاء {#brokers}

لكل وسيط كتلة `[[broker]]` خاصة به، فيمكن لمكرّر واحد أن يغذّي عدة وسطاء
في الوقت نفسه. يقبل وسيطك الخاص اسم مستخدم وكلمة مرور، أو يعمل دون تسجيل دخول
(`method = "none"`).
أما MeshCore Analyzer فيطلب بدلًا من ذلك رمزًا مميّزًا (token) يوقّعه مفتاح مكرّرك:

- العنوان `mqtt.meshcore-analyzer.eu`، والمنفذ `443`، عبر اتصال websocket آمن؛
- الجهة المقصودة بالرمز (audience) هي العنوان نفسه.

## ملف الإعدادات {#config}

استبدل بمحتوى `/etc/mctomqtt/config.d/99-user.toml` ما يلي. اكتب رمز أقرب مطار
إلى مكرّرك (`AMS` مثلًا) ومنفذ USB الموصول به المكرّر. ثم أضف وسيطك الخاص.
احذف أي كتلة لا تحتاج إليها.

```toml
[general]
iata = "AMS"

[serial]
ports = ["/dev/ttyACM0"]

# Your own broker
[[broker]]
name = "my-broker"
enabled = true
server = "mqtt.example.org"
port = 1883

[broker.auth]
method = "password"
username = "my_username"
password = "my_password"

# The MeshCore Analyzer
[[broker]]
name = "meshcore-analyzer"
enabled = true
server = "mqtt.meshcore-analyzer.eu"
port = 443
transport = "websockets"

[broker.tls]
enabled = true
verify = true

[broker.auth]
method = "token"
audience = "mqtt.meshcore-analyzer.eu"
```

أعد تشغيل الخدمة بعد كل تعديل (`sudo systemctl restart mctomqtt` على
Linux). يظهر مكرّرك بعدها على Analyzer بصفة مراقب، أي عقدة ترفع ما تسمعه،
وباسم مكرّرك نفسه. تجد بقية الإعدادات كلها في
[ملف README الخاص بـ meshcoretomqtt](https://github.com/Cisien/meshcoretomqtt).

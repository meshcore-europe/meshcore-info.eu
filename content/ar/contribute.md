---
title: المساهمة
lead: متطوعون يكتبون هذا الموقع ويراجعونه ويترجمونه. إليك كيف تساعد، سواء كان لديك حساب على GitHub أم لا.
description: أضف مجتمعك أو جهازًا أو مشروعًا، أو راجع ترجمة، أو حسّن دليلًا على meshcore-info.eu.
# Fixed a translation? Set status: human below, or the next change to the English page can overwrite your fix.
translation:
  status: ai
  source_hash: '112aae38'
  seeded: '2026-12-25'
  fields: {title: '97b0c61b', lead: '676d9d91', description: '3bd97cd2'}
  sections: ['6e9d4b61', '8f48f564', '7b37f7d6', 'd4848d5b', 'a0dc19b2', '4b12bb2c', '645c82d3', 'c755b654']
  blocks: ['2f9dd6e8', '44167907', '2c974708', '889ecdf5', 'b020e1a4', 'f54feb97', '2e9d1fdd', 'b2a902ba', 'b15ce10b', 'f2d98f41', '3db6cb63', '27956f26', 'ee2d6e5e', '2e3c2fc0', '693a5d9d', '8aa01985', '96d8689d', 'c67fd14a', 'f92f7e49', '12ddca6c', 'e947e2a9', '526df4bb', 'e0d3559e']
---

كل محتوى هذا الموقع محفوظ في
[مستودع عام على GitHub](https://github.com/meshcore-europe/meshcore-info.eu). أرسل التعديلات الصغيرة
عبر نموذج على GitHub ‏(issue). أما التعديلات الأكبر فأرسلها في pull
request، أي تعديل مقترح على الملفات يراجعه أحد المشرفين.
يفحص أحد المشرفين كل تعديل قبل نشره.

ليس لديك حساب على GitHub؟ أخبرنا على [Discord](https://discord.meshcore-info.eu/) بما وجدته:
مجموعة ناقصة أو معلومة خاطئة أو ترجمة ركيكة. يتولى أحد المتطوعين
الباقي.

## لماذا نصنع هذا {#why}

نصنع meshcore-info.eu و [meshcore-analyzer.eu](https://meshcore-analyzer.eu/) لأننا نحب التقنية: الراديو والهوائيات وشبكة تبنيها بيديك. ولأن شبكة تعمل جيدًا تفيد كل من يستخدمها. حيث تتقارب مكرّرات كثيرة، تستمر الشبكة في العمل عندما يتعطل أحدها. يحتاج ذلك إلى أشخاص يعرفون أي إعدادات يستخدمها جيرانهم ويستطيعون أن يروا ما تفعله عقدتهم. هذا الموقع يشرح ذلك والمحلّل يعرضه. كلاهما مجاني، بلا إعلانات ولا روابط متاجر ولا تتبّع.

## أضف مجتمعك {#community}

هل تدير مجموعة MeshCore محلية يمكن لأي شخص الانضمام إليها؟ املأ
[نموذج المجتمعات](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-community.yml)
بالاسم والمنطقة الجغرافية والروابط العامة. بعد إضافة مجموعتك، تظهر
في صفحة [المجموعات المحلية](/community/) بكل اللغات.

## اقترح جهازًا أو مشروعًا {#device-project}

تعرض [صفحة الأجهزة](/devices/) مواصفات مأخوذة من وثائق الشركات
المصنّعة، ولا تضع أبدًا روابط لمتاجر. اقترح جهازًا عبر
[نموذج الأجهزة](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-device.yml).
هل طوّرت تطبيقًا أو أداة أو جسرًا أو تصميم عتاد لـ MeshCore، وشفرته المصدرية
عامة؟ أضفه عبر
[نموذج المشاريع](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=add-project.yml).

## راجع ترجمة {#translate}

الصفحات باللغات الأخرى تكون في البداية ترجمة آلية، وتجد تنبيهًا بذلك في
أعلاها. للترجمات مستودع خاص بها، هو
[meshcore-i18n](https://github.com/meshcore-europe/meshcore-i18n)، لذلك
لن تحتاج أبدًا إلى لمس شفرة الموقع. إذا كنت تتقن إحدى هذه اللغات،
فيمكنك تحسين ترجمتها:

1. افتح الصفحة واضغط على رابط "ساعد في تحسين هذه الترجمة". يفتح الرابط
   الملف على GitHub، ويمكنك تعديله هناك من متصفحك.
2. صحّح الصياغة. اترك الروابط والشفرة والأرقام والأسماء مثل MeshCore
   كما هي تمامًا.
3. في كتلة `translation` في الأعلى، غيّر `status: ai` إلى
   `status: human`، ثم اقترح التعديل.

تجد النصوص القصيرة، مثل وصف مجتمع أو مشروع، في
`data/i18n/<language>.json`. ضع صياغتك مكان الترجمة الآلية،
واكتبها نصًا عاديًا بين علامتي اقتباس.

هل تعمل مع وكيل ذكاء اصطناعي؟ دعه يعمل في
[مستودع الترجمات](https://github.com/meshcore-europe/meshcore-i18n)،
ففيه الخطوات المخصصة للوكلاء. يترجم الوكيل ما ينقص، ويعرض
عليك الباقي لتفحصه. لا يُعدّ مُراجَعًا إلا ما قرأته بنفسك.

وجدت كلمة خاطئة ولا وقت لديك لتصحيحها؟ أبلغ عنها عبر
[نموذج الترجمة](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=translation-bug.yml).

## حسّن دليلًا {#guides}

نكتب الأدلة بالإنجليزية أولًا، ثم نترجمها إلى اللغات الأخرى. نرحب بالتصحيحات
والمواضيع الجديدة عبر
[نموذج المحتوى](https://github.com/meshcore-europe/meshcore-info.eu/issues/new?template=new-content.yml)
أو عبر pull request. تحتاج كل معلومة إلى مصدر: البرنامج الثابت لـ MeshCore أو وثائقه، أو
هيئة تنظيمية، أو شركة مصنّعة، أو أحد المشرفين. اكتب بأسلوبك الخاص.
لا بأس باقتباس قصير مع ذكر مصدره.

يشرح [دليل المساهمين](https://github.com/meshcore-europe/meshcore-info.eu/blob/main/CONTRIBUTING.md)
كيف تعمل على الموقع من حاسوبك.

## حالة الترجمة {#coverage}

"مُراجَعة" تعني أن شخصًا
فحص الترجمة؛ "آلية" تعني أن الترجمة آلية ولم يراجعها أحد بعد؛
"قديمة" تعني أن النص الإنجليزي تغيّر بعد إعداد الترجمة؛
"ناقصة" تعني أن الصفحة لم تُترجم بعد.

{{< coverage >}}

## شكر وتقدير {#credits}

بنينا الموقع باستخدام [Astro](https://astro.build/). ويستخدم الموقع خطَّي
IBM Plex Sans وIBM Plex Mono، بموجب رخصة SIL Open Font License. تتبع الترجمات
قواعد [kiekr-i18n](https://github.com/marcelverdult/kiekr-i18n)
وتستخدم مسارد MeshCore نفسها. أما MeshCore نفسه فيطوّره فريقه في
[meshcore-dev/MeshCore](https://github.com/meshcore-dev/MeshCore).

النصوص والترجمات مرخّصة بموجب CC BY 4.0، والشفرة بموجب رخصة
MIT.

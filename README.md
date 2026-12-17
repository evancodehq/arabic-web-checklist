![دليل الويب العربي، من إيفان كود](social-preview.png)

<div dir="rtl">

# دليل الويب العربي

قائمة فحص للمواقع والتطبيقات العربية، مع أكواد صغيرة مجرّبة. كتبها فريق [إيفان كود](https://evancode.dev)، شركة برمجة يمنية. استخدمها قبل إطلاق أي واجهة عربية.

## الاتجاه والتخطيط

- [ ] اللغة والاتجاه على وسم الصفحة نفسه، لا في CSS فقط.

</div>

```html
<html lang="ar" dir="rtl">
```

<div dir="rtl">

- [ ] المسافات بخصائص منطقية، فيعمل الملف نفسه للعربية والإنجليزية.

</div>

```css
.card { margin-inline-start: 16px; padding-inline: 24px; text-align: start; }
```

<div dir="rtl">

- [ ] أسهم «التالي» و«رجوع» تنعكس مع الاتجاه. الشعارات وعلامة الصح وزر التشغيل لا تنعكس.
- [ ] رقم الهاتف والبريد والكود تبقى من اليسار لليمين، وإلا ظهرت علامة + في الجهة الخطأ.

</div>

```html
<a href="tel:+967785700065"><bdi dir="ltr">+967 785 700 065</bdi></a>
```

<div dir="rtl">

- [ ] الحقول التي يكتب فيها المستخدم بأي لغة تأخذ الاتجاه التلقائي.

</div>

```html
<input name="title" dir="auto">
```

<div dir="rtl">

## الخط

- [ ] لا تباعد بين الحروف العربية. <code>letter-spacing</code> يقطع اتصال الكلمة.
- [ ] ارتفاع السطر أكبر من الإنجليزية. ابدأ من 1.7 للنصوص، وجرّب كلمات فيها تشكيل.
- [ ] لا خط مائل. أغلب الخطوط العربية لا تملكه، فيميل المتصفح الحروف بشكل مصطنع.
- [ ] الخط الذي تحمّله يحتوي الحروف العربية فعلًا، ومعه خط بديل محدد.

</div>

```css
:lang(ar) { letter-spacing: 0; line-height: 1.7; font-style: normal; }
```

<div dir="rtl">

## الأرقام والتواريخ

- [ ] الحقول تقبل الأرقام العربية ٠١٢٣ وتحوّلها قبل التحقق.
- [ ] نوع الأرقام والتقويم محدد صراحة، لأن الافتراضي يختلف بين الأجهزة.

</div>

```js
new Intl.NumberFormat("ar-YE").format(12500);             // ١٢٬٥٠٠
new Intl.NumberFormat("ar-YE-u-nu-latn").format(12500);   // 12,500

new Intl.DateTimeFormat("ar-YE-u-ca-gregory-nu-latn", { dateStyle: "long" }).format(new Date());
```

<div dir="rtl">

- [ ] العدد والمعدود صحيحان. للعربية ست صيغ: لا طلبات، طلب واحد، طلبان، 3 طلبات، 11 طلبًا، 100 طلب.

## البحث والنماذج

- [ ] البحث عن «احمد» يجد «أحمد»، والبحث عن «مكتبه» يجد «مكتبة».
- [ ] رقم الجوال يُقبل بكل الطرق التي يكتبها الناس: مع 967 أو بدونها، وبالأرقام العربية.
- [ ] رسالة الخطأ تقول ما المطلوب، وما كتبه المستخدم لا يضيع إذا انقطع الاتصال.

## محركات البحث

- [ ] لكل لغة رابط مستقل، مع <code>hreflang</code> في الاتجاهين.
- [ ] النص المهم نص حقيقي داخل الصفحة، لا كلام داخل صورة.
- [ ] العنوان بالكلمات التي يكتبها الناس في البحث، لا ترجمة حرفية من الإنجليزية.

</div>

```html
<link rel="alternate" hreflang="ar" href="https://example.com/">
<link rel="alternate" hreflang="en" href="https://example.com/en">
```

<div dir="rtl">

## الأكواد الجاهزة

الملف [src/arabic-text.mjs](src/arabic-text.mjs) بلا أي مكتبات. انسخه إلى مشروعك.

</div>

```js
import { toLatinDigits, searchKey, yemenMobile, arabicCount } from "./arabic-text.mjs";

toLatinDigits("٧٩٠");            // "790"
searchKey("أَحْمَد");              // "احمد"
yemenMobile("٧١٢ ٣٤٥ ٦٧٨");      // "+967712345678"
arabicCount(3, { one: "طلب واحد", two: "طلبان", few: "{n} طلبات", many: "{n} طلبًا", other: "{n} طلب" }); // "3 طلبات"
```

<div dir="rtl">

للتشغيل والاختبار: <code>npm test</code> (يحتاج Node.js 20 أو أحدث).

وجدت خطأ أو عندك بند ناقص؟ افتح Issue واكتب مثالًا على المشكلة.

</div>

## In English

A checklist for Arabic and right-to-left websites: direction, type, digits, dates, plurals, search, forms and SEO. `src/arabic-text.mjs` has four small helpers with tests and no dependencies: Arabic digits to Latin, an Arabic search key, Yemeni mobile numbers, and Arabic plural forms.

Made by [Evan Code](https://evancode.dev/en), a software company in Yemen. MIT license.

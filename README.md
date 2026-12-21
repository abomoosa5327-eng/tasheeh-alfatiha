# تصحيح الفاتحة — tasheeh-alfatiha.pages.dev

موقع تصحيح سورة الفاتحة (ثابت، بدون خطوة بناء) + لوحة تحكم على `/admin`.

## النشر

- المستودع ده هو مصدر النشر: أي دفعة على `main` بتبنيها Cloudflare Pages تلقائيًا على `tasheeh-alfatiha.pages.dev`.
- لا توجد خطوة بناء: Pages بتقدّم الملفات كما هي، و`functions/` بيتحوّل تلقائيًا لدوال على `/api/*`.
- فرع `review` للتجارب، ومفيش نشر منه (الـ preview متوقف في إعدادات المشروع).

## الهيكل

```
index.html            الصفحة الرئيسية
assets/               الخطوط، الصور، الأصوات، CSS، JS الموقع
admin/                لوحة التحكم (index.html + app.js + app.css + texts.json)
functions/_middleware.js   حجب ملفات داخلية (README، .gitignore، …)
functions/_lib/core.js     أدوات مشتركة: KV، كلمة السر، الجلسة، تنقية الروابط
functions/api/active.js    GET  /api/active?lang=ar   — كل الإعدادات المحفوظة للصفحة
functions/api/admin/*.js   login / logout / state / save / texts / password
```

## لوحة التحكم `/admin`

- الدخول بكلمة السر المحفوظة في KV تحت `auth:admin` (PBKDF2-SHA256). مفيش كلمة سر في الكود ولا في المستودع.
- الجلسة كوكي `HttpOnly` موقّع بـ HMAC، مدته ١٢ ساعة، وبيتبطّل لو كلمة السر اتغيّرت.
- الأقسام: الأزرار (والفيديوهات المدمجة) · روابط الواتساب · روابط التليجرام · المنصتان · نصوص الموقع بست لغات · تغيير كلمة السر.
- كل رابط: تعديل، إخفاء، ترتيب، ونصه الظاهر بكل لغة.

## التخزين

Cloudflare KV باسم `NUMBERS`، مربوط بالمشروع في بيئتي production و preview:

| المفتاح | المحتوى |
| --- | --- |
| `auth:admin` | بذرة وهاش كلمة السر |
| `setting:buttons` | أزرار الصفحة والفيديوهات |
| `setting:groups` | روابط مجموعات الواتساب |
| `setting:telegram` | روابط التليجرام + عنوان ووصف البلوك |
| `setting:platforms` | المنصتان أسفل الصفحة |
| `setting:texts` | نصوص الموقع المعدّلة لكل لغة |

## ملاحظة

لوحة التحكم بتحفظ في KV على طول — يعني التعديلات بتظهر للزوار من غير إعادة نشر.

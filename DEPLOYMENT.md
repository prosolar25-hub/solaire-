# دليل النشر والتكوين
# Guide de Déploiement et Configuration

## 📋 قبل النشر / Avant la Publication

### 1. التحقق من الملفات / Vérification des fichiers
- [ ] جميع الصور موجودة
- [ ] روابط WhatsApp محدثة
- [ ] رقم الهاتف صحيح
- [ ] بريد إلكتروني محدث
- [ ] العنوان محدث

### 2. اختبار الموقع محلياً / Test local
```bash
# استخدم أي خادم محلي
python -m http.server 8000
# ثم افتح: http://localhost:8000
```

### 3. التحقق من التوافقية / Vérification de compatibilité
- [ ] Chrome آخر إصدار
- [ ] Firefox آخر إصدار
- [ ] Safari آخر إصدار
- [ ] Edge آخر إصدار
- [ ] الأجهزة الجوال (iOS + Android)

## 🚀 خطوات النشر / Étapes de Publication

### الخيار 1: استضافة عادية / Hébergement Standard

1. **اختر مزود استضافة**
   - Bluehost, HostGator, SiteGround إلخ
   - احصل على استضافة ويب رخيصة

2. **رفع الملفات عبر FTP**
   ```
   FTP Host: your-host-ftp.com
   Username: your-username
   Password: your-password
   Directory: public_html/
   ```

3. **تثبيت شهادة SSL** (مهم جداً)
   - معظم الاستضافات توفرها مجاناً
   - تأكد من استخدام https://

### الخيار 2: Netlify (مجاني وسهل)

1. اذهب إلى https://netlify.com
2. سجل حسابك
3. اسحب ملفات المشروع
4. سيتم نشره تلقائياً!

### الخيار 3: Vercel (مجاني وسريع)

1. اذهب إلى https://vercel.com
2. ربط مستودع GitHub
3. تم النشر!

### الخيار 4: Cloudflare Pages (مجاني)

1. اذهب إلى https://pages.cloudflare.com
2. اربط GitHub
3. نشر فوري

## 🔧 التكوين بعد النشر / Configuration Post-Publication

### 1. تثبيت اسم نطاق / Configurer un Domaine

**في لوحة التحكم الخاصة بك:**
- الذهاب إلى إدارة DNS
- أضف سجلات A وCNAME
- أشر إلى خوادم الاستضافة

**مثال:**
```
A Record: 123.45.67.89
CNAME: www → your-domain.com
```

### 2. شهادة SSL / Certificat SSL

معظم الاستضافات توفرها مجاناً:
- Let's Encrypt مجاني
- Cloudflare مجاني
- أو من خلال مزود الاستضافة

### 3. إعادة التوجيه / Redirection

أعد توجيه جميع النسخ:
- `example.com` → `www.example.com`
- `index-fr.html` → اربط في القائمة

### 4. تحسين الأداء / Optimisation Performance

**استخدم CDN** (Content Delivery Network):
- Cloudflare مجاني
- BunnyCDN رخيص
- Akamai احترافي

## 📊 تتبع ومراقبة SEO

### أضف إلى Google Search Console
1. اذهب إلى https://search.google.com/search-console
2. أضف موقعك
3. تحقق من الملكية
4. راقب الأداء

### أضف إلى Google Analytics
1. اذهب إلى https://analytics.google.com
2. أنشئ حساب جديد
3. أضف رمز التتبع إلى الموقع:

```html
<!-- أضف في <head> -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### أضف إلى Facebook Pixel
1. اذهب إلى Business Manager
2. أنشئ Pixel
3. أضف الرمز:

```html
<!-- Facebook Pixel -->
<img height="1" width="1" style="display:none"
  src="https://www.facebook.com/tr?id=YOUR_PIXEL_ID&ev=PageView&noscript=1"
/>
```

## 🔐 الأمان / Sécurité

### تحقق من الأمان الأساسي:
- [ ] استخدم HTTPS
- [ ] قم بتحديث كل المكتبات
- [ ] استخدم رؤوس أمان قوية
- [ ] قيد الوصول الإداري

### أضف رؤوس الأمان / Headers Sécurité

في ملف `.htaccess` (Apache):
```apache
<IfModule mod_headers.c>
    Header set X-Frame-Options "SAMEORIGIN"
    Header set X-Content-Type-Options "nosniff"
    Header set X-XSS-Protection "1; mode=block"
    Header set Referrer-Policy "strict-origin-when-cross-origin"
</IfModule>
```

## 📱 الاختبار النهائي / Test Final

قائمة التحقق:
- [ ] جميع الروابط تعمل
- [ ] النموذج يرسل رسالة
- [ ] واتس آب يفتح بشكل صحيح
- [ ] الخريطة تحمل
- [ ] الصور تظهر
- [ ] القائمة الجوالة تعمل
- [ ] تبديل اللغة يعمل
- [ ] الموقع سريع (< 3 ثوانٍ)

## 📈 بعد النشر / Après la Publication

### نصائح للنجاح:
1. **تحديث منتظم للمحتوى**
   - أضف مقالات مدونة جديدة
   - حدّث الشهادات

2. **الحصول على الروابط الخارجية**
   - أضف موقعك إلى دلاويس الأعمال
   - اطلب من الشركاء الارتباط

3. **تحسين SEO المحلي**
   - أضف إلى Google My Business
   - أضف إلى خرائط Apple
   - اطلب تقييمات العملاء

4. **تسويق وسائل التواصل الاجتماعي**
   - أنشئ صفحات Facebook و Instagram
   - شارك المحتوى بانتظام
   - تفاعل مع المتابعين

## ⚙️ الصيانة الدورية / Maintenance Régulière

**شهرياً / Mensuellement:**
- التحقق من الروابط المعطلة
- تحديث البيانات
- تنظيف السجلات

**ربع سنوياً / Trimestriellement:**
- تحديث البرامج
- النسخ الاحتياطية
- مراجعة الأداء

**سنوياً / Annuellement:**
- تحديث شهادة SSL
- مراجعة أمان الموقع
- تحديث المحتوى الرئيسي

## 📞 دعم إضافي / Support Supplémentaire

للمساعدة:
- 📱 WhatsApp: 0618343565
- 📧 Email: support@hamzasolar.ma
- 🌐 Website: https://hamzasolar.ma

---

**آخر تحديث / Dernière mise à jour:** 15 mai 2026

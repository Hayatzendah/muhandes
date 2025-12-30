# تعليمات إنشاء الملف المضغوط للرفع على Hostinger

## الطريقة السريعة (يدوياً):

1. افتح File Explorer وانتقل إلى:
   ```
   C:\Users\mohammed\OneDrive\Desktop\muhandes\dist
   ```

2. حدد جميع الملفات والمجلدات (اضغط Ctrl+A)

3. انقر بزر الماوس الأيمن واختر:
   **Send to** → **Compressed (zipped) folder**

4. اسم الملف المضغوط: `muhandes-deploy.zip`

5. انقل الملف المضغوط إلى المجلد الرئيسي للمشروع

## الطريقة باستخدام PowerShell:

افتح PowerShell في مجلد المشروع وقم بتشغيل:
```powershell
Compress-Archive -Path "dist\*" -DestinationPath "muhandes-deploy.zip" -Force
```

## الطريقة باستخدام Node.js:

1. قم بتثبيت المكتبة:
   ```bash
   npm install archiver --save-dev
   ```

2. قم بتشغيل السكريبت:
   ```bash
   npm run zip
   ```

## ملاحظات مهمة:

- ✅ ملف `.htaccess` موجود في مجلد `dist`
- ✅ جميع الملفات جاهزة في مجلد `dist`
- ✅ المشروع مبني وجاهز للرفع

## خطوات الرفع على Hostinger:

1. سجّل الدخول إلى لوحة تحكم Hostinger (hPanel)
2. افتح File Manager
3. اذهب إلى مجلد `public_html`
4. احذف الملفات القديمة إن وجدت
5. ارفع ملف `muhandes-deploy.zip`
6. استخرج الملفات من الأرشيف (Extract)
7. تأكد من أن ملف `index.html` في المجلد الرئيسي


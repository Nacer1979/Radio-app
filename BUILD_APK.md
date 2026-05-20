# بناء تطبيق Radio World APK

## المتطلبات

- Node.js 22+
- pnpm
- Java 17+
- Android SDK

## خطوات البناء المحلية

### 1. تثبيت المتطلبات

```bash
# تثبيت Node.js من https://nodejs.org
# تثبيت Android Studio من https://developer.android.com/studio

# تثبيت pnpm
npm install -g pnpm
```

### 2. استنساخ المستودع

```bash
git clone <repository-url>
cd radio-app
```

### 3. تثبيت المكتبات

```bash
pnpm install
```

### 4. بناء تطبيق الويب

```bash
pnpm run build
```

### 5. مزامنة Capacitor

```bash
npx cap sync android
```

### 6. بناء APK

#### الطريقة 1: استخدام Gradle مباشرة

```bash
cd android
./gradlew assembleDebug
```

#### الطريقة 2: استخدام Android Studio

1. افتح مشروع `android` في Android Studio
2. اضغط على Build > Build Bundle(s) / APK(s) > Build APK(s)

### 7. موقع APK

سيتم حفظ ملف APK في:
```
android/app/build/outputs/apk/debug/app-debug.apk
```

## البناء التلقائي عبر GitHub Actions

عند دفع الكود إلى GitHub، سيتم بناء APK تلقائياً:

1. انقر على علامة التبويب "Actions" في مستودعك على GitHub
2. اختر "Build APK" من القائمة
3. انقر على آخر تشغيل ناجح
4. قم بتنزيل `radio-app-debug.apk` من قسم "Artifacts"

## إنشاء Release

لإنشاء release مع APK:

```bash
git tag v1.0.0
git push origin v1.0.0
```

سيتم تحميل APK تلقائياً إلى Release على GitHub.

## استكشاف الأخطاء

### خطأ: "Android SDK not found"

تأكد من تثبيت Android SDK وتعيين متغيرات البيئة:

```bash
export ANDROID_HOME=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/tools:$ANDROID_HOME/platform-tools
```

### خطأ: "Gradle build failed"

جرب تنظيف المشروع:

```bash
cd android
./gradlew clean
./gradlew assembleDebug
```

## الدعم

للمزيد من المعلومات، راجع:
- [Capacitor Documentation](https://capacitorjs.com)
- [Android Build Documentation](https://developer.android.com/build)

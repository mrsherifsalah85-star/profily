# Profily - منصة صفحاتك الشخصية الاحترافية

## 📍 موقع المشروع
```
D:\profily\profily
```

## 🚀 التشغيل السريع

```bash
cd D:\profily\profily
npm run dev
```

افتح المتصفح على: `http://localhost:3000`

---

## 📁 هيكل المشروع

```
D:\profily\profily\
├── .env.local              ← بيانات Firebase (لازم تعدلها)
├── .eslintrc.json
├── next.config.js
├── next-env.d.ts
├── package.json
├── postcss.config.js
├── README.md               ← أنت هنا!
├── tailwind.config.ts
├── tsconfig.json
├── public/
│   └── images/
└── src/
    ├── app/
    │   ├── (public)/
    │   │   └── [username]/
    │   │       └── page.tsx      ← صفحة المدرس العامة (جميلة ✅)
    │   ├── (dashboard)/
    │   │   └── dashboard/
    │   │       ├── page.tsx      ← الإحصائيات ✅
    │   │       ├── layout.tsx    ← Dashboard Layout ✅
    │   │       ├── booking/
    │   │       │   └── page.tsx  ← إدارة الحجز ✅
    │   │       ├── orders/
    │   │       │   └── page.tsx  ← الطلبات (⚠️ placeholder)
    │   │       ├── content/
    │   │       │   └── page.tsx  ← الأقسام (⚠️ placeholder)
    │   │       └── profile/
    │   │           └── page.tsx  ← الإعدادات (⚠️ placeholder)
    │   ├── api/
    │   │   ├── auth/
    │   │   │   ├── login/route.ts
    │   │   │   ├── register/route.ts
    │   │   │   └── logout/route.ts
    │   │   ├── teacher/
    │   │   │   └── [username]/
    │   │   │       └── route.ts  ← API: بيانات المدرس (mock data)
    │   │   └── dashboard/
    │   │       ├── stats/route.ts
    │   │       ├── booking/route.ts
    │   │       ├── orders/route.ts
    │   │       ├── content/route.ts
    │   │       └── profile/route.ts
    │   ├── login/
    │   │   └── page.tsx          ← تسجيل الدخول ✅
    │   ├── register/
    │   │   └── page.tsx          ← إنشاء حساب ✅
    │   ├── layout.tsx            ← Root Layout ✅
    │   ├── globals.css           ← Tailwind + Cairo font ✅
    │   └── page.tsx              ← Landing Page (⚠️ بسيط)
    ├── components/
    │   ├── ui/
    │   ├── public-page/
    │   ├── dashboard/
    │   └── shared/
    ├── context/
    │   └── AuthContext.tsx       ← Auth Provider ✅
    ├── lib/
    │   ├── firebase.ts           ← Firebase Client ⚠️ (محتاج config)
    │   └── firebase-admin.ts     ← Firebase Admin ⚠️ (محتاج service account)
    └── types/
        └── index.ts              ← TypeScript Types ✅
```

---

## ✅ اللي اشتغل

| الميزة | الحالة | ملاحظات |
|--------|--------|---------|
| Public Profile (/[username]) | ✅ جميل | صورة غلاف، صورة شخصية، bio، سوشيال، حجز، فيديوهات، صور، مميزات، تقييمات |
| Login Page | ✅ UI | شكله حلو بس Firebase مش متصل |
| Register Page | ✅ UI | شكله حلو بس Firebase مش متصل |
| Dashboard Layout | ✅ | Sidebar + Navbar + Responsive |
| Dashboard Stats | ✅ | Cards + Recent Orders |
| Booking Management | ✅ | Toggle + Title + WhatsApp |

---

## ⚠️ اللي فاضل

| الميزة | الحالة | الأولوية |
|--------|--------|----------|
| Landing Page | ⚠️ بسيطة | عالية |
| Orders Page | ⚠️ placeholder | عالية |
| Content Manager | ⚠️ placeholder | عالية |
| Profile Settings | ⚠️ placeholder | متوسطة |
| Firebase Connection | ⚠️ مش متصل | عالية جداً |
| Drag & Drop | ❌ مش موجود | متوسطة |
| QR Code | ⚠️ UI بس | منخفضة |
| Share Buttons | ⚠️ UI بس | منخفضة |

---

## 🔧 إعداد Firebase

### 1. روح على [Firebase Console](https://console.firebase.google.com)

### 2. عمل مشروع جديد

### 3. فعّل Authentication:
- Build → Authentication → Get Started
- فعّل **Email/Password**

### 4. فعّل Firestore Database:
- Build → Firestore Database → Create Database
- اختار **Start in test mode**

### 5. خد الـ API Keys:
- Project Settings → General → Your Apps → Web App
- انسخ القيم وحطها في `.env.local`

### 6. عدّل `.env.local`:
```bash
NEXT_PUBLIC_FIREBASE_API_KEY=your_real_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-real-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=123456789
NEXT_PUBLIC_FIREBASE_APP_ID=1:123456789:web:abcdef
```

### 7. Firebase Admin (للـ API Routes):
- Project Settings → Service Accounts
- اضغط **Generate new private key**
- حمّل الملف وحط القيم في `.env.local`:
```bash
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----
YOUR_KEY
-----END PRIVATE KEY-----"
FIREBASE_CLIENT_EMAIL=firebase-adminsdk@your-project.iam.gserviceaccount.com
```

---

## 🌐 الصفحات المتاحة

| الرابط | الوصف |
|--------|-------|
| `http://localhost:3000` | Landing Page |
| `http://localhost:3000/login` | تسجيل الدخول |
| `http://localhost:3000/register` | إنشاء حساب |
| `http://localhost:3000/test-teacher` | صفحة مدرس (mock data) |
| `http://localhost:3000/dashboard` | لوحة التحكم |
| `http://localhost:3000/dashboard/booking` | إدارة الحجز |
| `http://localhost:3000/dashboard/orders` | الطلبات |
| `http://localhost:3000/dashboard/content` | الأقسام |
| `http://localhost:3000/dashboard/profile` | الإعدادات |

---

## 📦 Packages المثبتة

| Package | الاستخدام |
|---------|-----------|
| next | Framework |
| react | UI Library |
| firebase | Auth + Database |
| firebase-admin | Server-side Firebase |
| tailwindcss | Styling |
| framer-motion | Animations |
| @dnd-kit/core | Drag & Drop |
| @dnd-kit/sortable | Sortable |
| react-hook-form | Forms |
| zod | Validation |
| qrcode.react | QR Codes |
| lucide-react | Icons |

---

## 🆘 لو المحادثة وقفت

1. **افتح محادثة جديدة**
2. **قول:**
   ```
   أنا كنت ببني مشروع Profily معاك.
   المشروع في: D:\profily\profily
   عايزك تكمل من وقفت.
   ```
3. **ابعت الصورة** لآخر حاجة عملتها (لو عندك)
4. **قول وصلت لفين:**
   - "عايز نكمل Dashboard pages"
   - "عايز نربط Firebase"
   - "عندي error في..."

---

## 🎯 المراحل المتبقية

### المرحلة 1: إكمال Dashboard
- [ ] Orders Page (جدول + فلترة + تغيير حالة)
- [ ] Content Manager (Drag & Drop + إضافة/حذف أقسام)
- [ ] Profile Settings (تعديل بيانات + صور)

### المرحلة 2: Firebase Connection
- [ ] ربط Auth (Login/Register حقيقي)
- [ ] ربط Firestore (حفظ/جلب بيانات)
- [ ] API Routes حقيقية

### المرحلة 3: Landing Page
- [ ] تصميم احترافي
- [ ] شرح المميزات
- [ ] Pricing Plans

### المرحلة 4: Deployment
- [ ] Vercel
- [ ] Custom Domain

---

**آخر تحديث:** 14 يوليو 2026
**الحالة:** Public Profile شغال وجميل ✅
**القادم:** Landing Page + Dashboard Pages + Firebase

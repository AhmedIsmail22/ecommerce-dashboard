# Dashboard Foundation

حجر أساس عام وقابل للتوسيع لأي داشبورد React، مبني على الأنماط التالية:

## المكدس التقني
- **React 18 + TypeScript + Vite**
- **React Router DOM** — التوجيه والحماية (`ProtectedRoute`)
- **TanStack Query** — طبقة البيانات (fetch, cache, mutations)
- **React Hook Form + Zod** — النماذج والتحقق
- **Tailwind CSS** — التصميم + دعم الوضع الليلي
- **Context API** — حالة الواجهة العامة (الثيم، القائمة الجانبية)
- **react-hot-toast** — إشعارات فورية
- **Recharts** — الرسوم البيانية
- **Axios** — عميل HTTP مركزي مع اعتراض تلقائي للتوكن (`src/services/apiClient.ts`)

## هيكل المشروع
```
src/
  pages/          # الصفحات الرئيسية (Dashboard, Login, Settings, 404)
  features/       # منطق كل ميزة (auth, dashboard, ...)
  components/     # عناصر واجهة قابلة لإعادة الاستخدام (Button, Spinner, FormRow)
  ui/             # هيكل التخطيط العام (AppLayout, Sidebar, Header, ProtectedRoute)
  context/        # حالة عامة (DarkMode, Sidebar)
  services/       # عميل الـ API
  lib/            # إعدادات React Query
  types/          # تعريفات TypeScript المشتركة
```

## الإعداد
```bash
npm install
cp .env.example .env   # ثم ضع رابط الـ API الفعلي في VITE_API_BASE_URL
npm run dev
```

## كيف تبني عليه (نموذج عقلي)
1. عرّف الصفحات الرئيسية في `App.tsx`.
2. أنشئ مجلد ميزة جديد داخل `features/` لكل نطاق عمل (مثال: `features/orders`).
3. أضف `schema.ts` (Zod)، `service.ts` (استدعاءات API عبر `apiClient`)، و`useXxx.ts` (hooks لـ React Query).
4. اربط الواجهة بالـ hooks، مع التعامل مع حالات التحميل/الخطأ/الفراغ.
5. استخدم `FormRow` و`Button` و`Spinner` لأي نموذج أو واجهة جديدة، بدل إعادة كتابتها.

## ملاحظة
هذا المشروع لا يحتوي على أي تكامل خاص بقاعدة بيانات معينة (مثل Supabase) — بما أن عندك API جاهز، فقط عدّل `VITE_API_BASE_URL` ومسارات النهايات في كل `*Service.ts` لتطابق الـ endpoints الفعلية لديك.

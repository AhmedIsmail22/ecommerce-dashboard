# Dashboard Foundation — ملف تسليم للـ AI

هذا الملف مرجع كامل لأي AI (Claude, GPT, Cursor, إلخ) يكمل تطوير هذا المشروع. اقرأه بالكامل قبل إضافة أي كود جديد، والتزم بنفس الأنماط والقرارات المذكورة هنا حرفيًا.

---

## 1. نظرة عامة على المشروع

Admin dashboard مبني بـ React + TypeScript + Vite، بيتكلم مع باك اند **Laravel** حقيقي (مش mock data).

### المكدس التقني
- React 18 + TypeScript + Vite
- React Router DOM (routing + `ProtectedRoute`)
- TanStack Query (React Query) — طبقة البيانات بالكامل
- React Hook Form + Zod — كل الفورمز والتحقق
- Tailwind CSS — التصميم، مع دعم Dark Mode (`class` strategy)
- Context API — حالة عامة بسيطة (Dark Mode، Sidebar)
- react-hot-toast — إشعارات النجاح/الفشل
- Recharts — الرسوم البيانية
- Axios — عميل HTTP مركزي واحد (`apiClient`)
- Arabic-first UI: `<html dir="rtl" lang="ar">`, وكل الواجهة والنصوص بالعربي

---

## 2. هيكل المشروع (ثابت — لا تغيّره)

```
src/
  pages/                    # الصفحات (توصل لها من App.tsx فقط)
  features/<feature>/       # لكل نطاق عمل: schema + service + hooks
    <feature>Schema.ts      # Zod schema للفورم
    <feature>Service.ts      # دوال axios بتنادي apiClient
    use<Feature>.ts          # query hook (قراءة)
    use<Feature>Mutations.ts # mutation hooks (كتابة: create/update/delete)
    types.ts                 # (لو الفيتشر كبير) تعريفات الأنواع
  components/                # عناصر UI عامة يعاد استخدامها في أكتر من فيتشر
                              # (Button, Spinner, FormRow, ConfirmDialog, Pagination, StatusBadge, ImageUploader)
  ui/                         # هيكل التخطيط العام فقط
                              # (AppLayout, Sidebar, Header, ProtectedRoute)
  context/                    # DarkModeContext, SidebarContext
  services/apiClient.ts        # عميل axios المركزي — الوحيد المسموح باستخدامه
  lib/queryClient.ts            # إعداد React Query
  types/index.ts                 # أنواع مشتركة على مستوى التطبيق كله (User, ...)
```

**قاعدة أساسية:** أي feature جديد (orders, products, users, ...) لازم ياخد نفس شكل `features/categories/` بالظبط:
1. `xSchema.ts` — Zod schema
2. `xService.ts` — دوال axios (list/get/create/update/delete حسب الحاجة)
3. `useX.ts` — query hook للقراءة (list أو single)
4. `useXMutations.ts` — mutation hooks (create/update/delete) مع `invalidateQueries` + toast
5. صفحات في `pages/` بتستهلك الـ hooks دول، ومكوناتها من `components/` لو موجودة

---

## 3. تفاصيل الاتصال بالباك اند (مهم جدًا — القرارات دي اتاخدت بعد تجربة وخطأ فعلي)

### Base URL الحقيقي
```
http://127.0.0.1:8000/v1/api/admin
```
⚠️ لاحظ الترتيب: `v1/api/admin` — **مش** `api/v1/admin` ولا فيه `/auth/` قبل `/login`. المسارات بتتأكد دايمًا بـ:
```bash
php artisan route:list --path=<كلمة من المسار>
```
**لا تخمّن مسار endpoint جديد أبدًا — اطلب من المستخدم نتيجة `route:list` الخاصة بيه الأول.**

### شكل الـ Base URL في الكود (`src/services/apiClient.ts`)
```ts
export const apiClient = axios.create({
  baseURL: import.meta.env.DEV
    ? "/v1/api/admin"
    : `${import.meta.env.VITE_API_BASE_URL}/v1/api/admin`,
  ...
});
```
في وضع التطوير بيتبعت كـ **relative path** (`/v1/api/admin`) عشان يعدي من بروكسي Vite (تجنب CORS)، مش absolute URL.

### بروكسي Vite (`vite.config.ts`)
```ts
server: {
  proxy: {
    "/v1/api": {
      target: process.env.VITE_API_BASE_URL ?? "http://127.0.0.1:8000",
      changeOrigin: true,
      secure: false,
    },
  },
},
```
**لو الباك اند غيّر الـ prefix، لازم يتغيّر هنا وفي `apiClient.ts` مع بعض.**

### `.env`
```
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### شكل استجابة الـ API (ثابت في كل الـ endpoints تقريبًا)
```json
{
  "success": true,
  "message": "...",
  "data": { ... } // أو array لو list، مع "meta" لو فيه pagination
}
```
كل service function لازم تستخرج `.data.data` مش `.data` مباشرة.

### تسجيل الدخول — شكل خاص لازم تعرفه
استجابة `/login` الفعلية:
```json
{
  "success": true,
  "message": "has login successfully.",
  "data": {
    "id": 1,
    "full_name": "Super Admin",
    "token": "eyJ...",   // اسمه "token" مش "accessToken"
    "email": "...",
    ...
  }
}
```
`authService.ts` بيحوّل الشكل ده لـ `{ user, accessToken }` عشان باقي الكود (`useLogin.ts`) يفضل شغال زي ما هو. **أي endpoint جديد يرجّع بيانات مستخدم، افترض إن الشكل مختلف عن اللي في الكود وتأكد من الـ response الفعلي الأول.**

### التوكن
- بيتخزن في `localStorage` تحت المفتاح `accessToken`
- `apiClient` بيحطه تلقائيًا في `Authorization: Bearer <token>` مع كل request (interceptor في `apiClient.ts`)
- لو الباك اند رجّع 401، بيتشال التوكن تلقائيًا وبيتبعت custom event `auth:unauthorized`

### الكتابة (POST/PUT) مع صور — Laravel convention
الباك اند بياخد الفورمات دي عبر `multipart/form-data`:
```
translations[0][locale]=en
translations[0][name]=...
translations[1][locale]=ar
translations[1][name]=...
image=<file>
```
وللـ **update** (لأن PUT مع multipart فيه مشاكل في Laravel)، بنستخدم POST + `_method=PUT` (method spoofing):
```ts
formData.append("_method", "PUT");
apiClient.post(`/endpoint/${id}`, formData, ...)
```
**استخدم نفس النمط ده لأي endpoint فيه رفع ملفات.**

---

## 4. حاجات اتصلحت فعليًا وممكن تتكرر — راجعها الأول لو ظهرت نفس الأعراض

| العرض | السبب | الحل |
|---|---|---|
| `500` على `main.tsx` وقت التشغيل | الـ `@/` alias معرّف في `tsconfig.json` بس مش في `vite.config.ts` | لازم `resolve.alias` في **الاتنين** مع بعض |
| CORS error | الطلب بيتبعت لـ absolute URL (`http://127.0.0.1:8000/...`) بدل ما يعدي من بروكسي Vite | خلي `apiClient.baseURL` نسبي (`/v1/api/admin`) في DEV، والبروكسي في `vite.config.ts` يتولى الباقي |
| تعديل `.env` أو `vite.config.ts` مبيتفعلش | Vite مبيعملش hot-reload للملفين دول | لازم إعادة تشغيل `npm run dev` يدويًا |
| `404 Not Found` من Laravel | المسار في الفرونت غلط (ترتيب/بادئة مختلفة) | `php artisan route:list` هو مصدر الحقيقة الوحيد، مش تخمين ولا توثيق قديم |
| `401` بعد تسجيل دخول ناجح | التوكن اتخزن بمفتاح غلط لأن اسم الحقل في response مختلف عن المتوقع | افحص شكل الـ response الفعلي دايمًا قبل ما تكتب الـ mapping |

---

## 5. الفيتشرز المبنية لحد دلوقتي

### Auth (`features/auth/`)
- `POST /login` (`authService.ts` → `loginRequest`)
- `GET /me` (لسه محتاج تأكيد من `route:list` — مبني على افتراض، لسه ما اتأكدش زي `/login`)

### Categories (`features/categories/`) — الفيتشر المرجعي لأي فيتشر جديد
- `GET /categories` (list, search, status, pagination)
- `GET /categories/{id}`
- `POST /categories` (multipart, translations[en,ar] + image)
- `POST /categories/{id}` مع `_method=PUT` (تحديث)
- `DELETE /categories/{id}`
- صفحات: `pages/Categories.tsx` (list + بحث + فلترة + حذف بتأكيد) و`pages/CategoryForm.tsx` (إنشاء/تعديل بتابات EN/AR ورفع صورة بالسحب والإفلات)
- Routes: `/categories`, `/categories/new`, `/categories/:id/edit`

---

## 6. المطلوب من أي AI يكمل المشروع

1. **لا تخمّن مسار API** — اطلب `php artisan route:list --path=...` من المستخدم قبل ما تكتب أي `service.ts` جديد.
2. **لا تفترض شكل الـ response** — اطلب مثال JSON فعلي من الباك اند لو مش موجود في التوثيق، زي ما اتعمل مع الـ login.
3. **كل فيتشر جديد** لازم ياخد شكل `features/categories/` بالظبط (schema/service/hooks منفصلين).
4. **استخدم المكونات الموجودة** (`Button`, `FormRow`, `Spinner`, `ConfirmDialog`, `Pagination`, `StatusBadge`, `ImageUploader`) قبل ما تعمل مكون جديد بنفس الوظيفة.
5. **كل النصوص في الواجهة بالعربي**، والـ UI بيدعم RTL افتراضيًا.
6. **بعد أي تعديل في `vite.config.ts` أو `.env`**، فكّر إن المستخدم لازم يعمل restart للـ dev server — نبّهه صراحة.
7. **لو حصل خطأ (CORS, 404, 401, 500)**، اتبع نفس منهج التشخيص المتبع في القسم 4: افحص الـ Network tab، فرّق بين مشكلة فرونت (routing/proxy) ومشكلة باك اند (route غير موجود / validation)، ولا تعدّل حاجة عشوائية.
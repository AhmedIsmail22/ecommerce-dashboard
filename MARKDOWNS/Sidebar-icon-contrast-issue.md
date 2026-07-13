# مشكلة: أيقونات الشريط الجانبي (Sidebar) غير واضحة في الحالة المقفولة

## الوصف
عند إغلاق الشريط الجانبي (`isOpen: false`)، تظهر الأيقونات (Home, Categories, Settings) بلون باهت جدًا وغير واضح على الخلفية الخضراء الغامقة (`brand-dark`)، مما يجعلها شبه غير مرئية للمستخدم.

## السبب الجذري
في ملف `Sidebar.tsx`، الرابط (`NavLink`) في الحالة غير النشطة (`!isActive`) يستخدم:

```tsx
"text-white/70 hover:bg-white/5 hover:text-white"
```

القيمة `text-white/70` تعني شفافية 70% فقط للون الأبيض، وبما أن الأيقونات (من `react-icons/hi`) ترث اللون عبر `currentColor`، فإنها تُرسم بنفس درجة الشفافية المنخفضة. على خلفية داكنة جدًا (`#052e20`)، هذا التباين المنخفض يجعل الأيقونة تكاد تندمج مع الخلفية.

## الموقع بالتحديد
**الملف:** `src/components/Sidebar.tsx`
**السطر المسؤول:** داخل `className` الخاص بـ `NavLink` في حلقة `navItems.map(...)`

```tsx
className={({ isActive }) =>
  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
    isActive
      ? "bg-brand-light text-white"
      : "text-white/70 hover:bg-white/5 hover:text-white"   // 👈 هنا المشكلة
  } ${isOpen ? "" : "justify-center px-0"}`
}
```

## الحل المقترح
رفع نسبة الشفافية أو إزالتها تمامًا في الحالة غير النشطة:

### خيار 1 — رفع الشفافية إلى 90%
```tsx
: "text-white/90 hover:bg-white/5 hover:text-white"
```

### خيار 2 — إزالة الشفافية تمامًا (أبيض كامل دائمًا)
```tsx
: "text-white hover:bg-white/5"
```
وفي هذه الحالة، التمييز البصري بين العنصر النشط وغير النشط يعتمد فقط على خلفية `bg-brand-light` للعنصر النشط، وليس على درجة لون الأيقونة.

## معيار القبول (Acceptance Criteria)
- [ ] عند إغلاق الشريط الجانبي، يجب أن تكون الأيقونات الثلاث (Home, Categories, Settings) واضحة بصريًا وبتباين كافٍ مع الخلفية الداكنة.
- [ ] يجب أن يبقى التمييز بين العنصر النشط (Active) والعناصر الأخرى واضحًا (عبر الخلفية `bg-brand-light`).
- [ ] لا يجب أن يتأثر مظهر الشريط في حالته المفتوحة (`isOpen: true`) بهذا التعديل.
- [ ] التحقق البصري في وضعي الشريط: مفتوح ومقفول.
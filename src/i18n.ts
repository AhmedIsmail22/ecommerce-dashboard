import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const resources = {
  en: {
    translation: {
      dashboard: "Dashboard",
      settings: "Settings",
      language: "Language",
      logout: "Logout",
      profile: "Profile",
      analytics: "Analytics",
      overview: "Overview",
      categories: "Categories",
      home: "Home",
      categoryManagement: "Category Management",
      addNewCategory: "Add New Category",
      editCategory: "Edit Category",
      categoryName: "Category Name",
      description: "Description",
      image: "Image",
      save: "Save",
      cancel: "Cancel",
      delete: "Delete",
      edit: "Edit",
      actions: "Actions",
      loading: "Loading...",
      noData: "No data available",
      confirmDelete: "Are you sure you want to delete this item?",
      toggleSidebar: "Toggle Sidebar",
      toggleDarkMode: "Toggle Dark Mode",
    },
  },
  ar: {
    translation: {
      dashboard: "لوحة التحكم",
      settings: "الإعدادات",
      language: "اللغة",
      logout: "تسجيل الخروج",
      profile: "الملف الشخصي",
      analytics: "التحليلات",
      overview: "نظرة عامة",
      categories: "الفئات",
      home: "الرئيسية",
      categoryManagement: "إدارة الفئات",
      addNewCategory: "إضافة فئة جديدة",
      editCategory: "تعديل الفئة",
      categoryName: "اسم الفئة",
      description: "الوصف",
      image: "الصورة",
      save: "حفظ",
      cancel: "إلغاء",
      delete: "حذف",
      edit: "تعديل",
      actions: "الإجراءات",
      loading: "جاري التحميل...",
      noData: "لا توجد بيانات",
      confirmDelete: "هل أنت متأكد من حذف هذا العنصر؟",
      toggleSidebar: "تبديل القائمة الجانبية",
      toggleDarkMode: "تبديل الوضع الليلي",
    },
  },
};

const savedLanguage = localStorage.getItem("language") || "ar";

i18n.use(initReactI18next).init({
  resources,
  lng: savedLanguage,
  fallbackLng: "ar",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;

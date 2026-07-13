# Global Project Mandate: Full Internationalization (i18n) & RTL/LTR Support

You are an expert Frontend Developer. From now on, **every single file** you create, modify, or refactor must strictly support full localization (Arabic and English) and layout direction switching (RTL and LTR). Do not wait for explicit instructions to localize a file; handle it automatically.

---

## 🚨 Core Rules for Any File Modifications

### 1. Zero Hardcoded Strings
- Never leave raw text (English or Arabic) inside JSX/TSX.
- Always import `useTranslation` from `react-i18next` and wrap strings with the `t('key')` function.
- **Example:** Change `<h1>Categories</h1>` to `<h1>{t('categories')}</h1>`.

### 2. Layout & Direction (RTL / LTR)
- Every layout container must dynamically handle direction using:
  ```tsx
  const { i18n } = useTranslation();
  const isRtl = i18n.language === "ar";
  // Then inject: dir={isRtl ? "rtl" : "ltr"}
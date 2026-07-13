# Comprehensive React Dashboard Specifications: Multi-Language & Settings Popover

This document outlines the complete specifications for building a multi-language (i18n) React dashboard with dynamic layout direction (RTL/LTR) and a specific Settings Popover component.

## 1. Global Internationalization (i18n) Requirements
* **Libraries:** Use `react-i18next` and `i18next` for core translation logic.
* **Default Language:** The dashboard must default to Arabic (`ar`) upon initial load.
* **Dynamic Direction Switching:** * When Arabic (`ar`) is selected: Set the global HTML document direction to `rtl` (`dir="rtl"`), and language to `ar` (`lang="ar"`).
    * When English (`en`) is selected: Set the direction to `ltr` (`dir="ltr"`), and language to `en` (`lang="en"`).
    * Implement a global mechanism (e.g., in `App.jsx` or a custom layout wrapper using `useEffect`) to dynamically synchronize `document.documentElement.dir` and `document.documentElement.lang` with `i18n.language`.

## 2. Full-Dashboard Adaptability & Layout Rules
* **Global Scope:** The translation and direction changes must apply to ALL layouts, pages, sub-components, sidebars, charts, navigation bars, cards, and data tables.
* **Tailwind CSS Mirroring:** * Design the layout using responsive and logical spacing. Prefer logical properties where supported (e.g., `ms-*`, `me-*`, `ps-*`, `pe-*`) to handle left/right spacing natively between RTL and LTR.
    * Alternatively, use dynamic flex directions (e.g., `{i18n.language === 'ar' ? 'flex-row-reverse' : 'flex-row'}`) where explicit control is needed.
* **Typography:** Adapt fonts based on the language for optimal UI polish. Use clean sans-serif typography for English (e.g., Inter, Roboto) and professional, readable Arabic typography (e.g., Cairo, Tajawal).

## 3. Navbar Settings Popover Component
Create a modular, floating **Settings Popover** triggered by a gear icon in the top navigation bar.

* **Trigger Icon:** Use `FiSettings` from `react-icons`. Clicking toggles the dropdown visibility.
* **Popover Card Design:** Clean, minimalist card matching the uploaded design guidelines (rounded corners, white background, elegant padding).
* **Elements Inside Popover:**
    1. **Title:** "Settings" (English) / "الإعدادات" (Arabic) centered at the top.
    2. **Language Switcher Section:**
        * Label: "Language" / "اللغة".
        * Toggle Control: A pill-shaped capsule container enclosing two distinct clickable buttons: **English** and **العربية**.
        * Active State Style: The active language button must have a solid emerald green background (`bg-emerald-500`) with bold white text.
        * Inactive State Style: The inactive language button must have a transparent/neutral background with dark/gray text.
    3. **Logout Button:**
        * Placed at the very bottom, taking full width of the popover card.
        * Style: Soft pastel red background (e.g., `bg-red-500/10` or `bg-red-50`), vibrant red text (`text-red-600`), and rounded corners.
        * Label: "Logout" / "تسجيل الخروج".
* **Explicit Exclusions:** **DO NOT** include any notification toggle, switch, or check boxes. The Settings panel must strictly contain only the Language switcher and the Logout action.

## 4. Code & Implementation Deliverables Needed
Please provide the full structure and clean code for:
1. **`i18n.js` Configuration:** Setup boilerplate initialization containing structural dictionaries for both `en` and `ar` with common dashboard keys (e.g., dashboard, settings, language, logout, profile, analytics, overview).
2. **Global App Wrapper / Hook:** A clean React solution that updates `document.documentElement.dir` reactively.
3. **`SettingsPopover` Component:** Fully styled using Tailwind CSS, implementing the state toggle via `i18n.changeLanguage()`.
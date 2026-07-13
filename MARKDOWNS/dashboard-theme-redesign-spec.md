# React Dashboard Complete Redesign Specification (Theme: #2596be)

I want to completely redesign my existing React dashboard's layout, tables, sidebar, and login page to match a new sleek UI layout structure based on the following detailed design specifications.

## 1. Centralized Color Management (CRITICAL REQUIREMENT)
* **Single Source of Truth:** All theme colors MUST be centralized in a single configuration file (like `tailwind.config.js` or via CSS custom properties/variables in `index.css`). 
* **No Hardcoded Hex Codes:** Absolutely **NO** hardcoded hex codes (`#2596be` or `#0f3545`) should be used directly inside individual React components or utility classes. Instead, use semantic design tokens (e.g., `bg-brand-primary`, `text-brand-dark`). This ensures that changing the theme in the future can be done globally from one single location.

### Core Color Theme Definitions:
* **Primary Accent Color (`brand-primary`):** `#2596be` (For primary buttons, active toggles, active sub-menu indicators).
* **Dark Theme Base (`brand-dark`):** `#0f3545` (A deep dark teal-navy derived from the core tone used for the Sidebar & Login background).
* **Muted/Active Overlay (`brand-light`):** `#2596be26` (15% opacity tint for active row backgrounds and menu hover states).
* **Global Canvas Background (`brand-canvas`):** `#f9fbfb` (Very soft light off-white/gray-blue tint).

---

## 2. Layout Component Structures

### A. Collapsible Sidebar (القائمة الجانبية)
* **States:** Must support two states: **Expanded** (showing Logo text, menu text, and icons) and **Collapsed** (showing only the narrow column of white outline icons).
* **Background:** Solid deep teal (`brand-dark`). Text and icons should be pure white or high-contrast gray.
* **Menu Items Styling:**
    * Active Main Item: Highlighted with a smooth rounded background pill using the muted tint (`brand-light` or a semi-transparent white overlay).
    * Collapsible Sub-menus (e.g., "إدارة المشاريع"): Renders an accordion arrow. When expanded, nested child routes (like "جديدة", "نشطة") are indented and preceded by a subtle dot indicator.
* **Footer Profile:** Bottom of the sidebar displays the user's avatar, name, and email concisely.

### B. Header (البار العلوي)
* **Background:** Clean white/transparent, blending into the main canvas.
* **Content Layout (RTL context):** * Left side: Floating gear icon (`FiSettings`) for the settings popover.
    * Right side: Current page title (e.g., "إدارة المشاريع النشطة") next to a layout block icon.

### C. Content Canvas & Data Tables
* **Filters Bar:** A flexible header row inside the card containing a sleek "Year Selection Dropdown" (e.g., 2026) and a rounded search text field.
* **Table Design:**
    * Wrapped in a clean white card block with large rounded corners and a very soft shadow.
    * **Action Button ("عرض"):** Solid `brand-primary` background with white text, smoothly rounded.
    * Avatars/Images within cells must have perfect circular cropping.

---

## 3. Login Page Layout Redesign
* **Background:** Full-screen deep dark teal (`brand-dark`) with soft, ambient radial blurs/glows in the background corners (using Tailwind `blur-3xl` blobs).
* **Top Corner:** Floating pill-shaped language switcher ("العربية" vs "English") matching our previous configuration.
* **Login Card:** Centered floating container with a glassmorphism or tinted dark finish, smooth rounded corners (`rounded-2xl` or `3xl`).
* **Inputs:** Crisp light background, prominent typography labels.
* **Primary Button ("تسجيل الدخول"):** Solid `brand-primary` with smooth hover transitions.

---

## 4. Required Tailwind CSS Theme Configuration Blueprint
To ensure the centralized color requirement is met, the `tailwind.config.js` should be structured exactly like this:
```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: '#0f3545',
          primary: '#2596be',
          light: '#2596be26', // Muted 15% opacity overlay
          canvas: '#f9fbfb'
        }
      }
    }
  },
  plugins: [],
}
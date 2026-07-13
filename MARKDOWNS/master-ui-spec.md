# Master UI Design Specification (Royal Green Theme)

This document serves as the absolute visual and structural reference for the entire application. All future pages, components, tables, and modals MUST strictly follow these layout rules, geometry, and color tokens.

## 1. Color System (Single Source of Truth)
All colors must strictly use the Tailwind `brand` tokens defined in `tailwind.config.js`:
* **`brand-dark` (`#052e20`):** Used for large dark containers (Sidebar background, Login page canvas).
* **`brand-primary` (`#007a48`):** Used for primary filled action buttons ("إضافة جديدة", "حفظ").
* **`brand-vibrant` (`#10b981`):** Used for active semantic states (Active status switches, language selectors).
* **`brand-light` (`#007a481a`):** Muted 10% green overlay for row hover states and sidebar active items.
* **`brand-canvas` (`#f9fbfb`):** The clean, soft off-white background behind the main cards.

---

## 2. Page Architecture & Layout (RTL)

### A. Core Header Layer
* **Right Side:** Displays the dynamic page title text (e.g., "إدارة أنواع الأنشطة التجارية") right next to its corresponding outline icon.
* **Left Side:** A single floating green gear icon (`FiSettings`) pinned to the top-left corner.

### B. Main Floating Content Card
* Everything sits inside a premium white floating container:
  * **Styling:** `bg-white rounded-3xl shadow-sm p-6` (Large smooth rounded corners, subtle elegant drop shadow).
  * **Top Control Bar:** Inside the card at the top, a right-aligned primary button ("إضافة جديدة") using `bg-brand-primary text-white rounded-lg px-4 py-2` sits adjacent to a clean rounded search input field ("بحث...").

---

## 3. Data Table Architecture
* **Typography & Spacing:** Table rows must be spacious with ample vertical padding (`py-4`). Text alignment is right-aligned for Arabic text.
* **Action Column (Left-Aligned):**
  * **Status Switch:** A smooth toggle switch using `bg-brand-vibrant` when active.
  * **Edit Button:** A clean, borderless outline icon button with a green/gray pencil icon.
  * **Delete Button:** A solid vibrant red rounded square button (`bg-red-500` or `bg-rose-600`) containing a white trash icon.

---

## 4. Modals & Popups (المنبثقات)
All modal popups must follow the precise specifications from `image_0c9be4.png` and `image_0c9c5d.png`:

### A. Form Modals ("إضافة / تعديل فئة نشاط")
* **Structure:** Centered card overlay with a dark semi-transparent backdrop blur.
* **Inputs:** Input boxes have placeholder text, clean typography, and a prominent green border (`border-brand-primary` or `focus:ring-brand-primary`) when active or focused.
* **Footer Button:** A single, centered, large rounded button ("حفظ") using `bg-brand-primary text-white px-8 py-2.5 rounded-lg`.

### B. Danger/Confirmation Modals ("تأكيد الحذف")
* **Structure:** Small centered card block.
* **Content:** Prominent bold danger title ("تأكيد الحذف") followed by the description message.
* **Action Buttons Row:**
  * **Confirm Delete:** Solid red pill button (`bg-red-600 text-white`).
  * **Cancel Action:** Transparent/white button with a green outline or green text (`text-brand-primary border-brand-primary`).

---

## 5. Sidebar Specifications
* **Expanded State:** Solid `bg-brand-dark` background. The active route item (e.g., "أنواع الأعمال") must be completely wrapped in a smooth pill indicator overlay using `bg-brand-light`.
* **Footer:** Displays user identity (Full Name, Email text, and a circular avatar) locked at the absolute bottom.
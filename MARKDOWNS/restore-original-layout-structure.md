# Refactor Core Dashboard Layout to Match Target Structure Exactly

## The Issue
The current implementation (`image_0c9160.png`) has completely deviated from the target layout geometry, padding, and structure shown in our original design (`image_0ba07e.png`). The current look is using a generic, tight template layout with unrelated top headers (hamburger/moon icons) and harsh white boxes. 

We need to completely strip down the current wrapper styles and rebuild the component architecture to look **EXACTLY** like the clean, floating card layout of the first design.

---

## 1. Global Canvas & Header Structure (RTL Flow)
* **Background Canvas:** The whole page wrapper behind the main container must use the soft off-white background: `bg-brand-canvas`.
* **Clean Top Header Layer:** * Remove any unauthorized navbar structures (like the independent dark-mode toggle/hamburger row at the top left of `image_0c9160.png`).
  * The header space must be a clean, minimal row running on top of the main card:
    * **Right Side:** The exact title layout: Page Title Text (e.g., "إدارة الفئات" / "إدارة المشاريع النشطة") right next to a clean outline icon representing the dashboard block view.
    * **Left Side:** A single, isolated floating gear icon (`FiSettings`) that opens the settings popover menu.

---

## 2. Main Content Card & Data Table Structure
The data tables and forms must sit inside a premium floating container block exactly as shown in `image_0ba07e.png`:
* **Container Styling:** * Background must be pure white (`bg-white`).
  * Must have large, smooth rounded corners (`rounded-2xl` or `rounded-3xl`).
  * Must have a highly elegant, soft outer shadow (`shadow-sm` or `shadow-md`) floating over the canvas background.
  * Provide spacious internal padding (`p-6` or `p-8`) so elements breathe properly.
* **Top Filters Sub-Bar (Inside the Card):**
  * Place a clean inputs row right above the data rows.
  * Includes a small, rounded dropdown menu for filtering (e.g., Year "2026") and a smooth, rounded text input field for live search ("بحث...").
* **Table Rows & Action Elements:**
  * **Action Buttons (e.g., "عرض" / "فئة جديدة"):** Must be fully filled pill buttons using `bg-brand-primary text-white font-medium rounded-lg` with smooth transitions.
  * **Table Row Spacing:** Increase padding inside table body cells (`py-4 px-6`) to achieve the clean spacing seen in the target layout.

---

## 3. Sidebar State Refactoring
Ensure the Sidebar component precisely alternates between the two layout frames from the original design:
* **Expanded State (`image_0ba07e.png`):**
  * Background: Solid `bg-brand-dark`.
  * Active Parent Menu Item: Wrapped in a smooth pill indicator with `bg-brand-light`.
  * Open Child Accordions: When expanded, nested sub-items (like "جديدة", "نشطة") must be indented, using a small bullet dot (`•`) as a list prefix.
  * Footer Section: Renders the absolute user profile card layout containing user's full name, email text, and an avatar.
* **Collapsed State (`image_0ba0e1.png`):**
  * When toggled closed, the sidebar shrinks strictly into a narrow column showing **ONLY** the clean, vertically stacked white outline menu icons centered perfectly, plus a small circular profile icon at the very bottom.

Please refactor `Sidebar.jsx`, `Layout.jsx`, and your table components to reflect this exact visual arrangement and discard the current generic template styling.
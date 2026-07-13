# Bug Fix Task: Resolve 'product.images?.slice is not a function' in Products.tsx

We have encountered a new runtime error in the `<Products>` component that crashes the rendering tree for the products grid/table.

---

## 🚨 Error Logs & Context
- **Error Message:** `Uncaught TypeError: product.images?.slice is not a function`
- **Location:** `Products.tsx:182:44` inside the product items mapping loop.
- **Reason:** The code assumes `product.images` is always a standard JavaScript Array and attempts to call `.slice()` on it. However, the backend payload or state evaluates `product.images` as a non-array type (e.g., an associative Object `{}` or an unexpected format), causing the application to crash even with optional chaining (`?.`).

---

## 🛠️ Required Actions for Opencode

Please inspect `src/features/products/Products.tsx` around line **182** and refactor the image processing safely using these steps:

### 1. Implement Array Validation Guard
Before performing any array operations like `.slice()` or `.map()` on `product.images`, you must explicitly verify that the variable is a valid array using `Array.isArray()`.

* **Example Safe Refactoring:**
    ```tsx
    // Instead of safely relying on optional chaining like: product.images?.slice(0, 1)
    // Secure it by explicitly validating the array type:
    const safeImages = Array.isArray(product.images) ? product.images : [];
    
    // Now you can safely slice or access indexes without crashing:
    const mainImage = safeImages[0] || "/placeholder-product.png";
    ```

### 2. Guarding Inline Slices within JSX
If the `.slice()` method is written inline inside the JSX template layout, wrap it with a conditional check:
```tsx
{Array.isArray(product.images) ? (
  product.images.slice(0, 3).map((img, idx) => (
    <img key={idx} src={img} className="h-10 w-10 rounded-full" />
  ))
) : (
  <img src="/placeholder-product.png" className="h-10 w-10 rounded-full" />
)}
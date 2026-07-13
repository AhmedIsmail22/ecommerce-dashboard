# Task Specification: Generate Full Products Feature (CRUD & Inventory)

You are tasked with implementing a complete, production-ready **Products Feature** inside our React application. This feature must strictly adhere to our project architecture guidelines, UI design system, and the provided backend API endpoints.

---

## 🏗️ Architectural & Directory Requirements
Create a new feature module under `src/features/products/` with the following structure:
1. `types.ts` - Strictly type all API payloads, responses, and translations.
2. `productsService.ts` - Pure Axios wrapper methods for all 10 endpoints.
3. `useProducts.ts` - React Query hooks (Queries & Mutations) with strict cache control.
4. `Products.tsx` - The main dashboard list view (Table, Filters, Pagination, Header).
5. `ProductModal.tsx` - Combined Create/Edit form supporting translation arrays and multi-image selection.

---

## 🌐 Core Development Rules (Strict Compliance)
- **i18n & Client-Side Filtering:** Never hardcode text. Use `useTranslation` from `react-i18next`. The API response returns an array of translations; parse and display the proper language dynamically in the UI based on `i18n.language`. Do not append `?lang=` to the API request.
- **Cache Optimization:** Set `staleTime: 15 * 60 * 1000` (15 mins) on your list queries to prevent background network refetches when toggling languages. Use `placeholderData: (previous) => previous` to prevent table layout flickering during pagination.
- **RTL & Logical CSS Wrapper:** Bind `dir={isRtl ? "rtl" : "ltr"}` to the root layout. Use dynamic Tailwind utilities (`start-`, `end-`, `ps-`, `pe-`, `ms-`, `me-`, `text-start`, `text-end`) instead of absolute left/right variants.

---

## 📋 API Implementation Specifications (Mapping 10 Endpoints)

### 1. `src/features/products/types.ts`
Map the models precisely:
- `Product`: contains `id`, fallback `name`, `category_id`, `base_price`, `is_active`, `images: string[]`, and `translations: Array<{locale: string, name: string, description: string}>`.
- `Variant`: contains `id`, `sku`, `price`, `sale_price`, `stock`, `images: string[]`, `attribute_values`, and `inventory: {stock: number, reserved_stock: number, available: number}`.

### 2. `src/features/products/productsService.ts`
Implement pure functional endpoint requests:
- **List Products:** `GET /admin/products` (Accepts `category_id`, `is_active`, `search`, `per_page`, `page`).
- **Create Product:** `POST /admin/products` using `FormData` (Supports multiple file uploads for `images[]` and indexed array format for translation payload fields like `translations[0][locale]`, `translations[0][name]`).
- **Get Product:** `GET /admin/products/{product_id}`.
- **Update Product:** `PUT /admin/products/{product_id}` (Handle via `FormData` using standard PHP method spoofing: append `_method: "PUT"` and send as a `POST` request to satisfy multipart/form-data rules).
- **Delete Product:** `DELETE /admin/products/{product_id}`.
- **List Variants:** `GET /admin/products/{product_id}/variants`.
- **Create Variant:** `POST /admin/products/{product_id}/variants` (via `FormData` supporting `images[]`).
- **Update Variant:** `PUT /admin/products/{product_id}/variants/{variant_id}`.
- **Delete Variant:** `DELETE /admin/products/{product_id}/variants/{variant_id}`.
- **Adjust Stock:** `PATCH /admin/products/{product_id}/variants/{variant_id}/stock` sending JSON payload `{ quantity: number }`.

### 3. `src/features/products/useProducts.ts`
Expose custom hooks utilizing TanStack Query:
- `useProducts(params)`: returns `products`, `meta`, `isLoading`, `isFetching`, `isError`.
- `useProductMutations()`: exposes centralized mutation objects for creating, updating, and deleting products/variants, automatically managing `invalidateQueries({ queryKey: ["products"] })` on success.

---

## 🎨 UI Design Guidelines (Tailwind CSS Tokens)
Build the layout using these exact design tokens:
- **Root Layout:** `className="flex flex-col gap-6"`
- **Header Card:** `className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl bg-white px-6 py-5 shadow-sm"`
- **Title Text:** `className="text-base font-semibold text-slate-700 flex items-center gap-2"` (Always prepend a slate pipe `<span className="text-slate-400">|</span>` before the translated header string).
- **Table Card Wrapper:** `className="overflow-hidden rounded-3xl bg-white shadow-sm"`
- **Data Table Elements:** `className="w-full text-sm min-w-[700px]"`
- **Table Head (`<thead>`):** `className="border-b border-slate-100 bg-slate-50/50"` with `<th>` cells styled as `className="px-6 py-4 text-start font-medium text-slate-400"`.
- **Table Body Rows (`<tr>`):** `className="transition-opacity hover:bg-slate-50/40" style={{ opacity: isFetching ? 0.6 : 1 }}`.
- **Form Inputs:** `className="w-full rounded-lg border border-slate-200 bg-white py-2.5 ps-10 pe-4 text-sm outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"`.
- **Action Buttons:** Use `bg-brand-primary text-white font-semibold transition-colors hover:bg-brand-primary/90` for principal actions, and circular `border border-brand-primary/40 text-brand-primary hover:bg-brand-light` for secondary context row editing.

---

## 🚀 Execution Instructions
1. Inspect the existing components and context utilities to verify shared types (e.g., `Spinner`, `Pagination`, `ConfirmDialog`).
2. Generate the files one by one, ensuring seamless handling of translation states and image uploads within the modals.
3. Verify that the build completes cleanly with zero TypeScript compiler errors.

## API Documentation

## Product Endpoints

### 1. List Products

**Endpoint:** `GET /admin/products`

**Description:** Retrieve all products with filtering and search.

**Authentication:** Required (`auth:admin`)

**Query Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| category_id | integer | No | Filter by category |
| is_active | boolean | No | Filter by active status |
| search | string | No | Search by product name |
| per_page | integer | No | Items per page (default: 15) |
| page | integer | No | Page number |

**Example Request:**
```bash
curl -X GET "https://yourdomain.com/api/v1/admin/products?category_id=1&is_active=true&per_page=20" \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Products retrieved successfully",
  "data": [
    {
      "id": 1,
      "name": "Wireless Headphones",
      "category_id": 1,
      "base_price": 99.99,
      "is_active": true,
      "images": [
        "https://yourdomain.com/storage/products/headphones1.jpg"
      ],
      "translations": [
        {
          "locale": "en",
          "name": "Wireless Headphones",
          "description": "High-quality wireless headphones"
        }
      ]
    }
  ]
}
```

---

### 2. Create Product

**Endpoint:** `POST /admin/products`

**Description:** Create a new product.

**Authentication:** Required (`auth:admin`)

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| category_id | integer | Yes | Category ID (must exist) |
| base_price | number | No | Base price |
| is_active | boolean | No | Active status |
| translations | array | Yes | Array of translations |
| translations[].locale | string | Yes | Locale: `en` or `ar` |
| translations[].name | string | Yes | Product name (max 255 characters) |
| translations[].description | string | No | Product description |
| images | array | Yes | Array of product images (minimum 1) |
| images[] | file | Yes | Image file (jpg, jpeg, png, webp; max 2MB each) |

**Example Request:**
```bash
curl -X POST https://yourdomain.com/api/v1/admin/products \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F 'category_id=1' \
  -F 'base_price=99.99' \
  -F 'is_active=true' \
  -F 'translations[0][locale]=en' \
  -F 'translations[0][name]=Wireless Headphones' \
  -F 'translations[0][description]=High-quality wireless headphones with noise cancellation' \
  -F 'translations[1][locale]=ar' \
  -F 'translations[1][name]=سماعات لاسلكية' \
  -F 'translations[1][description]=سماعات لاسلكية عالية الجودة' \
  -F 'images[]=@/path/to/image1.jpg' \
  -F 'images[]=@/path/to/image2.jpg'
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Product created successfully.",
  "data": {
    "id": 1,
    "name": "Wireless Headphones",
    "category_id": 1,
    "base_price": 99.99,
    "is_active": true
  }
}
```

---

### 3. Get Product

**Endpoint:** `GET /admin/products/{product_id}`

**Description:** Retrieve a specific product with all details, variants, and translations.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |

**Example Request:**
```bash
curl -X GET https://yourdomain.com/api/v1/admin/products/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Product retrieved successfully.",
  "data": {
    "id": 1,
    "name": "Wireless Headphones",
    "category_id": 1,
    "base_price": 99.99,
    "is_active": true,
    "images": [
      "https://yourdomain.com/storage/products/headphones1.jpg"
    ],
    "variants": [
      {
        "id": 1,
        "sku": "WH-BLACK-001",
        "price": 99.99,
        "sale_price": 79.99,
        "stock": 50,
        "images": []
      }
    ]
  }
}
```

---

### 4. Update Product

**Endpoint:** `PUT /admin/products/{product_id}`

**Description:** Update an existing product.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body Parameters:** Same as Create Product (all optional)

**Example Request:**
```bash
curl -X PUT https://yourdomain.com/api/v1/admin/products/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F 'base_price=89.99' \
  -F 'is_active=true'
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Product updated successfully.",
  "data": {
    "id": 1,
    "name": "Wireless Headphones",
    "base_price": 89.99
  }
}
```

---

### 5. Delete Product

**Endpoint:** `DELETE /admin/products/{product_id}`

**Description:** Delete a product and all its variants.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |

**Example Request:**
```bash
curl -X DELETE https://yourdomain.com/api/v1/admin/products/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Product deleted successfully.",
  "data": null
}
```

---

### 6. List Product Variants

**Endpoint:** `GET /admin/products/{product_id}/variants`

**Description:** Retrieve all variants for a product.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |

**Example Request:**
```bash
curl -X GET https://yourdomain.com/api/v1/admin/products/1/variants \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Variants retrieved successfully.",
  "data": [
    {
      "id": 1,
      "sku": "WH-BLACK-001",
      "price": 99.99,
      "sale_price": 79.99,
      "images": ["https://yourdomain.com/storage/variants/wh1.jpg"],
      "attribute_values": [
        {
          "id": 1,
          "name": "Black",
          "attribute": "Color"
        }
      ],
      "inventory": {
        "stock": 50,
        "reserved_stock": 10,
        "available": 40
      }
    }
  ]
}
```

---

### 7. Create Product Variant

**Endpoint:** `POST /admin/products/{product_id}/variants`

**Description:** Create a new variant for a product.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| sku | string | Yes | Unique SKU (max 100 characters) |
| price | number | Yes | Variant price (minimum 0) |
| sale_price | number | No | Sale price (must be less than price) |
| attribute_value_ids | array | No | Array of attribute value IDs |
| stock | integer | Yes | Initial stock quantity (minimum 0) |
| images | array | Yes | Array of variant images (minimum 1) |
| images[] | file | Yes | Image file (jpg, jpeg, png, webp; max 2MB each) |

**Example Request:**
```bash
curl -X POST https://yourdomain.com/api/v1/admin/products/1/variants \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F 'sku=WH-BLACK-001' \
  -F 'price=99.99' \
  -F 'sale_price=79.99' \
  -F 'attribute_value_ids[]=1' \
  -F 'stock=100' \
  -F 'images[]=@/path/to/variant.jpg'
```

**Success Response (201 Created):**
```json
{
  "success": true,
  "message": "Variant created successfully.",
  "data": {
    "id": 1,
    "sku": "WH-BLACK-001",
    "price": 99.99,
    "sale_price": 79.99,
    "stock": 100
  }
}
```

---

### 8. Update Product Variant

**Endpoint:** `PUT /admin/products/{product_id}/variants/{variant_id}`

**Description:** Update an existing product variant.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |
| variant_id | integer | Yes | Variant ID |

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: multipart/form-data
```

**Request Body Parameters:** Same as Create Product Variant (all optional)

**Example Request:**
```bash
curl -X PUT https://yourdomain.com/api/v1/admin/products/1/variants/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -F 'sale_price=74.99'
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Variant updated successfully.",
  "data": {
    "id": 1,
    "sku": "WH-BLACK-001",
    "price": 99.99,
    "sale_price": 74.99
  }
}
```

---

### 9. Delete Product Variant

**Endpoint:** `DELETE /admin/products/{product_id}/variants/{variant_id}`

**Description:** Delete a product variant.

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |
| variant_id | integer | Yes | Variant ID |

**Example Request:**
```bash
curl -X DELETE https://yourdomain.com/api/v1/admin/products/1/variants/1 \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Variant deleted successfully.",
  "data": null
}
```

---

### 10. Adjust Product Variant Stock

**Endpoint:** `PATCH /admin/products/{product_id}/variants/{variant_id}/stock`

**Description:** Adjust stock quantity for a variant (add or reduce).

**Authentication:** Required (`auth:admin`)

**Path Parameters:**
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| product_id | integer | Yes | Product ID |
| variant_id | integer | Yes | Variant ID |

**Request Headers:**
```
Authorization: Bearer <jwt_token>
Content-Type: application/json
```

**Request Body Parameters:**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| quantity | integer | Yes | Quantity to adjust (positive: add stock, negative: reduce stock, cannot be 0) |

**Example Request (Add stock):**
```bash
curl -X PATCH https://yourdomain.com/api/v1/admin/products/1/variants/1/stock \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": 50
  }'
```

**Example Request (Reduce stock):**
```bash
curl -X PATCH https://yourdomain.com/api/v1/admin/products/1/variants/1/stock \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "quantity": -10
  }'
```

**Success Response (200 OK):**
```json
{
  "success": true,
  "message": "Stock adjusted successfully.",
  "data": {
    "inventory": {
      "stock": 140,
      "reserved_stock": 10,
      "available": 130
    }
  }
}
```

---


I need you to build the Banner/Slider management page in the admin dashboard, based on the following API documentation. Follow it exactly — do not assume any endpoint, field, or response shape that isn't documented below.

**API Documentation:**

## Public
- `GET /banners` — public, no auth.

## Admin (all require `Authorization: Bearer <jwt_token>`, and `Accept-Language` header for localized messages)

1. `GET /admin/banners` — paginated list, query params: `per_page`, `page`.
   Response: `{ success, message, data: [ {...banner} ] }` (pagination meta may be present — check actual response for `meta`/`links` keys and adapt).

2. `GET /admin/banners/{id}` — single banner.
   Response: `{ success, message, data: {...banner} }`

3. `POST /admin/banners` — `multipart/form-data`.
   Fields: `title` (required), `subtitle`, `image` (required file, jpg/jpeg/png/webp, max 2MB), `mobile_image` (optional file), `button_text`, `button_url` (required if button_text is set), `order`, `is_active`, `starts_at`, `ends_at` (must be after starts_at).
   Response: `201` with `{ success, message, data: {...banner} }`

4. `PUT /admin/banners/{id}` — `multipart/form-data`. Same fields as create, but `image` is optional.
   Response: `{ success, message, data: {...banner} }`

5. `DELETE /admin/banners/{id}` — Response: `{ success, message, data: null }`

6. `PATCH /admin/banners/{id}/toggle-status` — no body.
   Response: `{ success, message, data: { id, is_active } }`

7. `PATCH /admin/banners/reorder` — `application/json`.
   Body: `{ "banners": [ { "id": 3, "order": 0 }, { "id": 1, "order": 1 } ] }`
   Response: `{ success, message, data: null }`

Banner object shape (from `data`):
```json
{
  "id": 1,
  "title": "...",
  "subtitle": "...",
  "image_url": "...",
  "mobile_image_url": "...",
  "button_text": "...",
  "button_url": "...",
  "order": 1,
  "is_active": true,
  "starts_at": "...",
  "ends_at": "..."
}
```

**Important notes about this API:**
- `message` in the response is a translation KEY (e.g. `"banners.created"`), not the final display text — it should already come translated in the response text itself based on the `Accept-Language` header sent, so just display `message` as-is; don't try to map/translate these keys yourself in the frontend.
- Since `PUT` here uses real multipart file uploads, if your HTTP client/browser has issues sending files with `PUT`, use `POST` with a `_method=PUT` field appended (Laravel method spoofing) instead — check which one actually works against our API and use that consistently.
- The reorder endpoint updates ALL provided banners in one request — don't call it once per banner when a drag-and-drop reorder happens; batch all changed items into a single call.

---

**Build the following:**

1. **Banner List Page**
   - Table/grid showing: thumbnail (`image_url`), title, order, active/inactive status, scheduled dates if set.
   - Drag-and-drop reordering — on drop, recompute the `order` values for all affected rows and call `PATCH /admin/banners/reorder` once with the full updated array.
   - Toggle switch per row calling `PATCH /admin/banners/{id}/toggle-status`, updating the row optimistically then reconciling with the response.
   - Edit and Delete actions per row. Delete requires a confirmation modal.
   - Pagination controls wired to `per_page`/`page`, respecting whatever pagination meta the API actually returns.
   - "Create New Banner" button.
   - Loading skeleton, empty state (no banners yet), and error state.

2. **Create/Edit Banner Form**
   - Fields matching the documented request body exactly: title, subtitle, image (with preview + drag/drop or click upload), mobile_image (optional, with preview), button_text, button_url, order, is_active toggle, starts_at/ends_at date-time pickers.
   - Client-side validation mirroring the API rules: title and image required on create; button_url required if button_text is filled; ends_at must be after starts_at.
   - Show file upload progress/loading state.
   - Show a live preview of how the banner will look (image + title + subtitle + button) before saving.
   - Handle and display backend validation errors returned per field.
   - On success, show the returned `message` as a toast/notification and redirect to the list.

3. **General**
   - All API calls must use the exact request bodies/content-types documented above (multipart for create/update, JSON for reorder).
   - Attach the `Authorization: Bearer <token>` header and current `Accept-Language` on every admin request.
   - Match our existing dashboard UI components, layout, and styling conventions — don't introduce a new design system for this page.

After building it, give me a summary of the files/components created or modified.
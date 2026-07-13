# Fix Language Race Condition (API Sends Old Language Header)

## The Bug
When switching languages (e.g., from Arabic to English), the `apiClient` successfully fires the API requests, but the `Accept-Language` header still contains the OLD language value. This happens because the API request is triggered before the `localStorage.setItem("language", newLang)` updates synchronously, or due to an incorrect execution order in the toggle handler.

## Required Fix

Update the language switching handler component (e.g., inside the Settings Popover) to strictly follow this exact synchronous execution order:

1. **Step 1 (Absolute Priority):** Immediately update the `localStorage` with the new language string. This must happen BEFORE anything else so that the `apiClient` interceptor can read the fresh value.
   ```javascript
   localStorage.setItem("language", newLang);
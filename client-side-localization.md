# Developer Guide: Preventing API Refetch on Language Change

## 📌 Context & Problem Statement
When using **i18next** to change the application's language in React, a full re-render of components is triggered to update the text. 
If these components use **TanStack Query (React Query)** with default settings, the default `staleTime` is **`0`**. This causes the library to mark data as "stale" immediately. Consequently, during a language-change re-render, React Query automatically triggers an unexpected background network request to refetch data from the endpoint.

Since our API returns data for all supported languages simultaneously within the response (e.g., a `translations` array), this additional network request is a waste of server resources and degrades user experience.

---

## 🛠️ Strict Development Rules (Instructions for AI)

Adhere strictly to the following rules when writing or modifying any component or custom hook that handles data fetching and localization:

### 1. Enforce React Query Cache Configuration
Never leave `staleTime` at its default value (`0`) in hooks dealing with multi-lingual data. You must explicitly configure cache times to ensure data remains "fresh" while the user toggles languages:
- **staleTime**: Must be at least 10 to 15 minutes (`15 * 60 * 1000`).
- **gcTime** (formerly `cacheTime`): Must be at least 20 minutes (`20 * 60 * 1000`).

```typescript
// 💡 Correct Hook Structure to Prevent Network Requests on Language Change
export function useCategories(params: CategoryListParams) {
  return useQuery({
    queryKey: ["categories", params],
    queryFn: () => fetchCategories(params),
    placeholderData: (previous) => previous, // Keeps the table stable during pagination
    
    // ⬇️ MANDATORY CACHE CONFIGURATION ⬇️
    staleTime: 15 * 60 * 1000, // Data remains fresh for 15 mins; no endpoint refetching on language toggle
    gcTime: 20 * 60 * 1000,    // Keeps data cached in memory
  });
}
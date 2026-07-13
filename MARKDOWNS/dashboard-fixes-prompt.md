# Bug Fixes for React Dashboard (Language Sync & Logout)

I need to fix two issues in the current implementation of the dashboard:

## 1. API Data Synchronization on Language Change
**Issue:** The UI direction switches perfectly between LTR and RTL, but the application does not call the backend endpoints to fetch the translated data for the newly selected language.
**Fix Required:** * Add logic to update the global API headers (e.g., `axios.defaults.headers.common['Accept-Language'] = newLang`) whenever the language changes.
* If applicable, trigger a global refetch of the data or reload the active view so the new data is fetched automatically when `i18n.changeLanguage()` is fired.

## 2. Logout Button Functionality
**Issue:** The logout button is purely visual and does nothing when clicked.
**Fix Required:**
* Import `useNavigate` from `react-router-dom`.
* Create a `handleLogout` function and attach it to the Logout button's `onClick` event.
* Inside `handleLogout`, it MUST:
  1. Clear the local storage (`localStorage.clear()` or `localStorage.removeItem('token')`).
  2. Redirect the user to the login page (`Maps('/login')`).
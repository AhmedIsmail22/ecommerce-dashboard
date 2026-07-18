import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AppLayout } from "@/ui/AppLayout";
import { ProtectedRoute } from "@/ui/ProtectedRoute";
import { Dashboard } from "@/pages/Dashboard";
import { Settings } from "@/pages/Settings";
import { Login } from "@/pages/Login";
import { PageNotFound } from "@/pages/PageNotFound";
import { Categories } from "@/pages/Categories";
import { CategoryForm } from "@/pages/CategoryForm";
import { Products } from "@/pages/Products";
import { Attributes } from "@/pages/Attributes";
import { Banners } from "@/pages/Banners";

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />

        <Route
          element={
            <ProtectedRoute>
              <AppLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />
          <Route path="settings" element={<Settings />} />
          <Route path="categories" element={<Categories />} />
          <Route path="categories/new" element={<CategoryForm />} />
          <Route path="categories/:id/edit" element={<CategoryForm />} />
          <Route path="products" element={<Products />} />
          <Route path="attributes" element={<Attributes />} />
          <Route path="banners" element={<Banners />} />
        </Route>

        <Route path="404" element={<PageNotFound />} />
        <Route path="*" element={<Navigate replace to="/404" />} />
      </Routes>
    </BrowserRouter>
  );
}

import { type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useCurrentUser } from "@/features/auth/useCurrentUser";
import { Spinner } from "@/components/Spinner";

export function ProtectedRoute({ children }: { children: ReactNode }) {
  const { isLoading, isAuthenticated } = useCurrentUser();

  if (!localStorage.getItem("accessToken")) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading) return <Spinner />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

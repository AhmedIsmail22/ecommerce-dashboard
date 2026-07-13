import { useQuery } from "@tanstack/react-query";
import { getCurrentUser } from "./authService";

export function useCurrentUser() {
  const {
    data: user,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["currentUser"],
    queryFn: getCurrentUser,
    retry: false,
    enabled: Boolean(localStorage.getItem("accessToken")),
  });

  return { user, isLoading, isAuthenticated: !isLoading && !isError && !!user };
}

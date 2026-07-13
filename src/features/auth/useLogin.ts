import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginRequest } from "./authService";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();

  const { mutate: login, isPending } = useMutation({
    mutationFn: loginRequest,
    onSuccess: ({ user, accessToken }) => {
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("languageSelected", 'ar');
      queryClient.setQueryData(["currentUser"], user);
      toast.success("تم تسجيل الدخول بنجاح");
      navigate("/", { replace: true });
    },
    onError: (error: Error) => {
      toast.error(error.message || "فشل تسجيل الدخول");
    },
  });

  return { login, isPending };
}

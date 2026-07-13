import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { loginRequest } from "./authService";
import { useTranslation } from "react-i18next";

export function useLogin() {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  
  const { t } = useTranslation();
  
  const { mutate: login, isPending } = useMutation({
    mutationFn: loginRequest,
    onSuccess: ({ user, accessToken }) => {
      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("languageSelected", 'ar');
      queryClient.setQueryData(["currentUser"], user);
      toast.success(t("loginSuccess"));
      navigate("/", { replace: true });
    },
    onError: (error: Error) => {
      toast.error(error.message || (t("loginFailed")));
    },
  });

  return { login, isPending };
}

import { apiClient } from "@/services/apiClient";
import type { LoginFormValues } from "./authSchema";
import type { User } from "@/types";

type LoginApiResponse = {
  success: boolean;
  message: string;
  data: {
    id: number;
    full_name: string;
    token: string;
    email: string;
    [key: string]: unknown;
  };
};

export async function loginRequest(values: LoginFormValues) {
  const { data } = await apiClient.post<LoginApiResponse>("/login", values);

  const user: User = {
    id: String(data.data.id),
    name: data.data.full_name,
    email: data.data.email,
    role: "admin",
  };

  return { user, accessToken: data.data.token };
}


export async function getCurrentUser(): Promise<User> {
  const { data } = await apiClient.get<User>("/me");
  return data;
}

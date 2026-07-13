import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/features/auth/authSchema";
import { useLogin } from "@/features/auth/useLogin";
import { FormRow } from "@/components/FormRow";
import { Button } from "@/components/Button";

export function Login() {
  const { login, isPending } = useLogin();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = (values: LoginFormValues) => login(values);

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
        <h1 className="mb-6 text-xl font-semibold">تسجيل الدخول</h1>
        <form onSubmit={handleSubmit(onSubmit)} noValidate>
          <FormRow label="البريد الإلكتروني" htmlFor="email" error={errors.email?.message}>
            <input
              id="email"
              type="email"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              {...register("email")}
            />
          </FormRow>
          <FormRow label="كلمة المرور" htmlFor="password" error={errors.password?.message}>
            <input
              id="password"
              type="password"
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800"
              {...register("password")}
            />
          </FormRow>
          <Button type="submit" disabled={isPending} className="w-full">
            {isPending ? "جارٍ الدخول..." : "دخول"}
          </Button>
        </form>
      </div>
    </div>
  );
}

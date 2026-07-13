import { useForm } from "react-hook-form";
import { useTranslation } from "react-i18next";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginFormValues } from "@/features/auth/authSchema";
import { useLogin } from "@/features/auth/useLogin";

export function Login() {
  const { login, isPending } = useLogin();
  const { i18n, t } = useTranslation();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  const onSubmit = (values: LoginFormValues) => login(values);

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    localStorage.setItem("language", lng);
  };

  const isRtl = i18n.language === "ar"; 

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-dark p-4">
      <div className="pointer-events-none absolute -start-20 -top-20 h-72 w-72 rounded-full bg-brand-primary/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-20 -end-20 h-72 w-72 rounded-full bg-brand-primary/20 blur-3xl" />

      <div dir = {isRtl ? "rtl" : "ltr"} className="absolute start-6 top-6 z-10">
        <div className="flex overflow-hidden rounded-full border border-white/20  bg-white/10 backdrop-blur-sm">
          <button
            onClick={() => changeLanguage("ar")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              i18n.language === "ar"
                ? "bg-brand-primary text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            العربية
          </button>
          <button
            onClick={() => changeLanguage("en")}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              i18n.language === "en"
                ? "bg-brand-primary text-white"
                : "text-white/70 hover:text-white"
            }`}
          >
            English
          </button>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl backdrop-blur-xl">
        <h1 className="mb-6 text-center text-2xl font-bold text-white">
          {t("login")}
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col gap-4">
          <div>
            <label
              htmlFor="email"
              className="mb-1.5 block text-sm font-medium text-white/80"
            >
             {t("email")}
            </label>
            <input
              id="email"
              type="email"
              className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
              {...register("email")}
            />
            {errors.email?.message && (
              <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-1.5 block text-sm font-medium text-white/80"
            >
             {t("password")}
            </label>
            <input
              id="password"
              type="password"
              className="w-full rounded-xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white placeholder-white/40 outline-none transition-colors focus:border-brand-primary focus:ring-1 focus:ring-brand-primary"
              {...register("password")}
            />
            {errors.password?.message && (
              <p className="mt-1 text-xs text-red-400">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="mt-2 w-full rounded-xl bg-brand-primary py-3 text-sm font-semibold text-white transition-all hover:bg-brand-primary/90 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isPending ? t("loggingIn") : t("login")}
          </button>
        </form>
      </div>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/Button";

export function PageNotFound() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-3xl font-bold">404</h1>
      <p className="text-slate-500 dark:text-slate-400">{t("pageNotFound")}.</p>
      <Button onClick={() => navigate("/")}>{t("returnHome")}</Button>
    </div>
  );
}

import { useTranslation } from "react-i18next";

export function Settings() {
  const { t } = useTranslation();

  return (
    <div>
      <h1 className="mb-4 text-2xl font-semibold">{t("settings")}</h1>
      <p className="text-slate-500 dark:text-slate-400">
        {t("settingsDescription")}
      </p>
    </div>
  );
}

import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiSettings } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useQueryClient } from "@tanstack/react-query";

export function SettingsPopover() {
  const [isOpen, setIsOpen] = useState(false);
  const { i18n, t } = useTranslation();
  const popoverRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const togglePopover = () => setIsOpen((prev) => !prev);

  const changeLanguage = (lng: string) => {
    localStorage.setItem("language", lng);
    i18n.changeLanguage(lng);
    queryClient.invalidateQueries();
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={popoverRef}>
      <button
        onClick={togglePopover}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-label={t("settings")}
      >
        <FiSettings size={20} />
      </button>

      {isOpen && (
        <div className="absolute end-0 top-full z-50 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-4 shadow-lg dark:border-slate-700 dark:bg-slate-800">
          <h3 className="mb-4 text-center text-lg font-semibold text-slate-800 dark:text-white">
            {t("settings")}
          </h3>

          <div className="mb-4">
            <p className="mb-2 text-sm font-medium text-slate-600 dark:text-slate-300">
              {t("language")}
            </p>
            <div className="flex rounded-full bg-slate-100 p-1 dark:bg-slate-700">
              <button
                onClick={() => changeLanguage("en")}
                className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                  i18n.language === "en"
                    ? "bg-emerald-500 text-white"
                    : "text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                English
              </button>
              <button
                onClick={() => changeLanguage("ar")}
                className={`flex-1 rounded-full py-2 text-sm font-medium transition-colors ${
                  i18n.language === "ar"
                    ? "bg-emerald-500 text-white"
                    : "text-slate-600 hover:text-slate-800 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                العربية
              </button>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="w-full rounded-lg bg-red-50 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-100 dark:bg-red-500/10 dark:text-red-400 dark:hover:bg-red-500/20"
          >
            {t("logout")}
          </button>
        </div>
      )}
    </div>
  );
}

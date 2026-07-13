import { useLocation } from "react-router-dom";
import { FiLayout } from "react-icons/fi";
import { useTranslation } from "react-i18next";
import { useSidebar } from "@/context/SidebarContext";
import { SettingsPopover } from "./SettingsPopover";

const pageTitles: Record<string, string> = {
  "/": "home",
  "/categories": "categories",
  "/settings": "settings",
};

export function Header() {
  const { toggleSidebar } = useSidebar();
  const { t } = useTranslation();
  const location = useLocation();
  const pageTitle = t(pageTitles[location.pathname] ?? "dashboard");

  return (
    <header className="col-start-1 row-start-1 flex items-center justify-between bg-brand-canvas px-6 py-4 md:col-start-2">
      <div className="flex items-center gap-2">
        <span className="text-base font-semibold text-slate-700">{pageTitle}</span>
        <button
          onClick={toggleSidebar}
          className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-slate-100"
          aria-label={t("toggleSidebar")}
        >
          <FiLayout size={16} />
        </button>
      </div>

      <SettingsPopover />
    </header>
  );
}
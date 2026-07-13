import { HiOutlineMenu, HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useTranslation } from "react-i18next";
import { useDarkMode } from "@/context/DarkModeContext";
import { useSidebar } from "@/context/SidebarContext";
import { SettingsPopover } from "./SettingsPopover";

export function Header() {
  const { toggleSidebar } = useSidebar();
  const { isDarkMode, toggleDarkMode } = useDarkMode();
  const { t } = useTranslation();

  return (
    <header className="col-start-1 row-start-1 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 md:col-start-2">
      <button
        onClick={toggleSidebar}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-label={t("toggleSidebar")}
      >
        <HiOutlineMenu size={20} />
      </button>

      <div className="flex items-center gap-2">
        <button
          onClick={toggleDarkMode}
          className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
          aria-label={t("toggleDarkMode")}
        >
          {isDarkMode ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
        </button>
        <SettingsPopover />
      </div>
    </header>
  );
}

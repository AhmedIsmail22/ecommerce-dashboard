import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useSidebar } from "@/context/SidebarContext";

export function Sidebar() {
  const { isOpen } = useSidebar();
  const { t } = useTranslation();

  const navItems = [
    { to: "/", label: t("home") },
    { to: "/categories", label: t("categories") },
    { to: "/settings", label: t("settings") },
  ];

  return (
    <aside
      className={`row-start-2 border-e border-slate-200 bg-white transition-all duration-200 dark:border-slate-800 dark:bg-slate-900 md:row-start-1 md:row-span-2 ${
        isOpen ? "md:w-64" : "md:w-0 md:overflow-hidden"
      }`}
    >
      <nav className="flex flex-col gap-1 p-4">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end
            className={({ isActive }) =>
              `rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-brand-50 text-brand-700 dark:bg-brand-700/20 dark:text-brand-400"
                  : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}

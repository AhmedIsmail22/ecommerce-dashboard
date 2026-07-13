import { HiOutlineMenu, HiOutlineMoon, HiOutlineSun } from "react-icons/hi";
import { useDarkMode } from "@/context/DarkModeContext";
import { useSidebar } from "@/context/SidebarContext";

export function Header() {
  const { toggleSidebar } = useSidebar();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  return (
    <header className="col-start-1 row-start-1 flex items-center justify-between border-b border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 md:col-start-2">
      <button
        onClick={toggleSidebar}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-label="تبديل القائمة الجانبية"
      >
        <HiOutlineMenu size={20} />
      </button>

      <button
        onClick={toggleDarkMode}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800"
        aria-label="تبديل الوضع الليلي"
      >
        {isDarkMode ? <HiOutlineSun size={20} /> : <HiOutlineMoon size={20} />}
      </button>
    </header>
  );
}

import { NavLink } from "react-router-dom";
import {
  HiOutlineHome,
  HiOutlineViewGrid,
  HiOutlineShoppingBag,
  HiOutlineCog,
  HiOutlineTag,
  HiOutlinePhotograph,
} from "react-icons/hi";
import { useTranslation } from "react-i18next";
import * as Tooltip from "@radix-ui/react-tooltip";
import { useSidebar } from "@/context/SidebarContext";
import { useCurrentUser } from "@/features/auth/useCurrentUser";

const menuIcons: Record<string, React.ReactNode> = {
  "/": <HiOutlineHome size={20} />,
  "/categories": <HiOutlineViewGrid size={20} />,
  "/products": <HiOutlineShoppingBag size={20} />,
  "/attributes": <HiOutlineTag size={20} />,
  "/banners": <HiOutlinePhotograph size={20} />,
  "/settings": <HiOutlineCog size={20} />,
};

export function Sidebar() {
  const { isOpen } = useSidebar();
  const { t } = useTranslation();
  const { user } = useCurrentUser();

  const navItems = [
    { to: "/", label: t("home") },
    { to: "/categories", label: t("categories") },
    { to: "/products", label: t("products") },
    { to: "/attributes", label: t("attributes") },
    { to: "/banners", label: t("banners") },
    { to: "/settings", label: t("settings") },
  ];

  return (
    <Tooltip.Provider delayDuration={200}>
      <aside
        className={`row-start-2 flex flex-col bg-brand-dark transition-all duration-300 md:row-start-1 md:row-span-2 ${
          isOpen ? "md:w-64" : "md:w-16"
        }`}
      >
        {/* Logo */}
        <div
          className={`flex items-center border-b border-white/10 px-5 py-5 ${
            isOpen ? "" : "justify-center px-0"
          }`}
        >
          <span className="text-lg font-bold tracking-wide text-white">
            <img src="/favicon.svg" alt={t("logo")} className="h-6 w-12xl text-white" />
            <strong>{t("appName")}</strong>
        </span>
        </div>

        {isOpen && (
          <div className="px-5 pb-1 pt-4">
            <span className="text-xs font-medium text-white/40">{t("menu")}</span>
          </div>
        )}

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto py-2">
          {navItems.map((item) => {
            const icon = menuIcons[item.to];

            const linkContent = (
              <NavLink
                to={item.to}
                end
                className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-brand-light text-white"
                    : "text-white/80 hover:bg-white/5 hover:text-white"
                } ${isOpen ? "" : "justify-center px-0"}`
              }
              >
                {!isOpen && <span className="text-white/80 hover:bg-white/5 hover:text-white">{icon}</span>}
                {isOpen && <span>{icon}</span>}
                {isOpen && <span>{item.label}</span>}
              </NavLink>
            );

            return (
              <div key={item.to} className="px-3">
                {isOpen ? (
                  linkContent
                ) : (
                  <Tooltip.Root>
                    <Tooltip.Trigger asChild >{linkContent}</Tooltip.Trigger>
                    <Tooltip.Portal>
                      <Tooltip.Content
                        side="left"
                        sideOffset={12}
                        className="z-50 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-xl data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95"
                      >
                        {item.label}
                        <Tooltip.Arrow className="fill-slate-900" />
                      </Tooltip.Content>
                    </Tooltip.Portal>
                  </Tooltip.Root>
                )}
              </div>
            );
          })}
        </nav>

        {user && (
          <div className={`border-t border-white/10 p-4 ${isOpen ? "" : "flex justify-center"}`}>
            {isOpen ? (
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-primary text-sm font-bold text-white">
                  {user.name?.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-white">{user.name}</p>
                  <p className="truncate text-xs text-white/50">{user.email}</p>
                </div>
              </div>
            ) : (
              <Tooltip.Root>
                <Tooltip.Trigger asChild>
                  <div className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-brand-primary text-xs font-bold text-white">
                    {user.name?.charAt(0)}
                  </div>
                </Tooltip.Trigger>
                <Tooltip.Portal>
                  <Tooltip.Content
                    side="left"
                    sideOffset={12}
                    className="z-50 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white shadow-xl data-[state=delayed-open]:animate-in data-[state=delayed-open]:fade-in-0 data-[state=delayed-open]:zoom-in-95"
                  >
                    {user.name}
                    <Tooltip.Arrow className="fill-slate-900" />
                  </Tooltip.Content>
                </Tooltip.Portal>
              </Tooltip.Root>
            )}
          </div>
        )}
      </aside>
    </Tooltip.Provider>
  );
}
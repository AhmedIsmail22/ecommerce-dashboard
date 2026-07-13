import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { useSidebar } from "@/context/SidebarContext";

export function AppLayout() {
  const { isOpen } = useSidebar();

  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] md:grid-cols-[auto_1fr]">
      <Sidebar />
      <Header />
      <main
        className={`col-start-1 row-start-3 overflow-y-auto p-4 md:col-start-2 md:row-start-2 md:p-8 ${
          isOpen ? "" : ""
        }`}
      >
        <div className="mx-auto max-w-6xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

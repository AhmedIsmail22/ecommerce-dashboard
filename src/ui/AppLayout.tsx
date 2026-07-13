import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

export function AppLayout() {
  return (
    <div className="grid min-h-screen grid-rows-[auto_1fr] md:grid-cols-[auto_1fr]">
      <Sidebar />
      <Header />
      <main className="col-start-1 row-start-3 overflow-y-auto bg-brand-canvas p-6 md:col-start-2 md:row-start-2 md:p-8">
        <div className="mx-auto max-w-10xl">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

import React from "react";
import ReactDOM from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { Toaster } from "react-hot-toast";
import { App } from "./App";
import { queryClient } from "@/lib/queryClient";
import { DarkModeProvider } from "@/context/DarkModeContext";
import { SidebarProvider } from "@/context/SidebarContext";
import { useDirection } from "@/hooks/useDirection";
import "./i18n";
import "./index.css";

function DirectionProvider({ children }: { children: React.ReactNode }) {
  useDirection();
  return <>{children}</>;
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <DirectionProvider>
        <DarkModeProvider>
          <SidebarProvider>
            <App />
          </SidebarProvider>
        </DarkModeProvider>
      </DirectionProvider>
      <Toaster position="top-center" />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </React.StrictMode>
);

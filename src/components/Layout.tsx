import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import type { ReactNode } from "react";
import { useSidebar } from "./useSidebar"; // ✅ Import hook to access collapsed state

type LayoutProps = {
  children: ReactNode;
};

export const Layout = ({ children }: LayoutProps) => {
  const { collapsed } = useSidebar(); // ✅ Get collapsed state

  return (
    <div className="flex h-screen bg-secondary text-foreground">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div
        className={`flex flex-col flex-1 overflow-hidden transition-all duration-300`}
        style={{
          marginLeft: collapsed ? "4rem" : "15rem", // ✅ Adjust margin based on sidebar width
        }}
      >
        <Header />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};

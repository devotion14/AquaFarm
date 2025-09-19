import { Sidebar } from "./Sidebar.jsx";
import { Header } from "./Header.jsx";

export const Layout = ({ children }) => {
  return (
    <div className="flex h-screen bg-secondary text-foreground">
      <Sidebar />
      <div className={`flex flex-col flex-1 overflow-hidden transition-all duration-300`}>
        <Header />
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
};



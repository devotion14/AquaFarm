import { createContext } from "react";

interface SidebarContextType {
  collapsed: boolean;
  toggle: () => void;
}

export const SidebarContext = createContext<SidebarContextType>({
  collapsed: false,
  toggle: () => {},
});


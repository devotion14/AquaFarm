import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./base.css";
import App from "./App.tsx";   // <-- keep App here
import { FarmProvider } from "./context/FarmContext";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <FarmProvider>
      <App />   {/* ✅ App is the child of FarmProvider */}
    </FarmProvider>
  </StrictMode>
);

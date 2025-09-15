import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Dashboard } from "./pages/Dashboard";
import { FarmList } from "./pages/FarmList";
import { AddFarm } from "./pages/AddFarm";
import { Analytics } from "./pages/Analytics";
import { Profile } from "./pages/Profile";
import { Toaster } from "react-hot-toast";
import { SidebarProvider } from "./components/SidebarProvider";
import { FarmProvider } from "./context/FarmContext"; // ✅ import FarmProvider

function App() {
  return (
    <FarmProvider>
      <Router>
        {/* Global toast container */}
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: { fontSize: "14px" },
          }}
        />

        {/* Wrap Layout + Routes with SidebarProvider */}
        <SidebarProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/farms" element={<FarmList />} />
              <Route path="/farms/add" element={<AddFarm />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/analytics" element={<Analytics />} />
            </Routes>
          </Layout>
        </SidebarProvider>
      </Router>
    </FarmProvider>
  );
}

export default App;

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Layout } from "./components/Layout.jsx";
import { Dashboard } from "./pages/Dashboard.jsx";
import { FarmList } from "./pages/FarmList.jsx";
import { AddFarm } from "./pages/AddFarm.jsx";
import { Analytics } from "./pages/Analytics.jsx";
import { FarmAnalytics } from "./pages/FarmAnalytics.jsx";
import { Profile } from "./pages/Profile.jsx";
import { Toaster } from "react-hot-toast";
import { SidebarProvider } from "./components/SidebarProvider.jsx";
import { FarmProvider } from "./context/FarmContext.jsx";

function App() {
  return (
    <FarmProvider>
      <Router>
        <Toaster
          position="top-right"
          reverseOrder={false}
          toastOptions={{
            duration: 3000,
            style: { fontSize: "14px" },
          }}
        />

        <SidebarProvider>
          <Layout>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/farms" element={<FarmList />} />
              <Route path="/farms/add" element={<AddFarm />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/farm/:id/analytics" element={<FarmAnalytics />} />
            </Routes>
          </Layout>
        </SidebarProvider>
      </Router>
    </FarmProvider>
  );
}

export default App;



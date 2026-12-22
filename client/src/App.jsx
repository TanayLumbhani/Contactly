
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import AllContacts from "./pages/AllContacts";
import Favorites from "./pages/Favorites";
import Settings from "./pages/Settings";

import { ContactProvider } from "./context/ContactContext";

import "./App.css";

function App() {
  return (
    <ContactProvider>
      <div className="app-layout">
        <Sidebar />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/contacts" element={<AllContacts />} />
          <Route path="/favorites" element={<Favorites />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </ContactProvider>
  );
}

export default App;

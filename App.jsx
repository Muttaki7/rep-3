import { useState, useEffect } from "react";
import Sidebar from "./components/layout/Sidebar";
import Header from "./components/layout/Header";
import LoginScreen from "./components/auth/LoginScreen";
import Dashboard from "./modules/dashboard/Dashboard";
import UserManagement from "./modules/users/UserManagement";
import DataService from "./services/DataService";

export default function App() {
  const [user, setUser] = useState(null);
  const [module, setModule] = useState("dashboard");

  useEffect(() => {
    DataService.initData();
  }, []);

  if (!user) return <LoginScreen onLogin={setUser} />;

  return (
    <div className="d-flex vh-100">
      <Sidebar setModule={setModule} />
      <div className="flex-grow-1">
        <Header user={user} onLogout={() => setUser(null)} />
        <main className="p-4">
          {module === "dashboard" && <Dashboard />}
          {module === "users" && <UserManagement user={user} />}
        </main>
      </div>
    </div>
  );
}

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import { AuthProvider, useAuth } from "./context/AuthContext";

import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Customers from "./pages/Customers";
import Leads from "./pages/Leads";
import Employees from "./pages/Employees";
import Sales from "./pages/Sales";
import Tasks from "./pages/Tasks";
import Reports from "./pages/Reports";

import MainLayout from "./layouts/MainLayout";

function ProtectedLayout() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading ConnectCRM...</div>;

  return user ? <MainLayout /> : <Navigate to="/login" replace />;
}

function AppRoutes() {
  const { user, isLoading } = useAuth();

  if (isLoading) return <div>Loading ConnectCRM...</div>;

  return (
    <Routes>
      <Route
        path="/login"
        element={user ? <Navigate to="/dashboard" /> : <Login />}
      />

      <Route element={<ProtectedLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/customers" element={<Customers />} />
        <Route path="/leads" element={<Leads />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/sales" element={<Sales />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/reports" element={<Reports />} />
      </Route>

      <Route
        path="*"
        element={<Navigate to={user ? "/dashboard" : "/login"} />}
      />
    </Routes>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;

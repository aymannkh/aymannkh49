import { HashRouter, Navigate, Outlet, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout";
import { AppProvider, useAppContext } from "./context/AppContext";
import AiPage from "./pages/AiPage";
import ClassesPage from "./pages/ClassesPage";
import CoachesPage from "./pages/CoachesPage";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import MembersPage from "./pages/MembersPage";
import PaymentsPage from "./pages/PaymentsPage";
import SecurityPage from "./pages/SecurityPage";
import SubscriptionsPage from "./pages/SubscriptionsPage";
import "./app.css";

function AppRoot() {
  return (
    <AppProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route element={<ProtectedRoutes />}>
            <Route element={<AppLayout />}>
              <Route index element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/members" element={<MembersPage />} />
              <Route path="/subscriptions" element={<SubscriptionsPage />} />
              <Route path="/payments" element={<PaymentsPage />} />
              <Route path="/classes" element={<ClassesPage />} />
              <Route path="/coaches" element={<CoachesPage />} />
              <Route path="/ai" element={<AiPage />} />
              <Route path="/security" element={<SecurityPage />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </HashRouter>
    </AppProvider>
  );
}

function ProtectedRoutes() {
  const { currentUser } = useAppContext();
  return currentUser ? <Outlet /> : <Navigate to="/login" replace />;
}

export default AppRoot;

import { Navigate, Outlet, Route, Routes, useLocation } from 'react-router-dom';
import { useAppSelector } from '../app/hooks';
import { selectIsAuthenticated } from '../features/auth/authSelectors';
import { AdminLayout } from '../components/layout/AdminLayout';
import { LoginPage } from '../pages/auth/LoginPage';
import { DashboardPage } from '../pages/dashboard/DashboardPage';
import { CasesPage } from '../pages/cases/CasesPage';
import { DocumentsPage } from '../pages/documents/DocumentsPage';
import { ClientsPage } from '../pages/clients/ClientsPage';
import { SettingsPage } from '../pages/settings/SettingsPage';
import { CreateCasePage } from '../pages/cases/CreateCasePage';
import CaseDetails from '../pages/cases/CaseDetails';

function ProtectedRoutes() {
  const location = useLocation();
  const isAuthenticated = useAppSelector(selectIsAuthenticated);

  if (!isAuthenticated) {
    return <Navigate replace state={{ from: location }} to="/login" />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

export function AppRouter() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoutes />}>
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="cases" element={<CasesPage />} />
        <Route path="cases/new" element={<CreateCasePage />} /> 
        <Route path="cases/:caseId" element={<CaseDetails />} />
        <Route path="documents" element={<DocumentsPage />} />
        <Route path="clients" element={<ClientsPage />} />
        <Route path="settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate replace to="/dashboard" />} />
    </Routes>
  );
}
